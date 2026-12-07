# 29 - Data Model Specification

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date and technical-source review: 2026-12-03 (Asia/Calcutta)  
> Location: `Documents/29_Data_Model_Spec.md`  
> Status: selected persistence contracts; no models, validators, indexes, migrations, databases or runtime checks created.

## 1. Purpose, authority and model inventory

Define exact persisted field names, BSON types, nullability, enums, bounds, snapshots, revisions, control records, index declarations and validation obligations for the architecture in [05_Database_Design.md](05_Database_Design.md). Use the [proposal](../Stockroom_ERP_Project_Proposal.md), [repository rules](../AGENTS.md), [requirements](02_Features_and_Requirements.md), [acceptance specification](10_User_Journeys_and_Acceptance_Criteria.md), [index](README.md), [stack](03_Tech_Stack.md) and [source layout](04_Project_Structure.md).

Behavior remains owned by documents [12](12_Authentication_Workspace_and_Profile_Spec.md), [13](13_Security_Privacy_and_Workspace_Isolation.md), [14](14_Product_Catalog_Spec.md), [15](15_Suppliers_and_Customers_Spec.md), [16](16_Warehouses_and_Bins_Spec.md), [17](17_Inventory_Balances_Movements_and_Audit_Spec.md), [18](18_Purchase_Orders_and_Partial_Receiving_Spec.md), [19](19_Sales_Orders_and_Reservations_Spec.md), [20](20_Picking_and_Shipment_Confirmation_Spec.md), [21](21_Inter_Warehouse_Transfers_Spec.md), [22](22_Stock_Counts_and_Adjustments_Spec.md), [23](23_Dashboard_Reports_and_CSV_Export_Spec.md), [24](24_Subscription_Plans_and_Simulated_Billing_Spec.md) and [25](25_Public_Landing_Page_and_Read_Only_Demo_Spec.md). Preserve [07](07_State_Management_Architecture.md), [26](26_Design_Tokens.md), [27](27_Shared_Component_Spec.md) and [28](28_Web_Routes_Screens_and_Form_Behavior.md) when projecting these records into UI.

[30_API_Contract_Spec.md](30_API_Contract_Spec.md) owns exact HTTP/DTO/error/serialization contracts. [31_Inventory_Transactions_Concurrency_and_Idempotency.md](31_Inventory_Transactions_Concurrency_and_Idempotency.md) owns executable conditional writes, ordering, retries and reconciliation. Those files must implement these stored controls and domain invariants rather than invent another stock truth. [32](32_Seed_Data_and_Demo_Dataset_Spec.md), [34](34_Testing_Strategy_and_Test_Data.md), [35](35_Deployment_and_Environment_Standards.md), [36](36_Monitoring_Backup_and_Recovery.md) and [37](37_Requirements_Traceability_Matrix.md) own actual fixtures, deployment/migrations, recovery and evidence. Future files may be absent.

| Collection | Canonical owner | Schema family |
| --- | --- | --- |
| `users` | auth | Mutable identity |
| `workspaces` | workspaces | Mutable root |
| `products` | products | Mutable master |
| `suppliers`, `customers` | corresponding contact module | Mutable master |
| `warehouses`, `bins` | warehouses | Mutable master |
| `stock_balances`, `reservations` | inventory | Mutable operational state |
| `purchase_orders` | purchasing | Mutable source |
| `receipts` | purchasing | Immutable accepted record |
| `sales_orders` | sales | Mutable source |
| `shipments`, `sales_order_events` | sales | Immutable accepted record/event |
| `transfers` | transfers | Mutable source with immutable accepted legs |
| `stock_counts` | counts | Mutable until terminal |
| `stock_movements`, `posting_operations` | inventory support, used by source coordinators | Immutable accepted evidence |
| `sessions` | infrastructure/sessions, connect-mongo | Adapter-owned security storage |

Use these explicit collection names; no separate available/incoming/transit balance, opening-adjustment collection, payment ledger, membership collection, category/unit collection, dashboard cache or materialized report collection is introduced. This request creates only this specification.

## 2. Selected decisions, notation and primitive types

| Decision | Selected contract |
| --- | --- |
| D29-01 | ObjectId for application document, embedded line/address/allocation and reference identities; session IDs remain adapter strings. |
| D29-02 | Quantities, minor-unit money and revisions use BSON `long`, mapped through Mongoose BigInt and checked native bigint arithmetic. No default floating-point money/quantity storage. |
| D29-03 | Finite supported money/country metadata below; explicit workspace currency/timezone, never inferred from sample cities/pricing. |
| D29-04 | Required nullable fields contain explicit null; bounded arrays contain explicit arrays. Undefined/missing is not a second persisted null state. |
| D29-05 | Public edit revision, stock freshness revision and internal eligibility/plan/currency controls are separate fields. Real control increments serialize required predicates. |
| D29-06 | Canonical records determine active warehouse/unfinished-transfer/monetary-data usage. No materialized usage counters are selected. |
| D29-07 | Stable balances survive zero; first-use provenance and balance controls support opening/count admission without GET-side materialization. |
| D29-08 | Accepted operations only, committed with effects; no pre-transaction pending claim/lease. Opening source evidence lives in its accepted operation record. |
| D29-09 | Stable human references use a family prefix plus the complete uppercase source ObjectId; no sequence/counter collection or gap-free promise. |
| D29-10 | Strict finite schemas, named indexes and application/database validators; cross-record invariants still require scoped transactional services. |
| D29-11 | Seed identity is optional creation provenance with a partial unique index, independent of record edits and operation idempotency. |
| D29-12 | No TTL on business/accepted-operation history. Only session expiry uses TTL; ordinary zero/archive/cancel does not delete evidence. |

Notation is normative: `OID` = BSON objectId; `DT` = BSON date UTC instant; `S(n)` = nonempty valid Unicode string of at most n code points under its owning normalization; `I32` = BSON int; `L` = BSON long; `B` = BSON bool; `T?` = required key whose value is T or explicit null; `[T]a..b` = array with those length bounds. Named object types have exactly the listed keys. All fields in tables are required unless explicitly identified as adapter-optional; defaults apply only at legitimate creation, not when validating corrupt history.

| Scalar | BSON / exact bound |
| --- | --- |
| `Qty` | long, 0 through 1,000,000,000; `PositiveQty` is 1 through that maximum |
| `Delta` | long, -1,000,000,000 through +1,000,000,000; physical movements exclude 0 |
| `Minor` | long, 0 through 9,000,000,000,000; applies to unit amounts, each line amount and complete order amount |
| `Rev` | long, 1 through 9,007,199,254,740,991; initial1, checked increment, never reset/reused/wrapped |
| Aggregate quantity | Exact computed integer with absolute value <=9,007,199,254,740,991; not a persisted balance field |
| `Day` | BSON string `YYYY-MM-DD`, valid Gregorian date in 1900-01-01 through 9999-12-31; no UTC-midnight conversion |
| `Code` | BSON string, outer trim/ASCII uppercase, `[A-Z0-9][A-Z0-9._-]{0,63}` |
| `Key` | Canonical lowercase UUIDv4 string, 36 ASCII characters; operation identity, never a credential |
| `Digest` | Lowercase SHA-256 hex, exactly 64 ASCII characters; versioned canonical-intent equality, not authentication |
| `SearchKey` | BSON string, 1-512 code points, exact derived normalized lowercase text; its bound allows Unicode lowercase expansion without reducing the source name limit |

These are POC range choices, not capacity claims. Reject unsafe casts, fractional/negative unsigned values, blank-as-zero, scientific-notation shortcuts and arithmetic overflow before writing. Quantity × unit money can exceed 64-bit intermediate range even when inputs individually fit: use native bigint, then reject a line/order above Minor. Aggregate/validator arithmetic that could overflow long must promote to exact Decimal128 for the expression, then enforce the selected bound; do not accept MongoDB numeric promotion/rounding as validation.

Mongoose documents BigInt storage as BSON long; qualify hydration, lean queries, aggregation and updates against the locked version, including explicit driver Long conversion. Use its explicit Int32 type for I32 metadata rather than assuming Number persists as BSON int. Do not serialize bigint/raw driver types directly to JSON or install a global lossy Number getter. Document 30 must provide explicit checked DTO conversion; selected bounds permit safe integer numbers where its contract chooses them. [Mongoose schema types](https://mongoosejs.com/docs/schematypes.html), [pinned BigInt implementation](https://raw.githubusercontent.com/Automattic/mongoose/9.13.1/lib/schema/bigint.js), [BSON types](https://www.mongodb.com/docs/manual/reference/bson-types/).

`Currency` is `{code:S(3), minorUnit:I32}` with exactly these pairs: INR/USD/EUR/GBP/CAD/AUD/SGD/AED →2; JPY →0. Country codes supported for address entry are `IN, US, GB, DE, FR, CA, AU, SG, AE, JP`. These are explicit release allowlists, independent of each other and not a country-based currency default. Extend deliberately with matching validation/formatting tests. Currency digits use standard decimal precision, not cash-rounding increments; the selected metadata is consistent with [Unicode CLDR currency fraction data](https://raw.githubusercontent.com/unicode-org/cldr/release-48/common/supplemental/supplementalData.xml).

Timezone is a valid runtime-supported IANA name, S(100), explicitly configured. DT is a server-trusted business/capture instant, not browser refresh time or an exact commit-order watermark. Key order, intent canonicalization and API string encodings remain30/31; persisted types/bounds here are fixed.

## 3. Common envelopes, normalization and value objects

### 3.1 Record envelopes

`Base` fields: `_id:OID`, `schemaVersion:I32=1`, `workspaceId:OID`, `createdAt:DT`, `createdBy:Actor`, `seed:Seed?`. `Mutable` adds `updatedAt:DT`, `updatedBy:Actor`, `revision:Rev=1`. `Immutable` adds nothing. Workspaces use Mutable without workspaceId; users use Mutable with seed fixed null. Adapter sessions use neither envelope.

Actor is `{kind:'owner'|'operator'|'seed', userId:OID?, displayName:S(120)}`. Owner requires the current same-workspace configured user; operator/seed have null userId and trusted explicit provenance. Actor displayName is a recorded label; public mapping uses a synthetic alias, never a user/account object. Clients cannot assign actor/time. Initial provisioning may use operator Actor before the owner exists.

Seed is `{datasetKey:S(80), entityKey:S(160), version:I32>=1}`; both keys match lowercase `[a-z0-9][a-z0-9._-]*`. Null means not seed-managed. Identity excludes version so a version bump cannot duplicate stock/history. Seed metadata is not a restore instruction or permission to overwrite user edits; normal reruns preserve accepted records under 32. No unbounded seed/edit log is embedded.

Material saves/state/quantity changes advance the relevant public revision and update material updatedAt/updatedBy. Internal eligibility fences alone do not pretend the owner edited a form: advance the internal control only, without public revision/timestamp churn. For balances, revision specifically means stock/commitment freshness and includes zero-count acceptance under 22. Immutable records have no update API; createdAt/createdBy capture acceptance provenance.

`Archive` is `{at:DT, actor:Actor}`. Master `status` is exactly active/archived; `archived:Archive?` is null iff active. Archive retains codes, references, zero balances and historical snapshots. No soft-delete TTL, restoration flag or arbitrary status patch.

### 3.2 Reusable objects and snapshots

| Object | Exact fields / rule |
| --- | --- |
| `ProductSnapshot` | `{productId:OID, productRevision:Rev, sku:Code, name:S(160), nameKey:SearchKey, unit:S(24)}` |
| `WarehouseSnapshot` | `{warehouseId:OID, code:Code, name:S(160)}` |
| `BinSnapshot` | `{binId:OID, warehouseId:OID, code:Code, name:S(120)?}` |
| `PartySnapshot` | `{partyId:OID, partyRevision:Rev, businessName:S(160), contactName:S(120)?, email:S(254)?, phone:S(40)?}`; family fixed by parent PO/SO |
| `AddressEntry` | `{addressId:OID, label:S(60), labelKey:SearchKey, recipient:S(120)?, line1:S(160), line2:S(160)?, city:S(100)?, region:S(100)?, postalCode:S(24)?, country:S(2)}` |
| `AddressSnapshot` | AddressEntry excluding labelKey, plus `{partyId:OID, partyRevision:Rev}`; immutable copied values, not a live address pointer |
| `SourceRef` | `{type:'opening'|'purchaseOrder'|'receipt'|'salesOrder'|'shipment'|'transfer'|'stockCount', id:OID, reference:S(27)}` |
| `ActionStamp` | `{operationId:OID, at:DT, actor:Actor}`; points to accepted operation of the matching action/workspace |
| `ReviewStamp` | `{at:DT, actor:Actor, reviewedRevision:Rev, generation:Rev}`; count-specific nonphysical review |
| `BalanceSnapshot` | `{balanceId:OID, revision:Rev, onHand:Qty, reserved:Qty}`; real durable identity, reserved<=onHand |

Names/text use the owning trim/NFC/control-character/code-point rules; search keys are NFC after locale-independent lowercase of the normalized source value. Optional null text produces a null search key. Derived name/contact-name/address-label keys use SearchKey, allowing case-conversion expansion independently of source length; ASCII emailKey retains its email bound. Owner names preserve document 12's rule, without silently adding another normalization. SKU/codes are immutable ASCII canonical values, not lowercased keys. `nameKey`, contact keys and snapshot nameKey are server-derived, never independently editable. Literal substring queries escape input and remain bounded; an ordinary index is not a universal substring/full-text accelerator.

Address primary/default IDs must reference the same current book; no position-based/default-first inference. Party/address snapshots are deliberately selected at Draft save, explicitly refreshed only under 18/19 and frozen at issue/confirmation. Product and location snapshots preserve recorded facts. Current joins can supply separately labeled current metadata, not replace snapshots. A removed address ID is never reused within that contact; server-generated fresh embedded OIDs and validation prevent client recycling.

Every embedded identity field is explicit; disable automatic extra Mongoose subdocument `_id` when the object already has lineId/addressId/allocationId/placementId. Disable implicit `__v` and use specified revision/control fields. No Mixed/unbounded maps in application models.

## 4. Revision and conflict-control fields

| Canonical field | Initial value / writers / meaning |
| --- | --- |
| `users.authVersion` | Rev1; explicit credential/status invalidation advances it and invalidates earlier sessions, including after reactivation. |
| `users.eligibilityRevision` | Rev1; controlled status/membership changes and required authenticated admission share the actual conflict target under 31. Not a public profile edit revision. |
| `workspaces.eligibilityRevision` | Rev1; status/eligibility changes and dependent admissions requiring active workspace. |
| `workspaces.planControlRevision` | Rev1; plan changes, warehouse create/archive and relevant transfer create/edit/dispatch/receipt/cancel genuinely increment it in the same transaction. |
| `workspaces.currencyControlRevision` | Rev1; effective currency edits, monetary catalog/PO/SO admission and first business posting serialize through it. |
| `workspaces.planRevision` | Rev1; material accepted plan change only; reviewed plan expectedRevision uses this, not workspace settings revision. |
| Master `eligibilityRevision` | Rev1 on products/contacts/warehouses/bins; archive/edit eligibility and dependent admission genuinely contend on the owning record. |
| `stock_balances.controlRevision` | Rev1; initial-use/opening/count-scope coordination and stock/commitment writers share actual balance writes. |
| `stock_balances.revision` | Rev1; any H/R change or accepted count posting, including zero variance, advances freshness. Capture/fence alone does not falsify a stock change. |
| Source `revision` | Rev1; material source edit/review/state transitions under the owning lifecycle. Accepted operation retains the accepted revision independently of future state. |

No persisted activeWarehouseCount, unfinishedTransferCount, available, incoming or transit quantity counter is selected. Under the genuinely modified workspace boundary, query canonical active warehouses, Draft/In Transit transfers and relevant product/PO/SO monetary data. Indexes below support those predicates. Independent predicate reads/no-op writes are insufficient;31 must give actual sequential write ordering, conditional predicates and retries. Do not hold a transaction through user review/download.

Product `unitLocked` is a monotonic B initially false, set true with the first persisted operational product reference/count/setup under 14, never cleared by cancellation/archive/zero. It prevents unit edits after use; an eligibility increment alone is not the unit-use record. Workspace currencyLock is monotonic null→Lock once; existing monetary data can separately block an effective currency edit before posting. Public revision, balance revision, internal controls, plan revision, operation key and browser epoch are never interchangeable.

## 5. Identity and workspace models

### 5.1 `users` — Mutable, seed=null

| Fields | Type / constraint |
| --- | --- |
| `name` | S(120), normalized by12 |
| `email`, `emailKey` | S(254), same supported canonical ASCII complete-lowercase login identity; emailKey=email |
| `passwordHash` | S(512), encoded Argon2id under 12; private repository selection only, never DTO |
| `status` | active/disabled |
| `membership` | `{role:'owner', status:'active'|'disabled'}`; its single workspace is top-level workspaceId |
| `authVersion`, `eligibilityRevision` | Rev |

Unique workspaceId across all user states enforces at most one owner per workspace; unique emailKey is application-wide. Provisioning additionally verifies the configured private binding and forbids attaching a guessed match. No public sample user/login, member array, invitation or role hierarchy. Controlled disable/credential replacement updates authVersion and any affected eligibility controls atomically; normal seed/provision does not reset hashes/version/profile/plan.

### 5.2 `workspaces` — Mutable root, no workspaceId

| Fields | Type / constraint |
| --- | --- |
| `kind`, `status` | private/demo; active/disabled |
| `name`, `timezone`, `currency` | S(120), validated timezone, Currency |
| `plan`, `subscriptionMode` | starter/pro; simulated only |
| `planRevision` | Rev; initially 1, private initial Starter, sample Pro separately |
| `lastPlanChange` | `{from:'starter'|'pro', to:'starter'|'pro', at:DT, actor:Actor, planRevision:Rev}?`; null initially, from!=to |
| `currencyLock` | `{source:SourceRef, operationId:OID, at:DT, actor:Actor}?` |
| `eligibilityRevision`, `planControlRevision`, `currencyControlRevision` | Rev |

Root revision is settings/name/timezone/currency material-save freshness; planRevision belongs to plan actions. Material plan update atomically replaces lastPlanChange; same-plan fresh no-op changes neither. Plan/catalog prices are code-owned comparison metadata, not workspace money/payment records. CurrencyLock is established with the first accepted action designated in 12, including zero-variance count; setup/capture/plan changes do not establish it. Draft monetary data, even zero/archived/cancelled, blocks currency change through canonical existence checks under the currency control.

Designated private/sample IDs remain validated deployment bindings under 35/32. Demo binding requires active kind=demo, plan=pro and a different ID from private; no fallback to the first workspace. This does not create a second membership or client-selectable workspace. Exact operator configuration is not an HTTP field.

## 6. Master data models

### 6.1 `products` — Mutable master

Fields: `sku:Code`, `name:S(160)`, `nameKey:SearchKey`, `category:S(80)?`, `unit:S(24)`, `lowStockThreshold:Qty`, `defaultPurchaseCostMinor:Minor`, `defaultSalesPriceMinor:Minor`, `currency:Currency`, `unitLocked:B=false`, `status:active|archived`, `archived:Archive?`, `eligibilityRevision:Rev`.

SKU is immutable and unique across active/archived records within workspace. Unit edit requires unitLocked=false and owning eligibility checks. Product currency equals accepted workspace currency at admission and is retained; price zero is valid and still currency-bearing. No independent available/H/R fields, category/unit collection, price>cost constraint or archive-based SKU reuse.

### 6.2 `suppliers`, `customers` — separate Mutable masters

Common fields: `businessName:S(160)`, `businessNameKey:SearchKey`, `contactName:S(120)?`, `contactNameKey:SearchKey?`, `email:S(254)?`, `emailKey:S(254)?`, `phone:S(40)?`, `addresses:[AddressEntry]0..10`, `primaryAddressId:OID?`, `status:active|archived`, `archived:Archive?`, `eligibilityRevision:Rev`. Customers additionally require `defaultShippingAddressId:OID?`; that field is forbidden on suppliers.

Contact email trims, preserves the local part and lowercases the domain; emailKey lowercases the whole supported value for search only, never uniqueness/authentication. Phone is 3-40 code points, must contain a digit, permits ordinary punctuation/extensions, and is not numeric. Book IDs and normalized labels are distinct within the parent, default pointers refer to current same-book entries. Omitted API book versus complete replacement/clear is a30 concern; persisted book always exists. Name/email/phone duplicates are legitimate, including across the two families. Address edits do not cascade into snapshots.

### 6.3 `warehouses`, `bins` — separate Mutable masters owned by warehouses

Warehouses: `code:Code`, `name:S(160)`, `nameKey:SearchKey`, `description:S(500)?`, `status:active|archived`, `archived:Archive?`, `eligibilityRevision:Rev`.

Bins: `warehouseId:OID`, `code:Code`, `name:S(120)?`, `nameKey:SearchKey?`, `description:S(500)?`, `status:active|archived`, `archived:Archive?`, `eligibilityRevision:Rev`.

Warehouse code is workspace-unique; bin code is unique within workspace/warehouse, both including archives. Parent and codes are immutable. No arrays of bins/stock on a warehouse, no active child admitted under archived parent, no archive hiding nonzero stock/open dependencies. Zero active warehouses is a valid setup state; effective Pro downgrade still requires exactly one. Cap admission counts all canonical active warehouses, not bins/history/sample usage.

## 7. Current balances and reservations

### 7.1 `stock_balances` — Mutable operational state

| Fields | Type / invariant |
| --- | --- |
| `productId`, `warehouseId`, `binId` | OID, same workspace and correct bin parent |
| `onHand`, `reserved` | Qty, reserved<=onHand |
| `controlRevision` | Rev |
| `firstUse` | `{operationId:OID, action:Action, at:DT}?`; Action is the exact section 13 action enum, restricted here to opening.post/purchase.receive/sales.confirm/transfer.dispatch/transfer.receive/count.post |

Base Mutable revision is the durable stock/commitment freshness revision. Tuple uniqueness is workspaceId/productId/binId, not product/warehouse. A capture/setup may establish an absent row at 0/0 with revision 1 and firstUse=null without a movement. Ordinary GET/derived-zero rendering never materializes it. Rows/IDs/revisions survive zero and master archive.

firstUse is set once by accepted opening/receipt/reservation/transfer/count-post, including zero-variance count; it is never cleared after release/ship/zero. Opening additionally checks no unfinished count/allocation/dependency under real control writes. A count capture can reference a never-used durable zero without making it an opening contribution. No independent available field; derive H-R. Use stored warehouseId only after parent validation, never as an untrusted denormalized join shortcut.

### 7.2 `reservations` — Mutable allocation state

Fields: `salesOrderId:OID`, `salesOrderLineId:OID`, `allocationId:OID`, `productId:OID`, `warehouseId:OID`, `binId:OID`, `balanceId:OID`, `quantity:PositiveQty`, `status:active|consumed|released`, `confirmationOperationId:OID`, `terminal:ActionStamp?`.

Allocation/product/bin/balance/order/quantity identity is immutable after confirmation. Active has terminal=null; consumed points to accepted sales.ship, released to sales.cancel. Full-order scope means one allocation is entirely active or terminal; no partial remaining counter. Derived remaining is quantity if active else0. Terminal records remain; active quantity sums reconcile to balance.reserved at a consistent point. Reservation revision advances on terminal transition but is not the balance snapshot revision.

The source SO records the same stable reservation/allocation IDs. Unique order-line/bin plus allocation identities prevent a second commitment under a fresh allocation ID. Confirmation/release/consume and balance/source/event changes are atomic; no reservation is independently editable, TTL-deleted or reassigned to another order.

## 8. Purchasing models

### 8.1 `purchase_orders` — Mutable source, reference prefix `PO`

| Fields | Type |
| --- | --- |
| `reference` | HumanRef defined in section15 |
| `status` | draft/issued/partiallyReceived/received/cancelled/closed |
| `supplier` | PartySnapshot |
| `supplierAddress` | AddressSnapshot? |
| `warehouse` | WarehouseSnapshot |
| `expectedDate`, `currency` | Day, Currency |
| `lines` | `[POLine]1..100` |
| `issued`, `cancelled` | ActionStamp? each |
| `closure` | `{action:ActionStamp, reason:S(500)}?` |

POLine is `{lineId:OID, product:ProductSnapshot, ordered:PositiveQty, unitCostMinor:Minor, lineAmountMinor:Minor, received:Qty, closedRemainder:Qty}`. Product IDs and line IDs are distinct within PO. lineAmountMinor=ordered×unitCostMinor exactly; order amount is a checked computed sum, not another editable total. received+closedRemainder<=ordered. No copied category/address book or tax/discount/freight fields.

| State | Required persisted progress/provenance |
| --- | --- |
| draft | issued/cancelled/closure null; received/closedRemainder0 on every line |
| issued | issued set; cancelled/closure null; received/closedRemainder0 |
| partiallyReceived | issued set; 0<sum received and at least one positive remainder; closedRemainder0; no terminal stamp |
| received | issued set, every received=ordered and closedRemainder0; no cancel/closure |
| cancelled | Draft/Issued origin retained through nullable issued; cancelled set, closure null, every received/closedRemainder0 |
| closed | issued/closure set, cancelled null; positive previously received and positive total closedRemainder; each received+closedRemainder=ordered |

Open receivable is computed only for issued/partiallyReceived positive remainder. Do not force original ordered to equal received+closed on cancelled/draft history or treat terminal cancellation as received. After issue, commercial/header/line identities/snapshots are frozen; receipt progress and checked terminal stamps are the only relevant changes.

### 8.2 `receipts` — Immutable accepted record, prefix `RC`

Fields: `reference:HumanRef`, `operationId:OID`, `purchaseOrderId:OID`, `purchaseOrderReference:HumanRef`, `supplier:PartySnapshot`, `warehouse:WarehouseSnapshot`, `currency:Currency`, `postedAt:DT`, `lines:[ReceiptLine]1..100`.

ReceiptLine is `{lineId:OID, purchaseOrderLineId:OID, product:ProductSnapshot, unitCostMinor:Minor, received:PositiveQty, placements:[ReceiptPlacement]1..200}`. ReceiptPlacement is `{placementId:OID, bin:BinSnapshot, balanceId:OID, quantity:PositiveQty}`. Across the complete receipt at most200 placements; same source line occurs once and same bin once per line. Sum placements=received; source facts/cost/warehouse match the issued PO; accepted quantity cannot exceed its coordinated remaining bound.

postedAt=createdAt=accepted operation time; createdBy matches accepted actor. One operation creates one receipt, multiple distinct receipts can reference the same PO. No receipt Draft, mutable posted quantity or receipt-to-PO uniqueness. Movement effects use receipt source-line/placement identities.

## 9. Sales, shipment and timeline models

### 9.1 `sales_orders` — Mutable source, prefix `SO`

| Fields | Type |
| --- | --- |
| `reference`, `status` | HumanRef; draft/confirmed/picked/shipped/cancelled |
| `customer`, `shippingAddress`, `warehouse` | PartySnapshot, AddressSnapshot?, WarehouseSnapshot |
| `shipDate`, `currency` | Day, Currency |
| `lines` | `[SOLine]1..100` |
| `allocations` | `[SOAllocation]0..200` |
| `confirmed`, `picked`, `shipped` | ActionStamp? each |
| `shipmentId` | OID? |
| `cancellation` | `{action:ActionStamp, returns:[AllocationAcknowledgement]0..200}?` |

SOLine is `{lineId:OID, product:ProductSnapshot, quantity:PositiveQty, unitPriceMinor:Minor, lineAmountMinor:Minor}`; unique product/line IDs and exact checked line/order amounts. SOAllocation is `{allocationId:OID, salesOrderLineId:OID, productId:OID, bin:BinSnapshot, balanceId:OID, reservationId:OID, quantity:PositiveQty}`. Allocation IDs/reservation IDs are unique within order, bin occurs once per line, sums equal each full line after confirmation. No client-controlled reallocation after confirmation.

AllocationAcknowledgement is `{allocationId:OID, quantity:PositiveQty}`; exact full matching set, not a header boolean. Draft has no allocations/confirmation/pick/shipment/cancellation, and shippingAddress may be null. Confirmed requires complete shippingAddress/allocations, confirmed set, later stamps null. Picked also requires picked. Shipped requires all three stamps, shipmentId and no cancellation. Cancelled requires cancellation; original confirmed/picked stamps and frozen plan remain if those states occurred, shipped/shipmentId null. Picked cancellation requires returns covering every allocation; Draft/Confirmed cancellation returns=[] and preserves its owning physical procedure. New shipped cancellation/reopen/partial shipment is forbidden.

The Mark picked acknowledgement itself is retained in its sales_order_event (below), not another mutable checkbox array on the order. Complete accepted allocations remain historical through terminal reservation consumption/release. Server preview revisions/availability are read results until accepted; do not persist a separate mutable preview/reservation engine.

### 9.2 `shipments` — Immutable accepted record, prefix `SH`

Fields: `reference:HumanRef`, `operationId:OID`, `salesOrderId:OID`, `salesOrderReference:HumanRef`, `customer:PartySnapshot`, `shippingAddress:AddressSnapshot`, `warehouse:WarehouseSnapshot`, `currency:Currency`, `trackingReference:S(120)?`, `postedAt:DT`, `lines:[ShipmentLine]1..100`.

ShipmentLine is `{lineId:OID, salesOrderLineId:OID, product:ProductSnapshot, quantity:PositiveQty, unitPriceMinor:Minor, allocations:[ShippedAllocation]1..200}`. ShippedAllocation is `{allocationId:OID, reservationId:OID, bin:BinSnapshot, balanceId:OID, quantity:PositiveQty}`; at most200 allocations overall, exact full source plan and each reservation consumed once. Unique workspace/salesOrderId allows one full shipment. No delivery status, tracking URL execution, post-ship edit, return or shipment Draft. postedAt/actor match accepted operation.

### 9.3 `sales_order_events` — Immutable timeline

Fields: `salesOrderId:OID`, `sourceRevision:Rev`, `eventType:draftCreated|draftUpdated|confirmed|picked|shipped|cancelled`, `operationId:OID?`, `reservationEffect:none|reserve|consume|release`, `allocations:[EventAllocation]0..200`, `acknowledgements:[AllocationAcknowledgement]0..200`, `shipmentId:OID?`.

EventAllocation is `{allocationId:OID, reservationId:OID, salesOrderLineId:OID, productId:OID, binId:OID, quantity:PositiveQty}`. One material SO revision creates one header event; creation/update use null operationId/effect none/empty arrays. Confirmation effect reserve lists full plan; pick effect none retains full acknowledgements; shipment effect consume lists full plan/shipment; confirmed/picked cancellation effect release lists full released plan, with return acknowledgements only for Picked. Draft cancellation effect none. Event createdAt/createdBy records trusted transition provenance. Do not add reservation/pick/release pseudo-movements or an unbounded embedded order timeline.

## 10. Transfer model

`transfers` uses Mutable and HumanRef prefix `TR`.

Fields: `reference:HumanRef`, `status:draft|inTransit|received|cancelled`, `sourceWarehouse:WarehouseSnapshot`, `destinationWarehouse:WarehouseSnapshot`, `lines:[TransferLine]1..100`, `dispatch:ActionStamp?`, `receipt:ActionStamp?`, `cancellation:ActionStamp?`.

TransferLine is `{lineId:OID, product:ProductSnapshot, quantity:PositiveQty, sourceAllocations:[TransferSourceAllocation]1..200, destinationPlacements:[TransferDestinationPlacement]0..200}`. Source allocation is `{allocationId:OID, bin:BinSnapshot, quantity:PositiveQty, balanceId:OID?}`; balanceId can be null in Draft planned work with no existing balance, but must be the accepted real identity by dispatch. Destination placement is `{placementId:OID, bin:BinSnapshot, balanceId:OID, quantity:PositiveQty}`.

At most200 source allocations and200 destination placements across the document. Distinct product/line/within-line source-bin/destination-bin IDs; unique allocation/placement IDs across the corresponding complete leg. Warehouses differ, share workspace, and bin parents match their leg. Source sums equal quantity even in Draft; destination sums equal quantity only after full receipt. Draft can exceed current availability as a plan, never as stock/reservation.

draft has all stamps null and empty destinations; inTransit requires dispatch only and empty destinations; received requires dispatch+receipt and complete placements; cancelled requires cancellation only with no dispatch/receipt/destinations. Source/line facts freeze at dispatch. Transit derives as quantity in inTransit else0, not another stored counter or bin. Draft/In Transit are unfinished; Received/Cancelled finished. No partial leg, after-dispatch cancellation, reversal or ordinary history deletion. Each leg's stamp identifies its own accepted action; balances/movements retain source/line/allocation/leg identity.

## 11. Stock-count model

`stock_counts` uses Mutable and HumanRef prefix `CT`.

| Fields | Type / meaning |
| --- | --- |
| `reference`, `status` | HumanRef; draft/reviewed/posted/cancelled |
| `warehouse`, `bin` | WarehouseSnapshot, BinSnapshot; fixed parent/scope |
| `initialCapturedAt`, `capturedAt` | DT; original and current server capture observation |
| `snapshotGeneration` | Rev, initially 1; explicit recount increments |
| `lines` | `[CountLine]1..100`, fixed distinct products/stable line IDs |
| `reason` | S(500)?; owning trim/NFC/no-control rule |
| `review` | ReviewStamp? |
| `posted` | ActionStamp? |
| `cancelled` | `{at:DT, actor:Actor}?`; nonphysical cancellation provenance |

CountLine is `{lineId:OID, product:ProductSnapshot, initialSnapshot:BalanceSnapshot, snapshot:BalanceSnapshot, counted:Qty?, variance:Delta?}`. Both snapshots reference the same durable product/bin balance identity; initialSnapshot never changes. counted null implies variance null; otherwise variance=counted-snapshot.onHand exactly, even in partially entered Draft. Counted0 is explicit. At capture snapshot=initialSnapshot, generation1 and counted/variance null. Recount preserves fixed products/initial snapshots, replaces all current snapshots/capturedAt, increments generation, clears all counted/variance/review and returns Draft; reason may remain for deliberate reconsideration.

reviewed requires complete counted values, matching review generation and review.reviewedRevision=revision after the accepted review transition; no post/cancel. Material entry/reason edit invalidates review and returns Draft. posted retains complete review/final generation and posted stamp, requires revision=review.reviewedRevision+1, reason if any variance!=0, and no cancel. cancelled has cancelled provenance, no posted stamp; retain last saved scope/entries and any historical review context with no post eligibility. Draft has no active review/post/cancel. No every-keystroke/unbounded recount history is selected; original plus current/final generation and accepted review/post provenance fulfill the owning retained facts.

At review/post validate actual balance identity/revision and reservation context, not only numbers. Count posting requires counted>=current reserved for every line, leaves reserved unchanged, writes H=counted and advances real freshness even when variance0. Zero variance creates no movement but does create accepted count/source/currency/freshness facts. A stale failed read must not mutate this document into an automatic recount. Derived list-zero keys cannot appear as snapshot balance IDs.

## 12. Physical movement model

`stock_movements` uses Immutable. Fields: `operationId:OID`, `source:SourceRef`, `sourceLineId:OID`, `contributionId:OID`, `leg:opening|receipt|shipment|dispatch|transferReceipt|adjustment`, `type:opening|purchaseReceipt|salesShipment|transferDispatch|transferReceipt|countAdjustment`, `product:ProductSnapshot`, `warehouse:WarehouseSnapshot`, `bin:BinSnapshot`, `balanceId:OID`, `quantityDelta:Delta` excluding0, `reason:S(500)?`, `counterpartWarehouse:WarehouseSnapshot?`, `postedAt:DT`.

contributionId is the stable opening line, receipt placement, shipment allocation, transfer source allocation/destination placement or count line ID for this contribution. Source/line/leg values must match the canonical accepted source. Operation alone is not unique across its many effects. Physical affected location is warehouse/bin; counterpart is required only for transfer types, names the other warehouse and never changes filtering or duplicates a leg. Product/name/unit/location facts are recorded snapshots, not a mutable current join.

Opening/purchase/transfer receipt deltas are positive; shipment/transfer dispatch negative; count adjustment can be either nonzero sign. Reason is required for opening/nonzero count, null for the other initial semantic families. Movement actor/time equals accepted posting provenance. Count adjustments reference stockCount; purchase intake receipt; shipment shipment; transfer legs transfer; opening accepted operation. No direct movement edit/delete, zero delta, reservation/pick/closure event or untyped external adjustment source.

## 13. Accepted operations and opening source

### 13.1 `posting_operations` — Immutable accepted evidence

| Fields | Type / contract |
| --- | --- |
| `operationKey` | Key |
| `action` | opening.post, purchase.issue, purchase.cancel, purchase.close, purchase.receive, sales.confirm, sales.pick, sales.cancel, sales.ship, transfer.dispatch, transfer.receive, transfer.cancel, count.post |
| `status` | accepted only |
| `intentVersion` | I32=1 |
| `intentDigest` | Digest of the versioned canonical frozen domain intent under 31 |
| `source` | SourceRef |
| `acceptedAt` | DT, equals createdAt |
| `result` | OperationResult |
| `opening` | OpeningSource?; present only for opening.post |

OperationResult is `{sourceRevision:Rev?, sourceStatus:S(24)?, receiptId:OID?, shipmentId:OID?, movementIds:[OID]0..200, reservationIds:[OID]0..200, salesOrderEventId:OID?}`. sourceStatus must be a canonical enum for source.type, not free-form progress. sourceRevision/status null for an opening source; recorded accepted values for mutable sources are historical and never overwritten by later progress. For purchase.receive, source identifies its PO and receiptId identifies the accepted receipt; for sales.ship source identifies SO and shipmentId identifies accepted shipment. Physical movements still point to their concrete receipt/shipment source.

Store only this bounded canonical accepted summary and necessary source evidence, not raw requests/session data/HTTP response bodies. Result IDs are stable and unique within arrays; references belong to this operation/workspace and reconcile to the accepted source. API30 must distinguish recorded accepted summary from a separately read current projection; it must not promise historical after-balances/full response fields that were never persisted. Current source state can advance without changing the recorded result.

Key identity is unique `(workspaceId, action, operationKey)`; source ID is deliberately not part of the key's identity, so same action/key reused for another source conflicts. Digest includes source ID and all meaningful reviewed fields/revisions/ordered intent under 31, excludes transport tokens/correlation, and is checked before disclosure/replay. Different principal still requires current authorized workspace read; key/digest is no capability.

All listed source actions have durable accepted identity, including nonphysical issue/pick/cancel/closure. Ordinary master/source Draft CRUD, count create/entry/review/recount/cancel, profile/workspace/plan settings and reads do not acquire this ledger by implication. They retain their source revision/provenance and documented inspect-current-state uncertainty rules. Document 30 must expose that action classification;31 owns exact canonicalization, replay/no-effect/reconciliation and minimal client-marker coverage without relaxing07/13's required stock-marker rules.

There is no stored pending/failed/expired operation claim. Insert accepted evidence inside the same source/effect transaction; aborted work leaves no accepted row. An inconclusive absent lookup does not prove a request cannot still commit. Same accepted key is reconciled before new-command plan/state/revision rejection under current access; unique source/effect constraints also prevent a fresh key repeating a terminal effect. No accepted-key TTL.

### 13.2 Canonical opening evidence without another collection

OpeningSource is `{reference:HumanRef, reason:S(500), lines:[OpeningLine]1..100}` with prefix OP. OpeningLine is `{lineId:OID, product:ProductSnapshot, warehouse:WarehouseSnapshot, bin:BinSnapshot, balanceId:OID, quantity:PositiveQty}`. Distinct product/bin tuples and line IDs; all belong to the operation workspace. Operation.source points to its own `_id`, type opening and opening.reference. This typed object is the canonical persisted opening source, not an arbitrary request dump.

Each line's positive movement/source/control/firstUse/currency facts and accepted identity commit together. An all-zero manifest creates no posting; zero stock may remain absent or a guarded durable zero. New opening requires initial zero stock/reservation, firstUse=null and no conflicting source/count/commitment history; replay first reconciles original accepted identity even if stock legitimately changed later. A later correction uses count workflow, not opening reset. Document 32 defines explicit manifest boundaries/seed key choices; normal startup/GET never runs them.

## 14. Session adapter schema and expiration

Use connect-mongo 6.0.0's adapter collection `sessions`, explicit `stringify:true`, `timestamps:false`, `touchAfter:0`, native TTL removal and no custom crypto/serialization transform in the initial configuration. Top-level stored keys are `_id:BSON string` (opaque session ID), `session:BSON string` (serialized session), `expires:DT`. No business workspaceId/revision/envelope is added. `lastModified`, createdAt/updatedAt are not part of this selected adapter mode. Qualify the locked adapter rather than manually modeling sessions with application Mongoose defaults. [Pinned adapter source](https://raw.githubusercontent.com/jdesboeufs/connect-mongo/v6.0.0/src/lib/MongoStore.ts).

The application-owned session payload inside that JSON string has `kind:anonymous|authenticated`, `issuedAt` and `expiresAt` ISO UTC strings, `csrfToken` a 43-character base64url encoding of 32 random bytes, and express-session's adapter-managed `cookie` object. Authenticated additionally has `userId` and `workspaceId` as 24-character OID strings and `userAuthVersion` as canonical positive decimal revision string; anonymous omits those identity keys. Do not put password/hash, role/plan authority snapshot, business DTO, operation key/payload or private form cache into it. Adapter cookie fields/configuration remain12/35, not application business schema fields.

Anonymous deadline=issuedAt+10min; authenticated deadline=successful login+8h, absolute/nonrolling. cookie.expires and adapter expires must preserve that same deadline on set/touch; never accept the fallback 14-day TTL as application lifetime. Application access rejects expiry/authVersion/current eligibility even if a TTL row remains. Logout destroys current session; controlled invalidation affects all earlier versions. Ordinary parallel handlers cannot resave old identity after logout. Actual regeneration/store-race protection is12/30/35 qualification, not established by the row shape. [MongoDB TTL behavior](https://www.mongodb.com/docs/manual/core/index-ttl/).

Select adapter TTL index name `expires_1`, keys `{expires:1}`, `expireAfterSeconds:0`; let the adapter create that exact native index and inspect it during setup. No business collection gets expiresAt/TTL by inheritance. Do not return/log session IDs/JSON/tokens or dump sessions into fixtures/public evidence; restore handling and invalidation belong36.

## 15. Human references, unique indexes and read indexes

### 15.1 Reference and index conventions

HumanRef is `<prefix>-<uppercase 24-character ObjectId hex of the source record>`, length27 for PO/RC/SO/SH/TR/CT/OP; it is assigned once from the source `_id`, immutable and not gap-free/sequential. Unique workspace/reference indexes remain explicit. Opening reference uses the operation ID. Reference matching canonicalizes literal ASCII case and escapes query text; no sequence allocator, dynamic object lookup or array-position reference.

Every collection has MongoDB's `_id_` index. The following declarations use ordered field:direction tuples with simple collation. U means `unique:true`; ordinary R indexes have `unique:false`. No sparse/TTL/partial options unless explicitly stated. Production index creation is a reviewed migration with `autoIndex:false`, never a request/startup repair. Existing duplicates block installation and require investigation, not deletion. [Unique index behavior](https://www.mongodb.com/docs/manual/core/index-unique/).

| Collection / exact index name | Ordered keys | Options |
| --- | --- | --- |
| users `uq_users_email` | emailKey:1 | U |
| users `uq_users_workspace_owner` | workspaceId:1 | U, includes disabled users |
| products `uq_products_workspace_sku` | workspaceId:1, sku:1 | U, no archive filter |
| warehouses `uq_warehouses_workspace_code` | workspaceId:1, code:1 | U, no archive filter |
| bins `uq_bins_workspace_warehouse_code` | workspaceId:1, warehouseId:1, code:1 | U, no archive filter |
| stock_balances `uq_balances_tuple` | workspaceId:1, productId:1, binId:1 | U |
| reservations `uq_reservations_allocation` | workspaceId:1, salesOrderId:1, allocationId:1 | U |
| reservations `uq_reservations_line_bin` | workspaceId:1, salesOrderId:1, salesOrderLineId:1, binId:1 | U |
| shipments `uq_shipments_order` | workspaceId:1, salesOrderId:1 | U |
| receipts `uq_receipts_operation` | workspaceId:1, operationId:1 | U; NOT purchaseOrderId |
| shipments `uq_shipments_operation` | workspaceId:1, operationId:1 | U |
| posting_operations `uq_operations_action_key` | workspaceId:1, action:1, operationKey:1 | U |
| posting_operations `uq_operations_single_source_action` | workspaceId:1, action:1, source.id:1 | U; partial action filter specified below |
| stock_movements `uq_movements_source_effect` | workspaceId:1, source.type:1, source.id:1, sourceLineId:1, contributionId:1, leg:1 | U, independent of request key |
| sales_order_events `uq_sales_events_revision` | workspaceId:1, salesOrderId:1, sourceRevision:1 | U |
| sales_order_events `uq_sales_events_operation` | workspaceId:1, operationId:1 | U; partial `{operationId:{$type:'objectId'}}` |

For each of purchase_orders, receipts, sales_orders, shipments, transfers, stock_counts, install U index `uq_<collection>_reference` on `{workspaceId:1,reference:1}`. For workspaces and every Base business collection except users/sessions, install U index `uq_<collection>_seed` on `{workspaceId:1,'seed.datasetKey':1,'seed.entityKey':1}`; workspaces omit workspaceId from that key. Partial filter is exactly `{'seed.datasetKey':{$type:'string'},'seed.entityKey':{$type:'string'}}`. Null seed does not consume a uniqueness slot; version is excluded. These expansion rules define exact names/keys/options, not suggestions. [Partial indexes](https://www.mongodb.com/docs/v8.0/core/index-partial/).

The exact partial filter for `uq_operations_single_source_action` is `{action:{$in:['purchase.issue','purchase.cancel','purchase.close','sales.confirm','sales.pick','sales.cancel','sales.ship','transfer.dispatch','transfer.receive','transfer.cancel','count.post']}}`. Each listed action has one accepted instance per source; this also protects a zero-variance count with no movement. purchase.receive is excluded because a PO legitimately has several receipts; opening.post uses its own operation source identity. Source transitions and movement uniqueness remain required in addition to this index.

Do not use a unique multikey index as validation that embedded IDs/products/labels/bins are distinct within one parent. Validate arrays explicitly and retain stable accepted action/source constraints on the parent. Owner user IDs, contact names/emails and archived codes have their separate rules; no accidental unique contact index.

### 15.2 Initial read-index manifest

All entries below are R indexes. They cover required primary list/control/source paths, not every possible search/filter combination; workload evidence must assess residual sorts/scans before extra indexes are added.

| Collection / index name | Ordered keys |
| --- | --- |
| products `ix_products_status_sku` | workspaceId:1, status:1, sku:1, _id:1 |
| products `ix_products_status_name` | workspaceId:1, status:1, nameKey:1, sku:1, _id:1 |
| suppliers/customers `ix_<collection>_status_name` | workspaceId:1, status:1, businessNameKey:1, _id:1 |
| warehouses `ix_warehouses_active` | workspaceId:1, status:1, code:1, _id:1 |
| bins `ix_bins_parent_status` | workspaceId:1, warehouseId:1, status:1, code:1, _id:1 |
| stock_balances `ix_balances_warehouse_product` | workspaceId:1, warehouseId:1, productId:1, binId:1 |
| stock_balances `ix_balances_bin` | workspaceId:1, binId:1, productId:1 |
| reservations `ix_reservations_balance_active` | workspaceId:1, balanceId:1, status:1, salesOrderId:1 |
| reservations `ix_reservations_order` | workspaceId:1, salesOrderId:1, status:1, allocationId:1 |
| purchase_orders `ix_po_queue` | workspaceId:1, status:1, warehouse.warehouseId:1, expectedDate:1, _id:1 |
| purchase_orders `ix_po_supplier` | workspaceId:1, supplier.partyId:1, expectedDate:1, _id:1 |
| purchase_orders `ix_po_product` | workspaceId:1, lines.product.productId:1, status:1, _id:1 |
| receipts `ix_receipts_source` | workspaceId:1, purchaseOrderId:1, postedAt:-1, _id:-1 |
| receipts `ix_receipts_warehouse_time` | workspaceId:1, warehouse.warehouseId:1, postedAt:-1, _id:-1 |
| sales_orders `ix_so_queue` | workspaceId:1, status:1, warehouse.warehouseId:1, shipDate:1, _id:1 |
| sales_orders `ix_so_customer` | workspaceId:1, customer.partyId:1, shipDate:1, _id:1 |
| sales_orders `ix_so_product` | workspaceId:1, lines.product.productId:1, status:1, _id:1 |
| shipments `ix_shipments_customer_time` | workspaceId:1, customer.partyId:1, postedAt:-1, _id:-1 |
| shipments `ix_shipments_warehouse_time` | workspaceId:1, warehouse.warehouseId:1, postedAt:-1, _id:-1 |
| transfers `ix_transfers_state_time` | workspaceId:1, status:1, createdAt:-1, _id:-1 |
| transfers `ix_transfers_source` | workspaceId:1, sourceWarehouse.warehouseId:1, status:1, createdAt:-1, _id:-1 |
| transfers `ix_transfers_destination` | workspaceId:1, destinationWarehouse.warehouseId:1, status:1, createdAt:-1, _id:-1 |
| transfers `ix_transfers_product` | workspaceId:1, lines.product.productId:1, status:1, createdAt:-1, _id:-1 |
| stock_counts `ix_counts_bin_state` | workspaceId:1, bin.binId:1, status:1, createdAt:-1, _id:-1 |
| stock_counts `ix_counts_product` | workspaceId:1, lines.product.productId:1, status:1, createdAt:-1, _id:-1 |
| stock_movements `ix_movements_time` | workspaceId:1, postedAt:-1, _id:-1 |
| stock_movements `ix_movements_product_time` | workspaceId:1, product.productId:1, postedAt:-1, _id:-1 |
| stock_movements `ix_movements_warehouse_time` | workspaceId:1, warehouse.warehouseId:1, postedAt:-1, _id:-1 |
| stock_movements `ix_movements_bin_time` | workspaceId:1, bin.binId:1, postedAt:-1, _id:-1 |
| stock_movements `ix_movements_type_time` | workspaceId:1, type:1, postedAt:-1, _id:-1 |
| sales_order_events `ix_sales_events_timeline` | workspaceId:1, salesOrderId:1, createdAt:1, _id:1 |
| posting_operations `ix_operations_source` | workspaceId:1, source.type:1, source.id:1, acceptedAt:-1, _id:-1 |

Compound indexes above contain at most one array path; no parallel-array compound key is selected. Archive/dependency queries may need canonical related lookups, not a giant index over every nested allocation. Arbitrary substring search, computed low-stock predicates, cross-master/known-zero joins and arbitrary numeric sorts are not magically index-only. Documents30/34 must qualify the actual representative dataset/query plans/deadlines and add a justified owning migration if required; no Atlas Search service or unmeasured unlimited scan is implied.

## 16. Exact validation obligations and enforcement layers

Application collections use Mongoose strict schemas with `strict:'throw'`, explicit collections, specified revision fields, no implicit extra subdocument fields, and no automatic index building. Database collections use `validationLevel:'strict'`, `validationAction:'error'`, `$jsonSchema` required keys/BSON types/enums/bounds/array lengths and `additionalProperties:false` at every application object. The exact property set is the envelope plus that model's listed fields; nullable T uses the declared type or null. Session adapter shape is qualified separately and not forced through application schemas. [MongoDB JSON Schema](https://www.mongodb.com/docs/manual/core/schema-validation/specify-json-schema/).

Use complementary `$expr` validators for same-document arithmetic/set/cardinality/parent conditions below. Generate those declarations from these finite contracts during implementation; this file is normative about the conditions, not a claim that migrations already exist. Type-guard expressions so malformed values reject cleanly; exact long literals/bounds remain long in validation metadata. BSON document size is capped by application preflight at 1,048,576 encoded bytes per application record, independent of request-body limits and the server's larger BSON ceiling. Oversize rejects the whole command; compatible body/runtime limits belong30/35.

| Scope | Required database/application same-document conditions |
| --- | --- |
| All application records | Required types/keys/version 1; no unknown fields, invalid Unicode, out-of-bound quantities/revisions or wrong enum. Search-key equality and Gregorian/timezone validation also run before persistence. |
| Masters | status/archived null equivalence; code/name/unit/optional-null rules; product Currency pairing and monotonic use policy through service transition. |
| Contacts | address length<=10, addressId/labelKey uniqueness, primary/default null or member of same book, no customer-only field on supplier. |
| Balances | reserved<=onHand, positive revision/control bounds, no available field; firstUse null or valid action/accepted provenance. |
| PO/SO | Distinct lineId/productId; exact checked line amount and bounded aggregate order amount; PO progress/state matrix; SO shipping/complete allocation/state/stamp matrix. |
| Receipt/shipment | Unique source lines/placement or allocation IDs, no duplicate bin per line, total allocation bounds, exact positive line-placement sums; posted/time/actor agreement. |
| Transfer | distinct source/destination IDs, correct within-document bin parents, line/product/leg identity uniqueness, source/destination sums/lengths/stamp/state rules. |
| Counts | unique product/line identities; fixed snapshot balance identity, reserved<=H in each snapshot; counted/variance null equivalence or exact difference; generation/review/state/post/reason rules. |
| Movements | nonzero sign consistent with type/leg, source family consistency, matching affected bin parent, counterpart only for transfer, required opening/count reason. |
| Operations/events | action/source/result enum consistency, bounded unique result IDs, opening discriminator/self-source rules, sales event/effect/acknowledgement schema. |

Array uniqueness uses explicit mapped identity sets/cardinality, not `uniqueItems:true` on whole objects as a substitute for unique IDs. Cross-document equality/workspace/family/parent/reference existence, snapshot eligibility, current plan/stock/freshness, sum-of-reservations/movements reconciliation, one-time state transitions and monotonic history cannot be proven by a document schema. Owning services must validate them under the shared controls/transactions, with31's conditional writes and34's real replica-set races.

Mongoose `unique` creates an index intention, not a substitute for its actual installed constraint; update validators have operator limitations including `$inc`. Explicit prevalidation, guarded checked increments/decrements and database conditions remain required even when `runValidators` is used. Do not globally enable arbitrary casting of strings/booleans to BigInt or fall back to unchecked save after a conflict. [Mongoose validation limitations](https://mongoosejs.com/docs/validation.html).

Immutable-history enforcement requires restricted repository methods and reviewed operational privileges; schema validation does not compare every old/new record or make data tamper-proof against administrators. Zero rows, accepted keys and frozen embedded source facts are not deleted to fix a failed constraint. No bypassDocumentValidation option in ordinary application/seed posting paths.

## 17. Read projections, privacy, migration and recovery

Canonical persisted fields are not DTO permission. Private queries select safe fields; demo independently maps positive allowlists under 13/25 and the routes in 28. Exclude hashes, session data, controls, raw operation keys/digests/payloads, private actor/user IDs and unapproved contacts/addresses from public responses/assets. Sample names, contact alias, non-deliverable address presentation and synthetic tracking are projections, not justification to dump snapshots/populated records.

Current inventory derives available and absent-row known-zero representations without inserting documents. Low stock evaluates active product/warehouse availability<=threshold before bin presentation narrowing; incoming is eligible PO remaining only; transit derives accepted transfer state and counts each unresolved contribution once at workspace scope. Do not persist read-only report row keys, observation metadata or warehouse totals into canonical balances. One bounded report/dashboard snapshot and independent later page/export observations follow23; no read holds a database transaction for browser download.

schemaVersion is structural version 1, independent of revisions/seed version. Future schema/index changes require a reviewed migration with target/version checks, preflight duplicate/shape detection, compatible readers/writers and rollback/forward-recovery under 35/36. Do not use automatic destructive `syncIndexes`, delete duplicates, rewrite posted amounts, reset revisions, free archived codes or discard accepted keys to make a migration pass. A migration journal, if later needed, is tooling-owned and must be specified before use; none is added here.

Normal seed reruns use stable seed/operation identities and domain stock invariants; preserve user edits/owner credentials/private state. New demo/source setup does not create a login-capable sample owner. Backups/restores include mutually coherent source/balance/reservation/movement/event/operation evidence; restore sessions are handled under 36 before reopening writes. Reconcile H=sum physical contributions, R=sum active matching reservations, PO progress, transfer conservation, count generations/floors, source effect uniqueness and currency/plan/archive controls. Diagnose inconsistencies; no direct balance rebuild or deletion masquerades as an ordinary repair.

## 18. Qualification, traceability and handoff

The planned [P00-S02 domain/data/API baseline sprint](Implementation/Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md) and [P01-S02 replica-set/test infrastructure sprint](Implementation/Phase_01_Foundation_and_Tooling/P01-S02_Database_Replica_Set_and_Test_Infrastructure.md) establish dependent contracts/harnesses. Domain sprints implement their canonical owners. These are future execution links, not created tasks, applied migrations or completion evidence.

| Existing coverage | Required independent assertions |
| --- | --- |
| BR-001 through BR-007; AS-001, AS-002, AS-015 | Exact Long/minor arithmetic/type/range/blank0, PO progress/receipt bounds, currency lock/data guard and immutable snapshots. |
| BR-009 through BR-012; AS-003, AS-004, AS-006 | Full reservation plans, last-unit races, pick acknowledgements, matching shipment/return cancellation and no partial/double physical effects. |
| BR-013 through BR-017; AS-007, AS-008 | Two-leg transfer conservation, full intake, durable first-row/count identities, reserved/away-and-back freshness, floor and zero-variance real writes. |
| BR-018 through BR-025; AS-005, AS-009, AS-010 | Immutable source/movement/event/accepted evidence, canonical scoped identity, duplicate effects/keys, archive/use controls and safe private/demo projection. |
| BR-026, BR-027; AS-011, AS-012 | Real workspace plan/usage/unfinished conflict writes, exact-one downgrade, current canonical counts, retained accepted-result/history access. |
| NFR-003, NFR-010; AS-013 | Authorized report rows/totals/filters/new observations and eligible CSV; no cross-workspace joins, inferred zeros or transit duplication. |
| FR-ACC-001, FR-SED-001, FR-SED-002; AS-014, AS-016 | Owner uniqueness/session version/deadline, adapter shape/TTL, safe provision/seed reruns and no duplicate stock/private credential reset. |
| NFR-005, NFR-012, NFR-015 through NFR-018; AS-018 | Installed named validators/indexes, actual replica-set failure/race/restart/query-plan/restore evidence and real task/check mapping. |

Test every declared scalar boundary, BSON type mismatch, missing/extra/null field, duplicate embedded identity, same-name valid contact, wrong-parent/foreign reference and state/provenance combination. Exercise concurrent SKU/balance/owner/key/shipment creation, receipt versus closure, ship versus cancel, currency/unit/archive/plan predicates and stock/count conflicts on a real isolated replica set. Fault injection must leave no partial source/quantity/audit/key state. Same-key accepted replay/new-key terminal denial must survive restart and legal downgrade; contradictory payload reuse stays conflict.

Inspect actual indexes/options/validator metadata and explain plans for the representative28 filter matrix, including fallback searches/computed/known-zero joins. Verify BigInt hydration/lean/aggregation/conditional update/JSON/CSV conversion independently and inspect raw stored BSON types, not only a UI number. Test largest bounded arrays/BSON bytes, all-null optional shapes, count initial/final generations, original source linkage for opening and session expiration before delayed TTL deletion. Safe restore/reconciliation evidence remains separate from a successful connection or unit mock.

| Existing question | Fixed here | Remaining owning work |
| --- | --- | --- |
| Q-001, Q-005 | Allocation/reservation identities, durable balance controls/revisions, count original/current snapshots/generation/review and one-time post. | Exact preview/action DTOs and genuine conditional/transaction/recount algorithms in 30/31, qualified in 34. |
| Q-002, Q-003 | Canonical stock/source/read identity, normalized searchable fields, exact initial indexes, no persisted duplicate totals and explicit numeric/BSON bounds. | Exact query/DTO/observation/serialization/error schemas in 30 and measured dataset/deadline/query plans in 34/35. |
| Q-004 | Long minor units, selected currency/country metadata, Gregorian date-only and explicit timezone, currency lock/source provenance. | Exact input/display/API conversion and controlled currency/first-posting protocol in 30/31. |
| Q-006 | Literal stored enums/references/action-key scope, accepted-only bounded results, typed opening source and source/effect/event uniqueness. | Canonical intent digest/order, result/no-effect/lookup/replay/marker classification and transaction retries in 30/31. |
| Q-007 through Q-009 | No public CSV via existing policy; archive/plan/unfinished fields, monotonic controls, canonical usage and retained history. | Exact safe public/blocker DTOs, action admission and operator recovery procedures in 30/31/36. |
| Q-010 through Q-012 | Explicit types/array/document caps, seed identity and owner/session adapter storage with real verification obligations. | Actual host/driver/browser/resource/seed/migration/backup commands and evidence in 30-37. |

Carry these contracts into later API/transaction/seed/implementation records when requested. Exact executable migrations and protocols remain required before affected code is qualified. This step authors only this file; the index, prior specifications, source/configuration, databases and implementation records remain unchanged.

# 30 - API Contract Specification

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date and HTTP-source review: 2026-12-03 (Asia/Calcutta)  
> Location: `Documents/30_API_Contract_Spec.md`  
> Status: authored v1 API contract; no endpoints, shared schemas, generated OpenAPI, application code or runtime checks implemented.

## 1. Purpose, authority and contract notation

Define the exact HTTP surface, request/response types, access/precondition rules, errors, limits, observations and recovery semantics implementing [06_API_Design.md](06_API_Design.md) and [29_Data_Model_Spec.md](29_Data_Model_Spec.md). Use the [proposal](../Stockroom_ERP_Project_Proposal.md), [repository rules](../AGENTS.md), [requirements](02_Features_and_Requirements.md), [acceptance criteria](10_User_Journeys_and_Acceptance_Criteria.md), [index](README.md), [stack](03_Tech_Stack.md), [source layout](04_Project_Structure.md) and [database architecture](05_Database_Design.md).

Domain behavior remains owned by documents [12](12_Authentication_Workspace_and_Profile_Spec.md), [13](13_Security_Privacy_and_Workspace_Isolation.md), [14](14_Product_Catalog_Spec.md), [15](15_Suppliers_and_Customers_Spec.md), [16](16_Warehouses_and_Bins_Spec.md), [17](17_Inventory_Balances_Movements_and_Audit_Spec.md), [18](18_Purchase_Orders_and_Partial_Receiving_Spec.md), [19](19_Sales_Orders_and_Reservations_Spec.md), [20](20_Picking_and_Shipment_Confirmation_Spec.md), [21](21_Inter_Warehouse_Transfers_Spec.md), [22](22_Stock_Counts_and_Adjustments_Spec.md), [23](23_Dashboard_Reports_and_CSV_Export_Spec.md), [24](24_Subscription_Plans_and_Simulated_Billing_Spec.md) and [25](25_Public_Landing_Page_and_Read_Only_Demo_Spec.md). Preserve the [state/recovery architecture](07_State_Management_Architecture.md), [tokens](26_Design_Tokens.md), [components](27_Shared_Component_Spec.md) and [browser routes](28_Web_Routes_Screens_and_Form_Behavior.md). Browser paths do not become API aliases.

[31_Inventory_Transactions_Concurrency_and_Idempotency.md](31_Inventory_Transactions_Concurrency_and_Idempotency.md) supplies executable transaction/conditional-write/commit-uncertainty algorithms. [32](32_Seed_Data_and_Demo_Dataset_Spec.md), [34](34_Testing_Strategy_and_Test_Data.md), [35](35_Deployment_and_Environment_Standards.md), [36](36_Monitoring_Backup_and_Recovery.md) and [37](37_Requirements_Traceability_Matrix.md) supply fixtures, qualification, deployment/recovery and evidence. Their absence is not permission to invent alternate schemas or declare implementation complete.

All paths below are relative to **`/api/v1`**. Object syntax is a normative schema description, not executable TypeScript: fields are required unless marked `optional`; `T|null` explicitly permits null; arrays have stated bounds; `A & B` is the union of those exact property sets; a named union accepts only its declared variants. All input objects are strict/closed, recursively. Response objects are also finite projections, never raw Mongoose serialization. Unannotated DTO scalar names inherit their matching 29 field's type after section 2.1 conversion; status is the exact enum for that resource, and every array bound still applies. This request creates only this file.

## 2. Selected transport and representation decisions

| Decision | Selected v1 rule |
| --- | --- |
| D30-01 | One same-origin session-authenticated JSON API. No JWT/public signup, client-selected workspace or implicit owner proxy. |
| D30-02 | IDs are lowercase 24-hex strings. Revisions are canonical positive decimal strings. Request quantities/minor amounts use canonical decimal strings; response quantities/amounts use checked safe JSON integers. |
| D30-03 | Every protected POST/PATCH, including body-based lookup/export, requires current session-bound CSRF and exact-origin policy. Demo reads require no owner token; recognized demo mutations/CSV deny. |
| D30-04 | Mutable edits/commands carry the relevant body expectedRevision. No ETag/If-Match concurrency mechanism; no automatic rebase/resubmission. |
| D30-05 | Durable commands use Idempotency-Key and return recorded AcceptedOperation. Match accepted identity before new-command plan/state/revision rejection under current read authorization. |
| D30-06 | Lookup accepts keys in a protected POST body, never URL. Accepted evidence is definitive; missing evidence is unresolved, never an inferred terminal no-effect proof. |
| D30-07 | Preserve array-valued list data, 1-based/default 25/max 100 pagination, bounded coherent response observations and explicit matching totals. |
| D30-08 | Source Draft replacement and explicit retain/select snapshot inputs preserve historical facts. New embedded IDs are server-assigned using request-local correlation keys where necessary. |
| D30-09 | Problem Details carry stable code, safe typed context and per-attempt outcome classification. Later rejection/auth failure does not settle an earlier unknown intent. |
| D30-10 | Private Pro CSV is synchronous/current-matching/bounded; demo CSV unavailable. Final pre-header eligibility remains the export checkpoint from 23/24. |
| D30-11 | No public opening/seed/reset, generic stock/status patch, archive delete, shipment Draft, claim/job API or private operation lookup through demo. |
| D30-12 | Concrete resource/admission/retry bounds below require actual host/replica-set/browser qualification; they are policy ceilings, not measured throughput claims. |

### 2.1 Scalar wire types

| Name | Exact JSON representation / validation |
| --- | --- |
| `Id` | String matching `^[0-9a-f]{24}$`; no populated-object, numeric, uppercase or display-code coercion |
| `Rev` | String matching `^[1-9][0-9]{0,15}$`, integer value <=9,007,199,254,740,991; opaque to clients |
| `InQty` / `InPositiveQty` | String matching `^(0\|[1-9][0-9]*)$`, value 0..1,000,000,000 /1..1,000,000,000 |
| `InMinor` | Same canonical unsigned decimal-string grammar, value 0..9,000,000,000,000 |
| `Qty`, `Minor`, `Delta`, `Aggregate`, `Count` | Safe JSON integer number within 29's corresponding bound; Delta is signed, movement Delta nonzero; Count 0..9,007,199,254,740,991 |
| `Key`, `RowKey` | Lowercase UUIDv4 string: `^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$`; RowKey is UI correlation, not operation identity |
| `Instant` | Canonical UTC string `YYYY-MM-DDTHH:mm:ss.SSSZ`, valid date/time; no client backdated business time input |
| `Day` | Valid `YYYY-MM-DD`, inclusive 1900-01-01..9999-12-31 under 29; not a timestamp |
| `Currency` | Exact `{code,minorUnit}` pair from 29; minorUnit is JSON integer 0 or 2, not a client precision override |
| `Text(n)`, `Code` | Owning normalized Unicode/code rules and limits from 12/14-16/29; unknown/null/blank handling is field-specific |

`CountryCode` is 29's ten-code allowlist. `Email` is the supported ASCII subset: one local part of 1-64 characters, dot-separated nonempty atoms of letters/digits or `!#$%&'*+-/=?^_` plus backtick/braces/vertical-bar/tilde, followed by @ and at least two DNS-style labels of 1-63 ASCII letters/digits/hyphens, no leading/trailing label hyphen, total<=254. No quoted local part, comment, IP-literal domain or direct Unicode address. Trim outer whitespace; contact email preserves local spelling/lowercases domain, LoginEmail lowercases the complete validated address under 12. `Phone` is outer-trimmed/NFC plain text 3-40 code points, contains at least one ASCII digit and no control/line-break characters; punctuation/extensions are display text, not a numeric/country parser.

Numeric input strings avoid blank/float/exponent coercion: `"0"` is a value, `""`, `"01"`, `"1e3"`, JSON number 3 and boolean true are not InQty. Form adapters convert deliberate whole/major-unit input exactly under the configured currency before submission; no binary-float rounding. Repositories use bigint/Long; output converts only after bound/safe-integer checks. Revisions remain strings on both sides, including balance snapshots/generations. No raw BSON/BigInt JSON or Extended JSON wrappers.

Persisted lifecycle enums are the response enums from 29: PO partiallyReceived and transfer inTransit use camelCase. Browser document 28 maps partially-received/in-transit filters to those API values, and maps movement UI slugs to opening/purchaseReceipt/salesShipment/transferDispatch/transferReceipt/countAdjustment. SortKey is the finite kebab-case sort enum selected by the report/query row in section 5; no arbitrary field/path is accepted. This is deliberate adapter mapping, not multiple business states.

### 2.2 HTTP rules and bounds

Accept request JSON only as `application/json` with UTF-8/absent charset; no multipart, form encoding, JSONP or compressed request bodies. JSON limit 262,144 UTF-8 bytes, maximum object/array nesting depth 12, maximum encoded request target 4,096 bytes, maximum 32 query entries including repetitions. Unsupported content encoding/media returns 415; oversized body 413; oversized target 414; malformed JSON 400; invalid shape/ranges/depth/query count 422. GET/HEAD bodies are forbidden with 422 INPUT_INVALID. Reject duplicate singleton query/security-header values and unsupported query fields; no dotted Mongo paths/operators/raw regex. Standard unrelated HTTP headers are not authority.

Successful JSON is `application/json; charset=utf-8`; errors are `application/problem+json`. All API responses/errors use `Cache-Control: no-store`, correct nosniff/security headers and server-generated UUIDv4 `X-Request-ID`; an incoming correlation value is not reused as trusted identity. Match requestId in envelope/problem/logs. No login redirects, HTML API fallback, response ETags, public business caching or permissive credential CORS.

JSON representation limit is 2,097,152 encoded bytes, with list rows projected as summaries and related histories paginated. Encode/validate before success output; oversized unexpected response yields 503 RESPONSE_LIMIT, not truncated success. The document 29 application BSON-record limit remains 1,048,576 bytes and is a distinct command constraint. Edge/header/connection parser limits and pre-application error normalization are 35's actual deployment work; no promise that an upstream rejection can carry an application-generated request ID.

| Access/admission | Selected initial single-process bound |
| --- | --- |
| Login | 12's 5 attempts per normalized-email/IP per 15min, plus 30 per IP per 15min; count success/failure, no account-existence disclosure |
| CSRF bootstrap | 12's 60 per IP per minute, before session allocation |
| General public/demo API | 120 requests per normalized IP per minute, including denied attempts; static assets separate |
| General private API | 300 per authenticated workspace per minute; unauthenticated private probes share public IP admission |
| Private business writes | 60 per workspace per minute, in addition to general limit; excludes auth/bootstrap and read-only POST lookup/export |
| Dashboard/report/confirmation-preview reads | 30 per private workspace or demo IP per minute, in addition to general limit |
| CSV | 3 preparation attempts per private workspace per minute, plus one preparing export per workspace and per API process under 23 |

Fixed windows return 429 RATE_LIMITED with integer-seconds `Retry-After` equal to remaining window, at least 1. Export permit contention returns 429 EXPORT_BUSY with Retry-After 1. Limit active counter keys to 8,192 per process with expiry cleanup; if new admission cannot be tracked safely, return 503 ADMISSION_CAPACITY instead of evicting active counters to bypass limits. Use the selected limiter's IPv6-safe normalization and verified proxy topology under 12/35. Restart/local-process limitations are explicit; no Redis/shared limiter is added, and multiple API instances require a reviewed coordinated policy before deployment.

Ordinary read database deadline 5s; body-based operation lookup deadline 2s; mutation response budget 15s after validated admission. Deadline/connection expiry after possible dispatch is unknown, not rollback proof;31 controls transaction/commit retry within the budget. CSV read/preparation limits are 5s/10s under 23 and release DB resources before delivery. Client fetch budgets: ordinary read 8s, lookup 5s, mutation 20s, complete export 60s; aborting never cancels a commit. Host/proxy settings must support or explicitly reconcile these selected bounds in 35/34.

## 3. Session, security and common envelopes

Access codes in endpoint tables: `A`=anonymous security bootstrap/login; `P`=current active configured private owner/workspace; `P+`=P plus current Pro for a genuinely new action; `D`=fixed validated sample read. `W`=protected POST/PATCH requiring CSRF/origin; `K(action)`=W plus Idempotency-Key and durable accepted-operation classification. P endpoints are not public when a guessed ID exists; unsupported/disabled identity remains 12's generic 401 family.

Protected requests verify exact configured Origin, or Referer origin only when Origin is absent; null/malformed/different Origin cannot be rescued. If Sec-Fetch-Site is present require same-origin; absent uses verified origin fallback plus CSRF. Bootstrap additionally enforces 13's same-origin API-fetch mode/destination rules and 60/min admission. Tokens are exactly 43 base64url characters from 29, in `X-CSRF-Token` only, compared against persisted security state. Regeneration rotates token, normal reads/plan changes do not. No owner CSRF bootstrap for normal demo reads.

Production cookie/session policy remains 12/29: HttpOnly Secure SameSite=Lax host cookie,10min anonymous/8h absolute authenticated, no rolling activity extension, current authVersion/eligibility checked before access, durable session save/destroy before success. Missing/invalid session 401; unreadable authoritative session/service 503. Browsing demo never elevates or destroys a private session.

`Success<T,Q,S>` is exactly `{data:T,meta:Meta<Q,S>}`. For a collection, T is an array, never an object pretending a page is a whole dataset. Meta is `{requestId:Key,applied:Q,page:Page|null,observation:Observation|null,replayed:boolean|null,changed:boolean|null,assignments:Assignment[],summary:S|null}`. Detail/action Q is `{}`. `Assignment={clientKey:RowKey,id:Id}`, at most 300, only for newly saved non-keyed embedded rows; otherwise[]. No assignments/raw payload are persisted in operation records.

`Page={number:Count,size:Count,totalRows:Count,totalPages:Count,hasNext:boolean,hasPrevious:boolean}`; size 1..100, number>=1, totalPages=ceil(totalRows/size), zero when totalRows 0. Beyond-range page returns data[] and truthful counts; use checked arithmetic and avoid a huge skip when already beyond total. `Observation={observedAt:Instant,timezone:Text(100),scope:'response'}` labels one bounded response read, not an exact commit watermark or reusable snapshot token. Composite rows/totals/required summaries use one primary snapshot under 17/23; unrelated later requests have new observations.

Create returns 201 with API `Location` of its new scoped resource. PATCH/ordinary command 200; empty-body 204 is selected only for logout. K commands return 200, except first accepted receipt/shipment creation 201 with Location; accepted replay 200 with the same recorded data and applicable Location. Set `Idempotency-Replayed: false|true` only on successful K responses and meta.replayed accordingly. Meta.changed applies only unkeyed saves/archive/plan/no-op, otherwise null. Request IDs/timing can differ across replay; accepted result identity does not.

HEAD is supported for ordinary JSON GET reads with identical status/representation headers and no body. **No HEAD on `/auth/csrf`**; explicitly prevent automatic framework fallback from allocating anonymous state through it. OPTIONS on recognized private/public API paths returns 204 with finite Allow, no CORS credential grant/business access/session allocation. Unsupported methods 405 with Allow; unknown routes 404. Demo recognized mutation/export denial in section 15 takes precedence over exposing a private action's supported methods. [HTTP method/status semantics](https://www.rfc-editor.org/rfc/rfc9110.html).

## 4. Common DTO projections

The following definitions are closed field sets. `Core={id:Id,createdAt:Instant,updatedAt:Instant,revision:Rev}`. `Actor={kind:'owner'|'operator'|'seed',displayName:Text(120)}` contains no userId. `Stamp={operationId:Id,at:Instant,actor:Actor}`; `Archived={at:Instant,actor:Actor}|null`. `ProductLabel={productId,sku,name,unit}`, `WarehouseLabel={warehouseId,code,name}`, `BinLabel={binId,warehouseId,code,name:null|Text(120)}` and `SourceRef={type,id,reference}` use 29's IDs/labels/enums. Search keys, schema/seed/internal control fields are never DTOs.

| DTO | Exact private fields beyond named common type |
| --- | --- |
| `Product` | Core + sku,name,category:null\|Text(80),unit,lowStockThreshold:Qty,defaultPurchaseCostMinor:Minor,defaultSalesPriceMinor:Minor,currency:Currency,unitLocked:boolean,status,archived:Archived |
| `Address` | 29 AddressEntry projected without labelKey, IDs as Id and optional text as explicit null; no other fields |
| `Contact` | Core + businessName,contactName:null\|Text(120),email:null\|Text(254),phone:null\|Text(40),addresses:Address[0..10],primaryAddressId:Id\|null,status,archived; customers additionally defaultShippingAddressId:Id\|null |
| `ContactRow` | Core + businessName,contactName,email,phone,status,addressCount:Count,primaryAddressLabel:Text(60)\|null; no address book; customer adds defaultShippingAddressLabel:null\|Text(60) |
| `Warehouse` | Core + code,name,description:null\|Text(500),status,archived |
| `Bin` | Core + warehouseId,code,name:null\|Text(120),description:null\|Text(500),status,archived |
| `PartySnapshot` | 29 party snapshot without partyRevision; partyId,businessName,contactName,email,phone with its null rules |
| `AddressSnapshot` | 29 snapshot without partyRevision, using Address's permitted fields plus partyId; immutable copied values |
| `ProductSnapshot` | ProductLabel only; private source selection freshness is conveyed by source revision/explicit selection inputs, not hidden search keys |
| `ActionSource` | Core + reference,status; additional exact source fields below |
| `ImmutableCore` | id:Id,createdAt:Instant,createdBy:Actor |

PO is ActionSource + supplier:PartySnapshot,supplierAddress:AddressSnapshot|null,warehouse:WarehouseLabel,expectedDate:Day,currency,lines:[{lineId,product:ProductSnapshot,ordered:Qty,unitCostMinor:Minor,lineAmountMinor:Minor,received:Qty,closedRemainder:Qty,openReceivable:Qty}]1..100,issued:Stamp|null,cancelled:Stamp|null,closure:{action:Stamp,reason:Text(500)}|null,totalAmountMinor:Minor. Source status-sensitive openReceivable follows 18/29; no immutable snapshot is joined from today's default.

SO is ActionSource + customer:PartySnapshot,shippingAddress:AddressSnapshot|null,warehouse:WarehouseLabel,shipDate:Day,currency,lines:[{lineId,product:ProductSnapshot,quantity:Qty,unitPriceMinor:Minor,lineAmountMinor:Minor}]1..100,allocations:[{allocationId,salesOrderLineId,productId,bin:BinLabel,balanceId,reservationId,quantity:Qty}]0..200,confirmed:Stamp|null,picked:Stamp|null,shipped:Stamp|null,shipmentId:Id|null,cancellation:{action:Stamp,returns:Ack[]}|null,totalAmountMinor:Minor. Ack={allocationId:Id,quantity:Qty}. No embedded unbounded event/shipment history.

Receipt is ImmutableCore + reference,operationId,purchaseOrderId,purchaseOrderReference,supplier:PartySnapshot,warehouse:WarehouseLabel,currency,postedAt:Instant,lines:[{lineId,purchaseOrderLineId,product:ProductSnapshot,unitCostMinor:Minor,received:Qty,placements:[{placementId,bin:BinLabel,balanceId,quantity:Qty}]}] with 29's 100/200 bounds. Shipment is ImmutableCore + reference,operationId,salesOrderId,salesOrderReference,customer:PartySnapshot,shippingAddress:AddressSnapshot,warehouse:WarehouseLabel,currency,trackingReference:Text(120)|null,postedAt,lines:[{lineId,salesOrderLineId,product:ProductSnapshot,quantity:Qty,unitPriceMinor:Minor,allocations:[{allocationId,reservationId,bin:BinLabel,balanceId,quantity:Qty}]}], with 29's bounds. Their accepted facts are read-only.

Transfer is ActionSource + sourceWarehouse:WarehouseLabel,destinationWarehouse:WarehouseLabel,lines:[{lineId,product:ProductSnapshot,quantity:Qty,sourceAllocations:[{allocationId,bin:BinLabel,quantity:Qty,balanceId:Id|null}],destinationPlacements:[{placementId,bin:BinLabel,balanceId,quantity:Qty}],transit:Qty}],dispatch:Stamp|null,receipt:Stamp|null,cancellation:Stamp|null. Arrays obey 29; derived transit is quantity only inTransit, never available/incoming stock.

StockCount is ActionSource + warehouse:WarehouseLabel,bin:BinLabel,initialCapturedAt:Instant,capturedAt:Instant,snapshotGeneration:Rev,lines:[{lineId,product:ProductSnapshot,initialSnapshot:BalanceSnapshot,snapshot:BalanceSnapshot,counted:Qty|null,variance:Delta|null}],reason:Text(500)|null,review:{at,actor:Actor,reviewedRevision:Rev,generation:Rev}|null,posted:Stamp|null,cancelled:{at,actor:Actor}|null,eligibility:CountEligibility|null; null for Posted/Cancelled history. BalanceSnapshot={balanceId:Id,revision:Rev,onHand:Qty,reserved:Qty}; CountEligibility={fresh:boolean,complete:boolean,postable:boolean,staleLineIds:Id[0..100],floorLineIds:Id[0..100]}. It is an observation, not a stock lock; failed eligibility read fails the response rather than fabricating true/zero.

Movement is ImmutableCore + operationId,source:SourceRef,sourceLineId,contributionId,leg,type,product:ProductSnapshot,warehouse:WarehouseLabel,bin:BinLabel,balanceId,quantityDelta:Delta,reason:Text(500)|null,counterpartWarehouse:WarehouseLabel|null,postedAt:Instant. Event is ImmutableCore + salesOrderId,sourceRevision:Rev,eventType,operationId:Id|null,reservationEffect,allocations:[{allocationId,reservationId,salesOrderLineId,productId,binId,quantity:Qty}]0..200,acknowledgements:Ack[0..200],shipmentId:Id|null. All enums map exactly to 29.

Source list rows intentionally omit full line/placement/address arrays: `SourceRow=Core+reference,status,party:{partyId,businessName}|null,warehouse:WarehouseLabel|null,date:Day|null,lineCount:Count,totalAmountMinor:Minor|null,currency:Currency|null`. PO/SO rows fill the applicable party/warehouse/planned date/amount. `POListRow=SourceRow+{openLineCount:Count,fullyReceivedLineCount:Count,closedLineCount:Count}` shows line-progress counts without adding unlike product units; per-line quantities are in PO detail. `TransferRow=Core+reference,status,sourceWarehouse,destinationWarehouse,lineCount`; `CountRow=Core+reference,status,warehouse,bin,lineCount`. `PostedRow=ImmutableCore+{reference,source:SourceRef,party:{partyId,businessName},warehouse:WarehouseLabel,postedAt:Instant}` for receipt history; `PostedShipmentRow=PostedRow+{trackingReference:Text(120)|null}`. Movement lists use Movement. These are the only row fields; full details are separate reads.

## 5. Exact query schemas, normalization and observations

`L` permits optional page/pageSize canonical positive decimal query strings within safe integer range (size<=100), optional sort/order, default 1/25 and route default sort/order. `order=asc|desc`. `q` is optional trimmed/NFC literal search<=100 code points; normalized empty is omitted. Repeated query fields are forbidden except `status`/`movementType`, each a distinct normalized set within its enum, maximum 6 entries. No comma-list/JSON/operator/bracket-query encoding. Sort/search meanings and stable identity tie-breakers follow 14-23/28; finite keys below are the API keys too.

`W` allows optional warehouseId **or** warehouseScope=active, mutually exclusive. `B` allows optional binId only with matching warehouseId. `R` allows optional productId. `M` allows optional state=active|archived|all, default active. `D` allows optional from/to Day, with from<=to. On event-time endpoints, D means workspace local start/inclusive end converted server-side into `[start,nextLocalDayStart)` UTC; use calendar/timezone arithmetic, not fixed24h. On planned/expected dates D compares stored days inclusively. Unresolvable date conversion, including a maximum end date with no representable next boundary, is 422, never silently changed. No explicit timestamp query variant is introduced.

| Query name / endpoints | Allowed fields beyond L | Default sort/order; other allowed sort |
| --- | --- | --- |
| ProductQuery `/products` | q,M | sku/asc; name |
| ContactQuery `/suppliers`,`/customers` | q,M | name/asc; no other |
| WarehouseQuery `/warehouses` | q,M | code/asc; name |
| BinQuery nested bins | q,M; parent from path | code/asc; name |
| InventoryQuery `/inventory`, current-inventory report | q,M,W,B,R,lowStock=true\|false | sku/asc; name,warehouse,bin,on-hand,reserved,available |
| LowQuery low-stock report | q,W,R; active eligibility fixed | sku/asc; name,warehouse,available,threshold |
| POQuery `/purchase-orders` | q,status(PO),supplierId,productId,W,D(expectedDate) | expected-date/asc; reference |
| ReceivableQuery `/receipts?view=receivable` | q,supplierId,productId,W,D(expectedDate); eligible positive-open states fixed | expected-date/asc; reference |
| ReceiptHistoryQuery `/receipts?view=history` | q,purchaseOrderId,supplierId,warehouseId,D(postedAt) | posted-at/desc only |
| SOQuery `/sales-orders` | q,status(SO),customerId,productId,W,D(shipDate) | ship-date/asc; reference |
| FulfillmentQuery `/shipments` view=to-pick\|ready-to-ship | q,customerId,warehouseId,D(shipDate); fixed Confirmed/Picked respectively | ship-date/asc only |
| ShipmentHistoryQuery `/shipments?view=history` | q,customerId,warehouseId,salesOrderId,D(postedAt) | posted-at/desc only |
| TransferQuery `/transfers` | q,status(transfer),productId,warehouseId (source or destination),sourceWarehouseId,destinationWarehouseId,D(createdAt); warehouseId mutually exclusive with source/destination warehouse filters | created-at/desc only |
| CountQuery `/stock-counts` | q,status(count),warehouseId,B,R,D(createdAt) | created-at/desc only |
| MovementQuery `/movements`, movements report | q,W,B,R,movementType,D(postedAt) | posted-at/desc; asc permitted |
| OutstandingQuery outstanding-purchases report | q,warehouseId,supplierId,R,D(expectedDate); positive eligible PO lines fixed | expected-date/asc; reference,sku,open-quantity |
| EventQuery nested SO events | L only, sort=created-at, order asc\|desc | created-at/asc |
| FloorQuery nested count blockers | L plus optional lineId belonging to this count; sort=reference, order asc\|desc | reference/asc |

Receipts view defaults receivable; shipments defaults to-pick; view is also an allowed optional query field on their respective schemas. A copied incompatible filter for the other view is invalid, not silently dropped by the API. DashboardQuery has only W, defaults warehouseScope=active, no L. Detail, archive-preview, confirmation-preview, pick-list, settings/billing/context/options/operation-id reads have no query. Unknown IDs are scoped 404, contradictory same-workspace parent selectors 422 RELATIONSHIP_INVALID. A single dashboard warehouse must currently be active; invalidated archived selection 409 FILTER_CONTEXT_CHANGED, not fallback to All.

Current inventory M=active includes active product/warehouse/bin rows plus active known-zero combinations. M=archived includes persisted rows with any archived product/location, no derived archive zeros; M=all includes both and eligible active missing rows. Unexpected archived nonzero H/R is 503 DATA_INTEGRITY, not silently hidden. lowStock always tests full active product/warehouse availability before narrowing displayed bins; do not make archived history qualify for active low-stock totals. Supplied unsupported date/bin/archive filters on LowQuery fail 422.

Meta.applied contains the corresponding normalized query with default page/pageSize/sort/order and view where applicable; absent optional filters are omitted, normalized status/type sets are arrays. For D, meta.observation.timezone states interpretation; do not echo a guessed UTC day. A new page/refetch/export is a new observation. No cross-query placeholder cache or implicit whole-dataset snapshot is part of HTTP semantics.

## 6. Input selection, replacement and embedded identity

`Expected={expectedRevision:Rev}`. `ProductSelect={mode:'select',productId:Id,expectedRevision:Rev}`; `ProductRetain={mode:'retain',productId:Id}`. `WarehouseSelect={mode:'select',warehouseId:Id,expectedRevision:Rev}`; `WarehouseRetain={mode:'retain',warehouseId:Id}`. `BinSelect={mode:'select',binId:Id,expectedRevision:Rev}`; `BinRetain={mode:'retain',binId:Id}`. `PartySelect={mode:'select',partyId:Id,expectedRevision:Rev,addressId:Id|null}`; `PartyRetain={mode:'retain',partyId:Id}`.

Create requires select; retain is valid only for the unchanged same parent/source identity already saved in that Draft. Select explicitly snapshots current validated fields at the supplied master revision; retain preserves saved snapshot/address even after permitted label/default/address changes, while current lifecycle/active eligibility is still enforced where required. Changing party/location/product cannot hide a retained old address/bin. Source POST/PATCH never accepts raw product/party/address/warehouse snapshots, actor/time/status/stock fields. Currency is a reviewed context compared inside 29's real control boundary.

`NewOrExisting(field)` is an exact two-field identity union: existing `{field:Id,clientKey:null}` or new `{field:null,clientKey:RowKey}`. New IDs are server-generated; every nonnull clientKey in one request is unique, maximum 300. A supplied existing identity must belong to the current source and same product/bin relationship. Replacement of product/bin uses a new identity; removed IDs cannot be recycled. New parent creates accept only new variants. This applies to lineId, allocationId and addressId where declared below. ClientKey is correlation, not a business/seed/idempotency key.

`AddressInput=NewOrExisting(addressId)+{label:Text(60),recipient:Text(120)|null,line1:Text(160),line2:Text(160)|null,city:Text(100)|null,region:Text(100)|null,postalCode:Text(24)|null,country:CountryCode}`. These complete replacement entries require every scalar key, including permitted nulls. `AddressRef={kind:'existing',addressId:Id}|{kind:'new',clientKey:RowKey}`; primary/default refs can also be null. Resolve a new ref only to a new entry in the same request/book before assigning persisted IDs. Returned meta.assignments maps new row keys; persisted/response Address omits clientKey. Removed selected defaults must explicitly clear/replace under 15, not move to first entry.

PATCH scalar omission means unchanged; explicit null only clears a declared nullable field. Empty string is not null. At least one editable field is required, except the explicit no-op-capable plan command. Book/line arrays are complete replacements when present; no automatic partial success/dropping invalid rows. PO/SO/transfer Draft PATCH is a complete draft replacement plus Expected, specified below. Fresh revision with semantically unchanged editable values returns changed=false without material revision/time advancement; stale revision conflicts even if values currently match. Explicit source transition commands still enforce their declared state, not generic no-op behavior.

## 7. Authentication, profile, workspace and billing endpoints

| Method/path | Access / input | Success / effects |
| --- | --- | --- |
| GET `/auth/csrf` | A;13's bootstrap origin/fetch checks; no query/body | 200 Bootstrap; may establish anonymous security session, no business/account creation |
| POST `/auth/login` | A+W; LoginInput | 200 LoginResult only after regenerated session persists; no idempotency key |
| POST `/auth/logout` | P+W; exact `{}` | 204 after current-session destruction; no body; session outage is not success |
| GET `/me` | P; no query | 200 Me; missing/expired/ineligible access 401 |
| PATCH `/me` | P+W; ProfilePatch | 200 OwnerProfile; revision-protected name save |
| GET `/workspace` | P | 200 WorkspaceSettings with currency eligibility/blockers |
| PATCH `/workspace` | P+W; WorkspacePatch | 200 WorkspaceSettings; one atomic settings save |
| GET `/workspace/options` | P | 200 WorkspaceOptions; finite currency/country metadata and runtime-valid timezone choices |
| GET `/billing` | P | 200 Billing with canonical current usage/blockers |
| POST `/billing/change-plan` | P+W; PlanInput | 200 Billing; changed true/false, no payment or business cleanup |

Bootstrap={csrfToken:Text(43),sessionKind:'anonymous'|'authenticated',expiresAt:Instant}. LoginInput={email:LoginEmail,password:validUnicodeString}; provisioned password rules stay 12, login string is nonempty, <=128 code points and 512 UTF-8 bytes, no trimming/normalization. LoginResult={context:Me,csrfToken:Text(43),expiresAt:Instant}. Existing valid bootstrap token/deadline is reused; login rotates session/token. No credential response/hash, auth-role selector or owner-default email disclosure. After uncertain login/logout inspect current access; never automatically replay a business command.

OwnerProfile={id,name,email,role:'owner',status:'active',membershipStatus:'active',revision:Rev}. WorkspaceContext={id,name,timezone,currency,plan,subscriptionMode:'simulated',status:'active',revision:Rev,planRevision:Rev,currencyLocked:boolean}. Me={mode:'private',owner:OwnerProfile,workspace:WorkspaceContext,sessionExpiresAt:Instant}. ProfilePatch=Expected+{name:Text(120)}. WorkspacePatch=Expected plus one or more of name:Text(120),timezone:Text(100),currency:Currency, all nonnull. PlanInput={plan:'starter'|'pro',expectedRevision:Rev}, using planRevision rather than settings revision.

WorkspaceSettings=WorkspaceContext+{currencyEligibility:{editable:boolean,lock:{source:SourceRef,at:Instant,actor:Actor}|null,blockers:BlockerGroup[]}}. WorkspaceOptions={currencies:Currency[9],countries:CountryCode[10],timezones:Text(100)[1..1024]}; catalog values are 29's exact pairs/codes, timezone list is a sorted unique server-runtime list including UTC and the currently configured valid timezone. Server validates any submitted timezone against its supported runtime contract; no sample-city inference or required timezone-name change.

Billing={plan,subscriptionMode:'simulated',planRevision:Rev,lastPlanChange:{from,to,at,actor:Actor,planRevision:Rev}|null,ownerSeats:1,activeWarehouses:Count,warehouseLimit:1|3,unfinishedTransfers:{draft:Count,inTransit:Count,total:Count},catalog:[{plan:'starter',monthlyMinor:0,currency:'USD',ownerSeats:1,warehouseLimit:1,transfers:false,csv:false},{plan:'pro',monthlyMinor:2900,currency:'USD',ownerSeats:1,warehouseLimit:3,transfers:true,csv:true}],downgrade:{state:'notApplicable'|'eligible'|'blocked',blockers:BlockerGroup[]}}. Both plans include ordinary operations/four reports; simulated=true is conveyed by subscriptionMode and no-charge copy, never payment state.

Pro→Starter revalidates exactly one active warehouse/no Draft or In Transit transfers under 29/31. Return every blocker category, zero-active included. Current-target fresh plan is changed=false; stale revision 409. Same-value settings/profile PATCH also no-op only after its current revision/security checks. Currency lock/data guard, master/archive controls and separate profile/workspace/plan save boundaries follow 12/24. No in-app password/email/status/membership editor.

## 8. Master data, locations and archive endpoints

The following is an exact expansion: `F` is each of products, suppliers, customers, warehouses. For each F install GET `/F`, POST `/F`, GET `/F/:id`, PATCH `/F/:id`, GET `/F/:id/archive-preview`, POST `/F/:id/archive`. No other family substitution is valid. Access P, writes W; query/input/output mapping below fixes each expansion. Bin routes are separately listed and parent-scoped.

| Family | GET list query / row / meta.summary | POST create / PATCH / detail |
| --- | --- | --- |
| products | ProductQuery / Product / null | ProductCreate / ProductPatch / Product |
| suppliers | ContactQuery / ContactRow / null | SupplierCreate / SupplierPatch / Contact(supplier) |
| customers | ContactQuery / ContactRow(customer) / null | CustomerCreate / CustomerPatch / Contact(customer) |
| warehouses | WarehouseQuery / Warehouse / `{activeWarehouses:Count,warehouseLimit:1\|3}` across canonical workspace, not filtered page | WarehouseCreate / WarehousePatch / Warehouse |

Create 201+Location, detail/list 200, PATCH 200. Archive-preview 200 ArchivePreview; POST archive takes Expected, returns the same detail DTO 200. Fresh already-archived archive returns changed=false; stale conflicts, no recreate/restore/delete. Preview never reserves eligibility; final archive rechecks all whole-source/stock/commitment/child/unfinished blockers under 16/31. Wrong parent/foreign IDs use safe 404; same-scope blocked archive 409.

| Exact nested bin endpoints | Input/output |
| --- | --- |
| GET `/warehouses/:warehouseId/bins` | BinQuery → Bin[] |
| POST `/warehouses/:warehouseId/bins` | BinCreate →201 Bin, Location nested detail |
| GET `/warehouses/:warehouseId/bins/:binId` | 200 Bin |
| PATCH `/warehouses/:warehouseId/bins/:binId` | BinPatch →200 Bin |
| GET `/warehouses/:warehouseId/bins/:binId/archive-preview` | 200 ArchivePreview |
| POST `/warehouses/:warehouseId/bins/:binId/archive` | Expected →200 Bin |

ProductCreate={sku:Code,name:Text(160),category:Text(80)|null,unit:Text(24),lowStockThreshold:InQty,defaultPurchaseCostMinor:InMinor,defaultSalesPriceMinor:InMinor,currency:Currency}. ProductPatch=Expected plus optional name:Text(160),category:Text(80)|null,unit:Text(24),lowStockThreshold:InQty,defaultPurchaseCostMinor:InMinor,defaultSalesPriceMinor:InMinor; currency is required whenever either default amount is supplied and forbidden otherwise. SKU/status/stock/ownership are forbidden. Unit change respects unitLocked; zero prices still currency-bearing.

SupplierCreate={businessName:Text(160),contactName:Text(120)|null,email:Email|null,phone:Phone|null,addresses:AddressInput[0..10],primaryAddressRef:AddressRef|null}. CustomerCreate adds defaultShippingAddressRef:AddressRef|null. SupplierPatch=Expected plus optional businessName:Text(160),contactName:Text(120)|null,email:Email|null,phone:Phone|null,addresses:AddressInput[0..10],primaryAddressRef:AddressRef|null. CustomerPatch has those same optional fields and optional defaultShippingAddressRef:AddressRef|null. An omitted book is unchanged; a present book is a complete replacement, with [] a deliberate clear. Optional scalar clearing uses explicit null. Supplier/customer IDs are distinct, and duplicate name/email/phone is allowed. All newly created address rows use new identity; input Email/Phone and address/country rules are 15/29 exactly.

WarehouseCreate={code:Code,name:Text(160),description:Text(500)|null}. WarehousePatch=Expected plus optional name/description. BinCreate={code:Code,name:Text(120)|null,description:Text(500)|null}; BinPatch=Expected plus optional name/description. No code/parent edit or client active-count. Empty warehouses consume capacity; bins/archives do not. Create warehouse at cap 403 PLAN_LIMIT without partial row/control changes. No idempotency-key/durable CRUD replay is selected: header on these endpoints is 422 UNEXPECTED_IDEMPOTENCY_KEY, and response loss requires inspection rather than blind duplicate create.

ArchivePreview={eligible:boolean,alreadyArchived:boolean,blockers:BlockerGroup[]}. BlockerGroup={category:BlockerCategory,count:Count,examples:TargetRef[0..25],truncated:boolean}. At most 10 groups with distinct categories and 25 examples total per preview/problem; all applicable categories/counts retained, truncated means count exceeds returned examples. TargetRef={kind:'owner'|'workspace'|'product'|'supplier'|'customer'|'warehouse'|'bin'|'purchaseOrder'|'receipt'|'salesOrder'|'shipment'|'transfer'|'stockCount',id:Id,reference:Text(160),parentId:Id|null}. No arbitrary href; owner/workspace target maps to own settings. Categories are stock,reservations,openPurchaseOrders,openSalesOrders,unfinishedTransfers,openCounts,activeBins,activeWarehouseCount,monetaryProducts,monetaryOrders. The owning action selects only applicable categories under 12-16/24; a count is not a page length. Legitimate record links/history retain scope, no auto-cleanup.

## 9. Purchase orders and posted receipts

| Method/path | Access / request | Response / state requirement |
| --- | --- | --- |
| GET `/purchase-orders` | P; POQuery | 200 POListRow[] |
| POST `/purchase-orders` | P+W; POCreate | 201 PO Draft +Location |
| GET `/purchase-orders/:id` | P | 200 PO |
| PATCH `/purchase-orders/:id` | P+W; PODraftReplace | 200 PO; Draft only |
| POST `/purchase-orders/:id/issue` | P; K(purchase.issue), Expected | 200 AcceptedOperation; Draft→Issued |
| POST `/purchase-orders/:id/cancel` | P; K(purchase.cancel), Expected | 200 AcceptedOperation; unreceived Draft/Issued→Cancelled |
| POST `/purchase-orders/:id/close-remainder` | P; K(purchase.close), Expected+{reason:Text(500)} | 200 AcceptedOperation; Partially Received positive remainder→Closed |
| POST `/purchase-orders/:id/receipts` | P; K(purchase.receive), ReceiptInput | 201 AcceptedOperation +Location actual receipt; eligible positive-open source |
| GET `/receipts` | P; ReceivableQuery/ReceiptHistoryQuery with view | 200 POListRow[] when receivable, PostedRow[] when history |
| GET `/receipts/:id` | P | 200 Receipt |

POCreate={supplier:PartySelect,warehouse:WarehouseSelect,expectedDate:Day,currency:Currency,lines:POLineInput[1..100]}. POLineInput=NewOrExisting(lineId)+{product:ProductSelect|ProductRetain,ordered:InPositiveQty,unitCostMinor:InMinor}; create requires new/select. PODraftReplace=Expected+POCreate field set, but supplier/warehouse/product may use their valid retain variants and existing line IDs. Complete line replacement keeps IDs for the same product and discards removed Draft lines; product change creates new identity. No partial invalid Draft/autosave, issue from PATCH, per-order currency selection, received/closed input or implicit repricing.

ReceiptInput=Expected+{lines:[{purchaseOrderLineId:Id,received:InPositiveQty,placements:[{bin:BinSelect,quantity:InPositiveQty}]1..200}]1..100}. At most 200 placements overall; unique source line and bin per line, placement sum=received, all bins in fixed active source warehouse. Server assigns receipt/line/placement IDs; no receipt Draft or client source/cost/product override. Omitted source line means no arrival; no receive-all/zero row. Accepted source facts and operation summary remain immutable; partial PO progress is checked inside the transaction, not accepted from the browser.

Cancel/closure create no physical movement. Issue records expected supply/currency lock under 12; receipt positive movements reduce eligible outstanding supply. Keyed accepted replay uses the original body/revision before new-command state/archive/plan checks. A new receipt key is a distinct possible intake, never automatically deduplicated by equal quantity/PO.

## 10. Sales, allocation preview, picking and shipment

| Method/path | Access / request | Response / state requirement |
| --- | --- | --- |
| GET `/sales-orders` | P; SOQuery | 200 SourceRow[] |
| POST `/sales-orders` | P+W; SOCreate | 201 SO Draft +Location |
| GET `/sales-orders/:id` | P | 200 SO |
| PATCH `/sales-orders/:id` | P+W; SODraftReplace | 200 SO; Draft only |
| GET `/sales-orders/:id/confirmation-preview` | P, no query | 200 ConfirmationPreview; complete eligible Draft, no reservation/write |
| POST `/sales-orders/:id/confirm` | P; K(sales.confirm), ConfirmInput | 200 AcceptedOperation; complete reviewed Draft→Confirmed |
| GET `/sales-orders/:id/pick-list` | P | 200 PickList from frozen accepted source plan; Confirmed/Picked/Shipped or historically confirmed Cancelled |
| POST `/sales-orders/:id/pick` | P; K(sales.pick), Expected+{acknowledgements:InAck[1..200]} | 200 AcceptedOperation; Confirmed→Picked |
| POST `/sales-orders/:id/shipments` | P; K(sales.ship), Expected+{trackingReference:Text(120)\|null} | 201 AcceptedOperation +Location actual shipment; Picked→Shipped |
| POST `/sales-orders/:id/cancel` | P; K(sales.cancel), CancelSalesInput | 200 AcceptedOperation; eligible Draft/Confirmed/Picked→Cancelled |
| GET `/sales-orders/:id/events` | P; EventQuery | 200 Event[] |
| GET `/shipments` | P; FulfillmentQuery/ShipmentHistoryQuery with view | 200 SourceRow[] for queues; PostedShipmentRow[] for history |
| GET `/shipments/:id` | P | 200 Shipment |

SOCreate={customer:PartySelect,warehouse:WarehouseSelect,shipDate:Day,currency:Currency,lines:SOLineInput[1..100]}. SOLineInput=NewOrExisting(lineId)+{product:ProductSelect|ProductRetain,quantity:InPositiveQty,unitPriceMinor:InMinor}; create requires new/select. SODraftReplace adds Expected and valid retained header/line snapshot variants just like PO. Customer selected address can be null in Draft, but complete confirmed shipping snapshot is required. No primary-address fallback, hidden old-customer destination or master-address refresh after confirmation.

ConfirmationPreview={salesOrderId:Id,expectedRevision:Rev,warehouse:WarehouseLabel,shippingAddress:AddressSnapshot,lines:[{lineId,product:ProductLabel,requested:Qty,available:Aggregate,shortage:Qty}]1..100,kind:'ready'|'shortage',allocations:PreviewAllocation[0..200]}. PreviewAllocation={salesOrderLineId,productId,bin:BinLabel,binRevision:Rev,balanceId:Id,balanceRevision:Rev,quantity:Qty}. ready has a complete plan/no shortages; shortage has at least one short line and allocations=[] so no partial plan is represented as accepted. Allocation complexity>200 is 409 ALLOCATION_LIMIT, distinct from shortage. Missing shipping setup 409 SHIPPING_REQUIRED.

Preview is bounded read-only and uses 19's canonical bin-code/ID greedy policy within one fulfillment warehouse, not FIFO/manual allocation/other-warehouse/incoming/transit stock. ConfirmInput=Expected+{allocations:[{salesOrderLineId:Id,productId:Id,binId:Id,binRevision:Rev,balanceId:Id,balanceRevision:Rev,quantity:InPositiveQty}]1..200}. Exact reviewed plan/revisions are untrusted inputs revalidated/recomputed under 31; shortage 409 STOCK_SHORTAGE and changed plan/revision 409 ALLOCATION_STALE leave Draft/reservations untouched. No preview token/lease or automatic bin substitution.

PickList={salesOrderId,reference,status,revision:Rev,warehouse:WarehouseLabel,customer:PartySnapshot,shippingAddress:AddressSnapshot,shipDate:Day,allocations:[{allocationId,reservationId,salesOrderLineId,product:ProductLabel,bin:BinLabel,quantity:Qty}]1..200,picked:Stamp|null}. Order by recorded bin code/SKU/stable IDs. A never-confirmed Draft/Cancelled returns 409 STATE_CONFLICT. PickInput InAck={allocationId:Id,quantity:InPositiveQty}; complete exact full committed set, no pre-checked header boolean. Picking changes no H/R/movement and does not demand additional free stock already reserved for another order.

CancelSalesInput=Expected+{returnAcknowledgements:InAck[0..200]}. Draft/Confirmed require[]; Picked requires exact full return set to original assigned bins after actual owner-performed return. No mandatory cancellation reason. No Shipped cancel, partial shipment, unpick/reopen, tracking edit/provider URL or positive return movement. Frozen destination/price/allocation snapshots explain source/history, not today's defaults. Pick/ship/cancel identity persists independently of visual preparation/refresh.

## 11. Transfer and count endpoints

| Method/path | Access / request | Response / effect |
| --- | --- | --- |
| GET `/transfers` | P; TransferQuery | 200 TransferRow[]; Starter history readable |
| POST `/transfers` | P+; W; TransferCreate | 201 Transfer Draft +Location |
| GET `/transfers/:id` | P | 200 Transfer |
| PATCH `/transfers/:id` | P+; W; TransferDraftReplace | 200 Transfer; Draft only |
| POST `/transfers/:id/dispatch` | P+ for new; K(transfer.dispatch), Expected | 200 AcceptedOperation; full Draft→In Transit |
| POST `/transfers/:id/receive` | P+ for new; K(transfer.receive), TransferReceiveInput | 200 AcceptedOperation; full In Transit→Received |
| POST `/transfers/:id/cancel` | P+ for new; K(transfer.cancel), Expected | 200 AcceptedOperation; Draft→Cancelled only |
| GET `/stock-counts` | P; CountQuery | 200 CountRow[] |
| POST `/stock-counts` | P+W; CountCreate | 201 StockCount Draft +Location; guarded snapshot/zero identity capture |
| GET `/stock-counts/:id` | P | 200 StockCount |
| PATCH `/stock-counts/:id` | P+W; CountPatch | 200 StockCount; Draft/Reviewed; material edit invalidates review |
| POST `/stock-counts/:id/review` | P+W; Expected | 200 StockCount; complete fresh saved Draft→Reviewed, no physical effect |
| POST `/stock-counts/:id/recount` | P+W; Expected | 200 StockCount; explicit new same-scope generation, clear entries/review, Draft |
| POST `/stock-counts/:id/cancel` | P+W; Expected | 200 StockCount; unposted→Cancelled, no stock effect |
| POST `/stock-counts/:id/post` | P; K(count.post), Expected+{snapshotGeneration:Rev} | 200 AcceptedOperation; fresh Reviewed→Posted, zero/nonzero rules |
| GET `/stock-counts/:id/blockers` | P; FloorQuery | 200 FloorBlocker[] for current unposted fixed scope/current reservation-floor observation; terminal source 409 STATE_CONFLICT |

`P+; W` means private Pro plus protected write, not another role. Every new transfer mutation, including Draft cancel, requires current Pro; accepted original-key lookup/replay is current-authorized history and must not be rejected by that new-command gate first. Draft/In Transit count as unfinished; no after-dispatch cancel/delete/reverse or transit write-off.

TransferCreate={sourceWarehouse:WarehouseSelect,destinationWarehouse:WarehouseSelect,lines:TransferLineInput[1..100]}. TransferLineInput=NewOrExisting(lineId)+{product:ProductSelect|ProductRetain,quantity:InPositiveQty,sourceAllocations:[NewOrExisting(allocationId)+{bin:BinSelect|BinRetain,quantity:InPositiveQty}]1..200}. Create uses new/select; TransferDraftReplace adds Expected and allowed retained values/IDs. Complete sums, unique product/bin identities and total 200 allocations; no automatic sales allocator. Draft can plan above current availability without holding stock. Dispatch validates full saved plan/current availability.

TransferReceiveInput=Expected+{lines:[{transferLineId:Id,placements:[{bin:BinSelect,quantity:InPositiveQty}]1..200}]1..100}, at most 200 placements overall, every dispatched source line exactly once/full quantity, fixed destination and unique bin per line. Actual incomplete/damaged arrival cannot be reported as full success. Server creates stable destination placement IDs at acceptance. Source/destination movements and transit resolution commit once; no PO receipt/shipment record is created for a transfer leg.

CountCreate={warehouse:WarehouseSelect,bin:BinSelect,products:ProductSelect[1..100]}, fixed unique product scope and correct active parent. CountPatch=Expected plus optional entries:[{lineId:Id,counted:InQty|null}] and reason:Text(500)|null; at least one editable field. A supplied entries array must contain every fixed line exactly once, with null for still-unentered lines; this permits partially entered Drafts without silently dropping scope. No client expected H/variance/balance revision/generation/target scope changes. Server snapshots and variance are 29's facts.

Review uses saved complete entries, rejects stale capture, and may expose floor blockers without making them postable. Post requires its saved review/generation, reason if any nonzero variance and counted>=current reserved. Reason edits on Reviewed require saved re-review; do not pass a new reason directly to post. Zero variance creates no movement but accepted operation/currency/freshness facts. Recount is explicit and clears all entries, never an automatic response to stale post. Non-keyed count actions have no durable replay; fresh repeated invalid transitions 409 and stale revision 409 require inspection, not automatic resubmission. FloorBlocker={lineId,product:ProductLabel,salesOrderId,reference,allocationId,reservationId,quantity:Qty}; page total counts matching active allocation rows, with line grouping visible.

## 12. Inventory, dashboard, report and CSV endpoints

| Method/path | Access / query or body | Success |
| --- | --- | --- |
| GET `/inventory` | P; InventoryQuery | 200 InventoryRow[] plus InventorySummary in meta.summary |
| GET `/movements` | P; MovementQuery | 200 Movement[] plus MovementSummary |
| GET `/movements/:id` | P | 200 Movement |
| GET `/dashboard` | P; DashboardQuery | 200 Dashboard |
| GET `/reports/current-inventory` | P; InventoryQuery | 200 InventoryRow[] +InventorySummary |
| GET `/reports/low-stock` | P; LowQuery | 200 LowRow[] +LowSummary |
| GET `/reports/outstanding-purchases` | P; OutstandingQuery | 200 OutstandingRow[] +OutstandingSummary |
| GET `/reports/movements` | P; MovementQuery | 200 Movement[] +MovementSummary |
| POST `/reports/:kind/export` | P+; W; ExportInput(kind); no Idempotency-Key | 200 complete CSV or typed problem; kind limited to the four exact slugs above |

InventoryRow={kind:'balance'|'warehouseZero'|'binZero',displayKey:Text(100),product:ProductLabel,warehouse:WarehouseLabel,bin:BinLabel|null,balanceId:Id|null,balanceRevision:Rev|null,onHand:Qty,reserved:Qty,available:Qty}. Balance rows require real balanceId/revision/bin; warehouseZero has null bin/balance/revision; binZero has actual bin but no fake balance/revision. Display keys are `balance:<balanceId>`, `zero:<productId>:<warehouseId>`, `zero:<productId>:<warehouseId>:<binId>` respectively, never accepted mutation identities. Derive known zeros only after a successful full required query; do not emit both a warehouse missing-row summary and its persisted bin rows for the same pair.

LowRow={product:ProductLabel,warehouse:WarehouseLabel,threshold:Qty,onHand:Aggregate,reserved:Aggregate,available:Aggregate,incomingPurchases:Aggregate,inboundTransit:Aggregate,outboundTransit:Aggregate}. OutstandingRow={purchaseOrderId,reference,purchaseOrderLineId,supplier:{partyId,businessName},warehouse:WarehouseLabel,product:ProductLabel,expectedDate:Day,ordered:Qty,received:Qty,closedRemainder:Qty,openReceivable:Qty}.

`GroupKey={productId:Id,unit:Text(24),warehouseId:Id|null}`. InventoryGroup={key:GroupKey,onHand:Aggregate,reserved:Aggregate,available:Aggregate}; inventory groups use warehouseId=null and sum all matching stock rows for that product/unit. LowGroup adds incomingPurchases/inboundTransit/outboundTransit as separately labeled columns, never an availability sum. OutstandingGroup={key,ordered:Aggregate,received:Aggregate,closedRemainder:Aggregate,openReceivable:Aggregate}, grouped by product/unit/receiving warehouse. MovementGroup={key,netChange:Aggregate}, grouped by product/unit/affected warehouse.

InventorySummary={matchingRows:Count,distinctProducts:Count,totalsScope:'visibleGroupsFullMatch',groups:InventoryGroup[0..100],warehouseContext:[{productId,warehouseId,incomingPurchases:Aggregate,inboundTransit:Aggregate,outboundTransit:Aggregate}]0..100}. Context covers product/warehouse pairs represented on that page, explicitly warehouse-wide before bin narrowing, not additive per bin. LowSummary={matchingPairs:Count,distinctProducts:Count,totalsScope:'visibleGroupsFullMatch',groups:LowGroup[0..100]}; OutstandingSummary={matchingLines:Count,distinctPurchaseOrders:Count,totalsScope:'visibleGroupsFullMatch',groups:OutstandingGroup[0..100]}; MovementSummary={matchingMovements:Count,totalsScope:'visibleGroupsFullMatch',groups:MovementGroup[0..100]}.

For each group represented on the returned page, compute its totals across **all matching rows before pagination** in the same response snapshot; do not sum only that page. Group array covers exactly those visible keys, with caption “Totals for displayed groups across all matching results.” It does not claim every product group in the entire dataset is embedded. Counts always cover the full matching result; group rows on later pages obtain new observations and must not be added together as a frozen report. This bounds JSON without truncating a claimed whole-dataset total. Warehouse incoming/transit context is separate from bin totals and may overlap LowRow presentations intentionally; never add it twice.

Dashboard={warehouseScope:{kind:'allActive'|'single',warehouseIds:Id[0..3]},lowStockSkuCount:Count,openReceiptOrderCount:Count,awaitingDispatchOrderCount:Count,recentMovements:Movement[0..10]}. Count distinct products/eligible POs/Confirmed-or-Picked SOs under 23, not report pair rows/PO lines. Warehouse-dependent counts/components share one bounded snapshot and all fail unavailable if a required query fails. Drilldown builders use 28's exact browser routes/predicates; API does not issue a private link from demo.

ExportInput(kind)={filters:FilterSet(kind),sort:SortKey,order:'asc'|'desc'}. FilterSet is that report's query field set excluding L/sort/order; defaults/normalization identical to its GET. Explicit page/pageSize/selectedRows/columns are invalid, not honored or silently treated as export filters. From page 2 the client sends the same full non-paginated predicate. POST export is protected read-only download preparation, not a posting ledger command.

Apply 23's 10,000 data-row/10MiB encoded bounds,5s snapshot read/10s preparation and one-per-workspace/process permit; collect/validate/encode before headers, release DB snapshot, freshly recheck current session/workspace/Pro before download admission. Overflow 422 REPORT_ROW_LIMIT/REPORT_BYTE_LIMIT, timeout 503 EXPORT_TIMEOUT, busy 429. Data may legitimately change since screen observation; CSV uses a new export-time snapshot with same predicate/sort. No truncation, job, persistent file URL or stock transaction held through transfer.

CSV headers: Content-Type `text/csv; charset=utf-8`, accurate uncompressed Content-Length, safe attachment filename `stockroom-<kind>-<UTC yyyyMMddTHHmmssZ>.csv`, no-store, X-Request-ID, X-Report-Kind, X-Report-Observed-At (Instant), X-Workspace-Timezone and X-Report-Row-Count (canonical integer string). No user search/contact text in filename/headers. Header-only zero-row file still has those observation headers. Body is exactly 23's fixed columns/UTF-8 BOM/comma/CRLF/schema-aware formula policy, no JSON envelope/footer. Before output return problem; after output failure abort/log, never append JSON or claim complete. Clients verify full bytes/media type and retire Blob URLs/old epochs.35 must preserve length/verifiable uncompressed transfer behavior; an admitted/already saved file is not recalled by downgrade.

## 13. Accepted-operation responses, lookup and recovery

AcceptedOperation={operationId:Id,action:Action,source:SourceRef,acceptedAt:Instant,result:{sourceRevision:Rev|null,sourceStatus:SourceStatus|null,receiptId:Id|null,shipmentId:Id|null,movementIds:Id[0..200],reservationIds:Id[0..200],salesOrderEventId:Id|null}}. It is 29's recorded accepted summary with safe public types, no operationKey/digest/actor credential/request body. Do not replace its historical sourceStatus/revision with current source data. Fetch normal source/detail separately for current projection; no post-acceptance refresh failure changes acceptance.

| Method/path | Access / request | Success |
| --- | --- | --- |
| POST `/operations/lookup` | P+W; `{action:PublicAction,operationKey:Key,sourceId:Id}`; no Idempotency-Key | 200 LookupResult, bounded authoritative lookup |
| GET `/operations/:operationId` | P, no query | 200 OperationHistory; scoped 404 RESULT_NOT_FOUND if absent/outside scope, never proof of noncommit |

Action is 29's exact accepted action enum. SourceStatus is the union of 29's PO/SO/transfer/count state enums, constrained to the corresponding source/action. PublicAction excludes opening.post because opening is an operator/seed command, not browser posting. OperationHistory={accepted:AcceptedOperation,opening:OpeningHistory|null}; OpeningHistory={reference,reason,lines:[{lineId,product:ProductLabel,warehouse:WarehouseLabel,bin:BinLabel,balanceId,quantity:Qty}]1..100}, only for authorized own opening evidence. Opening HTTP create/seed/reset/repair is not selected. The result GET is history, not a public capability or a new browser route.

LookupResult is exactly one of `{state:'accepted',operation:AcceptedOperation}` or `{state:'unresolved',action:PublicAction,source:SourceRef,checkedAt:Instant,terminal:false}`. Authenticate/scope target first, then query workspace/action/key; a key bound to another source conflicts 409 KEY_REUSE without returning its stored payload. A matching source/key can disclose safe accepted history without reconstructing lost payload; a later replay still requires the exact original frozen input/digest. No private lookup is available under demo.

No accepted record visible while an original request may be committing returns unresolved, not 404/“never posted.” Accepted-only storage has no public failed/terminal-no-effect record; this API intentionally exposes **no absence-based no-effect oracle**. Definite current-attempt validation/rollback is described in the problem contract, not proof about every prior concurrent attempt with that key. Persistent inconclusive recovery remains visible with safe source/history/operator guidance under 31/36; never clear uncertainty because a timer/poll count elapsed.

For a K command require current auth/security, syntactically valid body/header and scoped source identity; locate matching accepted operation before new-command plan/lifecycle/active-master/revision rejection. Exact frozen body semantic identity includes meaningful source/quantity/review revision/ordered arrays under 31. A conflicting accepted digest 409 KEY_REUSE. Do not demand the source's current revision equal the original before returning the accepted result. Genuine new source/stock/control changes and accepted identity commit together; duplicate source-action constraints from 29 additionally deny fresh-key repeats. Concurrent commit visibility/retry is 31's tested protocol, not a pre-transaction pending claim here.

All public K commands require 07/13's pre-dispatch recovery marker. Exact marker={version:1,principalId:Id,workspaceId:Id,action:PublicAction,sourceId:Id,operationKey:Key,submittedAt:Instant,operationId:Id|null}; at most 20 unresolved markers per tab, each<=2KiB UTF-8, in `sessionStorage` key `stockroom.operations.v1`. No quantities/notes/address/payload/response DTO/password/CSRF/session credential. Storage unavailable/full blocks a new required dispatch, not existing-result inspection. Markers are untrusted and only visible/reconciled after matching current principal/workspace; no age-based unlock or public demo enumeration.

Client recovery performs at most 4 automatic **read-only** lookups after delays 1s/2s/4s/8s, stopping on accepted/current access denial/unavailability; unresolved after the bound remains unresolved. Server Retry-After takes precedence and does not trigger a mutation. Deliberate refresh can start another bounded inspection. Same-key mutation replay is explicit only when exact original in-memory intent remains available and contract allows it; no reconstruction from marker/current edits, automatic reconnect/background queue, new key after timeout or retry of every POST. Non-keyed CRUD/settings/count actions use inspect-current-state rules and have Idempotency-Key forbidden, not a fabricated durable replay guarantee.

## 14. Problem Details, codes and safe contexts

Every normal API error is exactly `{type:'about:blank',title:HttpStatusTitle,status:number,detail:Text(500),instance:'urn:uuid:<requestId>',code:ProblemCode,requestId:Key,attemptOutcome:'notAdmitted'|'rolledBack'|'unknown'|'notApplicable',errors:FieldError[0..100],errorsTruncated:boolean,context:ProblemContext|null}`. about:blank uses the HTTP status title; code carries domain classification. The instance identifies this exchange, not a private URL/body. No success envelope/stack/raw driver error/password echo. [RFC 9457 Problem Details](https://www.rfc-editor.org/rfc/rfc9457.html).

FieldError={path:JSONPointerString<=200,code:'REQUIRED'|'INVALID'|'OUT_OF_RANGE'|'DUPLICATE'|'RELATIONSHIP',message:Text(240),lineId:Id|null}. Paths refer to validated input locations such as `/lines/0/received`, with optional safe stable source line ID. No invalid/foreign value echo. More than 100 errors sets errorsTruncated; display a persistent correction summary, not a toast-only loss. Generic infrastructure/security/foreign failures use empty errors/null context.

| HTTP / code | Meaning / permitted context |
| --- | --- |
| 400 MALFORMED_JSON | Invalid JSON syntax; no supplied secret/body excerpt |
| 401 AUTH_REQUIRED; INVALID_CREDENTIALS | Missing/expired/ineligible private session or generic login credentials; no account/status existence detail |
| 403 ORIGIN_REJECTED; CSRF_REJECTED | Security denial, not automatic identity logout |
| 403 DEMO_READ_ONLY; DEMO_EXPORT_DISABLED | Recognized public mutation/CSV denial; fixed sample never proxies owner |
| 403 PLAN_REQUIRED; PLAN_LIMIT | New-command Pro denial or current active warehouse cap; PlanContext |
| 404 NOT_FOUND; RESULT_NOT_FOUND | Missing/out-of-scope resource/result common family, no foreign ID/name/existence disclosure |
| 405 METHOD_NOT_ALLOWED | Recognized route unsupported verb; Allow header |
| 409 REVISION_CONFLICT | Stale new resource/plan/source expectedRevision; RevisionContext |
| 409 DUPLICATE_IDENTITY | Local canonical SKU/code/owner uniqueness conflict; DuplicateContext only for authorized own matching master |
| 409 STATE_CONFLICT; ALREADY_POSTED | Invalid source state/new terminal action; StateContext, no false old-intent rejection |
| 409 MASTER_CHANGED; UNIT_LOCKED; CURRENCY_LOCKED; CURRENCY_DATA_EXISTS | New selection stale→RevisionContext; used unit→StateContext; currency lock/data guard→CurrencyContext |
| 409 ARCHIVE_BLOCKED; DOWNGRADE_BLOCKED | All applicable authorized blocker categories/counts; BlockerContext |
| 409 STOCK_SHORTAGE; ALLOCATION_STALE; ALLOCATION_LIMIT | Current stock shortage/changed reviewed plan/required plan>200; ShortageContext or StateContext |
| 409 RECEIPT_REMAINING_CHANGED | Arrival exceeds current remaining or source progress stale; ReceiptContext |
| 409 SHIPPING_REQUIRED; FILTER_CONTEXT_CHANGED | Missing complete destination or invalidated dashboard active selector; StateContext |
| 409 COUNT_STALE; RESERVATION_FLOOR | Stale trusted snapshot or counted below reservations; CountContext |
| 409 KEY_REUSE | Key already accepted for another meaningful intent/source; null context, no stored payload/digest |
| 413 REQUEST_TOO_LARGE;414 URI_TOO_LONG;415 UNSUPPORTED_MEDIA_TYPE | Request byte/target limit or unsupported media/charset/encoding; no payload echo |
| 422 INPUT_INVALID; RELATIONSHIP_INVALID; UNEXPECTED_IDEMPOTENCY_KEY | Invalid/unknown schema/query/header/ranges or own parent mismatch; field errors |
| 422 REPORT_ROW_LIMIT; REPORT_BYTE_LIMIT | Complete matching export exceeds 10,000 rows/10MiB; LimitContext, narrow filters, never truncate |
| 429 RATE_LIMITED; EXPORT_BUSY | Admission/window or export permit; Retry-After header and RetryContext |
| 500 INTERNAL_ERROR | Unexpected failure; safe correlation only; unknown after possible dispatch |
| 503 SERVICE_UNAVAILABLE; READ_TIMEOUT; EXPORT_TIMEOUT; RESPONSE_LIMIT; ADMISSION_CAPACITY; DATA_INTEGRITY | Unavailable store/topology, bounded read/preparation/encoding/admission or detected inconsistent stock/source; no invented values/automatic repair |

ProblemContext is a closed union, discriminated by kind:

- RevisionContext=`{kind:'revision',target:TargetRef,expectedRevision:Rev,currentRevision:Rev}`.
- DuplicateContext=`{kind:'duplicate',target:TargetRef|null}`; null when no matching record may safely be disclosed.
- StateContext=`{kind:'state',target:TargetRef,currentStatus:Text(24),allowedActions:ActionName[0..13]}`; distinct ActionName values are edit/issue/cancel/closeRemainder/receive/confirm/pick/ship/dispatch/review/recount/post/archive; no arbitrary URL/code.
- PlanContext=`{kind:'plan',plan:'starter'|'pro',activeWarehouses:Count,warehouseLimit:1|3,requiredPlan:'pro'|null}`.
- BlockerContext=`{kind:'blockers',target:TargetRef|null,groups:BlockerGroup[]}` with all categories and global 25-example bound from section 8.
- CurrencyContext=`{kind:'currency',currency:Currency,lock:{source:SourceRef,at:Instant,actor:Actor}|null,blockers:BlockerGroup[]}`; lock is nonnull for CURRENCY_LOCKED, data blockers apply before first posting.
- ShortageContext=`{kind:'shortages',lines:[{lineId,product:ProductLabel,requested:Qty,available:Qty,shortage:Qty}]1..100}`.
- ReceiptContext=`{kind:'receipt',purchaseOrderId:Id,lines:[{purchaseOrderLineId:Id,remaining:Qty,requested:Qty}]1..100}`.
- CountContext=`{kind:'count',countId:Id,snapshotGeneration:Rev,lines:[{lineId:Id,productId:Id,stale:boolean,counted:Qty|null,reserved:Qty}]1..100,blockingOrderCount:Count,blockingOrders:TargetRef[0..25],truncated:boolean}`; inspect paged floor endpoint for full authorized blockers.
- LimitContext=`{kind:'limit',limit:10000|10485760,unit:'rows'|'bytes'}` with correct code/unit pairing; RetryContext=`{kind:'retry',retryAfterSeconds:Count}` agreeing with header.

Generic attemptOutcome notApplicable covers reads; notAdmitted means this exchange failed before new business admission; rolledBack means its transaction is definitively aborted/no new effect for **this attempt**; unknown means dispatch/commit may have occurred. These values do not settle an earlier unknown request or another concurrent attempt/key. Only known accepted evidence or an actually authorized 31/36 recovery resolution retires prior uncertainty. Do not attach rolledBack to a generic commit timeout or convert later 401/403/stale/schema failure into “original did not post.” Exact code/context applicability is fixed above; no controller-specific opaque context bags.

## 15. Explicit demo read surface and projection

GET `/demo/context` returns `{mode:'demo',readOnly:true,workspace:{id,name,timezone,currency,plan:'pro',subscriptionMode:'simulated'},csvAvailable:false}` under the validated binding, no owner/token/session mutation. Supported demo GET/HEAD paths are precisely the following prefix expansions; **only this list** is enabled:

| Private read family to prefix with `/demo` | Enabled suffixes / output projection |
| --- | --- |
| `/products`, `/suppliers`, `/customers` | collection and `/:id`; corresponding Demo DTO/rows |
| `/warehouses` | collection, `/:id`, `/:warehouseId/bins`, `/:warehouseId/bins/:binId` |
| `/inventory`, `/movements`, `/dashboard` | base GETs; movements additionally `/:id` |
| `/purchase-orders`, `/receipts` | collection and `/:id`, receipt view semantics unchanged |
| `/sales-orders` | collection, `/:id`, `/:id/pick-list`, `/:id/events` |
| `/shipments`, `/transfers`, `/stock-counts` | collection and `/:id`; no action/preview/blocker endpoints |
| `/reports` | exactly `/current-inventory`, `/low-stock`, `/outstanding-purchases`, `/movements` |
| `/workspace` | safe sample workspace overview described below; no options/PATCH |
| `/billing` | safe sample catalog/usage overview described below |

No demo `/me`, `/auth`, `/operations`, archive-preview, confirmation-preview, mutable count review/recount or generic private route proxy. Recognized private command/create/edit/archive/plan paths under demo with POST/PATCH/PUT/DELETE return 403 DEMO_READ_ONLY before invoking business services, even with owner cookie/token. Recognized `/demo/reports/:kind/export` returns 403 DEMO_EXPORT_DISABLED for GET/HEAD/POST; no preparation/download, irrespective of sample Pro. Other unknown paths 404/unsupported methods 405. Global transport/admission limits still apply to malformed/abusive requests without granting permission.

Demo projection is an exact transform of the corresponding finite private DTO: recursively omit `revision`, `planRevision`, `balanceRevision`, `productRevision`, `partyRevision`, `binRevision`, `sourceRevision`, `reviewedRevision`, `snapshotGeneration`, `generation`, `eligibility`, `operationId`, `confirmationOperationId`, `reservationId`, `balanceId` and any action stamp's operation linkage. Keep safe sample source/line/allocation/placement IDs needed for supported read tables/links, canonical facts/quantities/status/time and observedAt. For Actor output `{kind:'seed',displayName:'Sample Owner'}` regardless of internal actor identifier. Public count snapshots become `{onHand,reserved}` with original/current capturedAt retained; no trusted mutation snapshot IDs/revisions.

Contact projections replace the private contact shapes with the following closed schemas. `DemoCore` is Core without revision; `DemoAddress={addressId:Id,label:Text(60),recipient:Text(120)|null,city:Text(100)|null,region:Text(100)|null,country:CountryCode,detailsOmitted:true}`. `DemoContact=DemoCore+{businessName:Text(160),contactName:Text(120)|null,status:'active'|'archived',archived:Archived,contactDetailsOmitted:true,addresses:DemoAddress[0..10],primaryAddressLabel:Text(60)|null}`; customer detail additionally has defaultShippingAddressLabel:Text(60)|null. `DemoContactRow=DemoCore+{businessName:Text(160),contactName:Text(120)|null,status:'active'|'archived',contactDetailsOmitted:true,addressCount:Count,primaryAddressLabel:Text(60)|null}`; customer rows add that same defaultShippingAddressLabel. `DemoPartySnapshot={partyId:Id,businessName:Text(160),contactName:Text(120)|null,contactDetailsOmitted:true}`. Demo AddressSnapshot is DemoAddress plus partyId:Id. Every name/recipient is an approved synthetic alias; cities/regions/countries are approved synthetic data. Apply the demo Actor transform to Archived too. No email, phone, line1, line2, postalCode or primary/default address ID is emitted, including in nested history or JSON/DOM. Public contact q matches published synthetic business/contact aliases only, not omitted email/address. No mailto/tel, live tracking URLs or raw arbitrary notes; approved synthetic tracking/reasons remain plain text. These transformations are explicit demo schema generation rules, not after-the-fact deletion from a raw document.

Demo inventory omits mutation identity/revision as above and uses `stock:<productId>:<warehouseId>:<binId>` for a balance row's public displayKey, preserving bin/product facts and known-zero kind/keys without embedding raw balance ID. A displayKey is not authority. No operation marker/result/source-private target is published. Demo workspace overview is `{id,name,timezone,currency,plan:'pro',subscriptionMode:'simulated',readOnly:true}`. Demo billing is `{plan:'pro',subscriptionMode:'simulated',readOnly:true,ownerSeats:1,activeWarehouses:Count,warehouseLimit:3,catalog:Billing.catalog,csvAvailable:false}`; catalog describes private plan benefits, not visitor rights. No private owner profile, lastPlanChange, currency-lock source or downgrade blocker. All list/query/snapshot/no-store limits remain; meta.replayed/changed=null, assignments=[], no secret/control summaries. Private cookies never elevate the fixed sample.

## 16. Concrete request and recovery examples

These are illustrative synthetic IDs, not actual records or executed calls. Numeric-string requests and numeric responses are intentional. Include valid same-origin/session/CSRF headers in actual protected requests; never place their secrets in committed evidence.

Receipt submission to `POST /api/v1/purchase-orders/111111111111111111111111/receipts`, with a stable Idempotency-Key for this intent:

```json
{
  "expectedRevision": "4",
  "lines": [{
    "purchaseOrderLineId": "222222222222222222222222",
    "received": "3",
    "placements": [{
      "bin": {"mode": "select", "binId": "333333333333333333333333", "expectedRevision": "2"},
      "quantity": "3"
    }]
  }]
}
```

A successful first post 201 and exact accepted replay 200 return the same accepted data. meta.replayed/header differ and each request gets a new requestId. Do not infer current PO remaining/H/R from historical accepted sourceStatus; fetch PO/inventory separately. A later source revision 5 or downgrade is not grounds to reject the old matching accepted intent as new work.

Lookup request after response loss, `POST /api/v1/operations/lookup` (protected body read, no Idempotency-Key header):

```json
{
  "action": "purchase.receive",
  "operationKey": "550e8400-e29b-41d4-a716-446655440000",
  "sourceId": "111111111111111111111111"
}
```

Example unresolved data is `{state:'unresolved',action:'purchase.receive',source:{type:'purchaseOrder',id:'111111111111111111111111',reference:'PO-111111111111111111111111'},checkedAt:'2026-12-03T08:00:00.000Z',terminal:false}` inside Success; it is never an instruction to generate a replacement key. A corrupted/reloaded marker cannot reconstruct the receipt body or its bin/version choices.

Example input error, with no response echo of the invalid field's supplied value:

```json
{
  "type": "about:blank",
  "title": "Unprocessable Content",
  "status": 422,
  "detail": "Review the marked fields.",
  "instance": "urn:uuid:550e8400-e29b-41d4-a716-446655440001",
  "code": "INPUT_INVALID",
  "requestId": "550e8400-e29b-41d4-a716-446655440001",
  "attemptOutcome": "notAdmitted",
  "errors": [{"path": "/lines/0/received", "code": "INVALID", "message": "Enter a positive whole quantity.", "lineId": "222222222222222222222222"}],
  "errorsTruncated": false,
  "context": null
}
```

If the client already has an earlier unknown attempt, this new-attempt validation problem does not prove that original never committed. For 26 unchanged matching movement rows, GET page 1 returns 25/page 2 returns 1 with totalRows 26 and stable sort; export sends neither page value and yields all 26 plus CSV header. Different legitimate event observations may change those counts; retain 23's independent oracle rather than promise frozen cross-page data.

## 17. Implementation, qualification and handoff

Implement finite shared Zod request/query/response/problem schemas and inferred types in `packages/contracts/`, controllers/validation/error translation under the established backend owners, and frontend adapters under lib/api plus feature query modules. Explicit maps handle wire numbers/revisions, UI status slugs, selection snapshots, safe DTOs and route links; no unscoped model spread or feature-local API redesign. A later generated OpenAPI artifact must derive/verify this same contract, not become an independently conflicting manual source. No such artifact is created here.

The planned [P00-S02 contract baseline](Implementation/Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md) and [P01-S02 replica-set/test foundation](Implementation/Phase_01_Foundation_and_Tooling/P01-S02_Database_Replica_Set_and_Test_Infrastructure.md) establish dependent contracts/harnesses. Each domain sprint implements its owned endpoint set; final demo/report integration does not postpone early API isolation/plan checks. Health/liveness/readiness/admin/proxy command paths remain 35/36-owned operational interfaces, not an unbounded hole permitting public seed/reset under v1.

| Existing coverage | Required observable assertions |
| --- | --- |
| FR-ACC-001 through FR-ACC-004; AS-014, AS-015 | Current session/bootstrap/login/logout/expiry/token/origin, safe DTOs, numeric/context settings/currency guards and independent profile/workspace saves. |
| FR-APP-001 through FR-APP-003; AS-017-C01 through AS-017-C10 | Every required API supports its 28 screen without hidden stock/status writes, full bounded review/stable IDs, known-zero/stale/outcome feedback and frontend schema integration. |
| AS-001 through AS-008; BR-001 through BR-023 | Exact full/partial source actions, all-or-none rollback, complete pick/return acknowledgements, transfer conservation, count freshness/floor/zero, same-key accepted replay and honest uncertainty. |
| AS-009, AS-010; BR-024, BR-025 | Parent/family/workspace validation, archive/use/snapshot preservation, explicit demo allowlists/raw JSON redaction and owner-cookie/late-context isolation. |
| AS-011, AS-012; BR-026, BR-027 | Current plan/cap/unfinished control races, all blocker categories, exact-one downgrade and retained accepted-result/history access. |
| AS-013; NFR-010 | Independent four-report/observation oracle,26-row fixture, stable pagination/filters/totals, bounded safe matching CSV and Starter/demo/error/partial-transfer denial. |
| AS-016, AS-018; NFR-005, NFR-012, NFR-014 through NFR-018 | Safe synthetic sources/seed identity, actual replica-set/HTTP/limits/query-plan/restart/restore/deploy evidence and task/check mapping, not inferred passes. |

Verify the complete endpoint expansion with strict request/response schemas, forbidden extras/null/type/exponent/large IDs, every verb/media/body/query/status path, HEAD/OPTIONS behavior and API-vs-SPA errors. Contract examples must validate against the actual shared schemas; serialize BigInt/Long/Rev independently and inspect JSON, not only rendered numbers. Test all private/demo/plan/lifecycle combinations and every response projection, including populated/nested snapshots, options, errors/counts and public searchable fields.

Run meaningful Vitest/schema/unit and Supertest request tests, real isolated replica-set atomic/race/unique/visibility faults and Playwright recovery/filter/download/access transitions under 34. Suppress responses after commit, replay original old revision, lose stored client payload, inject auth/CSRF failure/absent lookup during a pending commit and accepted-plus-refresh failure independently. Do not treat a mock, sequential happy path, unknown lookup or later rejection as proof of safe concurrency/no-effect. Qualify declared body/response/export/rate/concurrency/deadline bounds on the actual host; unsupported/missing checks remain NOT RUN in 37.

| Existing question/dependency | Fixed here | Remaining owning work |
| --- | --- | --- |
| Q-001, Q-005 | Exact preview/confirmation/checklist/count capture/entry/review/recount/post payloads and safe blocker reads. | Genuine candidate/freshness/source/first-row/zero-post transaction algorithm in 31 and independent race fixtures in 34. |
| Q-002, Q-003 | Wire filters/slugs/sorts, DTO numbers/revisions, derived-zero rows, response observations/group totals, complete CSV schemas/limits/errors. | Executable query/transaction options and measured workload/index/host/transfer evidence in 31/34/35. |
| Q-004 | Exact selected Currency/Day/InMinor serialization and reviewed snapshot/context inputs, settings guard DTOs. | Shared precise conversion implementation and real currency/control validation under 29/31/34. |
| Q-006 | Endpoint/action/key/marker/result classifications, accepted-only lookup/unresolved semantics, no absence-based no-effect claim and explicit retry bounds. | Canonical digest/order, conditional commit/visibility/duplicate-key/retry and operator resolution protocol in 31/36; no new pending lease implied. |
| Q-007 through Q-009 | No public CSV, exact demo projection/read register, legal archive/plan blockers and current-authorized historical replay order. | Real shared control writes/seed/public DTO/router validation and integrated evidence in 31/32/34/35. |
| Q-010 through Q-012 | Explicit resource/admission/client budgets, same-origin/session/CSRF formats, safe contracts and required evidence boundaries. | Actual runtime/proxy/limiter/session-race/browser/backup procedures and measured qualification in 31-37. |

Carry this contract into later transaction/seed/implementation records when requested. It does not create endpoints or certify any guarantee. Only this file is authored at this step; existing specifications/index, source/configuration, assets, databases and implementation records remain unchanged.

## Addendum — dashboard trends endpoint (2026-12-14)

Section 12's `GET /dashboard` row additionally has a sibling: `GET /dashboard/trends` (P; `DashboardTrendsQuery = { warehouseId?, range?: '7'|'14'|'30'|'90' }`) returns `200 DashboardTrends = { warehouseScope, rangeDays, movementSeries: DashboardTrendsDay[0..90], operationSeries: DashboardOperationsDay[0..90] }`, using the same warehouse-scope resolution/errors (404 unknown, 409 FILTER_CONTEXT_CHANGED on an archived single selection) as `DashboardQuery`. `movementSeries` days are warehouse-scoped like the existing dashboard; `operationSeries` days are workspace-wide regardless of `warehouseId`, per document 23's companion addendum. Section 15's demo read register gains the matching `/dashboard/trends` entry alongside the existing `/dashboard` row. This is additive; it changes no existing `Dashboard`/`DashboardQuery` field or behavior.

## Addendum — detail enrichment list filters (2026-12-14)

§5 list query rows gain additive optional filters for detail related-list enrichment only; response row schemas are unchanged:

- `POQuery` / `ReceivableQuery` / `SOQuery`: optional `productId` (orders containing that product line; Mongo path `lines.product.productId`).
- `ReceiptHistoryQuery`: optional `supplierId` (posted receipts for that supplier; Mongo path `supplier.partyId`).
- `TransferQuery`: optional `warehouseId` matching source **or** destination warehouse; mutually exclusive with `sourceWarehouseId` / `destinationWarehouseId`.

No per-entity summary endpoints are introduced.

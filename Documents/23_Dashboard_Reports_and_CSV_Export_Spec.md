# 23 - Dashboard, Reports and CSV Export Specification

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/23_Dashboard_Reports_and_CSV_Export_Spec.md`  
> Status: authored dashboard/report/export domain specification; no implementation, runtime qualification or acceptance checks executed.

## 1. Purpose and contract ownership

Define dashboard metrics and drilldowns, the four operational reports, authorized filters, observation and pagination semantics, and bounded private Pro CSV downloads. This elaborates **FR-DSH-001, FR-DSH-002 and FR-REP-001 through FR-REP-003**, UJ-011 and AS-013 from the [requirements](02_Features_and_Requirements.md) and [journeys/acceptance specification](10_User_Journeys_and_Acceptance_Criteria.md).

Use the [proposal](../Stockroom_ERP_Project_Proposal.md), [repository rules](../AGENTS.md), [documentation index](README.md), [overview](01_Project_Overview.md) and [POC scope](11_POC_Scope_and_Future_Roadmap.md). Preserve the [stack](03_Tech_Stack.md), [source layout](04_Project_Structure.md), [database architecture](05_Database_Design.md), [API conventions](06_API_Design.md), [client state](07_State_Management_Architecture.md), [UX](08_UI_UX_Guidelines.md) and [system flows](09_System_Architecture_and_Data_Flow.md).

| Owner | Responsibility |
| --- | --- |
| This document | Dashboard metric/drilldown meanings; report row granularity, filters, aggregation, observation, CSV content, bounds and public export policy. |
| [12](12_Authentication_Workspace_and_Profile_Spec.md), [13](13_Security_Privacy_and_Workspace_Isolation.md) | Trusted access context, workspace timezone/currency, session security, safe DTOs and private/demo isolation. |
| [14](14_Product_Catalog_Spec.md), [15](15_Suppliers_and_Customers_Spec.md), [16](16_Warehouses_and_Bins_Spec.md) | Product/SKU/unit/threshold/search, contacts, location parentage and archival. |
| [17](17_Inventory_Balances_Movements_and_Audit_Spec.md) | Canonical quantities, known zero, purchase/transit separation, physical movements and bounded snapshot reads. |
| [18](18_Purchase_Orders_and_Partial_Receiving_Spec.md), [19](19_Sales_Orders_and_Reservations_Spec.md), [20](20_Picking_and_Shipment_Confirmation_Spec.md), [21](21_Inter_Warehouse_Transfers_Spec.md), [22](22_Stock_Counts_and_Adjustments_Spec.md) | Source lifecycle, remaining purchase quantities, active reservations, shipment/transfer/count effects and immutable provenance. |
| [24](24_Subscription_Plans_and_Simulated_Billing_Spec.md), [25](25_Public_Landing_Page_and_Read_Only_Demo_Spec.md) | Carry forward private Pro entitlements and this document's selected public demo export policy. |
| [29](29_Data_Model_Spec.md), [30](30_API_Contract_Spec.md), [31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | Exact indexes/fields, methods/child paths/DTOs/errors, observation metadata and database read/control algorithms. |
| [32](32_Seed_Data_and_Demo_Dataset_Spec.md), [34](34_Testing_Strategy_and_Test_Data.md), [35](35_Deployment_and_Environment_Standards.md), [37](37_Requirements_Traceability_Matrix.md) | Synthetic fixtures, executable checks, workload/resource qualification and actual evidence mappings. |

Future linked files may be absent. This request authors only this specification; it creates no records, code, exports, sibling documents or implementation status.

## 2. Included scope and selected decisions

Both private Starter and Pro include the dashboard and current-inventory, low-stock, outstanding-purchase and movement reports. Pro adds report CSV. Historical completed transfers remain readable after downgrade. The public read-only Pro sample supports the four report views with sample-only search/filters; its Pro label does not grant download permission.

The POC adds no historical stock-as-of reconstruction, stock valuation, accounting/tax report, forecasting, scheduled email, PDF/XLSX output, report builder, asynchronous export job, persistent download link or shipment/contact/count export. Contacts are business records, not report users or portal accounts.

The local **D23** labels select behavior within existing requirements and Q-002/Q-003/Q-007; they are not task IDs or completion evidence.

| Decision | Selected first-release rule |
| --- | --- |
| D23-01 | Dashboard defaults to explicitly labeled All active warehouses; a single active warehouse may be selected. Its four components use one authorized database observation. |
| D23-02 | Low-stock card counts distinct qualifying SKUs; open-receipt card counts distinct receivable POs; dispatch card counts Confirmed/Picked SOs; recent movements shows up to ten physical contributions. |
| D23-03 | Current inventory is product/bin stock plus clearly marked eligible derived-zero rows; low stock is product/warehouse; outstanding purchases is eligible PO line; movements is physical contribution. |
| D23-04 | Low stock uses inclusive warehouse available <= product threshold; incoming purchases and inbound/outbound transfer transit stay separate from availability and from each other. |
| D23-05 | Filters are explicit, server validated and shared by pages/totals/export. Stock reports have no historical date filter; movement dates use posting time and PO dates use expected delivery date. |
| D23-06 | Each response/export has a bounded primary snapshot. Independent pages, dashboard drilldowns and later CSV requests obtain new observations. No cross-request retained snapshot is promised. |
| D23-07 | Pages are 1-based, default 25, maximum 100, with deterministic identity tie-breakers. CSV ignores visible-page position by using a separate non-paginated export contract. |
| D23-08 | CSV is private Pro only. Public demo CSV is unavailable for the first release, including when a private owner cookie accompanies the demo request. |
| D23-09 | Export all matching rows at export-time observation, with fixed report columns, UTF-8 BOM, comma delimiter, CRLF records and schema-aware safe text handling. |
| D23-10 | Synchronous export permits at most 10,000 data rows and 10 MiB encoded output; read acquisition is bounded to 5 seconds and preparation to 10 seconds. One export may prepare at a time per workspace and per initial API process. |
| D23-11 | Finish bounded collection/encoding and fresh access/Pro checks before download headers. Reject overflow or preparation failure without a partial success; release database resources before delivery. |

D23-08 resolves the policy choice in Q-007 here. Earlier documents that mark it unresolved remain historical handoff context; later 24/25/30 must adopt this choice. D23-10 is a selected POC resource ceiling, not measured throughput or an assurance that every query reaches the ceiling within its deadline.

## 3. Common quantity and identity semantics

For each product/bin, **H = on hand**, **R = reserved**, **A = H - R**, with whole units and `0 <= R <= H`. A product/warehouse stock total sums the relevant canonical bins once. Preserve the product's recorded unit; never present an unlabeled sum across different SKUs/units as a useful stock quantity. Row counts, distinct product counts and distinct document counts are different measures.

| Measure | Authoritative meaning |
| --- | --- |
| Incoming purchases | Sum `ordered - received - closedRemainder` for positive receivable lines on Issued/Partially Received POs at the receiving warehouse. Draft and terminal POs contribute zero. |
| Inbound transfer transit | Accepted dispatched-but-unreceived quantity whose destination is the selected warehouse. |
| Outbound transfer transit | The same unresolved obligation viewed from its source warehouse. |
| Workspace transfer transit | Count each unresolved accepted transfer contribution once; do not add its inbound and outbound presentations together. |
| Low-stock product/warehouse | Active product, active warehouse and whole-warehouse A <= the product's nonnegative threshold. Incoming/transit never increase A. |

Product A at threshold 5 with warehouse availability 4 is low; availability 5 is also low. Threshold 0/available 0 is low. Another warehouse's surplus cannot hide this pair. Successful scoped absence establishes eligible known zero, including an active warehouse without bins; read failure does not establish zero. GET/report rendering creates no balance, bin, reservation, stock movement or mutation revision.

Current views use current labels/thresholds with stable identities. PO lines and movement history retain their owning recorded SKU/name/unit/location/source facts after rename/archive; show current identity links separately where useful. A lookup can resolve an authorized archived product for history without making it eligible for a new operation. Archived references never disappear merely because they cannot be selected for new work.

Under valid archive rules, archived stock locations cannot conceal nonzero H/R. Unexpected stock/source inconsistencies must be surfaced safely and escalated under 17/36, not silently removed to manufacture a cleared location, balanced total or successful report. Exact integrity-error response and safe diagnostic fields belong in 30.

## 4. Dashboard metrics and drilldowns

The warehouse control offers All active warehouses and one authorized active warehouse. The default is the former even when there is only one. Display the applied scope explicitly; it is not an all-history selector. Reject a foreign, unknown, malformed or now-archived selection rather than silently broadening scope. An empty eligible warehouse set gives a genuine setup/empty state after a successful read.

| Component | Calculation at the dashboard observation | Destination and preserved scope |
| --- | --- | --- |
| Low-stock SKUs | Distinct product IDs low in at least one selected active warehouse, including eligible known-zero pairs. | Low-stock report with the same active-warehouse set; report labels both product/warehouse row count and distinct SKU count. |
| Open receipts | Distinct Issued/Partially Received POs with at least one positive open receivable line in the selected receiving warehouse(s). | Purchase list/receiving context preserving warehouse set, eligible statuses and positive-remaining predicate. |
| Orders awaiting dispatch | Distinct SOs in Confirmed or Picked at the selected fulfillment warehouse(s). | Sales order list preserving warehouse set and the Confirmed/Picked status union; existing To Pick and Ready to Ship fulfillment views remain distinct under 20. |
| Recent movements | Latest ten immutable physical contributions affecting a selected warehouse, posting time descending then stable movement ID descending. | Movement history with the same affected-warehouse scope; row source links target the authorized source document. |

One SKU low at two selected warehouses produces card **1**, low-stock report **2 product/warehouse rows** and **1 distinct SKU**. A three-line PO with two positive lines produces **1 open receipt**, not two. Draft/cancelled/closed/fully received POs and Draft/Shipped/Cancelled SOs do not enter the corresponding queues.

Recent movement includes opening, receipt, shipment, transfer dispatch/receipt and nonzero count adjustment contributions only. Issue, reservation, release, picking, remainder closure and zero-variance count completion are not physical movements. A transfer row filters by its affected warehouse, not by either warehouse mentioned on the transfer.

The dashboard response reads all four components at one bounded primary snapshot. If a required query fails, the response is unavailable; the client may retain a visibly stale previous observation but cannot combine fresh cards with failed-as-zero cards and label them a single current summary. No component is calculated from the first visible list page.

Drilldown transfers semantic filters through the existing URL/list architecture, resets pagination to page 1 and preserves private/demo context. Exact query encoding is owned by 28/30. A later drilldown is a new observation: unchanged fixtures must agree, while intervening legitimate work may change counts. Display the destination observation rather than silently editing the dashboard's old numbers to claim equality.

## 5. Four report contracts

### 5.1 Current inventory

One ordinary row represents a canonical product/bin balance, with product/SKU/name/unit, warehouse, bin, H, R and A. Retain durable zero balances. Default scope is active products/warehouses/bins, with explicit supported active/archived/all context under 17; do not generate missing combinations for archived masters.

For each eligible active product/warehouse with no recorded balance, expose one clearly marked derived-zero warehouse summary: H/R/A 0, no fabricated bin/balance ID or revision. With an explicit valid bin filter, eligible absent product/bin observations can be derived zero at that actual bin. Never emit both a warehouse missing-balance summary and bin balance rows for the same product/warehouse in one result. Exact row discriminators and stable display identities belong in 30.

Quantity totals describe all matching stock rows, grouped by product/unit, before pagination. A bin filter narrows the displayed stock and its totals. If a low-stock qualifier is applied, determine eligibility from full product/warehouse A before narrowing bins. A derived zero is informative read output, not a trusted count snapshot or postable record.

Incoming purchase and inbound/outbound transit context appears in a separate product/warehouse summary, explicitly labeled with its warehouse scope. It is not repeated as an additive quantity on every bin row and does not change bin totals. Current-inventory CSV exports the stock rows only; the low-stock report supplies the product/warehouse columns for qualifying pairs.

### 5.2 Low stock

One row per qualifying active product/active warehouse contains product/SKU/name/unit, warehouse, threshold, full-warehouse H/R/A, incoming purchases, inbound transit and outbound transit. Include eligible known-zero combinations, even when the warehouse has no bin. The threshold comparison is inclusive and uses available, not on hand or projected supply.

There is no bin filter on this report: its granularity and threshold basis are warehouse-wide. A bin link may open a separate inventory context. Metadata exposes matching pair count and distinct SKU count, avoiding confusion with the dashboard card. Quantity summaries, if shown, are grouped by product/unit and do not add incoming or transit to available.

### 5.3 Outstanding purchase quantities

One row per PO line whose PO is Issued/Partially Received and whose `openReceivable = ordered - received - closedRemainder > 0`. Display stable PO/line identity, PO reference, supplier's recorded name, receiving warehouse, recorded product/SKU/unit, expected delivery date, ordered, received, closed remainder and open receivable.

Use the lifecycle's eligible positive quantity, not an unconditional subtraction across every status. Cancelled unreceived orders retain original ordered history but contribute no open receipt or incoming quantity. Received/Closed/Draft POs are outside this report. Partial receiving reduces only the accepted quantity; closing a remainder removes its expectation without a movement. A PO spanning several eligible lines remains several report rows and one distinct PO.

Quantity subtotals group by product/unit and receiving warehouse; metadata gives matching line count and distinct PO count. No bin allocation is invented for expected goods. Optional expected-date filtering applies to the PO's required date-only field under document 18.

### 5.4 Movements

One row per immutable nonzero physical contribution, retaining movement ID, posting UTC instant, recorded product/SKU/name/unit, affected warehouse/bin, signed quantity, semantic type, source document/reference, actor's permitted display identity and required reason where applicable. Transfer counterpart warehouse is a separate contextual column; it never changes affected-location filtering or duplicates the contribution.

The default list is newest posting first. Posting time is the trusted business event instant under 17, not a claim about exact database commit ordering. Stable movement ID breaks equal-time ties. Actor output excludes email/login/session/credential fields. Source links remain authorized in the current context and cannot switch a public demo browser to a private record.

Summaries expose matching movement count and, where quantities are useful, signed net change grouped by product/unit and affected warehouse. This is movement change within the filter window, not closing stock or reconstructed historical availability. A dispatch -3 and receipt +3 across both warehouses net zero physical bin change while remaining two genuine ledger contributions.

## 6. Filters, dates, ordering and pagination

All selectors resolve in the trusted workspace or fixed demo scope. A client workspace ID cannot change authorization. Validate product/location identity and bin parent agreement before querying; foreign selectors use document 13/30's non-disclosing outcome. Invalid dates, enums, operators, unsupported filters, sort keys or page inputs fail explicitly, never as an unfiltered fallback.

| Filter | Current inventory | Low stock | Outstanding purchases | Movements |
| --- | --- | --- | --- | --- |
| Warehouse | Active default; explicit archive context | Active only | Receiving warehouse | Affected warehouse, including historical context |
| Bin | Supported; validated warehouse parent | Unsupported | Unsupported | Affected bin |
| Product identity / SKU-name search | Supported | Supported | Supported on recorded line fields | Supported on recorded movement fields |
| Master archive context | Active/archived/all per 17 | Active eligibility fixed | History remains eligible by PO state, not current supplier/product status | History remains visible after master archive |
| Low-stock qualifier | Optional, whole-warehouse basis | Always applied | Unsupported | Unsupported |
| Supplier | Unsupported | Unsupported | Scoped supplier identity | Unsupported |
| Date range | Unsupported | Unsupported | Expected delivery date | Posting instant |
| Movement type | Unsupported | Unsupported | Unsupported | Allowlisted semantic families from 17 |

SKU/name search uses document 14's plain literal, outer-trimmed/NFC-normalized, at-most-100-code-point, case-insensitive and accent-sensitive substring policy, with no executable regex/operators. On historical rows, matching recorded fields preserves what the row displays. Exact canonical SKU/product selection uses a scoped identity lookup. Search is applied before row counting/aggregation and does not alter quantity formulas.

Date controls use the workspace's configured timezone, visibly identified. A movement start date includes local midnight; an inclusive end date includes that local calendar day by converting the next local date's midnight to an exclusive UTC endpoint. The query is `[fromUtc, toUtc)`. Use calendar/timezone conversion rather than adding a fixed 24 hours, handle offset changes, and reject unsupported/unresolvable dates; docs 30/34 own validated conversion fixtures and exact DTO representation. Explicit instant inputs, if exposed by 30, must have an offset and use the same half-open interval.

Expected delivery dates are required date-only calendar values under document 18: compare the stored dates inclusively, without translating them to UTC instants. With no expected-date bound, include every otherwise eligible PO line regardless of its expected date, including overdue orders. Missing/invalid persisted expected dates are integrity failures, not an added undated-order workflow or an excuse to silently discard eligible supply. No movement date filter means all authorized history within bounded query execution, not an implicit UTC day. Stock reports are current observations and reject dates that would imply historical stock.

| Report | Default deterministic order | Additional supported sort meaning |
| --- | --- | --- |
| Current inventory | Canonical SKU, stable product ID, warehouse ID, bin ID; derived warehouse zero uses its distinct row key | SKU/name, warehouse, bin, H/R/A, each with complete stable identity tie-breakers |
| Low stock | Canonical SKU, product ID, warehouse ID | SKU/name, warehouse, available or threshold, then product/warehouse identity |
| Outstanding purchases | Expected date ascending, stable PO ID, line ID | Expected date, PO reference, SKU or open quantity, then PO/line identity |
| Movements | Posting UTC descending, movement ID descending | Posting time ascending/descending, always with movement ID in the same direction |

Document 30 must publish a finite encoding for these sorts, including normalized text comparison and deterministic derived-zero placement; arbitrary database sort expressions are forbidden. A row's complete identity makes ties reproducible within an observation.

Pagination is 1-based; omitted page/pageSize means 1/25, pageSize is a whole integer 1-100. Reject malformed, nonpositive or excessive values. A valid page beyond the matching result is empty with truthful matching totals. Apply filters and ordering before pagination. Reset page to 1 on applied search/filter/sort/page-size change; back/forward restores the applied URL state. Row selection or hidden UI columns does not change a report's matching set or CSV.

## 7. Observation and aggregation contract

For one response, row page, matching row count, distinct counts, grouped totals and required source summaries observe **one bounded primary database snapshot**. Use an explicit read-only snapshot transaction when multiple reads are required, following 17 and the eventual 29-31 algorithm. A matching total is computed across authorized matching rows, not the returned page. Aggregate with supported exact whole-integer range checks; a sum overflow fails rather than rounding or silently clipping.

Observation metadata identifies the report, normalized effective filters/sort, workspace timezone, actual observation scope and server observation time. The timestamp labels the response observation; it is not an independently replayable database snapshot token or an exact commit watermark. Exact metadata/header names belong in 30. Release the read snapshot and cursor promptly; never hold them for user navigation or download transfer.

Independent page requests, refreshes and export requests obtain new observations. Concurrent legitimate inserts/state changes can shift rows between pages, so the POC does not promise deduplication or a frozen whole report across browser navigation. The UI labels freshness and offers refresh; it does not reconcile results by inventing rows or summing fetched pages.

**CSV uses the same normalized predicate, aggregation meaning and selected sort at a new export-time observation.** It does not reuse a stale browser row cache. Show “Exports current matching results; data may have changed since this view” with download context. AS-013-C04's 26-row fixture is held unchanged between screen/export assertions; under concurrent updates, AS-013-C07 uses an independent oracle at each actual observation. This explicitly supplies the agreed observation semantics rather than implying a retained cross-request snapshot.

## 8. Access, API boundary and bounded preparation

Use the `/api/v1/dashboard` and `/api/v1/reports` families and corresponding `/api/v1/demo/...` read families already assigned in document 06. Exact methods, child paths, schemas, rate-limit keys, observation headers and domain error codes belong in 30. JSON follows `data`/`meta`; failures use Problem Details with request correlation. CSV success is a file response without a JSON envelope.

Public report requests always use the fixed synthetic demo workspace regardless of owner cookie or selectors. Demo export requests are recognized and denied by the server, without generating CSV or exposing private entitlement information. Public browsing remains read-only and safe-DTO limited. Private Starter direct API export is denied even if a client renders an enabled button; private Pro reads still require the authenticated owner's current workspace access.

The export schema accepts report identity, allowlisted filters and sort, without page/pageSize or arbitrary column expressions. The frontend constructs it from the applied report state rather than forwarding list query parameters. Reject explicit pagination in a direct export request; exporting while viewing page 2 still sends a valid non-paginated request for the entire matching set. URL context cannot establish scope or Pro entitlement.

| Resource / admission | Selected bound and response behavior |
| --- | --- |
| Ordinary dashboard/report database observation | At most 5 seconds of server read acquisition, including coordinated queries; timeout returns a sanitized service-unavailable problem, not empty/partial success. |
| CSV row count | At most 10,000 data rows; header excluded. Detect a 10,001st row with a bounded sentinel and reject the entire export. |
| CSV encoded bytes | At most 10 MiB (10,485,760 bytes), including BOM/header/escaping/record delimiters. Track actual UTF-8 bytes during bounded encoding; reject overflow. |
| CSV preparation | At most 5 seconds acquiring the snapshot result and 10 seconds total server preparation from admitted execution, including encoding/checkpoints. A timeout rejects without headers. |
| Concurrent preparation | At most one per private workspace and one per initial single API process; excess admission returns 429 with a bounded `Retry-After`, without queuing. Release the permit in every completion/failure/abort path. |

These bounds require suitable indexes, projected fields, cursor batch sizes and bounded intermediate allocation. A row limit does not justify loading an unbounded master/cartesian dataset first. Select queries that can stop at overflow, enforce read/deadline cancellation, and bound strings through owning contracts. Resource limits and read cancellation must be qualified on the actual replica-set/hosting topology in 29-35. Multiple API replicas would require coordinated admission or an explicitly revised policy before deployment; no Redis/service is introduced by this specification.

Authenticate/authorize and check current Pro at request admission. Acquire a preparation permit; collect and validate the matching scoped result at one bounded snapshot, then close the read transaction. Encode the complete bounded CSV in memory. Immediately before success headers, freshly revalidate session/workspace access and current Pro. If access/plan was revoked, discard output and return the owning 401/403 problem. This final check is the export admission checkpoint; a later plan change does not recall an already admitted download. Documents 24/30/31 must preserve this defined ordering without claiming a download can be undone.

Row/byte overflow returns an actionable 422 report-limit problem asking the owner to narrow supported filters; this is distinct from HTTP request-body size 413. Deadline/read failure returns 503; excessive concurrent preparation returns 429. No silent row truncation, automatic background job or success attachment containing an error record. Exact problem codes and safe details are assigned in 30.

After successful preparation/checkpoint, respond with `text/csv; charset=utf-8`, attachment disposition, accurate `Content-Length`, request correlation and `Cache-Control: no-store`. Use a server-generated ASCII filename such as `stockroom-movements-20261202T100000Z.csv`; the basename uses an allowlisted report slug and UTC instant, never raw search text, contact names or user-supplied paths. All private/demo JSON, CSV and errors remain no-store under 13.

Before output starts, failures return Problem Details and no attachment. After headers/output start, abort the response on transfer failure; never append JSON or claim a complete CSV in logs/UI. Cancel preparation on a disconnected request where possible, close cursors/transactions and release permits/buffers. No stock/source mutation or accepted posting operation is created by reporting.

## 9. CSV schema, encoding and spreadsheet-safe values

Use the selected `csv-stringify` dependency from document 03, explicit fixed columns/header and explicit UTF-8 BOM, comma delimiter, double-quote escaping and CRLF record delimiters. Header-only CSV is a valid successful zero-match export, distinct from a failed query. Do not add a title/preamble, filter comment row, totals footer or non-data error row that breaks the schema. The library documents its [BOM](https://csv.js.org/stringify/options/bom/), [record-delimiter](https://csv.js.org/stringify/options/record_delimiter/) and [formula-escaping](https://csv.js.org/stringify/options/escape_formulas/) options; these are configuration capabilities, not proof of the application's correctness.

Every row begins with `Observed at UTC` and `Workspace timezone`, followed by the fixed ordered report columns below. Use ISO UTC instants, ISO date-only values and canonical whole-number decimal quantities with no localized grouping/unit suffixes. Empty optional text/date values are empty cells. Current inventory's absent bin is empty with explicit row kind; zero quantities are numeric 0. Empty-result observation context is carried in the response metadata headers defined by 30, since no data row can carry it.

| Report | Fixed columns after the two common observation columns |
| --- | --- |
| Current inventory | Row kind; Product ID; SKU; Product name; Unit; Warehouse ID; Warehouse; Bin ID; Bin; On hand; Reserved; Available |
| Low stock | Product ID; SKU; Product name; Unit; Warehouse ID; Warehouse; Threshold; On hand; Reserved; Available; Incoming purchases; Inbound transit; Outbound transit |
| Outstanding purchases | PO ID; PO reference; PO line ID; Supplier; Product ID; SKU; Product name; Unit; Warehouse ID; Receiving warehouse; Expected delivery date; Ordered; Received; Closed remainder; Open receivable |
| Movements | Movement ID; Posted at UTC; Product ID; SKU; Product name; Unit; Warehouse ID; Affected warehouse; Bin ID; Affected bin; Type; Quantity delta; Source ID; Source reference; Actor; Reason; Counterpart warehouse |

These are semantic CSV header names/order for version 1; document 30 owns the executable projection/types and any deliberate schema-version change. Source IDs/labels never authorize their own lookup. Do not include supplier/customer email/phone/address, credentials, session identifiers, operation keys, internal persistence documents or raw request payloads. Reports contain no money columns requiring guessed currency conversions.

Apply formula safety **by validated column type**, before CSV serialization:

1. Numeric quantity columns accept only server-validated, exactly representable whole numbers. Preserve actual numeric values through the serializer; negative movement quantity `-3` remains numeric `-3`, not apostrophe-prefixed text. Reject non-finite, fractional, out-of-range or text-in-numeric values.
2. Treat names, SKUs, units, IDs, references, actor labels and reasons as text. For dangerous formula prefixes, prepend one apostrophe to the original text without trimming or deleting its contents. Detect ASCII `=`, `+`, `-`, `@` and their fullwidth forms, leading tab/CR/LF, and a dangerous prefix exposed after leading whitespace/control characters. This application guard supplements the library's first-character rule. Do not enable formulas to preserve appearance.
3. Keep `escape_formulas: true` as serializer defense and prevent double-prefixing text already neutralized by the application guard. Do not stringify numeric fields prematurely. The [pinned 6.9.0 source](https://raw.githubusercontent.com/adaltas/node-csv/csv-stringify%406.9.0/packages/csv-stringify/lib/api/index.js) distinguishes original numeric negative fields from text while escaping formulas; qualify that behavior against the installed locked version and after dependency changes.
4. Let the CSV library escape delimiters, quotes and embedded newlines. Spreadsheet formula protection and CSV quoting are separate responsibilities; quoting alone does not make formula text safe. Safety prefixes intentionally change parsed text bytes; retain the original database value and document the transformation in the export help.

Text `-3` is protected text while movement number -3 is numeric. `=1+1`, whitespace followed by `@...`, delimiter-bearing names, embedded CR/LF, quotes and fullwidth formula prefixes need independent fixtures. Numeric-looking identifiers such as SKU `000123` remain string fields without numeric coercion in the application. CSV has no reliable spreadsheet type schema: import identifier columns as text to preserve leading zeroes; do not use executable `="..."` formulas as a formatting workaround. Qualification must record the supported spreadsheet import behavior rather than claim universal application compatibility.

## 10. UI, client state and download lifecycle

The dashboard uses labeled cards and accessible links with the warehouse scope/observation visible. Report navigation names all four reports. Report pages show applied filters, timezone/date meaning, matching count, grouped metric labels, stable pagination and a clearly labeled export action. Preserve the distinction between SKU count, product/warehouse rows, PO lines and document counts. Tables use document 08's keyboard/focus/labels/contrast/reflow and accessible responsive behavior; color alone cannot encode low stock or movement sign.

Starter sees an explanation that CSV requires simulated Pro and a settings/billing destination; all four reports remain usable. Private Pro sees export preparation/busy/failure/download states. Demo displays a read-only sample banner and explains that sample CSV is unavailable. No real payment or public signup flow is introduced. Controls explain selected row/byte bounds before an attempted overlarge download.

TanStack Query owns server reports with keys including access context, report, normalized filters/sort and pagination. URL owns applied list state under 07; temporary search entry may remain local until applied. Do not persist private reports, CSV bytes, tokens or forms in localStorage/sessionStorage/service-worker caches. Stock/source/threshold/archive/plan changes invalidate affected dashboard/report views through the owning mutation policy. No optimistic client recomputation replaces backend quantities.

Distinguish initial loading, genuine no matches, known zero, invalid filter, permission/plan denial, unavailable/offline, stale background results and export failure. Keep old results visibly stale only within the same authorized filter/context; a new scope cannot display old rows as its matches. A disabled/unresolved query is not an empty report. Failed refresh does not rewrite stock or erase an accepted source operation.

Download with native Fetch under the existing same-origin session policy. Verify successful status, expected CSV media type and complete bounded response before creating a Blob/object URL. Compare actual bytes with the declared length under the deployment's transfer-encoding policy; 35 must preserve a verifiable length or specify equivalent complete-transfer validation. Parse Problem Details on pre-output failure; never save an HTML login page or JSON problem as `.csv`. A network abort or byte mismatch is a failed download, not a complete file.

Check the current access epoch before displaying success, creating the download link or triggering it. A response from retired private/demo context is discarded. Abort on navigation/sign-out/context retirement where appropriate; release buffers and revoke object URLs after use/unmount. Download preparation is a read operation, not a stock mutation or idempotent posting intent. A retry obtains a new observation and fresh eligibility; it is not a replay of a stored export. Browser success means a complete file was prepared/offered, not proof that the user saved or imported it.

## 11. Module ownership and operational behavior

`backend/src/modules/dashboard/` composes summary/drilldown projections; `backend/src/modules/reports/` owns report query composition, fixed CSV projection, bounded preparation and admission. Inventory retains canonical balances/reservations/movements; purchase/sales/transfer/product/location modules retain source models and policies. Use narrow scoped read interfaces/projections with the same snapshot session; do not duplicate models, import controllers cyclically or store dashboard totals as a second stock truth.

Shared validated public query/output contracts belong in `packages/contracts/src/`; frontend feature/pages follow document 04. Backend services receive trusted context from 12/13, construct allowlisted database queries and pass the observation session through collaborators. Exact indexes must support scoped identity/type/date/order predicates and measured literal search under 29/34. No materialized report collection, cron refresh or external search engine is required.

Operational logs use safe allowlisted route/report/status/duration/row-byte-count/rejection-category/request-correlation fields. Do not log full URLs, search strings, query/body payloads, CSV content, session data, private contacts or raw database errors. Document 36 owns safe timeout/overflow/disconnect observation and recovery diagnostics. Reporting failures never trigger automatic balance repair or source/status mutation.

## 12. Acceptance coverage and independent oracles

The planned [P10-S01 inventory/dashboard sprint](Implementation/Phase_10_Dashboard_Inventory_and_Reports/P10-S01_Inventory_Search_Dashboard_Metrics_and_Drilldowns.md) and [P10-S02 reports/export sprint](Implementation/Phase_10_Dashboard_Inventory_and_Reports/P10-S02_Operational_Reports_Filters_and_CSV_Export.md) own future execution slices. Dependencies include trusted access, source lifecycles, canonical quantities, exact query contracts and consistent fixtures. These links create no tasks or completed checks.

| Existing coverage | Required observable assertions |
| --- | --- |
| FR-DSH-001, FR-DSH-002; AS-017-C06 | Distinct SKU/PO/SO definitions, active-warehouse scope, recent physical contributions and faithful scope/status drilldowns, including empty and failed reads. |
| FR-REP-001, FR-REP-002; AS-013-C01 | Four independently calculated report sets, known zero, active/archived history, inclusive threshold, source eligibility, per-product/unit totals and no incoming/transit double count. |
| AS-013-C02, AS-013-C03; FR-APP-002 | Stable 26-row pagination fixture, literal search, URL/back/forward/reset, invalid/foreign filters, max 100 and valid beyond-range empty page. |
| FR-REP-003; AS-013-C04 | Private Pro export from either page includes every matching row once in the same selected order, using the declared export-time observation. |
| NFR-010; AS-013-C05 | Independent CSV parser/byte and spreadsheet import fixtures, formula/text/numeric distinction, BOM/CRLF, delimiters/quotes/newlines, zero matches and fixed column order. |
| AS-013-C06; AS-011-C01 through AS-011-C03 | Starter report inclusion/CSV API denial; Pro success; exact/over row-byte limits, concurrent admission, deadline, entitlement loss, pre-header and interrupted-transfer failures. |
| AS-013-C07 | Workspace calendar/offset boundaries, required date-only expected dates/overdue inclusion, bounded snapshot consistency and explicitly new observations during concurrent work. |
| NFR-003; AS-010-C01 through AS-010-C06; FR-DEM-002, FR-DEM-003 | Foreign selectors/counts/links/CSV; fixed demo scope with owner cookie; public export denial; safe DTOs and retired-epoch completion/blob/cache isolation. |
| FR-PLN-004; AS-012-C04 | Downgraded owner retains included reports and authorized completed transfer/movement history while new CSV admission is denied. |
| NFR-006 through NFR-008; AS-017-C07 through AS-017-C10 | Loading/known-zero/empty/error/stale/busy distinctions; filter/state consistency; keyboard/focus/contrast/reflow; accepted source refresh failures remain truthful. |
| NFR-012, NFR-014, NFR-017, NFR-018; AS-018-C04 through AS-018-C07 | Isolated reproducible fixtures, measured representative workload and bounds, safe evidence/logs and actual traceability; no inferred pass from a matching card. |

### Metric and stock oracle

Use synthetic SKU P with threshold 5 and unit pieces. Warehouse A has bin A1 H10/R4 and A2 H2/R1: warehouse H12/R5/A7, so P is not low there. Warehouse B has H5/R1/A4: P is low there. A second active SKU Z with threshold 0 and no balances is known zero and low at both active warehouses. All-active dashboard low-stock SKUs is **2**, low-stock report rows **3**; warehouse A card is **1**, warehouse B card **2**. Queries create no missing balances.

Separately, eligible P purchase lines at B use two receivable POs: ordered10/received3/closed0 (open7) and ordered2/received0/closed0 (open2) give incoming **9**. There are two receivable PO IDs. Draft ordered100 and genuinely Closed ordered8/received3/closed5 contribute zero. (Corrected 2026-12-07 under P00-S02-T006 / C32-01 / DEC-019: an Issued/Partially Received source cannot carry a partial closed remainder.) A dispatched unresolved transfer of P quantity3 A→B gives outbound A3/inbound B3/workspace transit3; B A remains4. No purchase or transit quantity changes the low-stock eligibility calculation. These branch inputs must be independently seeded with coherent source/history, not patched into a deployed workspace.

Separate SO fixtures include one Confirmed, one Picked, one Draft and one Shipped in A: awaiting dispatch **2**. A three-line PO with two positive eligible lines verifies one queue document versus two report lines. Source transitions are checked at a consistent observation to establish receipt/closure/shipment/count/transfer effects without duplicating movements.

### Matching-row and failure oracle

Use the movement report for AS-013's warehouse/date fixture: exactly 26 independently enumerated matching contribution IDs, one additional row outside the warehouse, one outside the UTC interval derived from the chosen workspace dates, and a foreign-workspace row. Hold writes fixed for the page/export comparison. Assert exact ordered IDs: page 1=25, page 2=1, total26; export from either page=26, with neither excluded nor foreign row. Do not calculate expected IDs by calling the implementation's report filter helper.

Separate concurrency fixtures accept a source posting between page/export requests and assert the declared new observation, not frozen 26 forever. During one response, inject a source state transition between internal reads and verify coherent snapshot rows/totals/incoming/transit. Include a timezone with an offset transition to distinguish calendar days from fixed 24-hour arithmetic; no location/currency assumption substitutes for configured timezone.

Test 10,000 versus 10,001 rows, exact encoded byte ceiling versus one byte over, multi-byte Unicode/formula-prefix/quote expansion, zero rows, prepare permit contention, query/encoding deadline, session/plan change before checkpoint, disconnect during preparation and transfer interruption. Assert no attachment before complete preparation, no silent truncation, no appended JSON, accurate complete bytes and no “saved” claim on failure. Tests run only in isolated synthetic environments.

Use Vitest for metric/filter/encoding policies, Supertest for authorization/filter/error/download behavior, real MongoDB replica-set integration for observation/source races, and Playwright for dashboard drilldowns, report URL state, download/error/access transitions and accessibility. Documents 34/37 own exact procedures, measured environment/revision, expected/observed evidence and limitations. No test has run through this authoring request.

## 13. Remaining contracts and decision handoff

| Existing question/dependency | Established here | Remaining owning work |
| --- | --- | --- |
| Q-002 | Dashboard distinct counts, four row granularities, inclusive low-stock/known zero, purchase-only incoming and separate transit with no additive duplication. | Exact typed rows/derived keys/aggregation queries/indexes and independent integration fixtures in 29/30/34. |
| Q-003 | Supported filters/date meanings, defaults/tie-breakers, per-request observation, complete matching-row export, selected limits and error classes. | Literal query/metadata/header/error schemas, timezone conversion, bounded snapshot/cancellation algorithm and measured qualification in 28-31/34/35. |
| Q-004 | Reports use configured workspace timezone; no inferred timezone/currency, valuation or monetary aggregation. | Carry exact configuration/formatting contract from 12 into DTOs and browser components in 26-30. |
| Q-006 | Physical contribution/source identity retained, no report-side posting or durable export replay. | Exact history/source link/actor/type fields and download methods in 29/30; source posting identity remains 31. |
| Q-007 | Resolved first-release choice: no public demo CSV; private Pro export mandatory, public four-report browsing remains supported. | Carry D23-08 into 24/25/30 and demo/plan/security tests; reconcile decision/status records when their authoring is requested. |
| Q-008, Q-009 | Preserve archived/completed history and downgraded read access; apply owning lifecycle eligibility without inventing stock/PO/SO states. | Exact history selectors/snapshots and eligibility projections in domain contracts/29/30. |
| Q-010, Q-011 | Explicit row/byte/read/preparation/concurrency ceilings, one-process admission assumption and required real observation/download/browser checks. | Representative data sizes, indexes/query plans, RAM/proxy/transfer behavior, browser/spreadsheet matrix and measured capacity evidence in 29-36. |

Carry these choices into later specifications, plans and traceability when requested. Missing exact wire/storage/qualification contracts remain implementation dependencies. This step authors only this file; it does not update the index, earlier specifications, implementation plans or completion records.

## 14. Addendum — dashboard trends endpoint (2026-12-14)

| Decision | Selected rule |
| --- | --- |
| D23-12 | Add additive `GET /api/v1/dashboard/trends`, mirrored read-only at `GET /api/v1/demo/dashboard/trends` under the existing D25-03/D25-04 demo-binding rules. It supplements, and does not replace or change, the existing `GET /api/v1/dashboard` summary in §4. |
| D23-13 | Query accepts an optional `range` of `7 \| 14 \| 30 \| 90` (whole days), defaulting to **14**, plus the same warehouse-scope selector as `GET /api/v1/dashboard` (All active warehouses, or exactly one authorized active warehouse; invalid/foreign/archived selectors fail the same way as §4). |
| D23-14 | Response returns `warehouseScope` (echoing the resolved scope and its up-to-3 active warehouse IDs), `rangeDays`, `movementSeries` and `operationSeries`, each a day-by-day array of at most `rangeDays` entries at the workspace's configured calendar/timezone. |
| D23-15 | `movementSeries` is warehouse-scoped like §4's dashboard: each day reports counts of physical contributions (receipt, shipment, transfer dispatch, transfer receipt, count adjustment) affecting the resolved warehouse scope, using the same physical-contribution definition as §4's recent-movements card and document 17's movement semantics. |
| D23-16 | **`operationSeries` is workspace-wide and is not warehouse-scoped**, regardless of the request's warehouse selector. Each day reports workspace-level operation counts (purchase receive, sales ship, transfer dispatch, transfer receive, count post) across all of the workspace's warehouses. This is a deliberate exception to the otherwise-shared warehouse-scope contract in §4/§6, so that the trend chart can show whole-workspace operational cadence alongside a warehouse-scoped movement trend; the UI must label the two series' differing scope explicitly rather than implying both reflect the selected warehouse. |
| D23-17 | The endpoint uses the same bounded-snapshot semantics as §7: one bounded primary observation per request, no cross-request retained snapshot, and the same `/api/v1/dashboard` 5-second read-acquisition bound and `expensive-read` rate-limit class from document 30. Public demo requests always use the fixed synthetic workspace and are denied the same way as any other recognized demo mutation would be denied if attempted (this is a read-only endpoint; no mutation path exists). |

Exact DTO field names/types are `warehouseScope`, `rangeDays`, `movementSeries[].{date, receipt, shipment, transferDispatch, transferReceipt, countAdjustment}` and `operationSeries[].{date, purchaseReceive, salesShip, transferDispatch, transferReceive, countPost}` as currently implemented in `packages/contracts/src/reports.ts` and `backend/src/modules/reports/reportReadService.ts`/`trendReadService.ts`; document 30 should carry these literal shapes forward if/when it is updated. Chart presentation of this data is owned by document 08/26/27's charting addenda. No new CSV column, report row or dashboard metric is introduced by this endpoint; it is additive and does not change §4's existing dashboard summary contract.

## 15. Addendum — KPI/Chart presentation wrappers (2026-12-14)

| Decision | Selected rule |
| --- | --- |
| D23-18 | Dashboard KPI tiles and report summary charts use shared `KpiCard` / `ChartCard` presentation wrappers (document 27 D27-17/D27-18) around the existing §4 dashboard fields, §14 trends endpoint and report `summary.groups` data. No new endpoint, metric or aggregation is introduced; scope labels from D23-16 remain required. |

Browser/visual verification of the wrappers remains P14 / document 34 and is NOT RUN by this addendum.

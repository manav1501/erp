# 14 - Product Catalog Specification

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/14_Product_Catalog_Spec.md`  
> Status: authored catalog domain specification; no catalog implementation or acceptance checks executed.

## 1. Purpose and authority

Define product creation/editing, workspace SKU identity, category/unit/threshold/default pricing, search, product stock context and safe archival. This specification elaborates **FR-CAT-001 through FR-CAT-003**, UJ-004 and the catalog assertions in AS-009, AS-015 and AS-017 from the [requirements](02_Features_and_Requirements.md) and [journeys/acceptance specification](10_User_Journeys_and_Acceptance_Criteria.md).

Use the [proposal](../Stockroom_ERP_Project_Proposal.md), [repository rules](../AGENTS.md), [index](README.md), [overview](01_Project_Overview.md) and [POC scope](11_POC_Scope_and_Future_Roadmap.md). Preserve the [stack](03_Tech_Stack.md), [source layout](04_Project_Structure.md), [database architecture](05_Database_Design.md), [API conventions](06_API_Design.md), [client state](07_State_Management_Architecture.md), [UX guidelines](08_UI_UX_Guidelines.md) and [system flows](09_System_Architecture_and_Data_Flow.md).

[12_Authentication_Workspace_and_Profile_Spec.md](12_Authentication_Workspace_and_Profile_Spec.md) owns workspace currency/settings rules. [13_Security_Privacy_and_Workspace_Isolation.md](13_Security_Privacy_and_Workspace_Isolation.md) owns trusted context, scoped access, demo restrictions and privacy. They apply to catalog services as well as screens.

This document owns product behavior and the product portion of Q-002/Q-008. [17_Inventory_Balances_Movements_and_Audit_Spec.md](17_Inventory_Balances_Movements_and_Audit_Spec.md) owns authoritative stock reads; [23_Dashboard_Reports_and_CSV_Export_Spec.md](23_Dashboard_Reports_and_CSV_Export_Spec.md) owns report/observation semantics. Exact stored fields/indexes, wire DTOs and conflict algorithms remain in documents [29](29_Data_Model_Spec.md), [30](30_API_Contract_Spec.md) and [31](31_Inventory_Transactions_Concurrency_and_Idempotency.md).

The decisions below must be carried into those later contracts rather than redefined in a form or controller. Linked future files may be absent. This request creates only this file; it does not generate code, records, other specifications or implementation progress.

## 2. Included scope and selected domain decisions

Both Starter and Pro owners can create, edit, find, inspect and archive eligible products in their authorized workspace. No catalog-specific product-count cap is specified. Public demo visitors may browse explicitly supported synthetic product/stock views, never create/edit/archive products.

Categories and units are bounded product attributes, not separate administrative modules. The POC includes no variant matrix, bundles/BOM, barcode scanning, expiry/serial/lot tracking, product images/uploads, bulk import/edit, price lists, tax engine, automatic replenishment or valuation. A unit label does not introduce packaging conversion or fractional stock.

The **D14** labels are local design decisions, not new requirements, tasks or claims of implementation.

| Decision | Selected first-release behavior |
| --- | --- |
| D14-01 | Product identity is a stable internal ID; SKU is canonical ASCII uppercase, unique within the workspace across active and archived products. |
| D14-02 | SKU is immutable after creation and remains reserved when archived; no SKU reassignment, hard delete or unarchive action is included. |
| D14-03 | One optional category label and one required unit label per product; no category/unit master collections or conversion factors. |
| D14-04 | Unit may be corrected only before the product has ever been referenced by stock or a persisted business document. After first reference it is immutable. |
| D14-05 | Required threshold is a nonnegative whole-unit quantity. Low stock means available quantity is less than or equal to threshold for one product in one active warehouse. |
| D14-06 | Default cost/price are nonnegative integer minor-unit amounts in the configured workspace currency; accepted catalog changes never rewrite saved order amounts/snapshots. |
| D14-07 | Archive requires zero stock/reservations/incoming/transit and no nonterminal dependent work, including drafts. History remains readable. |
| D14-08 | Create/edit/archive never changes physical balances, reservations, movements or order lifecycle. Opening stock uses the separate auditable inventory workflow. |
| D14-09 | Edits/archive use explicit baseline revision checks; currency/unit/eligibility admission participates in the real shared conflict protocol. |

These refine choices left open by earlier documents. They are intentionally limited POC rules; do not silently add reactivation, SKU aliases, unit conversion or forced archival to bypass them.

## 3. Product concepts, fields and validation

The following are domain concepts, not a final Mongoose schema or JSON interface. Document 29 fixes persisted names/types/indexes; document 30 fixes request/response fields, exact revision/currency-context representations and validation errors.

| Concept | Required domain rule | Editability |
| --- | --- | --- |
| Internal identity/workspace | Stable ObjectId-based identity and server-derived workspace relationship under document 05. | Never a client-selected owner/workspace or editable identity. |
| SKU | Trim outer whitespace, uppercase ASCII letters, then require 1-64 characters matching `[A-Z0-9][A-Z0-9._-]{0,63}`. Reject internal spaces, slashes, non-ASCII and other characters. | Required on create; read only afterward. |
| Name | Required plain text, 1-160 Unicode code points after outer trimming and NFC normalization; reject invalid Unicode, line breaks/control characters. Preserve case/internal spacing. | Editable while active. |
| Category | Optional plain-text label, 1-80 code points when present, with the same text normalization rules; no hierarchy or separate identity. An explicit clear uses the document 30 null contract. | Editable while active. |
| Unit | Required plain-text label, 1-24 code points after the same normalization. Describes the indivisible stock unit, such as piece, box or ream. | Editable while active and never referenced; section 6 governs the lock. |
| Low-stock threshold | Required integer `>= 0`, within the shared supported quantity range. Zero is meaningful, not disabled/blank. A new form may start at explicit zero. | Editable while active. |
| Default purchase cost | Required integer minor-unit amount `>= 0`, within the supported money range; a new form may start at explicit zero. | Editable while active. |
| Default sales price | Same amount/currency rules as default cost. No rule requires price to exceed cost. | Editable while active. |
| Currency context | Values belong to the configured workspace currency; the server validates the client's reviewed currency context. | No independent per-product currency selector. |
| Active/archive state | Created active; archive only through the checked action. | No arbitrary status patch. Archived products are read only. |
| Revision/timestamps | Public edit revision and UTC creation/update/archive provenance as applicable. Distinguish edit revision from eligibility/control changes. | Server-controlled. |

Validate the same SKU canonicalization for uniqueness, search and create-response reconciliation. Do not apply locale-specific transformations to SKU or silently replace unsupported punctuation. For example, ` pen-a4_01 ` becomes `PEN-A4_01`; `PEN A4` is invalid. The resulting canonical SKU is displayed and reviewed before submission.

Different products may share a name/category/unit. Category/unit text is rendered as escaped text, not HTML or executable content. Do not auto-title-case labels, infer pack sizes from names, or merge products because their descriptions look similar.

Blank required numeric inputs fail validation rather than becoming zero. Reject fractional/negative/unsafe quantities and amounts, scientific notation/coercion not allowed by the shared input contract, and overflow in any conversion/arithmetic. The exact supported maxima and BSON/JSON representation remain documents 29/30 decisions; all consumers must use those bounds rather than unrelated form limits.

No catalog field may accept on hand, reserved, available, incoming, transit, actor, plan, workspace ownership, posting timestamps or raw database updates. Reject unsupported fields and privileged changes with the documented input error; do not silently mass-assign them.

## 4. SKU identity and creation

### 4.1 Uniqueness and retained identity

Enforce the unique tuple **authorized workspace + canonical SKU** in the database across all product states. An application precheck can improve feedback but cannot replace the unique constraint. Concurrent create attempts for `PEN-01` and `pen-01` in the same workspace yield one product and a duplicate conflict; the same SKU in an unrelated workspace is permitted and must not be disclosed.

Archival does not free the SKU. Duplicate feedback may identify the matching active/archived product only within the current authorized workspace. Never return another workspace's record or treat a foreign SKU match as a local duplicate.

SKU remains immutable even for an unused product. The edit form displays it with the identity rule; the API rejects a different SKU rather than creating an alias or moving history. A submitted unchanged SKU is permitted only if document 30 explicitly includes it in the edit shape; it cannot authorize a change. No delete/recreate workaround is part of the product workflow.

### 4.2 Create flow and currency admission

1. Resolve current eligible owner/workspace and obtain the configured currency/context needed to enter default amounts. Do not infer currency from sample cities or plan USD prices.
2. Validate all fields together and review canonical SKU/unit/currency. There is no opening-stock cell in this form.
3. Submit once through the protected API boundary. A new resource has no prior product revision; exact currency-context validation belongs in document 30.
4. In the coordinated transaction, validate current currency assumptions, participate in the workspace currency-control write, enforce SKU uniqueness and create the active product coherently.
5. Return the committed safe product/revision. Refresh applicable catalog lists/selectors and workspace currency eligibility; initialize no physical stock or fabricated movement.

As selected in document 12, persisted cost/price fields make the product currency-bearing even when both are zero. Creating a product does **not** establish the permanent first-posting lock, but it blocks a later effective currency change through the existing monetary-data guard. Tell the owner to choose currency before catalog setup; do not omit this consequence until a settings edit fails.

If currency change wins a concurrent race, reject/reload/review a create formed in the old currency. If product admission wins, a different currency change must fail its blocker check. Never relabel the same entered numbers with a newly accepted currency. Exact fields/conditional writes/retry handling are document 29/31 work; a transaction containing only an unchecked workspace read cannot pass this rule.

## 5. Money defaults, editing and historical snapshots

### 5.1 Meaning of defaults

Default cost initializes a newly selected PO line's permitted cost; default price initializes a newly selected SO line's permitted price. They are catalog defaults, not accounting cost layers, inventory valuation, exchange rates, tax-inclusive pricing or financial reporting.

The UI may accept a human-readable major-unit string only through the shared exact conversion contract for the configured currency exponent. API/stored amounts use validated minor units. Reject unsupported precision instead of rounding silently; do not assume all currencies have two fractional digits. Actual currency metadata and supported ranges belong in documents 29/30.

Once a line has a saved amount/quantity/currency and required descriptive snapshot, a product edit/refetch must not change it automatically. For example, a recorded line at **1250 minor units** remains 1250 when the catalog default becomes 1500. Future new lines may initialize from 1500; neither event rewrites the earlier source/receipt/shipment history.

Documents [18](18_Purchase_Orders_and_Partial_Receiving_Spec.md), [19](19_Sales_Orders_and_Reservations_Spec.md), [20](20_Picking_and_Shipment_Confirmation_Spec.md) and 29 own exact snapshot fields/freeze points and any deliberate draft-line edits. The product service never cascades default/name/category changes into existing line arrays, even while an order is still Draft.

### 5.2 Active product edit

Load the authoritative detail/revision before initializing React Hook Form. Allow only the eligible fields in section 3. Save them as one atomic product edit with `expectedRevision`; invalid money, a unit-lock violation or a currency conflict rejects the entire save, without partially applying a new name/category.

The backend revalidates workspace access, active state, revision, monetary context and any unit/eligibility controls. Advance the product edit revision for an accepted material change. Exact no-op semantics and control-field separation belong in documents 29/30; do not expose raw Mongoose `__v` or treat an inventory observation as an edit revision.

No optimistic server-record replacement or automatic mutation retry. A stale product save returns `409`, preserves useful local input and offers explicit reload/review. Background refetch must not overwrite dirty values or move their baseline revision forward. Reset to accepted values only after a known save or deliberate reload.

Changes to threshold/name/category/current defaults may refresh current displays/metrics; they do not change stock, source quantities, timestamps or accepted historical snapshots. Archived products reject ordinary edits and stay useful for historical inspection.

## 6. Unit semantics and reference lock

One quantity means one indivisible unit in that product's recorded unit label. A box product counts boxes; it does not implicitly count the pieces inside. Whole-unit receiving/reservation/shipment/transfer/count rules remain BR-003. There are no base/purchase/sales unit conversions or mixed units for one product.

Before first reference, the active owner may correct the unit label. Once the product has ever appeared in a saved business line, count, stock balance/reservation/movement or other persisted operational reference, retain a monotonic **unit is in use** fact and reject a different unit. A zero balance, cancelled draft, completed zero-variance count or archived document does not erase that usage fact.

An unchanged unit value is not a conversion and may accompany an otherwise valid edit if included by the contract. After the lock, representing a genuinely different stock unit requires a different product identity/SKU; this POC does not migrate/convert existing stock through catalog editing.

Unit edit and first dependent admission must coordinate through a genuinely modified product eligibility/control boundary. The dependent coordinator validates the product's active state and unit context when saving its reference. If unit edit wins, a request formed against the old unit must refresh/review; if reference admission wins, unit change rejects. Do not accept incompatible line quantities merely because both requests independently read the product before writing different records.

Document 29 must represent the durable usage/control fact; document 31 must establish conditional-write ordering and real contention tests. Do not infer reference absence only from current on-hand quantity or delete a zero balance to unlock units.

## 7. Threshold and stock context

### 7.1 Product contribution to low-stock semantics

The product has one threshold, applied consistently to each active warehouse rather than a separate per-bin/per-warehouse threshold configuration. For product `p` in active warehouse `w`:

```text
onHand(p, w)   = sum of its eligible bin on-hand quantities in w
reserved(p, w) = sum of its matching current bin reservations in w
available(p,w)= onHand(p,w) - reserved(p,w)
lowStock(p,w) = active product AND active warehouse
                AND available(p,w) <= product threshold
```

Expected purchase quantities and in-transit units do not increase available quantity or suppress a low-stock result before receipt. This resolves the comparison/basis/scope portion of Q-002 for products. Documents 17/23/30 must use this same predicate in inventory, dashboard/report drilldowns and eligible CSV; they still own incoming/transit classification and observation/date contracts.

The bin sums must reflect all applicable current physical stock/commitments in that warehouse, not just the current table page. Location rules must prevent an archived bin from hiding nonzero stock/reservations; unexpected inconsistent location state is not permission to exclude quantities silently. Document 17 owns the exact reconciled query.

| Example | Expected interpretation |
| --- | --- |
| Threshold 5, on hand 10, reserved 6 | Available 4; low stock. |
| Threshold 5, available 5 | Low stock at the inclusive boundary. |
| Threshold 0, available 0 | Low stock; zero does not disable the threshold. |
| Warehouse A available 4, B available 100, threshold 5 | A is low, B is not; combined stock cannot hide A's shortage. |
| Available 0, incoming 20, transit 5, threshold 5 | Still low until eligible receipt increases physical destination stock. |

When no warehouse is selected, stock views/report consumers retain warehouse groups or clearly identify affected warehouses; a workspace-wide total alone is not the per-warehouse low-stock result. Do not add values with different product units or compare a multi-product sum against one product's threshold.

A successfully authorized aggregate can establish zero for an active product/warehouse with no stock rows. An unavailable/failed query cannot. The relevant stock/report owners must include eligible zero-stock product/warehouse combinations so a new/out-of-stock product does not disappear merely because no balance document exists. Do not generate persistent zero balances from a catalog list render.

### 7.2 Product detail stock and movement links

Show the product's current identity/category/unit/status, defaults in workspace currency and threshold. Expose server-authoritative warehouse/bin stock context with on hand, reserved and available separated; show incoming/transit separately only through their finalized inventory read contract.

Support an authorized warehouse filter for detailed stock context. An all-warehouse view keeps groups distinguishable. Link to the corresponding filtered inventory and physical movement history using stable product identity, with readable SKU/name context. Search/display text must not become the only relationship key.

Movement detail preserves its recorded product/SKU/unit/actor/time/source facts under document 17/29. A current product label may be shown separately; never present a changed default/name as if the old transaction was rewritten. Reserved/released order events remain sales history, not fake physical movements.

Large stock/history result sets use their owning pagination/observation contracts; do not embed an unbounded history or calculate stock from a movement page in React. Archived products remain reachable from historical links and explicit archived catalog views.

## 8. Archive eligibility and retained history

### 8.1 Required blockers

Archive is an explicit active-to-archived action with a baseline product revision and an owner confirmation naming the product/SKU. No mandatory reason is added to this ordinary catalog action. There is no force archive, hard delete, SKU release or restore command in the first release.

The backend may accept archive only when all the following are true across the product's whole authorized workspace, not just a selected warehouse/page:

- On hand and reserved quantities are zero in every bin; no unmatched active reservation remains.
- No receivable purchase quantity or in-transit transfer quantity remains for the product.
- No nonterminal PO/SO/transfer/count or other included operational work references it, including saved drafts, confirmed/picked work, partially received purchases and Draft/Reviewed counts.
- No conflicting dependent admission or stock change can commit outside the shared product eligibility protocol.

Completed/cancelled/closed historical documents, fully consumed/released reservations, immutable movements, posted counts and durable zero balance rows do not themselves block archive when the above conditions are clear. Do not equate a retained history reference with open work. Exact terminal enum mapping belongs in owning domain specifications and documents 29/31, not string comparisons scattered across products code.

Return safe blocker categories/counts and bounded authorized record links. Direct the owner to the existing workflow to finish/cancel/close/remove the dependency where permitted; do not invent a delete, partial shipment or reversal action to clear it. Absence of a blocker row on the current page does not prove eligibility.

### 8.2 Atomicity and race behavior

Archive checks and acceptance must participate in a real shared product eligibility/control write used by every dependent create/admission/state change that can affect these predicates. Stock/commitment/count/order coordinators must participate as specified in document 31; checking only master-data selection at draft creation is insufficient for later posting.

If dependent work wins the race, archive rechecks and rejects without changing status. If archive wins, the dependent new action rejects without stock/document effects. Every affected multi-line operation remains all-or-nothing. A no-op product update or separate transaction that only reads it does not serialize the predicate.

Retain stable product identity, canonical SKU, names/unit/default currency meaning, required archive provenance and all historical references. Do not cascade-delete documents, clear prices, remove zero balance identities or rewrite order snapshots. Archive does not make document 12's monetary-data currency blocker disappear.

### 8.3 Archived product behavior

Hide archived products from new operational selectors and the default active catalog list. Provide explicit archived/all catalog filtering and direct authorized historical detail access. Existing historical documents still resolve their source product and frozen facts.

Under the chosen blockers, a successful archive cannot leave an ordinary open draft referring to it. If inconsistent legacy/test data nevertheless contains such a draft, show its recorded line read-only/invalid for new admission and reject save/post until an owning permitted workflow corrects it. Never auto-replace the product, silently drop the line, reactivate it or permit an archived posting.

Q-008 is resolved here for products, including permanent archived-SKU retention. Contact and warehouse/bin eligibility remain with documents 15/16.

## 9. Find, filter and paginate products

The baseline list provides SKU/name search, active/archived/all filtering, deterministic sorting and server pagination. The default is active products. A product lookup for a new operational selector is active-only regardless of an archived filter in another screen.

| Concern | Selected behavior |
| --- | --- |
| Search input | Optional plain literal text, outer trimmed and NFC-normalized, at most 100 Unicode code points; empty after trimming means no search. Preserve internal spaces. |
| Matching | Case-insensitive literal substring in canonical SKU OR name; normalize the name/search comparison with locale-independent lowercase and NFC consistently. Accent-sensitive; no fuzzy, token, stemming or phonetic search. |
| Safety | No raw regex/operator/pipeline execution. Escape/construct bounded queries from validated text; exact persisted search helpers/index strategy belongs in document 29. |
| Status | Explicit allowlisted active/archived/all semantics selected above; exact query field/value encoding belongs in document 30. |
| Sort | Default canonical SKU ascending; allow SKU or normalized name ascending/descending, with canonical SKU and stable ID tie-breakers where needed. No client-selected database expression. |
| Pagination | Document 06's 1-based `page`, default `pageSize=25`, maximum 100; reject malformed/out-of-range input. |
| Metadata | Authorized applied filters/page size and matching count/continuation under document 30. A page beyond current matches is a successful empty list. |

Search/filter/sort/page state belongs in the URL under document 07. Change the query/filter/sort/page size deliberately and reset page to 1; browser back/forward restores the applied state. Do not show old rows from another filter/private/demo scope as matching a new query.

All counts/search/duplicate responses are workspace-scoped. Unknown filters fail validation instead of becoming unfiltered requests. No stable multi-page snapshot during concurrent edits is promised; reports own any stronger observation guarantees. Bounded substring search performance must be measured on the representative POC dataset, not advertised as an unlimited full-text index.

The catalog does not add a standalone product CSV/import/export feature. Included Pro CSV belongs to the four specified operational report families in document 23.

## 10. API behavior, outcomes and security

Document 30 must enumerate exact methods/paths/DTOs under the existing `/api/v1/products` family, and explicitly supported read counterparts under `/api/v1/demo/...`. Frontend routes are not API schemas. The behavior inventory below does not authorize guessed action paths.

| Capability | Required behavior |
| --- | --- |
| Product list/detail | Safe scoped DTOs, authorized search/pagination and relevant current revision; explicit no-store policy. |
| Create | Eligible owner, CSRF/origin, valid fields/currency and unique canonical SKU; committed active product response, no stock effect. |
| Edit | Allowed active fields, baseline `expectedRevision`, currency/unit controls and atomic save; no identity/status/balance patch. |
| Archive | Checked state/revision and current cross-module blockers under shared conflict protocol; retained identity/history. |
| Product stock/history context | Compose owning scoped read services or link to their finalized API; no duplicate inventory model or unrestricted aggregate. |
| Demo reads | Fixed sample binding and safe projections; recognized create/edit/archive attempts deny with `403` even with an owner cookie/token. |

Use document 06's success envelope/Problem Details and request correlation. Missing/invalid private authentication is `401`; CSRF/origin/demo denial is `403`; missing/out-of-scope product is the common `404`; duplicate SKU, stale revision, archived edit, locked unit, archive blocker or stale currency context is an actionable `409`; well-formed invalid input is `422`. Malformed/oversized/media-type/throttle/infrastructure cases follow the existing API mapping. Document 30 owns distinct stable codes and exact authorized context.

No client workspace/actor/role/plan selector may choose access. Render strings as text, sanitize logged metadata and never return raw database errors, foreign products, internal controls or stored secrets. Product stock links/joins preserve workspace and warehouse/bin relationships. Both plans use the same catalog rules; no Pro-only archive or product editing gate is implied.

Catalog create/edit/archive have no automatic transport retry and do not borrow stock-posting markers/keys by assumption. Document 30 must explicitly classify their retry semantics. After an uncertain create, look up the canonical SKU within current authorized context and inspect any existing record before a deliberate next action. A record's existence alone is not proof that the lost request created it; do not silently invent a replacement SKU and clone it.

After an uncertain edit/archive, reload authoritative product/revision/state and relevant blockers before deliberate resubmission. An old-revision conflict is not proof that the earlier request failed. A known accepted catalog save followed by a failed refresh remains accepted; offer a read refresh, not another create/archive. Do not claim full durable operation replay unless the owning API/consistency contract actually supplies it.

## 11. Screens, forms and client state

### Product list and detail

Use `/app/products` for the agreed catalog entry. Document [28_Web_Routes_Screens_and_Form_Behavior.md](28_Web_Routes_Screens_and_Form_Behavior.md) owns detail/create/edit suffixes. List rows show unambiguous SKU/name, category/unit, applicable defaults/currency and active/archive state; threshold can be a labeled column/detail value. Do not imply a warehouse-specific low-stock flag without the required stock scope.

Provide labeled search/status controls, result/pagination context, an eligible create action and accessible product links/actions. Distinguish a genuinely empty catalog, no search matches and a failed read. Archived views explain the retained read-only state and SKU rule.

Detail separates catalog attributes from live stock/history context, with labeled warehouse/bin filters, quantity definitions and filtered inventory/movement links. Show authoritative known zero, loading, unavailable, stale/refetch-failed and empty-history states accurately. Do not replace a stock-read failure with zeros or calculate all stock from the visible rows.

### Create/edit/archive interaction

Group identity/description, unit/threshold and money defaults. Show workspace currency and unit/whole-quantity constraints beside inputs. On create, explain canonical SKU permanence and the currency-data consequence before save. On edit, explain read-only SKU and any unit-use lock; do not provide fake disabled rename/conversion workflows.

Use React Hook Form and shared Zod contracts; associate field errors with controls and provide a useful error summary. Preserve useful input on duplicate/invalid/stale errors. Do not force an irreversible stock review modal for ordinary catalog saves. Archive has a deliberate confirmation identifying SKU/product and its retained-history effect; blockers remain visible with safe links.

TanStack Query owns list/detail/selector/read results. Keep form baselines local and protect dirty edits from refetch. Do not maintain a mutable product clone in global Context or optimistically change balances/status/threshold metrics before acceptance.

After accepted create/edit/archive, invalidate the scoped product list/detail/selectors and affected current inventory/dashboard/report views where name/category/threshold changes matter. Refresh workspace currency eligibility after monetary data admission. Preserve order/source snapshots. A changed price initializes only a future permitted line selection, not a dirty existing draft.

Follow documents 07/12/13 for private/demo caches, access epochs, late completions, CSRF and no-store transport. Demo presents safe read-only views with no locally accepted fake edits. Implement document 08's keyboard/focus/responsive/contrast/reflow target using the selected reusable components; no screenshot or static code review can substitute for browser checks.

## 12. Ownership, persistence and implementation handoff

| Intended location/owner | Responsibility |
| --- | --- |
| `backend/src/modules/products/` | Canonical product model, scoped repository, normalization/validation policies, create/edit/archive services, safe mappers and narrow eligibility/read exports. |
| `backend/src/modules/workspaces/` | Trusted workspace currency/data-guard operations used within the caller's transaction. |
| `inventory/`, `purchasing/`, `sales/`, `transfers/`, `counts/` modules | Their canonical stock/dependency queries and admission participation; no copied balances or scattered archive formulas. |
| `packages/contracts/src/` | Shared product input/output/query schemas and public types; no server secrets/database logic. |
| `frontend/src/features/products/`, matching pages/shared UI | Typed transport/query keys, list/detail/forms and protected baselines/feedback under document 04. |

Persist products once in `products`; balances/reservations/movements remain canonical inventory records. Do not embed all stock/history in the product or create duplicate category/unit services merely because a sprint title mentions them. Use narrow public module collaborators and the shared transaction session instead of importing sibling internals or committing nested transactions.

Document 29 must encode canonical workspace/SKU uniqueness across archival, searchable normalized values, safe amounts/thresholds, currency association, unit-use/eligibility controls, revisions and archive provenance. Document 31 must specify actual modified conflict targets, query/transaction ordering and retries for archive/dependent admission, unit/first reference and currency/product admission. Avoid a new distributed lock or background worker.

The agreed [P03-S01 catalog sprint](Implementation/Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md) is a planned execution owner, not an existing task count or completion claim. Inventory posting/read and final verification dependencies remain explicit. Authoring this file neither starts that sprint nor updates its progress.

## 13. Acceptance coverage and required evidence

These elaborate existing identifiers; they do not create parallel AS IDs or record test results. [34_Testing_Strategy_and_Test_Data.md](34_Testing_Strategy_and_Test_Data.md) owns actual fixtures/procedures, and [37_Requirements_Traceability_Matrix.md](37_Requirements_Traceability_Matrix.md) will bind actual tasks/checks/evidence.

| Existing coverage | Required observable assertions |
| --- | --- |
| FR-CAT-001; AS-017-C02 | Create/edit valid SKU/name/category/unit/threshold/default cost/price. Blank/invalid/duplicate/out-of-range inputs fail atomically with useful feedback; accepted catalog work changes no stock/history. |
| BR-025; NFR-004; AS-017-C02 | Canonical case/space collisions and concurrent same-workspace creates yield one product; identical foreign-workspace SKU is independent; archived SKU remains reserved and SKU rename rejects. |
| BR-003, BR-004; AS-015-C04 | Threshold zero/boundary, fractional/negative/unsafe values, exact currency exponent/conversion and zero money. No rounding, overflow or blank-to-zero coercion. |
| BR-005; AS-015-C03, AS-015-C06 | Zero-default product blocks pre-posting currency change; archive does not clear the blocker. Currency/product create/edit race yields one valid ordering with no old-currency relabeling or partial record. |
| BR-006; AS-009-C01; AS-015-C05 | Existing saved line at 1250 minor units and required identity/unit/name snapshots remain unchanged after catalog/default edits; a new permitted line uses the new default. |
| FR-CAT-002; AS-017-C02 | Literal SKU/name search, case/accent rules, active/archived/all scope, deterministic pagination and filtered detail/inventory/movement links. No movement-page-derived balance totals. |
| Q-002; FR-INV-001, FR-INV-002; AS-013-C01; AS-017-C06 | Available-based inclusive threshold at warehouse scope, zero-row eligible combinations, multiple bins and two warehouses; incoming/transit excluded from available. Final inventory/report consumers agree on the predicate. |
| FR-CAT-003; BR-020; AS-009-C04 | Independent archive blockers for physical stock, reservations, incoming/transit and each nonterminal/draft dependency. Cleared eligible product archives without deleting history or zero balances; archived detail remains readable and new selection rejects. |
| BR-024; AS-009-C06 | Real archive versus dependent create/post and unit edit versus first-reference races; one valid ordering and all-or-nothing dependent work. A precheck-only implementation fails this assertion. |
| NFR-003; AS-010-C01 through AS-010-C04 | Foreign IDs/filters/links/duplicate checks never disclose records or affect stock. Demo with owner cookie can browse only safe sample products and cannot create/edit/archive. |
| NFR-007, NFR-008; AS-017-C07, AS-017-C08 | Dirty form versus refetch, stale revision, uncertain create/edit/archive, accepted-save/refresh failure and delayed response after access transition. No clone/retry with a new SKU or fake zero stock. |
| NFR-006; AS-017-C09, AS-017-C10 | Keyboard, labeled inputs/search/actions, focus/error feedback, long names/SKUs, responsive tables, contrast/reflow and supported assistive matrix. |
| NFR-012, NFR-015, NFR-018; AS-016; AS-018-C07 | Synthetic office-accessories fixtures, seed rerun preservation, actual check evidence and traceability; document counts and planned checks do not pass implementation acceptance. |

Use Vitest for suitable normalization/validation/policy assertions, Supertest for scoped API/errors/security, real isolated MongoDB integration for unique constraints and currency/unit/archive races, and Playwright for product forms/search/history/access transitions. Expected stock/snapshot values must be independently asserted, not computed solely by the code under test.

Useful synthetic cases include canonical `PEN-A4_01`, a second product with the same name, an archived retained SKU, zero-default money, a threshold-5 product with warehouse availability 4 and 100, a saved 1250-minor-unit line, independent archive blockers and a fully cleared product with history. Labels are fixtures, not real records or new seed commands; document 32 owns the actual repeatable dataset.

## 14. Remaining contracts and decision handoff

| Existing question | Established here | Remaining owning work |
| --- | --- | --- |
| Q-002 | Product threshold storage meaning; available-based `<=` comparison per active warehouse; eligible zero-stock combinations; no incoming/transit availability. | Exact inventory/bin query and reconciled aggregates in 17; incoming/transit/report observation/drilldown/export contracts in 23/30. |
| Q-003 | Catalog literal search, status/sort semantics and existing pagination defaults. | Exact query encoding/DTOs, normalized index strategy and workload qualification in 29/30/34; movement/report date boundaries stay with their owners. |
| Q-004 | Preserve D12 currency lock/data guard for product defaults, including zero; no implicit conversion. | Actual configured currency metadata, supported amount bounds, reviewed-currency wire context and shared control protocol in 29-31. |
| Q-006 | No assumed durable stock replay for catalog CRUD; honest response-loss reconciliation. | Explicit catalog action retry/no-op/repeated-archive classification in 30; stock/result lookup contracts remain 30/31. |
| Q-008 | Immutable/reserved SKU, product archive blockers, archived read/new-selection behavior and unit-use lock. | Exact dependent lifecycle mappings/provenance/controls and transaction algorithms in owning domains and 29-31. Contact/location policies remain 15/16. |
| Q-010 | Required catalog/stock/search/accessibility and contention checks. | Actual representative data size, numeric supported ranges, browser matrix, request/query budgets and recorded results in 29/30/34/35. |

Carry these choices into later specifications and implementation records when requested. Do not silently promote absent wire/index details into invented contracts or use them to omit the required product workflow. Only this document is authored at this step; existing documentation and execution records remain unchanged.

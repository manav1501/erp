# 28 - Web Routes, Screens and Form Behavior

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date and routing-source review: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/28_Web_Routes_Screens_and_Form_Behavior.md`  
> Status: authored web navigation/screen/form contract; no routes, forms, application code or browser acceptance checks implemented.

## 1. Purpose and contract ownership

Define exact browser routes, allowed demo counterparts, screen composition, applied URL state, field groups, review/submission behavior, navigation and recovery. Preserve the entry routes and all included modules in the [requirements](02_Features_and_Requirements.md), [proposal](../Stockroom_ERP_Project_Proposal.md) and [journeys/acceptance specification](10_User_Journeys_and_Acceptance_Criteria.md).

Use the [repository rules](../AGENTS.md), [index](README.md), [overview](01_Project_Overview.md), [POC scope](11_POC_Scope_and_Future_Roadmap.md), [selected stack](03_Tech_Stack.md), [source layout](04_Project_Structure.md), [API conventions](06_API_Design.md), [state architecture](07_State_Management_Architecture.md), [UX guidelines](08_UI_UX_Guidelines.md) and [system flows](09_System_Architecture_and_Data_Flow.md). Consume [26_Design_Tokens.md](26_Design_Tokens.md) and [27_Shared_Component_Spec.md](27_Shared_Component_Spec.md) rather than defining another visual/component system.

| Owner | Responsibility |
| --- | --- |
| This document | Browser path/suffix register, navigation groups, UI query parameters, screen fields/actions, review and route-level outcome behavior. |
| [12](12_Authentication_Workspace_and_Profile_Spec.md), [13](13_Security_Privacy_and_Workspace_Isolation.md) | Current owner/sample context, authentication/CSRF, access retirement, privacy and safe failures. |
| [14](14_Product_Catalog_Spec.md), [15](15_Suppliers_and_Customers_Spec.md), [16](16_Warehouses_and_Bins_Spec.md), [17](17_Inventory_Balances_Movements_and_Audit_Spec.md) | Master/location/stock identity, validation, archive, quantities and movements. |
| [18](18_Purchase_Orders_and_Partial_Receiving_Spec.md), [19](19_Sales_Orders_and_Reservations_Spec.md), [20](20_Picking_and_Shipment_Confirmation_Spec.md), [21](21_Inter_Warehouse_Transfers_Spec.md), [22](22_Stock_Counts_and_Adjustments_Spec.md) | Source state/actions, snapshots/allocations, receiving/picking/shipment/transfer/count rules and bounds. |
| [23](23_Dashboard_Reports_and_CSV_Export_Spec.md), [24](24_Subscription_Plans_and_Simulated_Billing_Spec.md), [25](25_Public_Landing_Page_and_Read_Only_Demo_Spec.md) | Dashboard/report observations, private plans/billing, landing/demo projections and no public CSV. |
| [29](29_Data_Model_Spec.md), [30](30_API_Contract_Spec.md), [31](31_Inventory_Transactions_Concurrency_and_Idempotency.md) | Exact stored/API fields, literal wire enums/queries/errors, transaction/revision/action identity and recovery contracts. |
| [32](32_Seed_Data_and_Demo_Dataset_Spec.md), [34](34_Testing_Strategy_and_Test_Data.md), [35](35_Deployment_and_Environment_Standards.md), [37](37_Requirements_Traceability_Matrix.md) | Coherent sample fixtures, real navigation/form/browser checks, SPA/API hosting and evidence mapping. |

Browser paths below are not API paths. UI query names are selected here; document 30 owns their explicit API mapping and schema, not an assumption that arbitrary URL parameters pass through unchanged. Future linked files may be absent. This request creates only this specification, not routes, endpoints, forms, assets or implementation records.

## 2. Selected routing and interaction decisions

| Decision | Selected first-release rule |
| --- | --- |
| D28-01 | Preserve `/`, `/login`, `/demo`, `/app` and every agreed `/app/...` module entry. Use the exact child paths in section 4; no hash router or second documentation-driven route namespace. |
| D28-02 | Keep document 03's React Router 7 declarative Vite routing; TanStack Query owns API data. Route guards improve presentation and never authorize Express operations. |
| D28-03 | Every route visit is navigation/read only. Create/edit/action URLs render preparation; only an explicit protected submission runs a business command. Refreshing/deep-linking never posts. |
| D28-04 | Use full pages for substantial creation/editing/receiving/allocation/count/picking/shipment reviews. Short archive/issue/remainder/plan decisions use controlled dialogs within their owning screen. |
| D28-05 | Applied list filters/sort/page/view live in validated URL parameters; form data, operation keys/revisions and transient review/checklist state do not. Search follows 27's 300ms composition-aware debounce. |
| D28-06 | Demo has the positive read-route allowlist in section 4; no automatic private-to-demo route forwarding and no create/edit/confirm/post/export paths. |
| D28-07 | Forms retain dirty data and baseline revision on background refresh; changing a parent invalidates incompatible child selections visibly, without silent replacement/repricing. |
| D28-08 | Review is deliberate and complete. Frozen intent/outcome/recovery lives above route/dialog lifetime under 07/31; closing a view cannot cancel a commit or authorize a new duplicate. |
| D28-09 | Current authentication, plan, lifecycle and source eligibility are separate gates. Historical reads and accepted-result reconciliation remain available where authorized after downgrade. |
| D28-10 | Login normally enters `/app`; a guard-generated, validated read-only private return target may restore context. Mutation forms map to their source/list rather than resume an old command. |
| D28-11 | Substantial unsaved edits prompt Stay/Leave on application-controlled navigation where practical. Browser lifecycle/history limitations are explicit; no private form persistence or router-mode migration is introduced. |
| D28-12 | All screens use 26/27's focus, reflow, safe text and distinct loading/empty/stale/error/accepted/uncertain patterns. Actual browser qualification remains required. |

## 3. Route resolution, shell and access

The public layout serves `/` and `/login`; the demo shell owns `/demo` and its allowlisted reads. The private shell owns `/app` and its descendants only after current server owner/workspace resolution. Resolve the destination context before business queries; a cookie, URL ID, local plan label or selected warehouse is not authority. Keep account/workspace ineligibility distinct from Starter restrictions under 12.

| Navigation group | Destinations |
| --- | --- |
| Dashboard | `/app` |
| Products | `/app/products` |
| Contacts | `/app/suppliers`, `/app/customers` |
| Inventory | `/app/inventory`, `/app/warehouses`, `/app/transfers`, `/app/counts`, `/app/movements` |
| Purchasing | `/app/purchase-orders`, `/app/receipts` |
| Sales | `/app/sales-orders`, `/app/shipments` |
| Reports | `/app/reports` |
| Settings | `/app/settings`, `/app/settings/billing` |

Use the corresponding `/demo` read destinations in sample mode. Keep current destination/breadcrumbs/title and warehouse context visible, with the persistent synthetic read-only banner. No role/workspace switcher, extra staff invitation, notification center or deferred module is added. Wide/sidebar and narrow/menu behavior follows 26/27; token minimum heights do not replace actual sticky/focus measurements.

Missing private authentication leads to `/login` after retiring private rendering; transport failure shows unavailable/recheck instead of assuming logout or switching to demo. A valid owner sees a local plan/lifecycle restriction when an action is unavailable, not another sign-in challenge. Unknown routes render a scoped not-found page; invalid/foreign record lookup follows safe 404 semantics without leaking record existence. Private unknown paths do not expose business content before access resolution.

Normalize non-root trailing slashes by a replace navigation; paths are case-sensitive and do not guess similarly spelled modules. Static children such as `new` are explicit route literals, not resource IDs. Validate IDs with the eventual contract; never use display SKU/code/reference as a substitute for the stable path identity. Deep-link reload must work through 35's SPA fallback, while `/api/...` retains real API errors/status and never falls through to HTML success.

## 4. Exact browser route register

`P` means current authenticated private owner; `Pro action` adds new-command Pro admission. The `Demo read` column is the complete corresponding public route allowance. It does not add an owner API permission. Route parameters are stable identities with distinct family/parent validation.

### 4.1 Public and master-data routes

| Private/public path | Screen / access | Demo read |
| --- | --- | --- |
| `/` | Public landing | Not a demo child |
| `/login` | Owner sign-in/current access handling | Not a demo child |
| `/demo` | Public sample entry/dashboard; no owner session required | This is the demo entry |
| `/app` | Dashboard; P | `/demo` |
| `/app/products` | Product list; P | `/demo/products` |
| `/app/products/new` | Create product; P | None |
| `/app/products/:productId` | Product detail/stock/history; P | `/demo/products/:productId` |
| `/app/products/:productId/edit` | Active product edit; P | None |
| `/app/suppliers` | Supplier list; P | `/demo/suppliers` |
| `/app/suppliers/new` | Create supplier; P | None |
| `/app/suppliers/:supplierId` | Supplier detail/related purchasing; P | `/demo/suppliers/:supplierId` |
| `/app/suppliers/:supplierId/edit` | Active supplier/address-book edit; P | None |
| `/app/customers` | Customer list; P | `/demo/customers` |
| `/app/customers/new` | Create customer; P | None |
| `/app/customers/:customerId` | Customer detail/related sales/shipments; P | `/demo/customers/:customerId` |
| `/app/customers/:customerId/edit` | Active customer/address/default edit; P | None |
| `/app/warehouses` | Warehouse list/usage; P | `/demo/warehouses` |
| `/app/warehouses/new` | Create warehouse within current cap; P | None |
| `/app/warehouses/:warehouseId` | Warehouse detail/bins/stock/history; P | `/demo/warehouses/:warehouseId` |
| `/app/warehouses/:warehouseId/edit` | Active warehouse metadata edit; P | None |
| `/app/warehouses/:warehouseId/bins/new` | Create bin under active parent; P | None |
| `/app/warehouses/:warehouseId/bins/:binId` | Parent-scoped bin detail/stock/history; P | `/demo/warehouses/:warehouseId/bins/:binId` |
| `/app/warehouses/:warehouseId/bins/:binId/edit` | Active bin metadata edit; P | None |
| `/app/inventory` | Current balances and separate warehouse summaries; P | `/demo/inventory` |
| `/app/movements` | Physical movement list; P | `/demo/movements` |
| `/app/movements/:movementId` | Immutable contribution/source detail; P | `/demo/movements/:movementId` |

### 4.2 Operational source and action routes

| Private path | Screen / access | Demo read |
| --- | --- | --- |
| `/app/purchase-orders` | PO list; P | `/demo/purchase-orders` |
| `/app/purchase-orders/new` | Valid PO Draft create; P | None |
| `/app/purchase-orders/:purchaseOrderId` | PO detail/progress/receipts; P | `/demo/purchase-orders/:purchaseOrderId` |
| `/app/purchase-orders/:purchaseOrderId/edit` | Draft edit; P | None |
| `/app/purchase-orders/:purchaseOrderId/receive` | Arriving-now/bin-placement form and review; P | None |
| `/app/receipts` | Receivable queue or posted history via `view`; P | `/demo/receipts` |
| `/app/receipts/:receiptId` | Actual accepted receipt detail; P | `/demo/receipts/:receiptId` |
| `/app/sales-orders` | SO list; P | `/demo/sales-orders` |
| `/app/sales-orders/new` | Valid SO Draft create; P | None |
| `/app/sales-orders/:salesOrderId` | SO detail/reservations/timeline/shipments; P | `/demo/sales-orders/:salesOrderId` |
| `/app/sales-orders/:salesOrderId/edit` | Draft edit; P | None |
| `/app/sales-orders/:salesOrderId/confirm` | Complete server allocation preview/confirmation review; P | None |
| `/app/sales-orders/:salesOrderId/pick-list` | Read accepted complete plan; Mark picked review only when Confirmed; P | `/demo/sales-orders/:salesOrderId/pick-list` with all actions removed |
| `/app/sales-orders/:salesOrderId/ship` | Picked-only full shipment review/tracking; P | None |
| `/app/sales-orders/:salesOrderId/cancel` | Whole-order cancellation/return checklist; P | None |
| `/app/shipments` | To pick/Ready to ship/Posted history via `view`; P | `/demo/shipments` |
| `/app/shipments/:shipmentId` | Actual posted shipment detail/source; P | `/demo/shipments/:shipmentId` |
| `/app/transfers` | All permitted transfer history/list; P | `/demo/transfers` |
| `/app/transfers/new` | Draft/source allocations; P + Pro action | None |
| `/app/transfers/:transferId` | Transfer detail/legs/transit/history; P | `/demo/transfers/:transferId` |
| `/app/transfers/:transferId/edit` | Draft edit; P + Pro action | None |
| `/app/transfers/:transferId/dispatch` | Full source dispatch review; P + Pro action | None |
| `/app/transfers/:transferId/receive` | Full destination placement/review; P + Pro action | None |
| `/app/counts` | Count list; P | `/demo/counts` |
| `/app/counts/new` | Fixed scope selection and explicit snapshot capture; P | None |
| `/app/counts/:countId` | Count detail/freshness/variance/posted explanation; P | `/demo/counts/:countId` |
| `/app/counts/:countId/edit` | Draft/Reviewed entry/reason editing; P | None |
| `/app/counts/:countId/review` | Saved-entry review, explicit Review count/Post count; P | None |

PO issue/cancel/close remainder, master/location archive, transfer Draft-cancel, count Recount/Cancel, and short billing/currency confirmations are controlled screen dialogs with no extra browser action path. They still require explicit submission and source revision. Pick acknowledgement is on the private pick-list page; no separate `/pick` path or shipment Draft is introduced.

### 4.3 Reports and settings

| Private path | Screen / access | Demo read |
| --- | --- | --- |
| `/app/reports` | Replace to current-inventory report after preserving only compatible validated state; P | `/demo/reports` redirects within demo |
| `/app/reports/current-inventory` | Current inventory report; P | `/demo/reports/current-inventory` |
| `/app/reports/low-stock` | Low-stock product/warehouse report; P | `/demo/reports/low-stock` |
| `/app/reports/outstanding-purchases` | Positive receivable PO-line report; P | `/demo/reports/outstanding-purchases` |
| `/app/reports/movements` | Physical contribution report; P | `/demo/reports/movements` |
| `/app/settings` | Separate profile/workspace cards; P | `/demo/settings` sample overview only |
| `/app/settings/billing` | Simulated catalog/usage/change/blockers; P | `/demo/settings/billing` sample Pro/catalog/usage read only |

All four private reports are included on both plans. Export is a feature action on a report page, private Pro only, not another downloadable browser route. Demo CSV is denied under 23-25. Demo settings exclude owner email/security, editable inputs, plan revision/private provenance and mutation controls. Supported read-only Draft/review facts appear on demo detail pages, not private form/action suffixes. Unlisted demo suffixes are not made public by substituting a prefix.

## 5. Applied URL state, filters and sorting

These are **UI URL** names. Feature adapters validate/canonicalize them and map them to 30's exact API contracts. Invalid/unknown parameters, repeated singleton values, unsupported combinations and invalid enums do not silently run an unfiltered query: render a safe invalid-filter state with deliberate Clear filters. Explicit reset/default navigation is user-visible; resource IDs and dates never turn into a guessed broader scope.

| Parameter | UI meaning |
| --- | --- |
| `q` | Applied literal search under the domain's normalization/matching/100-code-point bound where specified. No executable regex/operators. |
| `page`, `pageSize` | Whole positive page, default 1; size default 25/max 100. Shared selector25/50/100. Valid beyond-range page is an empty result with truthful total. |
| `sort`, `order` | Finite frontend sort key from the screen row below; order `asc`/`desc`. Omitted means its documented default; complete stable identity tie-breakers always apply. |
| `state` | Master/archive context `active`, `archived` or `all`; default active only on supported master/current-stock views. This is separate from source lifecycle. |
| `status` | Repeatable finite lifecycle labels using UI slugs in the next paragraph. Multiple values form an OR union, normalized/deduplicated; unsupported states for that route are errors. |
| `warehouseId`, `binId`, `productId`, `supplierId`, `customerId` | Stable context filters only on supporting screens; validate workspace/family/parent. A bin requires its matching warehouse context. |
| `warehouseScope` | Only value `active`, for an explicitly all-active-warehouses predicate where supported; mutually exclusive with `warehouseId`. It does not select another workspace. |
| `from`, `to` | Calendar date bounds for the date field fixed by the screen/view below. UI end date inclusive; event-time API mapping uses the following local calendar day's start as exclusive UTC endpoint. |
| `lowStock` | `true` applies full product/warehouse threshold basis before bin display filtering; `false` normalizes to omission. Only current-stock views accept this optional qualifier. |
| `movementType` | Repeatable semantic family: opening, purchase-receipt, sales-shipment, transfer-dispatch, transfer-receipt, count-adjustment. API literal mapping belongs in 30. |
| `view` | Receipts: `receivable` (default) or `history`. Fulfillment: `to-pick` (default), `ready-to-ship` or `history`. No implicit source state change. |
| `purchaseOrderId`, `salesOrderId` | Source identity filter on the relevant posted receipt/shipment history only. |

UI source state slugs are PO `draft/issued/partially-received/received/cancelled/closed`; SO `draft/confirmed/picked/shipped/cancelled`; transfer `draft/in-transit/received/cancelled`; count `draft/reviewed/posted/cancelled`. These are URL representations of the existing meanings, not a decision about persisted/wire enum spelling. Do not add partially-shipped or stale as source lifecycle states. UI all-status selection is omitted `status`, not an undocumented `status=all` value.

| Screen/view | Supported result-defining filters beyond page/sort | Default order / additional allowed `sort` keys |
| --- | --- | --- |
| Dashboard | `warehouseId` or `warehouseScope=active` (default); no pagination/search | Metric contract in 23; latest physical contributions by posted time/ID descending |
| Products | q, state | sku asc; name allowed |
| Suppliers/customers | q, state | name asc with stable family ID; name only |
| Warehouse/bin lists | q, state; bin parent fixed by path | code asc with stable ID; name allowed |
| Current inventory/report | q, state, warehouseId, binId, productId, lowStock; warehouseScope active when explicitly applied | sku asc/product/warehouse/bin identity; name, warehouse, bin, on-hand, reserved, available allowed |
| Low-stock report | q, warehouseId or warehouseScope active, productId; active product/warehouse eligibility fixed | sku asc/product/warehouse; name, warehouse, available, threshold allowed; no bin/date/archive filter |
| PO list | q, status, supplierId, warehouseId or warehouseScope active, from/to expected date | expected-date asc/PO ID; reference allowed |
| Receivable queue | q, supplierId, warehouseId or warehouseScope active, from/to expected date; positive-open Issued/Partially Received fixed | expected-date asc/PO ID; reference allowed |
| Posted receipt history | q, purchaseOrderId, warehouseId, from/to posting time | posted-at desc/receipt ID; posted-at only |
| SO list | q, status, customerId, warehouseId or warehouseScope active, from/to planned ship date | ship-date asc/SO ID; reference allowed |
| Fulfillment To pick/Ready to ship | q, customerId, warehouseId, from/to planned ship date; Confirmed/Picked fixed respectively | ship-date asc/SO ID; ship-date only |
| Posted shipment history | q, customerId, warehouseId, salesOrderId, from/to posting time | posted-at desc/shipment ID; posted-at only |
| Transfers | q, status, productId, `sourceWarehouseId`, `destinationWarehouseId`, from/to creation time | created-at desc/transfer ID; created-at only |
| Counts | q, status, warehouseId, binId, productId, from/to creation time | created-at desc/count ID; created-at only |
| Movements/list/report | q, warehouseId or warehouseScope active, binId, productId, movementType, from/to posting time | posted-at desc/movement ID; posted-at asc also allowed |
| Outstanding-purchase report | q, warehouseId, supplierId, productId, from/to expected date; eligible positive source lines fixed | expected-date asc/PO/line ID; reference, sku, open-quantity allowed |

`sourceWarehouseId` and `destinationWarehouseId` are transfer-only stable warehouse filters with the same validation as warehouseId. Default stock views are active; history screens include authorized archived references without an extra master-state selector. Dashboard drilldown to all-active PO/SO lists uses `warehouseScope=active`, retaining the status union/positive-open meaning. The PO receiving drilldown goes to `/app/receipts` receivable view; the SO drilldown goes to `/app/sales-orders?status=confirmed&status=picked`, not a new combined fulfillment state. A single selected warehouse uses warehouseId. Low-stock card distinct-SKU versus report pair-row counts stay explicitly labeled under 23.

Changing result-defining filters/sort/page-size/view applies one canonical URL update and resets page1; remove incompatible filters deliberately on a visible view switch, not when parsing an invalid pasted URL. Coalesce 300ms text-search updates with replace navigation to avoid a history entry per keystroke; explicit Apply/Clear, view/sort and page navigation create meaningful history entries. Back/forward reconstructs applied controls/query. Do not mutate a search-param object without navigation or issue multiple uncoordinated setter calls for one change. [Selected React Router search-parameter contract](https://reactrouter.com/7.18.7/api/hooks/useSearchParams).

Switching report kind preserves only compatible warehouse/product/search context deliberately, resets sort/page/date/bin/other incompatible values and shows the newly applied scope. No browser cross-page snapshot is promised. Event date-only ranges convert in the configured workspace timezone; expected/planned dates compare as calendar values. Do not add fixed 24-hour milliseconds across offset changes. Current stock/low-stock screens reject historical dates; reports remain current/new per-request observations under 23.

Never put passwords, CSRF/session tokens, operation keys, reviewed revisions, address/form/checklist payloads or private note text into URLs/history state. Resource/filter IDs narrow read context only. Logs must not retain full private search URLs under 13. On warehouse detail, q/state/page/pageSize/sort/order control its bin list; stock/history links open the registered filtered inventory/movement screens. Other detail pages use bounded independent local pagination for embedded related history/timeline, default 25 and maximum 100, reset on source/access change; View all links open the relevant registered list with a source/contact filter. They do not reuse a sibling's page or put record payloads in history. Exact bounded related-read DTO/API contracts remain 30.

Private supplier/customer q follows 15's business-name/contact-name/email matching. Public contact search/sort uses only the published synthetic business/contact aliases; omitted email/phone/address fields are not searchable side channels. All demo filter options/counts/links remain within 25's permitted sample projection. Do not reveal a hidden field by making it affect a public result merely because the private query supports it.

## 6. Shared form, review and navigation rules

All editable forms use 27's labeled fields/summary, raw text numeric editing, deliberate blank/zero, typed date/currency context and stable field-array identity. Apply the owning required/optional/Unicode/length/range/null rules; 29/30 supply exact numeric maxima and request representation. No float-rounding shortcut, default “all arrived/counted/prepared” checkbox or silent coercion. Required invalid fields block submit and receive accessible field/summary feedback.

New create has no resource baseline revision; edit/actions capture the authoritative source revision. Initialize from the accepted DTO once; dirty refetch retains input/revision and offers explicit reload/review. Newly selected defaults can initialize a new line; existing snapshots stay unchanged unless explicitly refreshed in an eligible Draft. Parent changes clear/invalidate incompatible child context visibly before save. Failed save preserves useful input and maps safe server field/line/blocker errors.

Use separate editable preparation, complete review, explicit submission and observed outcome for posting/source actions. Review state is component/coordinator state, not another unlisted `/review` URL unless explicitly registered for counts. Refreshing an action URL reloads its source and resets temporary checklist/review input; it never resends. Count Review is the specific persisted domain transition under 22, distinct from ordinary temporary form review.

Guard application-controlled Back, Cancel editing, sidebar/reference navigation, mode changes and dialog dismiss when they would discard substantial dirty edits: Stay keeps input; Leave discards only local unsaved changes. Saved Drafts remain. Use supported browser unload warning where available for actual document exit, without claiming guaranteed delivery or custom warning text. Do not persist private forms to solve lifecycle loss. Native browser SPA Back/Forward/reload/tab-close protection must be qualified against the selected declarative routing/browser environment; no universal interception guarantee or automatic migration to another router mode is made here. Show that unsaved changes are local, and record unsupported warning cases in 34.

Do not assume a router blocker also handles hard reload/cross-origin exit: the documented [navigation-blocking hook](https://reactrouter.com/7.18.7/api/hooks/useBlocker) separates SPA navigation from those cases. Implement only APIs compatible with the selected mode and tested version; avoid history monkey-patching or relying on private router internals. Regardless of warning support, an admitted command's coordinator survives route unmount as required by 07 and its server outcome is not reversed by navigation.

Accepted create/save normally replace the form entry with its detail route; accepted source posting shows the committed result/link before any dependent refresh. A failed refresh stays a separate warning. Rejected action remains correctable; unknown outcome exposes status/source recovery and blocks fresh duplicate intent. Nonphysical CRUD/settings/plan response loss uses its owning inspection rules, not an assumed stock replay. No mutation automatically retries, queues offline, resumes on login or invents a new key.

## 7. Public, authentication and settings screens

### 7.1 Landing and demo

`/` contains 25's header/hero, benefits, labeled one-SKU workflow, actual WebP gallery, simulated plan comparison, FAQ and closing entry points. Anchor names are `#workflow`, `#screens`, `#plans` and `#faq`. Explore Demo targets `/demo`; Sign in targets `/login`. No private operational/bootstrap requests personalize landing content. Final screenshot assets/captions/alternatives remain actual implemented synthetic-workspace captures, not mockup success evidence.

`/demo` resolves the configured active synthetic Pro binding and dashboard before enabling sample queries. Missing/invalid binding shows unavailable/retry/Return to site, never private fallback or automatic seed. All allowlisted child screens reuse read components, safe sample DTOs and 25's persistent notice. Remove mutation/CSV/profile/security controls; demo settings/billing show safe sample facts/catalog only. Owner cookies neither elevate sample reads nor disappear merely from browsing demo. On return to private, freshly resolve server access/CSRF and a new live client boundary under 07/12/13.

### 7.2 Sign-in and sign-out

`/login` obtains 12's security bootstrap; show labeled email/password, generic credential error, optional accessible reveal control, submitting/unavailable/throttled states and Explore Demo/Return to site. Allow autocomplete/paste/password managers. No shared sample login, signup, password-reset/editor, email change or invite controls. Clear password after completion/retirement; never log/retain it in errors/history.

On confirmed success, use a fresh private epoch/client and navigate to `/app` unless a guard supplied a valid `returnTo`. The sole optional login query `returnTo` must decode once to an allowlisted same-origin `/app` read route with valid route/query shape; reject protocol-relative/absolute URLs, backslashes/control input and arbitrary nested destinations. Action/edit/new routes map to their source detail or module list. Invalid returnTo uses `/app`. It restores a read context, never submits prior form data or an old operation. An already eligible signed-in visitor to `/login` can use this same safe destination after current access resolution; do not auto-login from stale cache.

Sign out is an explicit shell action, not GET `/logout`. Retire/hide private client data immediately and call protected server logout under 12. On transport failure, show unconfirmed sign-out/recheck rather than claim success or automatically reopen private records. Confirmed invalid/expired access offers sign-in and original-context operation inspection after reauthentication; it never automatically replays an action.

### 7.3 Profile/workspace and billing

| Screen/card | Fields and actions |
| --- | --- |
| Profile on `/app/settings` | Editable owner name; read-only configured email/role/status as permitted. Save profile is a separate revision/save boundary. No password/email editor or account deletion. |
| Workspace on `/app/settings` | Editable name/timezone and guarded base currency; read-only safe workspace identity/status/plan/mode. Save workspace is atomic as a card; invalid currency cannot partially save name/timezone. Show currency lock/monetary-data blockers and explicit old/new no-conversion review for an effective currency change. |
| `/app/settings/billing` | Current simulated plan, one seat, active usage, Starter/Pro benefits/$0/$29 USD monthly comparison. Explicit upgrade/downgrade review; no payment fields. Show all specific current downgrade blockers and safe links, then revalidate on submission under 24. |

Downgrade needs exactly one active warehouse and no Draft/In Transit transfers; zero is not a shortcut. Do not auto-archive/cancel/move goods to clear blockers. Existing history/four reports remain readable. Plan changes use their own reviewed plan revision; no-op/stale/uncertain semantics follow 24. Name/timezone/currency saves do not share a false atomic result with profile or billing. Settings navigation does not reset currency lock, edit archived records or modify owner membership.

## 8. Product, contact and location screens

### 8.1 Products

List shows canonical SKU/name/category/unit/status with search/archive context and eligible Create. Detail shows current metadata/default amounts, threshold, authoritative stock/incoming/transit context and scoped inventory/movement/source links; label recorded versus live facts. Known missing active product/warehouse stock is explicit zero, failed reads unavailable. Archived detail is read-only and preserves SKU/history.

Create fields are required SKU/name/unit/threshold/default purchase cost/default sales price plus optional category. Display canonical uppercase SKU before save; no opening-stock/stock/plan field. Explicit zero threshold/cost/price is valid, blank required numeric is invalid. Edit keeps SKU immutable; unit is editable only while the owning never-referenced rule permits it, with lock explanation otherwise. Defaults do not reprice saved orders. Archive is a deliberate checked dialog with current blockers; no delete/restore/rename-code workaround.

### 8.2 Suppliers and customers

List/detail distinguish same-name stable family records; supplier detail links purchases, customer detail links sales/shipments with scoped filters. Create/edit fields: required business name; optional contact name/email/phone; bounded address book with stable IDs, label, recipient, line1/line2, city/region/postal text and supported country. At most 10 entries, unique normalized address labels, same-contact primary reference and customer-only default shipping reference. Empty book is valid; address line1/country required for an included entry.

Do not force phone/postal numeric conversion or global email/name uniqueness. Removing an address/default requires explicit corrected pointers; reorder keeps identity and does not rewrite saved order snapshots. Optional scalar clear follows 15/30 null semantics, whole-book replacement is deliberate, not a partial save of valid rows. Customers without a usable shipping destination remain valid contacts but an SO cannot confirm without its complete reviewed snapshot. Archive dialog shows source blockers and preserves history; contacts are not user/portal accounts. Demo exposes only 25's synthetic/redacted presentation.

### 8.3 Warehouses and bins

Warehouse list shows code/name/state and authoritative active usage/cap. Detail shows bins, product/unit stock, movement/source context and eligible edit/add-bin/archive. Bin detail always shows parent/code, stock and filtered history. Warehouse create fields: immutable canonical code, required name and optional description. Bin create: parent fixed by path, immutable canonical code, optional name/description. Edit changes only permitted metadata; no reparenting, stock editor, activation/restore or code reuse.

Starter cap1/Pro cap3 active warehouses applies server-side; empty/binless warehouses still count, bins do not. At cap show usage/billing explanation; it is not logout. Zero warehouses is a setup state; no implicit location exists. Archive uses current parent/child stock/open-work/revision blockers, with all relevant categories and safe links. Do not infer clearance from a visible empty page, zero available while reserved, source-zero transit or hidden archived stock. Resolve through actual workflows; archive never deletes history/balances or performs stock cleanup.

## 9. Dashboard, inventory, movements and reports

Dashboard defaults to explicitly All active warehouses with optional one-active selection. Show 23's distinct low-stock SKU, receivable PO and Confirmed/Picked SO counts plus latest physical contributions at one bounded observation. Card drilldowns preserve warehouse/status/positive-open meaning and reset page; stale observations may differ after real work. Invalid/archived stale selection is not silently broadened.

Inventory shows per-bin H/R/A with product/unit/warehouse/bin; distinguish persisted zeros from derived known-zero rows without invented balance/bin/revision identity. Separate warehouse incoming purchase and inbound/outbound transit summaries; never repeat them as additive bin totals. Optional lowStock evaluates full product/warehouse before display bin narrowing. Product/bin/source links use current authorized context; no editable balance cell or ad hoc opening stock form is introduced.

Movement list/detail is immutable physical contribution history with signed quantity/unit, affected location, semantic type, recorded source/actor/time/reason and separate transfer counterpart. Reservation/release/picking/issue/closure/zero-variance completion are not physical rows. Date filters apply posting instants in configured timezone; later label/archive changes do not erase recorded facts or authorize editing.

| Report | Required rows and scope |
| --- | --- |
| Current inventory | Canonical product/bin rows plus eligible clearly marked zero summaries; matching stock totals grouped by product/unit, not page sums or mixed-unit grand stock. |
| Low stock | One qualifying active product/warehouse pair, inclusive available <= threshold, full H/R/A plus separate purchase/transit context. Show pair-row count and distinct SKU count. |
| Outstanding purchases | One positive receivable line from Issued/Partially Received; recorded PO/supplier/warehouse/SKU/unit/date and ordered/received/closed/open. Draft/terminal expectations excluded. |
| Movements | One physical contribution with affected warehouse/bin and immutable source facts; signed net summaries are changes, not historical stock-as-of. |

Display applied filters/sort/timezone, matching totals and honest observation metadata. Each page/export is a new bounded observation under 23, not a browser-held snapshot. Private Pro Export matching rows uses all matching rows/current predicate, not selection or visible page; show bounds, preparation/error/download status and the possibility of intervening changes. Starter keeps report views with simulated-Pro explanation; demo has no CSV. Verify content type/complete bytes, discard retired-context results and release Blob URLs under 23/27; no file/job/history route or stored CSV cache is added.

## 10. Purchasing and partial receiving screens

PO list uses status/supplier/warehouse/expected-date/reference filters. Detail begins with recorded reference/status/supplier/warehouse/date/currency, then complete lines with ordered/received/closed/open, receipt history and source/movement links. Do not add unlike product units into a header quantity or infer completion from a page/last receipt.

| Screen/action | Fields and required behavior |
| --- | --- |
| PO new/edit | Active supplier, one active receiving warehouse, required date-only expected date, optional deliberately selected supplier address snapshot and 1-100 distinct product lines. Each line has positive whole ordered quantity and nonnegative cost in workspace currency. Draft must be valid to save; no partial autosave. Replacing product creates a new line identity. |
| Draft Save | Saves planned work/snapshots only; no incoming/physical stock until issue. Keep recorded selected supplier/product/location facts; explicit refresh/reselection in Draft is deliberate. |
| Issue purchase order dialog | Review complete saved facts, expected supply and no physical receipt; explicit issue freezes source snapshots. No hidden issue from Save/route opening. |
| Cancel PO dialog | Only wholly unreceived eligible Draft/Issued under 18; no mandatory reason added. Retain ordered history and no physical movement. |
| Close remainder dialog | Only eligible partial outstanding state; close all remaining lines with required reason, retaining ordered/received/closed. No partial arbitrary closure or physical adjustment. |
| `/receipts` receivable | Issued/Partially Received with positive open quantities; links to PO receive form, not a new receipt Draft. |
| PO receive form | Fixed source/warehouse/snapshots; explicitly choose included source lines and arriving-now positive quantities, each <= remaining. Choose active matching bins/positive placements summing exactly per line. Omitted lines mean no arrival; blank never means receive all. Maximum100 included lines/200 placements. |
| Post receipt review/result | Show ordered/prior/closed/open/arriving/placements for the complete intent and current source revision. Full all-or-none post; success links actual `/app/receipts/:receiptId` and source PO. Over-receipt/stale/invalid placement preserves input and requires review. |
| Posted receipt history/detail | Immutable accepted source/lines/bin quantities/actor/time/movement links; filters use posting time. No receipt edit/delete/reprice or GET-side create. |

A later supplier/address/default/catalog change never silently rewrites Draft/issued/receipt snapshots. Issued lines/products/cost/warehouse are not editable through the receipt form. Response loss after dispatch keeps the exact receipt intent identity; known accepted with refresh failure remains posted. Do not receive again from a new key, fabricate progress or close remainder to hide uncertainty.

## 11. Sales, reservations, picking and shipment screens

SO list uses lifecycle/customer/warehouse/planned-date/reference filters. Detail shows recorded customer/destination/currency, ordered lines, complete committed allocations where accepted, reservation events, pick provenance, shipments and source/movement history. Draft is planned work, Confirmed/Picked committed work, Shipped/Cancelled terminal history.

### 11.1 Draft and confirmation

New/edit fields: active customer, one active fulfillment warehouse, required date-only planned ship date and 1-100 distinct active product lines with positive whole quantity/nonnegative price. A reviewed customer default shipping address can initialize the destination; primary address alone is not a shipping default. Draft can explicitly have no selected shipping destination; confirmation requires a complete saved address snapshot. New selection/explicit refresh validates current same-contact identity; a valid saved snapshot is retained after master edit/removal.

Save draft never reserves/ships. On `/confirm`, load the complete **server** allocation preview under 19: canonical source bin code/ID ordering, take available until each full line is filled, maximum 200 resulting allocations. Show requested/available/shortage or exact proposed bin plan, destination/price/unit and relevant revisions/observation. No manual override, other-warehouse fallback or browser stock engine. Preview makes no reservation/hold.

Confirm sales order binds the exact reviewed complete plan and baseline. If any line is short, leave Draft/all reservations unchanged and show line shortage; if the plan/revisions changed despite sufficient stock, show stale-allocation/review-again. Never silently allocate another bin or partially confirm. Accepted confirmation freezes source facts and reserves only; no physical movement. Navigate/display accepted source and separate refresh state.

### 11.2 Fulfillment and cancellation

| Screen/action | Required procedure |
| --- | --- |
| `/shipments?view=to-pick` | Confirmed SOs only; reference/customer/warehouse/planned date and pick-list link. |
| `/shipments?view=ready-to-ship` | Picked SOs only; pick provenance and full-shipment/cancel link. |
| `/shipments?view=history` | Actual accepted shipment records; actual posted time/tracking/source links. No shipment stubs created from a queue read. |
| SO pick list | Read the full accepted reservation plan, grouped by recorded bin code then SKU/stable allocation identity. Each allocation shows exact product/unit/bin/quantity; no recalculation from current free availability. |
| Mark picked | Owner physically prepares goods and explicitly acknowledges every committed allocation/full quantity; no pre-check or header-only attestation. Review complete checklist/revision, then explicit submit. Picking changes no H/R/physical movement. If partially handled but abandoned, return goods to assigned bins before ordinary Confirmed cancellation/abandonment; no partial-pick state is recorded. |
| SO ship form | Picked only; full frozen destination/lines/commitments read only, optional plain tracking 1-120 code points. Review full shipment and submit once; no partial quantities/substitution/current-address refresh or backdate. |
| Shipment accepted | Consume this SO's matching H/R once and link actual shipment/source/movements. Tracking is immutable display text, not executed URL/carrier API or editable delivery guarantee. |
| SO cancel from Draft/Confirmed | Explicit whole-order consequence review; Draft no reservation, Confirmed releases matching commitments. No mandatory cancellation reason. Confirmed handled-but-unacknowledged pick work must be returned under 20 before proceeding. |
| SO cancel from Picked | Physically return goods to each original assigned bin, explicitly acknowledge every stable allocation/full returned quantity and review current SO revision. A header checkbox is insufficient; no positive intake movement or arbitrary new bin. |
| Shipped/Cancelled | Read terminal facts/history and accepted-result recovery only; no reopen, unpick, shipped cancel or returns workflow. |

A checkbox records owner attestation, not sensor verification. Unknown pick/ship/cancel outcome must not instruct another physical handling cycle or release/reallocate stock. Shipment versus cancellation remains server-controlled; the app cannot undo physical work or treat closed navigation as cancellation. Both private plans include these workflows.

## 12. Transfer screens and stock counts

### 12.1 Pro transfers

Private list/detail/history remains readable subject to access even after downgrade. New/edit/dispatch/receive/Draft-cancel requires current Pro. Show source/destination, units, source allocations, accepted dispatch, unavailable transit, destination placements and movement legs without duplicating units or creating a virtual warehouse.

Draft new/edit selects distinct active source/destination warehouses and 1-100 distinct product lines with positive whole quantities and explicit owner-selected source-bin allocations totaling each line; maximum 200 allocations. Source bins belong to that source warehouse. Draft may plan more than currently free stock but clearly does not reserve or establish dispatch eligibility. Changing parent/product/bin invalidates incompatible local rows/identities visibly; no sales-style automatic greedy fallback.

Dispatch page reviews the entire saved source plan and current availability; submit full dispatch only with the original transfer expectedRevision. Current stock observations create no hold or client balance-revision guarantee; the server rechecks current balances under document 31. Accepted source decrease creates equivalent unavailable transit; no partial dispatch, reservation stealing or after-dispatch edit/cancel. Receive page fixes dispatched products/quantities/destination and requires complete positive eligible destination placements, maximum 200, exactly matching every line; no omitted/partial/zero receipt. Actual incomplete/damaged arrival stays unresolved with source/reconciliation guidance, never a fake full-receipt success to permit downgrade.

Draft cancellation uses a deliberate detail dialog, retains plan/history and has no physical effect. Received/Cancelled are finished; Draft/In Transit are unfinished downgrade blockers. Both warehouses remain dependencies while unfinished. No hard delete, dispatched reversal, loss/write-off, reroute or current-state rollback when showing an old accepted leg result. Accepted-result identity and refresh/recovery follow 21/31 independently of new-action gating.

### 12.2 Counts and adjustments

| Screen/action | Required behavior |
| --- | --- |
| New count | Select one active warehouse/bin and 1-100 distinct active products; fixed scope reviewed before explicit Create count and capture snapshot. GET never creates a count/zero balance. Accepted create captures server H/reserved/freshness/generation and opens entry. |
| Entry/edit | Display fixed bin/products/unit/expected stock/reserved context. Every counted field starts unentered; owner physically counts and enters actual whole nonnegative quantity including deliberate 0. Partial Draft entries can save. No editable expected/variance/balance-ID/revision or scope swap. |
| Saved review page | Unsaved edits must save successfully first. Show the complete saved expected/counted/signed variance/reserved/freshness/floor context. Explicit Review count transitions fresh complete saved Draft to Reviewed under document 22; merely visiting does not. |
| Post count | Only current fresh Reviewed intent; nonzero variance requires reason1-500 code points and target H must cover reservations. Show safe blocking order links when floor prevents posting. Post all lines atomically; accepted result links count/movements. |
| Zero variance | Post reviewed completed count with no physical movement; preserve accepted provenance and freshness effect. Do not show a broken “missing movement” error. |
| Recount dialog | Draft/Reviewed only, same scope; explain that new server generation clears all counted entries/review and requires physical recount. Explicit command, never automatic baseline adoption on refetch/stale failure. |
| Edit Reviewed values/reason | Material saved changes return it to Draft and invalidate review. New reason alone requires saved re-review before posting. |
| Cancel unposted | Explicit Draft/Reviewed cancellation, retain history/zero identities, no stock effect. Correct wrong scope through cancel/new count rather than silently dropping products. |
| Posted/Cancelled detail | Read-only final/source/generation/reason/actor/time context and applicable history. No post-Posted recount/edit/reopen or direct adjustment entry. |

Relevant reserved-only/away-and-back revision changes invalidate snapshot freshness even when numeric H matches. Stale review/post shows explicit recount path without resetting local observations or sending another action. Count scope does not assume unselected products are zero; transit/incoming are not physical bin stock. Coordinate picked goods under 22's physical representation. Counts/adjustments are included on Starter and Pro.

## 13. Errors, outcomes, focus and responsive behavior

Every screen uses 27's discriminated read feedback: resolving/gated, enabled loading, paused/offline, error without data, successful no records/no matches, known zero and same-query refreshing/stale. A different filter/access scope cannot display old data as its result. Not-found, invalid URL filter, current Pro restriction, domain blocker and infrastructure outage receive distinct safe explanations/actions. Never expose raw response bodies, foreign names, secrets or private sample leaks.

Use persistent OperationOutcomePanel for submitted actions with safe result/source/status links. Submitting prevents a second local intent for that target/action, but does not claim a cross-tab lock. Accepted plus failed refresh stays accepted. A timeout/abort/decoding failure/generic server error after possible dispatch can be unknown; preserve identity and inspect original result/source under document 31. A later auth/plan/stale error alone cannot settle the old action. Request correlation is not an operation key, and result/key lookups require current authorization.

Use explicit labels: Save draft, Issue purchase order, Post receipt, Confirm sales order, Mark picked, Confirm shipment, Dispatch transfer, Receive transfer, Review count, Post count, Close remainder and Close view. Back to editing is not business cancellation. Posting review covers all bounded lines/checklists/placements, never only the visible page. Render physical sign/unit/type and recorded source context clearly; routine stock decrement is not an application failure.

Route changes set document title and focus the new page heading/main target after successful navigation. Dialog/child popup/error focus follows27; background reads do not steal focus. Announce important result/page/error changes once, with a safe persistent correction/recovery path; a toast alone is insufficient. Labels, descriptions, field summaries, keyboard menus/selectors, target sizes, reduced motion and forced colors use26/27's requirements.

At narrow/zoomed widths, stack form/detail/review sections and wrap controls. Two-dimensional tables scroll locally; line-entry forms have readable stacked labels. Keep primary actions, errors, reasons, selected units/warehouses and read-only notice reachable; do not hide required allocations/quantities in collapsed unreviewed rows or hover-only tooltips. Test 200% text, 320-CSS-pixel equivalent reflow, spacing overrides, actual sticky stacks/portals and mobile keyboard. Neither a token table nor a screenshot establishes WCAG conformance.

## 14. Ownership, acceptance and implementation handoff

`frontend/src/app/router/` owns the route register and boundary composition, `app/layouts/` owns shells, and the matching `pages/<domain>/` wrappers remain thin. `features/<domain>/` owns validated URL adapters, queries/forms/review/outcome bindings and safe destination builders; shared27 components do not import feature mutation controllers or maintain another entity cache. Keep source/API paths distinct: browser `/app/counts` does not rename the established API stock-count family.

The planned [P02-S02 shell/design/settings sprint](Implementation/Phase_02_Authentication_and_Application_Shell/P02-S02_Design_System_Navigation_and_Workspace_Settings.md) owns initial navigation; domain phases implement their actual routes/forms and P11 completes public/demo integration. Do not postpone required access/plan gates until final integration. Exact DTO/action/preview/no-effect/recovery contracts are prerequisites to the affected forms, not permission to invent endpoints or fake accepted transitions.

| Existing coverage | Required observable assertions |
| --- | --- |
| FR-APP-001; AS-017-C01 | Every registered public/private/demo path, correct grouping/source links, scoped404/guard behavior, direct/reload/back/forward routes and no deferred-module dependency. |
| FR-APP-002; AS-013-C02, AS-013-C03; AS-017-C06 | Validated filter/search/view/sort/page URL state, 25+1 matching fixture/total 26, max 100/beyond-range, canonical reset and faithful dashboard drilldowns. |
| FR-APP-003; AS-017-C08; AS-005 | Dirty refetch/baseline preservation, complete explicit review, protected duplicate admission, view close/unmount, known acceptance versus failed refresh and original-context uncertainty recovery. |
| FR-ACC-002 through FR-ACC-004; AS-014, AS-015; AS-017-C13 | Sign-in/return target/sign-out/session states, separate profile/workspace/plan saves, currency guards, safe no-secret fields and no automatic replay. |
| AS-017-C02 through AS-017-C05; AS-009 | Canonical immutable identities, address/default/snapshot rules, full valid Drafts, archive blockers/history and no hidden repricing/partial save. |
| AS-001, AS-002, AS-003, AS-006; AS-017-C05 | Partial receiving, over-receipt/shortage rollback, exact allocation preview, pick/return checklists, full shipment/cancel and actual source/history destinations. |
| AS-007, AS-008 | Transfer full legs/transit/Pro guards and count capture/blank0/review/recount/floor/zero variance, with no GET posting or false physical attestation. |
| AS-011, AS-012, AS-013 | Current plan/usage/blockers/history/accepted-result behavior, four report metrics/observations and complete bounded eligible private CSV. |
| AS-010; AS-017-C12 | Explicit demo allowlist/projections, owner-cookie isolation, direct mutation/CSV denial and late retired-scope read/error/toast/navigation privacy. |
| AS-017-C07, AS-017-C09 through AS-017-C11 | All loading/empty/error/stale/outcome states, keyboard/focus/reflow/contrast/motion matrix and actual safe WebP landing captures/entry/copy. |
| NFR-012, NFR-014, NFR-017, NFR-018; AS-018-C01, AS-018-C02, AS-018-C04 through AS-018-C07 | Real build/SPA/API/cache deployment, isolated measured fixtures, safe evidence/logs and actual contract/task/check coverage with explicit limitations. |

Use browser route matrices for each access/plan/lifecycle combination: unauthenticated, active private Starter/Pro, demo with/without owner cookie, invalid context, archived/terminal/current record and unknown/foreign IDs. Visit every action URL by GET/reload and compare source/balance/movement state: no business effect may occur before explicit submission. Demo action suffixes remain unavailable rather than becoming owner forms through prefix replacement.

Independently verify the 26 matching row report fixture across pages/back/filters/export; source events between requests produce explicitly new observations. Test saved versus unsaved snapshot/address/default changes, duplicate/stable line IDs, incomplete/allocation-bound/full checklist cases and filtered hidden blockers. Delay response/401/debounce/action completion across navigation/epoch changes. Contrast known accepted plus failed refresh with genuine unknown; do not infer stock correctness from disabled buttons or matching visible totals.

Meaningful unit/component/API checks and Playwright/manual browser/assistive checks complement real isolated replica-set stock/plan/seed guarantees. Document 34 owns procedures, supported matrices, before-unload/history warning limitations and expected/observed results; document 37 maps tasks/evidence. No application/runtime/browser acceptance check has run through this document authoring.

| Existing question/dependency | Established here | Remaining owning work |
| --- | --- | --- |
| Q-001, Q-005 | Exact sales preview/review and count capture/entry/review/recount screens preserve documents 19/22 policy. | Typed complete preview/snapshot/freshness/floor and source DTO/action contracts in 29-31 with real race evidence. |
| Q-002, Q-003 | Browser filter/date/sort/view names, route suffixes, dashboard drilldown/report observation and matching CSV behavior. | Exact API mapping/enums/query/derived-row/metadata/bounds in 29/30 and measured qualification in 34/35. |
| Q-004 | Settings/money/date/timezone forms preserve12 and source snapshots; no default currency/precision inferred. | Supported value lists, exact field conversion/error contracts and formatting qualification. |
| Q-006 | Read-only route entry, explicit actions, frozen intent/revision, accepted/unknown recovery and separate nonphysical inspection behavior. | Exact methods/endpoints/keys/result/no-effect semantics and coordinator algorithms in 30/31. |
| Q-007 through Q-009 | No public CSV; legal archive/blocker/plan transitions and retained source/history with no cleanup workaround. | Exact safe projections/denial/blocker fields and transaction/control representation in 29-31/34. |
| Q-010 through Q-012 | Token/component-based responsive/access behavior, explicit route/dirty-navigation limits and separate current private/demo bootstrap. | Actual browser/router/assistive/hosting/seed/resource/recovery contracts and evidence in 29-37. |

Carry these choices into actual route/form/API/implementation records when requested. Missing exact contracts and unexecuted qualification remain dependencies. This step authors only this file; the index, previous specifications, source/configuration, assets and implementation records remain unchanged.

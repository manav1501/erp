# 25 - Public Landing Page and Read-Only Demo Specification

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/25_Public_Landing_Page_and_Read_Only_Demo_Spec.md`  
> Status: authored public-experience/demo specification; no page, screenshot, seed, security or browser checks executed.

## 1. Purpose and contract ownership

Define the public product story, entry points, illustrative pricing/FAQ, actual application screenshot requirements, supported demo reads, synthetic-data projection and private/demo isolation. This elaborates **FR-PUB-001 through FR-PUB-003**, **FR-DEM-001 through FR-DEM-003**, UJ-001, AS-010 and the public/demo criteria of AS-017 from the [requirements](02_Features_and_Requirements.md) and [journeys/acceptance specification](10_User_Journeys_and_Acceptance_Criteria.md).

Use the [proposal](../Stockroom_ERP_Project_Proposal.md), [repository rules](../AGENTS.md), [index](README.md), [overview](01_Project_Overview.md) and [POC scope](11_POC_Scope_and_Future_Roadmap.md). Preserve the [stack](03_Tech_Stack.md), [source layout](04_Project_Structure.md), [database architecture](05_Database_Design.md), [API conventions](06_API_Design.md), [client state](07_State_Management_Architecture.md), [UX](08_UI_UX_Guidelines.md) and [system flows](09_System_Architecture_and_Data_Flow.md).

| Owner | Responsibility |
| --- | --- |
| This document | Landing sections/copy obligations, entry/demo behavior, public read inventory, public field policy and capture/release obligations. |
| [12](12_Authentication_Workspace_and_Profile_Spec.md), [13](13_Security_Privacy_and_Workspace_Isolation.md) | Owner session/login, server-bound access, CSRF/origin controls, no-store/safe DTOs, security and private/demo cache retirement. |
| [14](14_Product_Catalog_Spec.md), [15](15_Suppliers_and_Customers_Spec.md), [16](16_Warehouses_and_Bins_Spec.md), [17](17_Inventory_Balances_Movements_and_Audit_Spec.md) | Canonical master/location/quantity/history/search semantics reused in sample views. |
| [18](18_Purchase_Orders_and_Partial_Receiving_Spec.md), [19](19_Sales_Orders_and_Reservations_Spec.md), [20](20_Picking_and_Shipment_Confirmation_Spec.md), [21](21_Inter_Warehouse_Transfers_Spec.md), [22](22_Stock_Counts_and_Adjustments_Spec.md) | Source lifecycle and recorded facts; public browsing cannot invent operational effects. |
| [23](23_Dashboard_Reports_and_CSV_Export_Spec.md), [24](24_Subscription_Plans_and_Simulated_Billing_Spec.md) | Report/metric observations, Starter/Pro catalog, simulated billing and selected denial of demo CSV. |
| [26](26_Design_Tokens.md), [27](27_Shared_Component_Spec.md), [28](28_Web_Routes_Screens_and_Form_Behavior.md) | Exact visual tokens/components, route suffixes, screen behavior and accessibility contracts. |
| [29](29_Data_Model_Spec.md), [30](30_API_Contract_Spec.md), [32](32_Seed_Data_and_Demo_Dataset_Spec.md) | Persisted sample identity/binding, exact public endpoint/DTO allowlists and coherent repeatable synthetic dataset. |
| [34](34_Testing_Strategy_and_Test_Data.md), [35](35_Deployment_and_Environment_Standards.md), [36](36_Monitoring_Backup_and_Recovery.md), [37](37_Requirements_Traceability_Matrix.md) | Actual capture/security/browser/workload evidence, deployment/cache rules, recovery and task/check mapping. |

The proposal's [landing preview](https://stockroom-erp-portfolio.nearbygear4.chatgpt.site) is private draft reference context. It was inaccessible through the available retrieval tool on 2026-12-02; no visual review or exact-layout claim is made here. Written requirements and document 08 supply the authoring baseline. A draft preview is neither an application screenshot nor release evidence, and its availability does not gate this specification.

Future linked files may be absent. This step creates only this document; it builds/publishes no website, sample dataset, screenshot, account or sibling file.

## 2. Included scope and selected decisions

The public experience explains Stockroom to a small distributor/wholesaler and lets a visitor inspect an office-accessories Pro sample with Surat and Ahmedabad warehouses. The private product has one configured Owner/Admin; the demo requires no login, shared credentials or public account creation. Public signup, invitations, portals, additional staff roles, live payments and deferred integrations remain outside this release.

The local **D25** labels select public-experience behavior within existing requirements; they are not feature/task IDs or implementation evidence.

| Decision | Selected first-release rule |
| --- | --- |
| D25-01 | `/` presents headline/benefits, the receive-to-ship example, actual-screen gallery, illustrative plan comparison, FAQ and repeated Explore Demo/Sign in entry points. |
| D25-02 | Explore Demo opens `/demo`; Sign in opens `/login`. Demo entry resolves one configured synthetic Pro workspace and initially shows its dashboard. |
| D25-03 | Demo reuses supported operational read components and domain queries, with persistent sample/read-only context and links that remain inside demo scope. |
| D25-04 | Bind every demo API read to the validated server sample identity. Missing/invalid/private/disabled/non-Pro binding fails closed; never pick another workspace or create/seed one on a visit. |
| D25-05 | Demo supports the explicit read inventory in section 6, including both warehouses, transfer history and all four operational reports; no editing/posting/local simulated acceptance. |
| D25-06 | Recognized demo mutations are denied server-side even with owner cookie/CSRF. No owner-session proxy, private result lookup, public reset or arbitrary private-route forwarding. |
| D25-07 | Carry D23-08/D24-11: demo CSV is unavailable. Private Pro CSV remains a plan capability; the sample Pro badge grants browsing context only. |
| D25-08 | Publish independent allowlisted sample DTOs with synthetic contact/actor/address/tracking presentation. Redaction applies before response serialization and to historical snapshots/assets. |
| D25-09 | Keep real owner sessions intact when browsing demo, while retiring outgoing private browser data/tokens and guarding late completions by access epoch under 07/12/13. |
| D25-10 | Final dashboard, warehouse-inventory and sales/picking-or-shipment WebP slots use captures of the implemented app from the same seeded workspace. Mockups/placeholders do not pass final acceptance. |
| D25-11 | Static landing content never fetches private business data. Demo API data/errors remain no-store; static-asset caching follows 35 and cannot cache business responses. |
| D25-12 | Sample setup/reset is an explicitly scoped operator procedure under 32/36, never a visitor action, startup side effect, periodic public reset or demo-read repair. |

## 3. Landing information and copy contract

Use document 08's light, restrained visual direction and existing component path; exact colors, spacing, typography and responsive component values belong in 26/27. Keep the operational story readable and useful on small screens. Do not add decorative live charts, customer logos/testimonials, invented adoption/savings numbers or an unimplemented dark theme to satisfy a reference layout.

| Section | Required content and behavior |
| --- | --- |
| Header | Stockroom identity, same-page navigation to workflow/screens/plans/FAQ, Explore Demo and Sign in. A mobile menu retains keyboard/focus access to both entry points. |
| Hero | Clear inventory/warehouse/order purpose for distributors and wholesalers, a concise explanation of stock visibility and linked workflows, primary Explore Demo, secondary Sign in, and the dashboard capture. |
| Benefits | Distinguish on hand/reserved/available; partial receiving and purchase progress; reservations/picking/shipment; transfer transit, reviewed counts and traceable movements. Describe included behavior without production-readiness or accounting claims. |
| Receive-to-ship example | The labeled one-SKU illustration in section 4, with physical stock and commitments distinguished; it is not a private/live metric feed. |
| Screen gallery | Warehouse inventory plus a sales order with its pick list or shipment history; context/captions explain what each real screen demonstrates. |
| Plans | Starter/Pro comparison from section 5; conspicuous simulated/no-charge explanation and correct private capability/sample restrictions. |
| FAQ | Direct answers to section 5's access, data, stock, billing and scope questions; no promises of deferred behavior. |
| Closing/footer | Repeat Explore Demo and Sign in; identify the portfolio POC and synthetic sample. Only publish real existing navigation destinations. |

Suggested headline wording is “Keep stock, orders and warehouse work connected.” Supporting copy should explain a single-owner POC with purchasing, receiving, reservation, fulfillment and auditable stock history. Exact editorial wording can evolve without changing requirements; do not copy unavailable preview text or present a “coming soon” statement as implemented functionality.

Landing content is static/public presentation with shared server-owned or build-reviewed catalog facts. It must not query `/me`, private dashboard/billing/contacts or private usage to personalize the page, and must not embed owner/workspace secrets in HTML, metadata, bundles or screenshots. The separate `/login` flow may resolve current owner access under 12; a landing visit does not require that resolution.

No newsletter, lead form, chat widget, public registration, contact-message sending, third-party tracking or externally hosted font is required. Avoid placeholder privacy/legal/support links that lead nowhere; any later real public destination must be intentionally specified. This specification adds no new legal policy or external communication flow.

## 4. Receive-to-ship illustration

Use one sample SKU in pieces and one receiving/fulfillment warehouse to explain the proposal's sequence. Label it **Illustrative workflow — sample quantities**. It is static teaching content; public visitors do not issue/receive/reserve/ship/count by clicking the illustration. It need not equal the current demo aggregate, which may include other products and scenarios.

| Illustrated step | On hand | Reserved | Available | PO open receivable |
| --- | ---: | ---: | ---: | ---: |
| Issue purchase order for 100 | 0 | 0 | 0 | 100 |
| Receive 60 into bin A-01 | 60 | 0 | 60 | 40 |
| Confirm sales order for 30 | 60 | 30 | 30 | 40 |
| Pick the reserved 30 | 60 | 30 | 30 | 40 |
| Ship the full 30 | 30 | 0 | 30 | 40 |
| Close the remaining 40 with a reason | 30 | 0 | 30 | 0 |
| Count 29, review and post a -1 adjustment | 29 | 0 | 29 | 0 |

Explain `available = on hand - reserved`. Issue creates expected supply without physical stock; picking alone changes no stock; shipment consumes matching reservations; closing a remainder creates no physical movement. The count adjustment requires a fresh review/reason and cannot go below reservations. This illustration contains receipt +60, shipment -30 and count -1 physical contributions, net +29; issue/confirm/pick/closure are not extra physical movements.

Transfers, shown in benefit copy or linked demo history, have a separate two-step story: dispatch removes source stock into unavailable transit; full receipt creates destination stock once. Expected purchases and transfer transit do not inflate destination availability. Avoid silently folding this teaching example into the operational seed balances; document 32 must deliberately establish any corresponding real sample scenario.

## 5. Pricing, entry points and FAQ

| Dimension | Starter | Pro |
| --- | --- | --- |
| Illustrative price | $0 USD/month | $29 USD/month |
| Owner seats | 1 | 1 |
| Active warehouse ceiling | 1 | Up to 3 |
| Inventory, purchase/sales orders, partial receipts, picking/shipments, counts, dashboard and four report views | Included | Included |
| New inter-warehouse transfer operations and report CSV | Excluded | Included for an eligible private owner |

State next to pricing: **“Simulated plans. No payment is collected.”** USD display prices do not select/convert the workspace's base currency. No Buy now, Start free trial, checkout/card field, annual pricing or auto-renewal language is introduced. Price cards can direct visitors to Explore Demo or Sign in, without changing a plan or implying public registration. Owner plan changes remain on `/app/settings/billing` under 24.

| FAQ topic | Required answer meaning |
| --- | --- |
| What can I explore without signing in? | A synthetic office-accessories Pro workspace with Surat/Ahmedabad, read-only dashboard/records/history/reports and supported search/filters. |
| Can I edit, post, reset or export the sample? | No sample mutations or CSV downloads. The Pro sample demonstrates views; private Pro has eligible transfer/CSV operations. |
| How do I use the private workspace? | Sign in with the separately configured owner's credentials; public signup/invitations/shared demo credentials are not provided. Never publish those credentials. |
| Is billing real? | No. Starter/Pro prices and changes are simulated and collect no money. |
| What do the stock numbers mean? | On hand is physical bin stock, reserved is committed unshipped stock, available is the difference; incoming purchases/transit remain separate. |
| What changes with Starter/Pro? | Use the matrix above; both include all four report views and one owner. Downgrade requires exactly one active warehouse and no Draft/In Transit transfers; history remains readable. |
| Is the sample real business/customer data? | No. It uses deliberately synthetic/redacted business, contact and actor facts. |
| What is outside this POC? | Public signup/multiple staff roles, live payments, accounting/tax, returns, partial sales shipment, barcode/carrier/store integrations and other deferred scope are not release claims. |

Explore Demo always targets `/demo`, including for a browser already signed in privately. Sign in always targets `/login`; that route owns any current-session handling under 12/28, and must not replay commands or auto-submit credentials. Public buttons never accept arbitrary return URLs/workspace selectors. Preserve meaningful same-page anchors/back navigation without treating URL content as authorization.

## 6. Demo entry, shell and supported reads

On `/demo`, resolve the constrained sample context before enabling business queries, then show the sample dashboard. Require no owner login, shared password, owner CSRF bootstrap or visitor provisioning. Direct supported deep links resolve that same context; reload/back/forward cannot fall into a private API mode. Document 28 owns exact nested suffixes under `/demo`; private `/app/...` paths remain separate.

Show a persistent **“Read-only demo · Synthetic Pro sample”** notice and sample workspace identity in the shell at all supported layouts. Provide Return to site and Sign in links. Use Dashboard, Products, Contacts, Inventory, Purchasing, Sales, Reports and Settings grouping; receipts remain under Purchasing, fulfillment under Sales, transfers/counts/movements under Inventory. Warehouse selection only narrows the sample workspace.

| Surface | Required public read scope | Excluded interaction |
| --- | --- | --- |
| Dashboard | Both-warehouse/single-warehouse metrics and faithful filtered drilldowns under 23 | No local metric editing or simulated operational acceptance |
| Products | SKU/name search, list/detail, unit/category/threshold and supported stock/source links | Create/edit/archive/default-price changes |
| Suppliers/customers | Lists/detail, safe synthetic display facts and related sample order/shipment links | Contact/address edits, send-message/contact/portal actions |
| Warehouses/bins | Surat/Ahmedabad list/detail, bin parent/context and stock/history links | Create/edit/archive/activation or warehouse reassignment |
| Inventory/movements | Defined warehouse/bin/product/low-stock/date/type filters, current quantities and recorded physical sources | Opening stock, balance/movement edits or arbitrary reconciliation endpoint |
| Purchasing/receipts | PO list/read-only Draft/detail/progress, receivable queue and accepted receipt/source history | Save/issue/cancel/close/receive or edit bin placements |
| Sales/fulfillment | SO list/read-only Draft/detail/timeline, Confirmed/Picked queues, readable pick lists and posted shipment history | Save/confirm/reserve/pick/ship/cancel/tracking edits |
| Transfers | Read-only Draft/In Transit/Received/Cancelled lists/details, two warehouses, leg/transit/movement history | Create/edit/dispatch/receive/cancel/delete/reverse |
| Counts | Read-only list/detail of supported Draft/Reviewed/Posted/Cancelled facts, variance and linked adjustment history | Entry/review/recount/post/cancel or trusted snapshot creation |
| Reports | Current inventory, low stock, outstanding purchases and movements, with 23's filters/observations/pagination | CSV/export/download preparation or report-schema editing |
| Settings/sample plan | Sample workspace name/timezone/base currency and Pro plan/active usage/catalog comparison | Owner profile/email/security, private billing/provenance, plan/currency/settings changes |

Read-only Drafts display saved facts, not editable forms. Picking/receipt/count previews must not call a private command merely to render. Reuse domain calculations/observations from 14-24; incoming/transit/low-stock meanings and immutable snapshots are identical to the private domain, subject to public field projection. Neither sample names nor the Pro badge imply visitor permissions.

Remove mutation controls from normal sample screens and explain their absence through the persistent notice and local context where useful. If a shared screen needs a disabled affordance to explain behavior, provide a keyboard-reachable reason; do not render an apparently successful action. There is no sandbox with local stock changes, fake success toast or “reset my demo” button.

Source/detail/filter/pagination links target the matching demo view and sample-only identities. Do not reuse an `/app/...` href, private operation-result URL or owner settings destination as a fallback when a demo route is missing. Unsupported/foreign record links produce the appropriate safe not-found state. Exact supported source endpoints and DTO fields must be enumerated in 30 before enabling them.

## 7. Sample dataset and public field policy

Document 32 owns actual deterministic product/contact/location/source IDs, quantities, dates, opening operations and normal-rerun behavior. This specification requires useful browseable scenarios, not a second seed script or unchecked literal balances in React. Sample base currency/timezone must be explicitly configured by 32; Surat/Ahmedabad or USD plan prices do not independently set them.

| Required sample context | Public value to demonstrate |
| --- | --- |
| Office-accessories catalog and two warehouses | Distinct SKU/unit identities, scoped bins and meaningful warehouse filters in Surat/Ahmedabad |
| Products with stock/reservations/known zero/low stock | H/R/A distinction, inclusive per-warehouse threshold and explicit incoming/transit context |
| Connected purchase progress | Issued/Partially Received work plus posted receipt/remainder/completed history, with source-linked quantities |
| Connected sales/fulfillment | Confirmed/Picked work and a genuine Shipped history, readable pick/source/location facts and matching reservations |
| Transfer states/history | Meaningful Draft/In Transit browsing plus a genuinely Received transfer whose source/destination movements conserve units |
| Counts/adjustments | Saved/reviewed context and actual posted variance/zero-variance history without fabricated physical movements |

Scenarios can use separate products/operations so the same units are not simultaneously reserved, shipped and in transit. Positive opening stock has auditable opening contributions; current quantities reconcile with actual accepted history. Normal seed reruns preserve legitimate edits/archives/private records/credentials under 32 and do not reapply stock. Demo reads never restore the sample, repair a missing balance or seed a record on demand.

Public DTOs are independently allowlisted and mapped **before serialization**, including nested lines, population results, source snapshots, actor facts, filter options, totals, errors and links. Synthetic source data is not permission to expose an entire database record.

| Field family | Permitted public presentation | Must not be exposed |
| --- | --- | --- |
| Product/location/stock | Sample record IDs needed for links, SKU/name/unit/category/threshold, warehouse/bin display context, permitted status/whole quantities | Private identifiers, internal control/mutation versions or raw persistence objects |
| Orders/receipts/shipments/transfers/counts | Sample references, recorded dates/status/units/amounts/currency where required, progress/placements, reviewed variance and approved source history | Stored operation payloads/keys, private result records, arbitrary internal metadata |
| Contacts | Clearly fictional business/contact display aliases, needed city/region/country context and sample-only related records | Real names copied from private data, actual email/phone channels or private contact/address books |
| Address snapshots | Deliberately non-deliverable sample destination labels and permitted sample city/region/country; clearly mark redacted details | Street/house/postal details from real/private records, hidden full address embedded in attributes/JSON |
| Actors | Synthetic display aliases such as Sample Owner sufficient to explain an event | Login email, account/security record, membership/session linkage or private user identifiers |
| Tracking/notes/reasons | Approved synthetic plain-text labels/reasons; tracking such as DEMO-SHIP-001 is display text only | Live carrier links, executable/unvalidated URLs, private free-text copied into the sample |
| Workspace/plan | Sample display name, explicit timezone/base currency, Pro label, safe active usage and public catalog facts | Configured private workspace/owner, credentials, plan-edit/control revision, private last-change provenance or secrets |
| Infrastructure/security | Safe public error category and request correlation where applicable | Password/hash, session/CSRF token, invalidation versions, environment/connection details, stack/driver errors |

Omit contact email/phone values from public payloads rather than merely hide them with CSS. The UI may say “Contact details omitted in demo”; it must not retain a hidden private/raw field or generate `mailto:`/`tel:` actions. Domain-safe monetary amounts and recorded order facts remain synthetic; redaction cannot change quantities, lifecycle or conservation. Exact demo DTOs may differ from private forms, including redacted address display types; document 30 owns those explicit schemas.

All public text renders through normal escaped component output. No HTML insertion, embedded executable tracking value, query-supplied image URL or rich-text interpretation is required. Redaction/synthetic provenance applies equally to screenshot pixels, accessible names, tooltips, DOM data attributes, JSON, image metadata and evidence. A private dump relabeled as sample is not an acceptable dataset.

## 8. Server access and denial contract

`/api/v1/demo/...` is a constrained public read router composing existing scoped domain services. At entry, validate one explicit configured sample binding: it must identify the designated active synthetic Pro sample and differ from the private owner workspace. Missing/ambiguous/disabled/private/non-Pro binding makes demo business reads unavailable with a safe service error. Do not pick the first workspace, infer one from query data, silently change plan or substitute static success balances. Landing content remains accessible during demo failure.

| Boundary | Required outcome |
| --- | --- |
| Supported demo read | Fixed sample context, validated supported filters and independently allowlisted DTO; no private session required or elevated authority |
| Owner cookie or valid owner CSRF attached to demo | Still public sample-only; no creation/refresh/destruction of the private session merely to browse demo |
| Workspace/actor/role/mode/plan selector claims | Reject unsupported privileged fields under 30, never change scope or broaden a failed filter |
| Private/foreign/missing record ID in a demo detail/link/filter | No foreign data/count/name leak; use the owning non-disclosing not-found/relationship contract |
| Recognized demo create/edit/archive/post/cancel/settings/plan attempt | 403 before business writes, including POST/PUT/PATCH/DELETE attempts with owner cookie/CSRF |
| Recognized demo CSV/export request | 403 under D23-08; no CSV preparation, private entitlement disclosure or public download URL |
| Unknown route / unsupported method | Normal documented 404/method outcome under 30; never dynamically forward to a private controller |
| Private route without authenticated current owner | Ordinary private 401; never reinterpret the failure as a successful demo response |

HEAD, where supported, returns the same authorized representation headers without creating records. Demo bootstrap/read can consume infrastructure request counters/logs but cannot create/update sample/private business records, credentials, reservations or accepted operation identities. Demo uses no public posting-operation/key lookup; supported source history is its own safe read projection.

Use document 06's `data`/`meta`, Problem Details, request correlation, validation and 1-based/default-25/max-100 pagination. Reuse domain filter/date/sort/observation meanings and 23's bounded report/dashboard reads; exact methods/child paths, query/DTO/error schemas and public rate/resource admission belong in 30/35. Invalid filters never become all-data success, and unavailable aggregates never become zero. General API/public-read throttle configuration must exist and be measured before deployment under 13/34/35; this document introduces no unmeasured throughput claim.

All demo/private API responses and errors use `Cache-Control: no-store`. API failures must not fall through to a successful SPA HTML page. Static landing/assets may use the deployment's public cache policy; CDN/proxy configuration must bypass API data. No public dump, file export, owner-proxy endpoint, mutation service injection or service-worker cache is introduced.

## 9. Browser transitions and interface states

Reuse a single set of operational read components with explicit access context. `features/demo/` owns entry/notice/constrained scope; it does not copy a stock engine, maintain local balances or authenticate as the owner. The server remains the enforcement boundary when visitors alter JavaScript, guessed URLs or request bodies.

On private → demo, stop admitting outgoing commands, hide/retire private rendering, advance the access epoch, cancel/detach queries and clear private query/mutation/form/selected-record/CSRF state under 07/12/13. Preserve only their narrowly scoped unresolved stock markers for the original principal; never show/reconcile them in demo. Browsing demo does not log the private server session out. On return to private, freshly resolve owner access and bootstrap current CSRF before enabling writes; a surviving cookie is not a reusable client permission snapshot.

Guard delayed reads, mutation completions, errors, `401` handlers, toasts and navigation with the captured context/epoch. Aborting an outgoing stock request cannot undo an accepted commit; its original-context recovery remains governed by 31 and cannot be converted into sample history. No automatic mutation replay occurs on return/reconnect. Same-origin authentication-change notifications carry no private payload and trigger re-resolution under 07.

Demo queries use the distinct demo QueryClient and keys including constrained mode/sample/context/filters under 07. Applied list filters/sort/page live in the URL and reset page on result-defining change; back/forward restores them. No persisted query cache, public-to-private selected-record reuse or localStorage/sessionStorage business DTOs. Retain stale rows only within the same authorized query/scope with visible freshness feedback.

Distinguish resolving demo, initial loading, genuine no matches/known zero, invalid filter, record not found, temporary service failure, offline and stale background data. The read-only notice remains visible during loading/error views. If the binding/seed is unavailable, show a retry/Return to site path; do not display fake dashboard numbers, seed on retry, prompt for owner credentials or route to private data as a fallback.

Landing and demo follow document 08's WCAG 2.2 AA target: meaningful landmarks/headings, keyboard navigation, labeled filters/tables, clear focus, accessible error/status announcements, contrast, target sizing, 200% text enlargement, 320-CSS-pixel-equivalent reflow and reduced motion. Exact component/browser/assistive matrix and verification belong in 27/28/34. Keep demo context visible at narrow layouts without covering content. Native expandable FAQ or reviewed accordion behavior must expose state and keyboard/focus access; animation is not needed to communicate content.

## 10. Real screenshot and static-asset contract

Capture only after the implemented screens, coherent synthetic sample and relevant rendering are available. All final slots come from the same designated seeded workspace and compatible recorded dataset/revision. Do not capture a private owner workspace, browser credentials, developer console, API payload, system notification or unreviewed contact/tracking content. No screenshot is created by this document request.

| Slot / agreed destination | Required actual screen and useful caption |
| --- | --- |
| Hero: `frontend/public/images/screenshots/dashboard.webp` | Implemented sample dashboard with identifiable warehouse scope and genuine low-stock/open-receipt/dispatch/recent-movement context. |
| Gallery: `frontend/public/images/screenshots/inventory.webp` | Implemented warehouse inventory showing SKU/bin and H/R/A clearly, with the selected Surat or Ahmedabad context visible. |
| Gallery: `frontend/public/images/screenshots/sales-order.webp` | Implemented sample sales order with readable linked pick list or shipment history. A supporting crop may be used if needed to show that same source/workflow. |

Destinations follow document 04 and are planned asset paths, not existing files/evidence. Use real app captures as the image source; WebP encoding, resizing and careful cropping are allowed if they preserve readable facts. Do not composite invented cards, repaint values, insert a fabricated status or use an AI/mockup image as captured-screen evidence. Prefer recapture after fixing unsafe content in the sample/view rather than masking private data into a purported sample capture.

Provide concise descriptive alt text and visible contextual captions, with a real text explanation of the underlying benefit. Avoid an image-only explanation of essential quantities/workflow. Reserve aspect-ratio/layout space, use responsive sizes and defer below-fold assets where appropriate; exact image dimensions/byte/performance budgets and hero-loading strategy belong in 28/34/35 and must be measured on the real build. A decorative crop must not imply unreadable pixels are interactive controls. Do not require a carousel/lightbox unless its actual added value and accessibility are specified.

Final captures must be legible at supported layouts, free of secrets/private text, and consistent with available UI functionality. Review image metadata/filenames/alt/captions as public content. Record source app revision, dataset identity/version, viewport, captured route/scope and date in the later evidence convention; do not store passwords, tokens or private dumps alongside assets. If the app, dataset or visible behavior changes materially, review/recapture affected slots.

During implementation, clearly labeled unavailable-image placeholders may hold layout space, but do not satisfy FR-PUB-003 or AS-017-C11. Final release cannot mark screenshot acceptance passed with a missing asset, draft preview, mockup, broken image or screenshot of a different/private dataset. Actual capture evidence and actual runtime/security evidence are separate obligations.

## 11. Ownership, seed operations and delivery boundaries

Frontend `pages/public/LandingPage.tsx` and `DemoEntryPage.tsx`, `features/landing/`, `features/demo/` and shared operational read components follow document 04. Login remains owned by authentication. Public static images use its agreed screenshot directory; tokens/components remain in their owning shared locations. Shared public contracts live under `packages/contracts/src/` with distinct demo projections where needed.

Backend `modules/demo/` owns sample binding/allowlisted composition and denial, reusing narrow domain read services with trusted constrained context. It does not forward arbitrary routes, import private mutation controllers, duplicate canonical models or create an owner session. Product/location/inventory/source/report services retain their own calculations and consistent observation support. Document 30 must enumerate every enabled public read/projection rather than infer that all private endpoints have a demo counterpart.

Document 32 owns explicit setup targets, deterministic identifiers and synthetic provenance. Normal startup/install/GET cannot seed/reset stock or change credentials. A destructive sample reset requires an explicitly authorized operator scope under 32/36, with target guards proving separation from private data and reconciliation afterward. No public reset route or timed reset service is selected. Missing/unsafe seed data is an operator dependency, not permission for a visitor request to repair it.

The planned [P11-S02 sample/read-only/redaction sprint](Implementation/Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S02_Seeded_Pro_Demo_Read_Only_Access_and_Data_Redaction.md) and [P11-S03 landing/pricing/FAQ/screenshots sprint](Implementation/Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S03_Landing_Page_Pricing_FAQ_and_Application_Screenshots.md) own integrated execution. They depend on usable operational reads, exact public DTOs, safe seed scenarios and real screens. Earlier APIs must already enforce isolation; this phase is not permission to expose temporarily unguarded endpoints. Links establish no completed tasks or fixed estimates.

## 12. Acceptance coverage and independent oracles

| Existing coverage | Required observable assertions |
| --- | --- |
| FR-PUB-001; AS-017-C11 | Headline/benefits, correct sample workflow, illustrative plan comparison/FAQ, POC/no-charge copy and no invented/deferred claims; landing loads without private operational requests. |
| FR-PUB-002; UJ-001, UJ-002; AS-017-C01 | Explore Demo → `/demo`, Sign in → `/login`, direct/deep/back/forward navigation and source links retain correct access context. |
| FR-PUB-003; AS-017-C11 | All three final WebP slots are real implemented screens from the same seeded workspace, reviewed for safety/readability with useful alt/captions and capture provenance. |
| FR-DEM-001; AS-016-C01, AS-016-C02; AS-017-C12 | Coherent office-accessories Surat/Ahmedabad sample, meaningful stock/reservation/receipt/transfer/count history and both-warehouse filters; no fake locally accepted actions. |
| FR-DEM-002; AS-017-C06, AS-017-C12 | Persistent sample/read-only context, useful allowed lists/details/search/filters/drilldowns, safe source links and no usable mutation controls. |
| FR-DEM-003; NFR-003; AS-010-C01 through AS-010-C04 | Fixed validated binding, foreign selector/ID/aggregate/source probes, private owner cookie/CSRF misuse, recognized mutation/export denial and explicit nested public DTO allowlists. |
| NFR-008; AS-010-C05, AS-010-C06 | Retired private/demo clients/forms/tokens, delayed response/401/toast/navigation guards and original-principal recovery-marker privacy; demo browsing preserves the server owner session. |
| FR-REP-001 through FR-REP-003; AS-013-C01, AS-013-C06 | Four safe sample report views use 23's metric/filter observations; demo export denies while eligible private Pro CSV remains independently required. |
| FR-PLN-001; AS-012-C06 | Landing/sample/private catalog facts agree; no sample plan change, card/payment flow, private usage/provenance leakage or implied public signup. |
| FR-SED-001, FR-SED-002; AS-016-C03 through AS-016-C05 | Repeatable safe seed/setup, preserved owner/private edits, target guards, no startup/GET reset and no duplicated stock/history. |
| NFR-006, NFR-007; AS-017-C07, AS-017-C09 through AS-017-C12 | Loading/empty/error/stale/read-only states, keyboard/focus/contrast/reflow/reduced motion and real screenshot quality across the actual supported matrix. |
| NFR-012, NFR-014, NFR-017, NFR-018; AS-018-C02, AS-018-C04 through AS-018-C07 | Actual same-origin SPA/API/cache deployment, bounded public reads, safe logs/assets/evidence and real task/check mappings; missing checks remain NOT RUN. |

### Isolation and no-effect oracle

Use isolated private, foreign and designated synthetic demo workspaces with unmistakably different fixture IDs/text and independent expected quantity/history counts. Traverse every supported sample surface, nested source link and option/aggregate while signed out, then repeat with a valid private owner cookie and CSRF token. Returned IDs/text/counts must stay in the expected demo set, and forbidden fields must be absent from raw response JSON/DOM/assets, not merely visually hidden.

Probe each recognized create/edit/archive/issue/receive/confirm/pick/ship/cancel/close/dispatch/recount/post/settings/plan operation and CSV download through direct demo requests. Assert documented denial and compare business records, H/R/A, transit, source status, credentials and accepted-operation counts before/after. Infrastructure counters/logs are outside that business no-effect assertion. Probe foreign/private IDs in filters, detail, source and result paths without revealing their existence or reusing a private controller.

Configure missing/ambiguous/private/disabled/non-Pro sample bindings in separate controlled tests; each must fail safely with no private fallback or automatic seed/plan mutation. Check demo response/error no-store, API failure versus SPA HTML, supported page bounds and a failed stock query staying unavailable rather than zero. Expected public fields and identities must be enumerated independently of the mapper under test.

### Browser and portfolio oracle

Enter from landing, inspect required content and both entry points, filter Surat then Ahmedabad, follow a genuine transfer/source chain, inspect all four reports and return through back/forward/deep-link reload. No action changes sample state; public export is denied. Delay private reads/mutations/401s while moving into demo, then return through current owner resolution and verify no prior context leaks or automatic command replay. A pending private stock operation is reconciled only under its original authorized context.

Check the illustrative sequence independently: receipt +60, shipment -30 and count -1 produce H29/R0/A29 and closed PO open0; picking/closure make no physical movement. Check actual sample quantities separately against 32's coherent seed oracle, not by forcing live demo totals to equal the landing illustration.

Review each actual WebP, alt/caption, network destination and public metadata; verify implemented route/dataset/capture provenance and that placeholder/mockup failure remains open. Browser checks cover keyboard/FAQ/menu/focus, 200% text, 320-CSS-pixel-equivalent reflow, reduced motion, long names, empty/error/offline and actual supported assistive contexts. A screenshot cannot prove direct API denial or database isolation.

Use Vitest for appropriate public projection/link/copy policies, Supertest for binding/scoped DTO/mutation/export denial, isolated MongoDB integration for coherent seed/no-effect checks and Playwright for navigation/access retirement/read-only/browser/capture verification. Documents 34/37 own exact procedures, environment/revision, expected/observed evidence and limits. No checks run through this authoring request.

## 13. Remaining contracts and decision handoff

| Existing question/dependency | Established here | Remaining owning work |
| --- | --- | --- |
| Q-002, Q-003 | Reuse 14/17/23 stock/metric/filter/observation/pagination meanings and explicit public read inventory; landing illustration is labeled static. | Exact public queries/DTOs/sort/date/metadata/bounds and measured read qualification in 29/30/34/35. |
| Q-004 | Explicit configured sample timezone/currency; illustrative USD plan prices choose neither. | Exact sample configuration/records and display/format contracts in 26-30/32. |
| Q-006 | Read-only source history, no private operation-result proxy or automatic posting; transitions preserve original-context uncertainty. | Literal allowlisted source routes/projections and recovery separation in 28/30/31. |
| Q-007 | Carry resolved D23-08/D24-11: no public CSV; private Pro export and public four-report browsing remain required. | Exact denial routes/codes and positive/negative checks in 30/34/37. |
| Q-008, Q-009 | Sample history preserves owning archive/lifecycle/plan meaning; no public cleanup, reset or plan-changing controls. | Coherent sample lifecycle fixtures, exact redacted historical snapshots and owning contracts in 29/30/32. |
| Q-010, Q-011 | Real-screen WebP evidence, accessibility/browser coverage, bounded/no-store reads, safe binding failure and operator-only recovery. | Actual visual tokens, component/route contracts, image/read/throttle budgets, hosting/cache/SPA behavior and measured capture/security evidence in 26-36. |
| Q-012 | No public owner credentials/provisioning; synthetic positive field allowlists, separate validated sample binding and unchanged owner session on browsing. | Exact binding/configuration/DTO/seed commands, guarded reset/provenance and actual privacy tests in 29/30/32/35/36. |

Carry these choices into later specifications, plans and traceability when requested. Unavailable exact contracts, real screens/captures and qualification remain implementation/release dependencies. This step authors only this file; the index, earlier specifications, assets, seed data and implementation records remain unchanged.

## 14. Addendum — marketing redesign and illustrative sample charts (2026-12-14)

| Decision | Selected rule |
| --- | --- |
| D25-13 | The landing page (`/`) is restyled onto the enterprise-SaaS visual direction authorized by document 08's addendum (D08-16, D08-21) and document 26's addendum, using the shared `frontend/src/components/ui/*` primitives. This is a presentation refresh of the existing §3 section contract; it does not change required sections, copy obligations, or the Starter/Pro/FAQ meaning in §5. |
| D25-14 | The landing page remains light-only under D08-18/D26-15: it must not mount the private `ThemeShell`, read the theme preference, or expose a `ThemeToggle`. The persistent demo shell (`/demo`) likewise stays light-only. |
| D25-15 | Illustrative sample charts (using the shared `components/charts/*` Recharts primitives) are permitted on the landing page **only** as clearly labeled illustrative content, following the same rule as the existing receive-to-ship illustration in §4: a visible label such as "Illustrative sample data" (or equivalent), static/non-live, built from local illustrative numbers rather than a live dashboard/report query. A landing chart must not call `/api/v1/dashboard`, `/api/v1/dashboard/trends`, `/api/v1/reports/*` or any other private/demo data endpoint; it is static marketing content under §3, not a live or demo-bound data view. |
| D25-16 | Explore Demo and Sign in remain the two required entry points at every position specified in §3/§5 (header, hero, closing/footer), and same-page anchors (benefits, screen gallery, plans, FAQ) remain intact through the redesign. A visual refresh must not drop, rename past recognizability, or relocate these entry points/anchors in a way that breaks §5's FAQ/pricing navigation expectations. |

This addendum does not reopen §1–13, change the required screenshot slots in §10, or authorize any live/demo data binding on the public landing page. Real-screen capture, accessibility and browser verification of the redesigned landing page remain owned by document 34/P14 and are NOT RUN by this addendum.

## 15. Addendum — Design System v2 landing and auth shell (2026-12-14)

| Decision | Selected rule |
| --- | --- |
| D25-17 | Landing presentation adopts the teal/warm-ink Design System v2 direction (document 08 D08-22, document 26 D26-21…25) while keeping §3 sections, §5 FAQ/pricing meaning and D25-15/D25-16 entry-point and illustrative-chart labeling rules. |
| D25-18 | `/login` mounts under the dedicated split-screen `AuthLayout` (document 27 D27-19) rather than under the marketing `PublicLayout` header. Auth remains light-only; no theme toggle on public or auth surfaces (D25-14 / D26-15). |

Browser/AT verification remains P14 / document 34 and is NOT RUN by this addendum.

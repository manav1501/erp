# 02 - Features and Requirements

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date: 2026-12-02 (Asia/Calcutta)  
> Location: `Documents/02_Features_and_Requirements.md`  
> Status: authored requirements baseline; implementation and verification are not established by this file.

## 1. Purpose, authority and requirement conventions

This document identifies the first-release functional requirements, business rules, quality constraints and acceptance scenarios for Stockroom. It provides stable references for module specifications, phase/sprint tasks, tests and the future requirements traceability matrix.

The [Markdown proposal](../Stockroom_ERP_Project_Proposal.md) is the initial product baseline. The [project overview](01_Project_Overview.md) summarizes its direction; [AGENTS.md](../AGENTS.md) supplies repository guardrails, including stock integrity, isolated verification and document-authoring boundaries. The [documentation index](README.md) defines the agreed filenames. Reference repositories supply structural examples only.

| Prefix | Meaning | Ownership |
| --- | --- | --- |
| `FR-<area>-NNN` | Functional requirement: an observable application capability. | Defined here; behavior elaborated in the owning module specification. |
| `BR-NNN` | Business rule: an invariant or operation constraint. | Defined here; exact domain/data/API enforcement elaborated in the owning specifications. |
| `NFR-NNN` | Non-functional requirement: security, consistency, usability, delivery or verification quality. | Defined here; procedures and technical details belong in the relevant engineering documents. |
| `AS-NNN` | Acceptance scenario with independently expected outcomes. | Baseline scenario here; expanded journeys/procedures belong in documents 10 and 34. |
| `Q-NNN` | Unresolved detail requiring an owning-specification decision. | Identified here; later decisions/blocker records track resolution without changing scope silently. |
| `DEF-NNN` | Explicitly deferred capability. | Excluded from the first release; roadmap ownership belongs in document 11. |

Every FR, BR and NFR below is required for the first release where its stated actor, plan and workflow apply. **Core** and **Showcase** identify product groupings, not mandatory versus optional delivery. Optional data, such as a shipment tracking reference, is explicitly identified. Pro gating does not defer the capability: it requires both eligible access and Starter denial checks.

IDs are stable. Preserve them when wording is clarified; do not renumber existing records or reuse a retired ID for another requirement. A reference from one row to another does not replace either row's independent acceptance obligation. Do not use requirement counts as task counts or implementation percentages.

At this authoring step, the proposal, agent rules, documentation index and overview exist. Other linked files are planned forward references unless independently found. All acceptance outcomes below are required future assertions, not executed evidence. This request creates only this document.

## 2. Release audience, access and plan boundaries

The first release serves small distributors and wholesalers through one private Owner/Admin account and a separate public sample workspace. Suppliers and customers are contact records, not application users. Owner provisioning uses deployment configuration; public signup and invitations are deferred.

| Access context | Allowed first-release behavior | Boundary |
| --- | --- | --- |
| Private owner on Starter | Manage private catalog, contacts, inventory, purchasing, sales, fulfillment, counts, reports and settings within plan limits. | One owner seat, one active warehouse; transfer operations and report CSV export denied. |
| Private owner on Pro | Same operational capabilities plus transfer operations and report CSV export. | One owner seat, up to three active warehouses. |
| Public demo visitor | Browse supported sample dashboards, records and reports with search/filters in a visibly read-only Pro workspace. | No record/stock/plan mutations or private workspace access; export policy requires Q-007 resolution. |

| Plan dimension | Starter | Pro |
| --- | --- | --- |
| Illustrative monthly price | $0 | $29 USD |
| Owner seats | 1 | 1 |
| Active warehouses | 1 | Up to 3 |
| Inventory, orders, receipts, shipments, counts and reports | Included | Included |
| Inter-warehouse transfer operations | Excluded | Included |
| Report CSV export | Excluded | Included |

Billing changes are simulated and charge no money. Downgrade requires one active warehouse and no unfinished transfers. Existing records and transfer history remain readable. Illustrative USD plan prices do not determine workspace base currency.

Detailed release scope belongs in [11_POC_Scope_and_Future_Roadmap.md](11_POC_Scope_and_Future_Roadmap.md); entitlement behavior belongs in [24_Subscription_Plans_and_Simulated_Billing_Spec.md](24_Subscription_Plans_and_Simulated_Billing_Spec.md).

## 3. Functional requirements

Each table states the required capability and its minimum observable acceptance. Cross-cutting BR/NFR requirements apply even when not repeated in each row. Positive checks must use eligible owner/plan contexts; negative checks must cover ineligible and unauthorized contexts.

### 3.1 Account, workspace and profile - Core

Source: proposal "Roles and account access" and "User and workspace information". Owner: [12_Authentication_Workspace_and_Profile_Spec.md](12_Authentication_Workspace_and_Profile_Spec.md).

| ID | Capability | Minimum acceptance |
| --- | --- | --- |
| FR-ACC-001 | Provision the real owner from deployment configuration. | The owner has name, email, password hash, owner role, workspace membership, account status and timestamps; no public registration is required and existing credentials are not silently reset by reruns. |
| FR-ACC-002 | Sign in and sign out. | Valid configured owner credentials establish server-side access; invalid credentials show a clear error; sign-out removes that session's private access. Session and inactive-status behavior follow document 12. |
| FR-ACC-003 | Manage profile and workspace settings. | The owner can edit owner name, workspace name and timezone; base-currency editing follows BR-005 and the UI explains when it is locked. |
| FR-ACC-004 | Preserve workspace identity and access context. | Workspace name, timezone, base currency, plan, subscription mode and status are represented; private workspace access is derived from the authenticated session rather than a trusted client selector. |

### 3.1a Multi-role access (Phase 15 / DEC-026)

| ID | Capability | Minimum acceptance |
| --- | --- | --- |
| FR-RBAC-001 | Support Owner plus five staff login roles in the private workspace. | Roles: owner, warehouseManager, warehouseOperator, purchasingCoordinator, salesCoordinator, auditor; exactly one owner seat. |
| FR-RBAC-002 | Enforce a server-side permission matrix. | Direct API calls cannot bypass role capabilities; warehouse-scoped roles honor assignedWarehouseIds. |
| FR-RBAC-003 | Publish portfolio login credentials on `/login`. | Role directory accordion shows email/password for seeded accounts with show/hide. |
| FR-RBAC-004 | Role-aware navigation and dashboards. | Shell and `/app` emphasize permitted modules per role; unauthorized deep links show a clear denial. |
| FR-RBAC-005 | Private storyline seed and walkthrough. | Seeded masters/ops populate lists; `ROLE_WALKTHROUGH.md` guides multi-role exploration. |
| FR-RBAC-006 | Remove public `/demo`. | `/demo` UI/API are unavailable; landing directs to Sign in. |

### 3.2 Product catalog - Core

Source: proposal "Screen inventory" and "Data model". Owner: [14_Product_Catalog_Spec.md](14_Product_Catalog_Spec.md).

| ID | Capability | Minimum acceptance |
| --- | --- | --- |
| FR-CAT-001 | Create and edit products. | Owner forms support SKU, name, category, unit, low-stock threshold, default cost and price; invalid data and duplicate workspace SKUs are rejected under the data contract. |
| FR-CAT-002 | Find products and inspect stock context. | A paginated list supports SKU/name search; product details expose applicable balances and linked movements without crossing workspace boundaries. |
| FR-CAT-003 | Archive inactive products while preserving history. | Archive behavior follows BR-020; historical order and movement records remain readable after permitted master-data changes. |

### 3.3 Suppliers and customers - Core

Source: proposal "User and workspace information" and "Screen inventory". Owner: [15_Suppliers_and_Customers_Spec.md](15_Suppliers_and_Customers_Spec.md).

| ID | Capability | Minimum acceptance |
| --- | --- | --- |
| FR-CON-001 | Manage supplier records. | List/detail/create/edit/archive support business name, contact name, email, phone, addresses and status; supplier detail links to its authorized purchase orders. |
| FR-CON-002 | Manage customer records. | Equivalent contact management includes shipping addresses and linked sales orders/shipment history; it creates no portal account. |

### 3.4 Warehouses and bins - Core

Source: proposal "Screen inventory", subscription packages and archive rules. Owner: [16_Warehouses_and_Bins_Spec.md](16_Warehouses_and_Bins_Spec.md).

| ID | Capability | Minimum acceptance |
| --- | --- | --- |
| FR-WHS-001 | Create, edit and inspect warehouses and bins. | Owner views identify warehouses and their bins; each bin belongs to its correct workspace/warehouse; eligible creation respects active-warehouse plan limits. |
| FR-WHS-002 | Browse stock and archive eligible locations. | Warehouse/bin details expose bin-level stock; archival is blocked while stock or open operations prevent it, with history preserved after a permitted archive. |

### 3.5 Inventory and movement history - Core

Source: proposal inventory screens, quantity rules and audit data. Owner: [17_Inventory_Balances_Movements_and_Audit_Spec.md](17_Inventory_Balances_Movements_and_Audit_Spec.md).

| ID | Capability | Minimum acceptance |
| --- | --- | --- |
| FR-INV-001 | Search and filter inventory balances. | Inventory supports SKU, warehouse, bin and low-stock filters and shows on hand, reserved and available by bin using BR-001. |
| FR-INV-002 | Distinguish incoming and in-transit quantities. | Warehouse-level incoming totals and relevant transfer views show expected/in-transit stock separately; neither inflates destination availability. Exact aggregation follows Q-002. |
| FR-INV-003 | Inspect physical movement history. | Date, SKU, warehouse and movement-type filters return authorized movements with quantity, applicable source/destination, reference document, actor and timestamp. |
| FR-INV-004 | Establish auditable opening stock. | Initial physical stock is recorded through opening-balance adjustments and linked movements, including when sample stock is seeded. |

### 3.6 Purchasing and partial receiving - Core

Source: proposal operational screens, purchase workflow and receipt bounds. Owner: [18_Purchase_Orders_and_Partial_Receiving_Spec.md](18_Purchase_Orders_and_Partial_Receiving_Spec.md).

| ID | Capability | Minimum acceptance |
| --- | --- | --- |
| FR-PUR-001 | Create and edit purchase drafts. | Lists/forms/details support supplier, receiving warehouse, expected date, products, ordered quantities and line costs, with historical line values retained. |
| FR-PUR-002 | Issue a purchase order. | An eligible draft becomes issued expected supply; on hand and available remain unchanged. |
| FR-PUR-003 | Receive purchase quantities in parts. | The receiving queue/form accepts quantities arriving now and destination bins; posting increases the correct balances and creates linked receipt/movement records atomically. |
| FR-PUR-004 | Inspect purchase and receipt progress. | Purchase detail retains original ordered, received, closed and open quantities; posted receipt details are linked and partial/final receipt progression is visible. |
| FR-PUR-005 | Cancel an unreceived purchase order. | The action is available only in eligible unreceived states; it clears outstanding expectation under the domain contract and creates no physical movement. |
| FR-PUR-006 | Close an outstanding purchase remainder. | A reason is required; closed/open quantities update without erasing ordered/received history or changing physical stock. |

### 3.7 Sales orders and reservations - Core

Source: proposal sales screens, confirmation, shortages and cancellation. Owner: [19_Sales_Orders_and_Reservations_Spec.md](19_Sales_Orders_and_Reservations_Spec.md).

| ID | Capability | Minimum acceptance |
| --- | --- | --- |
| FR-SAL-001 | Create and edit sales drafts. | Lists/forms/details support customer, one fulfillment warehouse, ship date, products, quantities and line prices; later product-price edits preserve order history. |
| FR-SAL-002 | Confirm a full sales order against bins. | Sufficient available stock creates the complete order's reservations; any shortage returns line-level information, keeps Draft and leaves all reservations/balances unchanged. |
| FR-SAL-003 | Cancel before shipment. | Eligible confirmed/picked orders release matching reservations; picked goods must return to their assigned bins under the documented workflow; shipped orders cannot use this action. |
| FR-SAL-004 | Inspect order commitments and history. | Detail shows current status, shortages when applicable, allocations/reservations, linked pick/shipment records and reservation/release timeline events. |

### 3.8 Picking and shipment confirmation - Core

Source: proposal fulfillment screen and sales lifecycle. Owner: [20_Picking_and_Shipment_Confirmation_Spec.md](20_Picking_and_Shipment_Confirmation_Spec.md).

| ID | Capability | Minimum acceptance |
| --- | --- | --- |
| FR-FUL-001 | Work from a pick queue and pick list. | Eligible orders expose the SKU, allocated bin and quantity required for preparation within their fulfillment warehouse. |
| FR-FUL-002 | Mark an order picked. | The preparation transition is recorded without changing physical on-hand stock or consuming reservations. |
| FR-FUL-003 | Confirm a full shipment. | An eligible picked order ships in full, consumes its matching reservations and reduces on hand exactly once; an optional tracking reference can be recorded. |
| FR-FUL-004 | Inspect shipment history. | Shipment list/detail and linked customer/order views show the posted shipment and its stock effects without allowing history to be rewritten. |

### 3.9 Inter-warehouse transfers - Showcase, Pro only

Source: proposal transfer screen and two-step transfer workflow. Owner: [21_Inter_Warehouse_Transfers_Spec.md](21_Inter_Warehouse_Transfers_Spec.md).

| ID | Capability | Minimum acceptance |
| --- | --- | --- |
| FR-TRF-001 | Create and edit transfer drafts. | An eligible Pro owner selects distinct source/destination warehouses and allocates quantities from source bins in the same workspace. |
| FR-TRF-002 | Dispatch the full transfer. | Only available source stock is used; source on hand decreases and equivalent stock appears in transit atomically. |
| FR-TRF-003 | Receive at the destination. | The dispatched stock is placed into valid destination bins, transit quantities are resolved and destination on hand increases once. |
| FR-TRF-004 | Inspect and cancel transfers within allowed states. | List/detail shows allocations, dispatch, transit and receipt history; drafts can be canceled, while dispatched records remain until completion. |

### 3.10 Stock counts and adjustments - Showcase, both plans

Source: proposal count screen, stale-count and reservation-floor rules. Owner: [22_Stock_Counts_and_Adjustments_Spec.md](22_Stock_Counts_and_Adjustments_Spec.md).

| ID | Capability | Minimum acceptance |
| --- | --- | --- |
| FR-CNT-001 | Create a bin count. | The count records its bin/product scope, expected stock and entered counted quantity; exact count-line/snapshot contracts follow Q-005. |
| FR-CNT-002 | Review variance before posting. | The owner sees expected, counted and difference values; changes to the relevant balance after the count snapshot require review or recount. |
| FR-CNT-003 | Post a justified adjustment. | Posting requires a reason for nonzero variance and applies the reviewed difference atomically; reservation-floor violations identify blocking orders. |
| FR-CNT-004 | Complete and inspect counts. | A zero-variance count completes without a physical movement; posted details retain review/count information and link any adjustment movement. |

### 3.11 Dashboard and operational reports

Source: proposal dashboard/report screens. Owner: [23_Dashboard_Reports_and_CSV_Export_Spec.md](23_Dashboard_Reports_and_CSV_Export_Spec.md).

| ID | Capability | Minimum acceptance |
| --- | --- | --- |
| FR-DSH-001 | Show warehouse-filtered operational summaries - Core. | Dashboard exposes low-stock SKUs, open receipts, orders awaiting dispatch and recent movements for the selected authorized scope. |
| FR-DSH-002 | Drill into underlying records - Core. | Summary links open the corresponding records with the relevant warehouse/status filters preserved. |
| FR-REP-001 | Run the included reports - Showcase. | Current inventory, low stock, outstanding purchase quantities and movements are available on both plans with supported filters. |
| FR-REP-002 | Preserve report filter semantics - Showcase. | Screen results and their data source use the same authorized scope, date boundaries and aggregation rules defined by Q-002/Q-003. |
| FR-REP-003 | Export matching report rows - Showcase, Pro only. | Eligible CSV export includes matching rows across pages, applies the same authorized filters and encodes user text safely; Starter direct API export is denied. |

### 3.12 Simulated plans and billing - Showcase

Source: proposal subscription packages and billing screen. Owner: [24_Subscription_Plans_and_Simulated_Billing_Spec.md](24_Subscription_Plans_and_Simulated_Billing_Spec.md).

| ID | Capability | Minimum acceptance |
| --- | --- | --- |
| FR-PLN-001 | Display plan and usage. | Billing shows current plan, active-warehouse usage, included benefits and illustrative prices with clear simulated-billing language. |
| FR-PLN-002 | Simulate an upgrade. | An authorized private owner can move to Pro; eligible warehouse, transfer and CSV capabilities reflect the accepted plan without charging money. |
| FR-PLN-003 | Simulate a valid downgrade. | Downgrade succeeds only with one active warehouse and no unfinished transfers; otherwise specific blockers are returned and the plan remains unchanged. |
| FR-PLN-004 | Preserve historical access after plan change. | Existing records, including completed transfer history, remain readable on downgrade while newly gated operations remain denied. |

### 3.13 Landing page and public demo - Showcase

Source: proposal public landing/demo requirements. Owner: [25_Public_Landing_Page_and_Read_Only_Demo_Spec.md](25_Public_Landing_Page_and_Read_Only_Demo_Spec.md).

| ID | Capability | Minimum acceptance |
| --- | --- | --- |
| FR-PUB-001 | Present the product publicly. | Landing includes headline, inventory/order benefits, receive-to-ship example, plan comparison and FAQ without requesting private operational data. |
| FR-PUB-002 | Connect public entry points. | Explore Demo opens `/demo`; Sign in opens `/login`; successful owner access leads to the private workspace under its session. |
| FR-PUB-003 | Show actual application screenshots. | Final WebP slots use captures from the seeded workspace: dashboard hero, warehouse inventory, and a sales order with pick list or shipment history. Draft mockups do not satisfy final capture acceptance. |
| FR-DEM-001 | Provide a coherent sample Pro workspace. | Office-accessories data includes Surat/Ahmedabad warehouses and linked operational histories suitable for browsing both warehouses and transfers. |
| FR-DEM-002 | Browse with a visible read-only indicator. | Supported sample views permit search/filters and show the demo context; create/edit/post/cancel/plan changes cannot mutate sample records. |
| FR-DEM-003 | Restrict demo access at the API boundary. | Direct mutation attempts are rejected, guessed private identifiers cannot expose private data, and sample responses contain only permitted synthetic/redacted fields. |

### 3.14 Shared application behavior and seed lifecycle

Source: proposal screen/navigation rules and repository seed/verification guardrails. Owners: documents [28](28_Web_Routes_Screens_and_Form_Behavior.md) and [32](32_Seed_Data_and_Demo_Dataset_Spec.md).

| ID | Capability | Minimum acceptance |
| --- | --- | --- |
| FR-APP-001 | Provide the agreed route and navigation groups. | Public/private routes and all listed module screens are reachable in their access context; receipts sit under Purchasing, fulfillment under Sales, transfers/counts/movements under Inventory. |
| FR-APP-002 | Support reusable searchable, paginated lists. | Applicable lists expose defined search/filter/pagination behavior, retain scope correctly, and show loading/empty/error results without fabricating records. |
| FR-APP-003 | Review before stock posting. | Forms provide validation and a review step; posting failures, shortages, stale counts and blockers are actionable; repeated submission is protected by server-side retry rules. |
| FR-SED-001 | Seed deterministic, connected sample scenarios. | Master records and operational documents agree with balances, reservations and movement history; opening stock has auditable adjustments and the real owner is configured separately. |
| FR-SED-002 | Rerun seeds without duplicate effects. | Normal reruns do not duplicate documents/stock/movements or unexpectedly overwrite private data, user edits or existing owner credentials; destructive reset is never implicit. |

## 4. Business rules and invariants

These rules apply across UI, API, services, persistence and seeds. They must not be bypassed through direct API requests, retries, concurrent operations or plan changes.

| ID | Rule | Required assertion / owning detail |
| --- | --- | --- |
| BR-001 | Stock availability | Available equals on hand minus reserved for the relevant bin/product; maintain `0 <= reserved <= on hand`. Document 17 owns presentation and 29/31 enforcement. |
| BR-002 | Expected and transit separation | Issued purchase quantities and dispatched transfer quantities do not become destination on hand/available before receipt. Documents 17, 18 and 21. |
| BR-003 | Whole-unit quantities | Operational quantities are whole units with valid sign/range per operation; fractional stock and arithmetic overflow are rejected. Signed movement deltas are distinct from nonnegative balances. Documents 29-31. |
| BR-004 | Exact money | Money uses integer minor units in the workspace currency; validated conversions/arithmetic must preserve exactness and range. Documents 29/30. |
| BR-005 | One locked base currency | Set one currency before the first posted operation; subsequent edits are denied, including a race between a currency edit and first posting. Document 12/31 must define the exact posting boundary under Q-004. |
| BR-006 | Historical order values | Later product/contact edits cannot rewrite preserved order-line quantities/prices or required historical snapshots. Documents 18-20 and 29. |
| BR-007 | Receipt bounds | Total received cannot exceed the remaining receivable quantity; receipt bins must be active in the receiving warehouse/workspace. Concurrent receipts must enforce the same bound. Documents 18/31. |
| BR-008 | Purchase cancellation/closure | Cancel only an eligible unreceived order. Closing an outstanding remainder requires a reason, retains ordered/received/closed quantities and posts no physical movement. Document 18. |
| BR-009 | All-or-nothing sales confirmation | Confirm all lines from available bins in one warehouse or leave the order Draft with all balances/reservations unchanged and line shortages visible. Documents 19/31. |
| BR-010 | Picking is preparation | Picking and returning picked goods under pre-shipment cancellation do not independently consume physical stock; do not introduce a second physical deduction. Documents 19/20. |
| BR-011 | Shipment consumes matching commitments | A full shipment reduces on hand and the matching order reservation once. It cannot consume another order's reserved stock. Documents 20/31. |
| BR-012 | Pre-shipment cancellation | Release matching reservations on eligible cancellation and require picked goods to return to assigned bins. Reject shipped-order cancellation; returns are deferred. Documents 19/20. |
| BR-013 | Transfer conservation | Dispatch the full quantity from available source stock; reduce source on hand, retain equivalent transit units, then receive into destination bins once. Source/destination are distinct warehouses in the same workspace. Documents 21/31. |
| BR-014 | Transfer state boundary | Draft cancellation is allowed; dispatched stock cannot disappear through cancel/delete and remains in transit until completion. Document 21. |
| BR-015 | Count freshness | Posting must detect a change to the relevant balance since counting/review and require review or recount, with freshness revalidated atomically. Documents 22/31. |
| BR-016 | Count reservation floor | A negative variance cannot reduce on hand below reserved; return the orders blocking adjustment and leave stock unchanged. Documents 22/31. |
| BR-017 | Zero-variance count | Complete and retain the count with no physical movement when expected and counted quantities agree. Document 22. |
| BR-018 | Immutable physical history | Every physical change has a linked immutable movement; corrections use new documented entries rather than editing/deleting posted history or patching balances. Documents 17/31. |
| BR-019 | Separate order events | Reservation/release events belong on the sales timeline and are not physical movements. Movement/audit context includes SKU, quantity, type/reason, applicable source/destination, reference, actor and timestamp. Documents 17/19/29. |
| BR-020 | Archive constraints | Preserve historical references; warehouse/bin archival requires cleared stock and open operations. Exact product/contact eligibility and in-use behavior must be specified under Q-008. Documents 14-16. |
| BR-021 | Atomic posting | Status, relevant balance/reservation updates, movements and required audit records commit together or roll back together. No partially posted document or orphan stock change is accepted. Document 31. |
| BR-022 | Safe competing operations | Conditional checks/updates prevent overselling, over-receiving, duplicate dispatch and invalid adjustments when requests compete for the same stock or state. Document 31. |
| BR-023 | Idempotent posting and uncertain outcomes | A retry of the same accepted action returns the existing result without another stock effect; conflicting key reuse is rejected. Lost responses use documented reconciliation/safe retry, not a new independent posting. Documents 30/31; Q-006. |
| BR-024 | Linked-resource integrity | Products, contacts, documents and bins must belong to the authorized workspace and appropriate warehouse; inactive/archived resources follow their documented operation rules. Documents 13-22 and 29/30. |
| BR-025 | Uniqueness and identity | SKU uniqueness is per workspace; balance identity is workspace/product/bin. Concurrent creates cannot introduce duplicate canonical records. Documents 05/29. |
| BR-026 | Server-enforced plan limits | Warehouse creation, transfer operations and CSV export use authoritative current entitlements; concurrent plan/usage changes cannot bypass limits. Document 24/31. |
| BR-027 | Safe downgrade and retained history | Downgrade requires one active warehouse and no unfinished transfers, returns specific blockers and retains readable records/history. Exact unfinished-state classification belongs to Q-009. Document 24. |

## 5. Non-functional requirements

No unsupported uptime, response-time, coverage percentage or capacity promise is introduced here. Where numeric limits or target environments remain unspecified, they must be decided before affected release qualification rather than silently treated as unlimited.

| ID | Requirement | Minimum acceptance / owning specification |
| --- | --- | --- |
| NFR-001 | Session and credential protection | Use server-side persisted sessions, Argon2 password hashing and secure HTTP-only cookies; verify login/logout and configured session behavior. Documents 12/13. |
| NFR-002 | Write and HTTP protection | CSRF protection applies to write requests, login has rate limiting and secure headers are configured. Missing/invalid CSRF and abusive login paths are checked through the API. Documents 12/13/30. |
| NFR-003 | Workspace authorization and demo isolation | Scope reads, writes, aggregates, references and exports server-side; test foreign workspace IDs and demo/private route misuse, not just UI visibility. Document 13. |
| NFR-004 | Validated API boundaries | Server validation rejects malformed/out-of-range input and invalid transitions with consistent documented errors; client data/IDs cannot establish authorization or eligibility. Documents 06/30. |
| NFR-005 | Real transaction verification | Check stock atomicity, concurrency and retry invariants on an isolated MongoDB replica set. Mock-only tests cannot establish these guarantees. Documents 31/34. |
| NFR-006 | Responsive and keyboard-usable interfaces | Included pages/forms work at the documented supported layouts with keyboard access, meaningful labels/focus and actionable validation; exact verification matrix follows Q-010. Documents 08/27/28/34. |
| NFR-007 | Explicit interface states | Relevant views distinguish loading, empty, error and success outcomes; failures never become fabricated zero balances or silently successful stock actions. Documents 08/28. |
| NFR-008 | Consistent client/server state | TanStack Query cache scope and invalidation preserve private/demo separation and refresh affected balances/documents after accepted actions. UI state cannot override server stock decisions. Document 07. |
| NFR-009 | Traceable operational records | Authorized detail/history views retain actor, timestamp, reason/type and linked source records as applicable; audit output does not expose credentials or private data publicly. Documents 17/29. |
| NFR-010 | Safe exports and report consistency | CSV quoting/encoding handles delimiters, newlines and spreadsheet-formula text safely; export filters and authorized matching-row scope agree with reports. Documents 23/30/34. |
| NFR-011 | Maintainable TypeScript architecture | Use the agreed MERN/TypeScript stack, validated contracts, layered backend responsibilities and reusable components; avoid duplicate business logic in UI. Documents 03/04/09/26/27/33. |
| NFR-012 | Isolated, reproducible verification | Use synthetic workspaces/fixtures, Vitest, Supertest and Playwright as appropriate; test setup must not reset private/deployed data. Record actual procedures/results and their limits. Document 34. |
| NFR-013 | Secure same-origin deployment | Serve frontend/API behind one HTTPS origin with environment-managed credentials and documented owner/session/database configuration. Document 35. |
| NFR-014 | Secret and private-data hygiene | Do not commit/log passwords, live hashes, session IDs or private contact data; redact logs/evidence and keep public sample data synthetic. Documents 13/32/35/36. |
| NFR-015 | Verified seed behavior | Sample seeds preserve stock/history integrity and normal reruns preserve user edits and owner credentials; destructive resets require explicit scope and authorization. Document 32. |
| NFR-016 | Observable and recoverable operations | Define safe logs/health checks, backup/restore and reconciliation procedures; record an applicable restore verification before release. Recovery targets follow Q-011. Document 36. |
| NFR-017 | Measured workload boundaries | Specify representative data volumes, pagination/export limits and performance budgets, then record results against them. No unlimited capacity or arbitrary numeric target is assumed. Q-010; documents 23/30/34/35. |
| NFR-018 | Evidence-backed completion | Included FR/BR/NFR records map to real tasks/checks and evidence; distinguish NOT RUN from PASS and keep missing required checks open. Documents 34/37 and release checklist. |

## 6. Screen and navigation coverage

These routes come from the proposal. Detail/action route suffixes and API endpoints are not defined by this screen map; document 28 owns exact client routes and document 30 owns wire contracts.

| Screen | Entry route | Principal functional requirements |
| --- | --- | --- |
| Landing | `/` | FR-PUB-001, FR-PUB-002, FR-PUB-003 |
| Sign in | `/login` | FR-ACC-002 |
| Read-only demo | `/demo` | FR-DEM-001, FR-DEM-002, FR-DEM-003 |
| Dashboard | `/app` | FR-DSH-001, FR-DSH-002 |
| Products | `/app/products` | FR-CAT-001, FR-CAT-002, FR-CAT-003 |
| Suppliers | `/app/suppliers` | FR-CON-001 |
| Customers | `/app/customers` | FR-CON-002 |
| Warehouses and bins | `/app/warehouses` | FR-WHS-001, FR-WHS-002 |
| Inventory | `/app/inventory` | FR-INV-001, FR-INV-002 |
| Purchase orders | `/app/purchase-orders` | FR-PUR-001, FR-PUR-002, FR-PUR-004, FR-PUR-005, FR-PUR-006 |
| Receiving | `/app/receipts` | FR-PUR-003, FR-PUR-004 |
| Sales orders | `/app/sales-orders` | FR-SAL-001, FR-SAL-002, FR-SAL-003, FR-SAL-004 |
| Fulfillment | `/app/shipments` | FR-FUL-001, FR-FUL-002, FR-FUL-003, FR-FUL-004 |
| Movement history | `/app/movements` | FR-INV-003, FR-INV-004 |
| Transfers | `/app/transfers` | FR-TRF-001, FR-TRF-002, FR-TRF-003, FR-TRF-004 |
| Stock counts | `/app/counts` | FR-CNT-001, FR-CNT-002, FR-CNT-003, FR-CNT-004 |
| Reports | `/app/reports` | FR-REP-001, FR-REP-002, FR-REP-003 |
| Workspace/profile | `/app/settings` | FR-ACC-003, FR-ACC-004 |
| Billing | `/app/settings/billing` | FR-PLN-001, FR-PLN-002, FR-PLN-003, FR-PLN-004 |

Navigation groups are Dashboard, Products, Contacts, Inventory, Purchasing, Sales, Reports and Settings. Put receipts under Purchasing, fulfillment under Sales, and transfers/counts/movements under Inventory. Shared FR-APP and NFR requirements apply throughout.

## 7. Baseline acceptance scenarios

These scenarios define expected outcomes to expand in document 10 and implement as suitable checks under document 34. They are not an exhaustive substitute for all row-level acceptance above. Combined scenarios retain each independent assertion; failure of one branch cannot be concealed by another passing branch.

### AS-001 - Receive-to-ship arithmetic and traceability

Use an isolated single-SKU/bin fixture. Perform the proposal's sequence and assert each row independently.

| Action | On hand | Reserved | Available | Purchase open |
| --- | ---: | ---: | ---: | ---: |
| Issue purchase order for 100 | 0 | 0 | 0 | 100 |
| Receive 60 into A-01 | 60 | 0 | 60 | 40 |
| Confirm sales order for 30 | 60 | 30 | 30 | 40 |
| Pick and ship the full 30 | 30 | 0 | 30 | 40 |
| Close remaining purchase 40 with a reason | 30 | 0 | 30 | 0 |
| Count 29 and post adjustment -1 | 29 | 0 | 29 | 0 |

Assert purchase history retains ordered 100, received 60 and closed 40. Receipt/shipment/adjustment have linked physical movements; issue, reservation, picking and remainder closure do not create physical movements. Covers the purchasing/sales/fulfillment/count requirements and BR-001, BR-002, BR-008, BR-010, BR-018, BR-019.

### AS-002 - Receipt bounds, validation and rollback

For a PO of 100 with 60 received, reject an additional 41 and accept at most 40. Reject bins outside the receiving warehouse/workspace and inactive bins. Competing receipts cannot jointly exceed the remainder. Inject a posting failure and assert no partial receipt/status/balance/movement changes. Covers FR-PUR-003, FR-PUR-004, BR-007, BR-021, BR-022, BR-024.

### AS-003 - Full-order reservation or no change

Use a multi-line draft where one product is short. Confirmation returns the short line(s), remains Draft and leaves even the sufficiently stocked line unreserved. With sufficient stock, the entire order confirms from the one selected warehouse. Covers FR-SAL-002, BR-001, BR-009, BR-024.

### AS-004 - Competing requests for the last unit

With one available unit, submit competing confirmations for separate orders on a replica set. Exactly one reserves the unit; the other reports insufficient availability. Reserved never exceeds on hand, and no partial losing-order reservations remain. Covers BR-001, BR-009, BR-022 and NFR-005.

### AS-005 - Duplicate posting and lost response

Repeat the same receipt and shipment actions, including a committed action whose response is lost. The accepted operation's retry/reconciliation returns its existing result and creates no second stock effect or movement. Reusing its key for a conflicting payload is rejected under the decided contract. Covers BR-021, BR-023 and NFR-005; repeat equivalent assertions for other posting actions as required by document 31.

### AS-006 - Picking and cancellation boundaries

Check confirmed-order cancellation and picked-order cancellation separately: release only the order's reservations, require the documented return-to-bin step for picked items and do not deduct on hand. A full shipment consumes its matching reservations once; canceling a shipped order is rejected. Covers FR-SAL-003, FR-FUL-002, FR-FUL-003 and BR-010, BR-011, BR-012.

### AS-007 - Transfer conservation and state protection

For Pro, dispatch an available quantity between two warehouses. Source on hand decreases and equivalent units remain in transit, unavailable at both locations. Receive into destination bins once, including a duplicate-request check. Draft cancellation is allowed; dispatched cancellation/deletion cannot erase transit stock. Starter rejects the operational actions. Covers FR-TRF-001 through FR-TRF-004 and BR-013, BR-014, BR-023, BR-026.

### AS-008 - Count freshness, reservation floor and zero variance

Check each branch independently: a balance change after counting/review requires review/recount; an adjustment below reservations is rejected with blocking orders; an eligible variance posts its reasoned movement; zero variance completes with no movement. Failed branches leave stock unchanged. Covers FR-CNT-001 through FR-CNT-004 and BR-015, BR-016, BR-017, BR-021.

### AS-009 - Preserved history and valid archival

Edit a product's default price after creating an order and verify the order's historical values remain. Attempt mutation/deletion of posted movements and verify rejection. Block warehouse/bin archival while relevant stock/open operations exist; allow it only after the decided constraints are met and preserve linked history. Covers FR-CAT-003, FR-WHS-002, BR-006, BR-018, BR-020.

### AS-010 - Workspace and public-demo isolation

Use synthetic private and demo workspaces. Try guessed foreign product/bin/document IDs in list/detail/write/aggregate/export paths. Public routes expose only permitted seeded data; direct demo writes, including plan changes and posting actions, fail. Private data must not enter public responses or caches. Covers FR-ACC-004, FR-DEM-002, FR-DEM-003, BR-024 and NFR-003, NFR-008, NFR-014.

### AS-011 - Plan eligibility and concurrent usage limits

Starter permits its included workflows within one active warehouse and denies another warehouse, transfer operations and CSV export. Pro allows eligible operations within three active warehouses and denies excess creation. Concurrent warehouse creation/plan changes cannot bypass these limits. Covers FR-WHS-001, FR-REP-003, FR-PLN-002, BR-026.

### AS-012 - Downgrade blockers and retained access

Check multiple-active-warehouse and unfinished-transfer blockers separately and together. Invalid downgrade returns specific blockers and leaves plan unchanged; a valid downgrade with one active warehouse and no unfinished transfers succeeds. Existing transfer history remains readable and gated new operations remain denied. Covers FR-PLN-003, FR-PLN-004, BR-027.

### AS-013 - Filtered reports and complete CSV rows

Create matching report data spanning multiple pages plus excluded warehouse/date/status records. Screen totals/rows and Pro export honor the same decided scope; export contains all matching rows rather than only the visible page and contains no foreign/excluded records. Check delimiters/newlines and spreadsheet-formula text. Covers FR-REP-001, FR-REP-002, FR-REP-003 and NFR-010.

### AS-014 - Owner access and protected writes

Check configured owner login, invalid credentials, logout, session-derived workspace access and documented account/status rules. Verify configured cookie protections, CSRF rejection and login throttling. Client-side validation or hidden controls alone cannot satisfy these assertions. Covers FR-ACC-001, FR-ACC-002, NFR-001 through NFR-004.

### AS-015 - Currency boundary and exact historical values

Set currency before any posting, then verify it locks at the decided first-posting boundary, including a competing edit/posting check. Reject fractional operational stock and out-of-range/imprecise monetary input under the contracts. Preserve existing line prices after catalog changes. Covers FR-ACC-003, BR-003 through BR-006.

### AS-016 - Seed repeatability and owner/demo separation

Run the normal seed twice in an isolated environment and verify identical intended stock effects without duplicate records/movements. Repeat after permitted user edits and verify preservation behavior. Ensure demo data remains synthetic, opening stock is auditable and existing owner credentials/private records are not unexpectedly overwritten. Covers FR-INV-004, FR-SED-001, FR-SED-002 and NFR-014, NFR-015.

### AS-017 - Operational UI and portfolio experience

Check included navigation and entry routes, applicable loading/empty/error states, keyboard/responsive forms, review-before-posting feedback and dashboard drilldowns. Verify the visible read-only demo and actual seeded-workspace screenshots in final landing slots. Record which assertions were automated, visually inspected or not run. Covers FR-APP-001 through FR-APP-003, FR-DSH-001, FR-DSH-002, FR-PUB-001 through FR-PUB-003, FR-DEM-001, FR-DEM-002 and NFR-006, NFR-007.

### AS-018 - Release configuration, restore and traceability

Verify the authorized deployment's same-origin HTTPS/configuration and owner provisioning, run documented smoke checks, and rehearse the backup/restore and reconciliation procedure on an appropriate isolated target. Reconcile all included requirement rows to actual implementation/check/evidence, leaving missing obligations open. Covers NFR-011 through NFR-018; detailed procedures and workload targets require their owning specifications first.

## 8. Unresolved details and owning decisions

The following are contract/product details not fixed by the proposal. Their existence does not make included capabilities optional. Resolve each before dependent implementation or qualification; record rationale in the owning document and, once available, the decisions/blocker records. Do not invent defaults to make a task appear unblocked.

| ID | Detail to resolve | Affected requirements / owning documents |
| --- | --- | --- |
| Q-001 | Bin allocation selection/order, handling multiple bins and how the owner reviews allocations. No FIFO or alternative algorithm is chosen here. | FR-SAL-002, FR-FUL-001, BR-009; documents 19, 20, 29-31. |
| Q-002 | Low-stock basis, threshold comparison and aggregation scope; precise incoming/in-transit/report metric definitions and whether quantities overlap in each presentation. | FR-CAT-001, FR-INV-001, FR-INV-002, FR-DSH-001, FR-REP-001, FR-REP-002; documents 14, 17, 23, 30. |
| Q-003 | Date/time filter boundaries, timezone presentation, sorting, pagination and permitted export size/error behavior. | FR-INV-003, FR-REP-002, FR-REP-003, FR-APP-002; documents 06, 23, 28, 30. |
| Q-004 | Actual workspace currency/timezone and exact first-posted-operation boundary that locks currency. Subscription USD prices and city names do not select these values. | FR-ACC-003, FR-ACC-004, BR-005; documents 12, 29, 31, 32. |
| Q-005 | Count scope/lines and expected-balance snapshot/revision semantics; review refresh and recount behavior. | FR-CNT-001 through FR-CNT-004, BR-015 through BR-017; documents 22, 29-31. |
| Q-006 | Exact state enums/closure outcomes, document numbering, idempotency-key scope/payload rules, result retention and uncertain-outcome lookup contract. | Posting/state-changing FR rows, BR-008 through BR-023; domain documents and 29-31. |
| Q-007 | Public demo report CSV availability and limits. Pro sample status alone does not decide export exposure; any permitted export must remain sample-only and read-only. | FR-REP-003, FR-DEM-002, FR-DEM-003, NFR-003; documents 23-25, 30. |
| Q-008 | Product/contact archive eligibility, use of archived records in existing drafts and exact stock/open-operation blockers for location archival. | FR-CAT-003, FR-CON-001, FR-CON-002, FR-WHS-002, BR-020, BR-024; documents 14-16, 29/30. |
| Q-009 | Exact unfinished-transfer states and how active warehouse changes/plan downgrades synchronize with ongoing operations; history/read permissions after downgrade. | FR-PLN-003, FR-PLN-004, BR-026, BR-027; documents 21, 24, 30/31. |
| Q-010 | Supported browser/layout/accessibility matrix, representative data volume and measurable performance budgets. No unsupported numeric target is introduced here. | NFR-006, NFR-017; documents 08, 23, 28, 30, 34/35. |
| Q-011 | Deployment target, exact package/runtime versions, local/test replica-set setup, backup/restore objectives and qualification environment. | NFR-005, NFR-011 through NFR-017; documents 03-05, 34-36. |
| Q-012 | Session expiration/status rules, provisioning inputs, login-throttling values, cookie/CSRF details and exact synthetic seed scenarios. | FR-ACC-001, FR-ACC-002, FR-SED-001, NFR-001, NFR-002, NFR-015; documents 12/13, 29/30, 32/35. |

## 9. Deferred capabilities

These records are excluded from first-release completion and test denominators. They are not low-priority included tasks. Scope expansion requires an explicit decision and synchronized owning requirements/specifications before implementation.

| ID | Deferred capability |
| --- | --- |
| DEF-001 | Live subscription payments, payment-provider integration and real charging. |
| DEF-002 | Full accounting, tax invoicing and payroll. |
| DEF-003 | Manufacturing and AI forecasting. |
| DEF-004 | Storefront and carrier integrations. |
| DEF-005 | Barcode scanning and expiry/serial tracking. |
| DEF-006 | Returns processing for shipped orders. |
| DEF-007 | Partial sales shipments and split fulfillment. |
| DEF-008 | ~~Warehouse Manager, Warehouse Operator, Purchasing Coordinator, Sales Coordinator and Read-only Auditor roles.~~ **Superseded by DEC-026 / FR-RBAC-001..006 for this portfolio release.** |
| DEF-009 | Public signup, invitations, self-service workspace onboarding and supplier/customer portal logins. |
| DEF-010 | A native mobile application; responsive web behavior remains included. |

## 10. Traceability, verification and change control

This document owns the requirement identifiers. The future [37_Requirements_Traceability_Matrix.md](37_Requirements_Traceability_Matrix.md) must map each included FR/BR/NFR to its owning specification, actual phase/sprint task(s), required check(s), applicable AS scenarios and recorded evidence. Many-to-many mappings are expected: one scenario can check several requirements and one requirement can require several independent checks. Preserve each assertion rather than treating one passing happy path as complete coverage.

The agreed implementation inventory remains 14 phase directories and 30 sprint files under [README.md](README.md). Phase plans define boundaries and exits; sprint files define actual tasks; [PROGRESS.md](Implementation/PROGRESS.md) consolidates execution state. No task IDs, estimates or completion counts are created by this requirements document. Requirement IDs and the illustrative task convention `P05-S02-T001` are different identifiers.

Implementation states are NOT STARTED, IN PROGRESS, BLOCKED and DONE; check results are PASS, FAIL and NOT RUN. At this authoring step no implementation or verification outcome is recorded here. During execution, a task is checked only after its included implementation and required verification pass. Unavailable tests, planned commands, mockups and empty evidence paths cannot establish acceptance.

Document 10 expands journeys, document 34 defines fixtures/procedures, document 31 defines consistency checks, and the [release acceptance checklist](Implementation/RELEASE_ACCEPTANCE_CHECKLIST.md) consolidates release obligations. Real replica-set evidence is required for transactional claims; browser/visual claims must say what was actually exercised. Performance and recovery checks need the agreed target conditions before their results can be judged.

Changes to behavior must reconcile this baseline, the owning domain/data/API specifications and affected tasks/checks/traceability under the user's authorized scope. Preserve IDs, document material decisions and do not silently promote a Q item to a settled requirement or a DEF item to included work. During the current one-file-at-a-time authoring stage, this request does not authorize creating or editing those related documents.

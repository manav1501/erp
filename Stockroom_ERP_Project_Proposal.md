# Stockroom — Inventory & Warehouse ERP

**Portfolio project proposal for approval**  
**Prepared by Manav · 1 December 2026**

A MERN SaaS for small distributors and wholesalers.

## Proposal overview

Stockroom tracks what a distributor has, where it is stored, which units are reserved, and why stock changed. It connects supplier purchase orders, warehouse receipts, customer orders, picking, and shipment confirmation in one workflow.

**Decision requested.** Approve the proposed portfolio scope so implementation can begin. The deliverable is a full-stack MERN application, a public marketing page, and a read-only demonstration workspace.

## Product and subscriptions

The demonstration represents an office accessories distributor with sample warehouses in Surat and Ahmedabad.

### Portfolio release

- **Core operations.** Product catalog, supplier and customer records, locations and bins, purchase orders, partial receipts, inventory balances, sales reservations, pick lists, shipments, and movement history.
- **Showcase modules.** Two-step warehouse transfers, stock counts and adjustments, operational reports, CSV export, public landing page, read-only demo, and simulated subscription changes.

### Subscription packages

| Plan dimension | Starter | Pro |
| --- | --- | --- |
| Illustrative monthly price | $0 | $29 USD |
| Owner seats | 1 | 1 |
| Active warehouses | 1 | Up to 3 |
| Inventory, orders, receipts, shipments, counts, and reports | Included | Included |
| Inter-warehouse transfers and report CSV export | Excluded | Included |

Billing uses simulated plan changes. Express checks eligibility for warehouse creation, transfer operations, and CSV export. A downgrade requires one active warehouse and no unfinished transfers. Existing records and transfer history stay readable.

### Public landing page and demo

- **Landing page.** Product headline, inventory and order benefits, a receive-to-ship example, plan comparison, and FAQ. **Explore Demo** opens the sample workspace and **Sign in** opens the private owner login.
- **Screenshot slots.** Show the Dashboard in the hero, then Inventory by warehouse and a Sales Order with its pick list or shipment history. Fill the slots with WebP captures from the same seeded workspace after the app is ready.

The current design reference is a private draft. [Stockroom landing-page preview](https://stockroom-erp-portfolio.nearbygear4.chatgpt.site)

## Roles and account access

The private workspace launches with one real owner account. The public sample workspace uses the Pro plan so visitors can see both warehouses and transfer history.

| Role or access type | Responsibilities and permissions | Release scope |
| --- | --- | --- |
| Workspace Owner / Admin | Manages profile, workspace, plan, products, contacts, warehouses, and all order and stock operations. Posts adjustments and runs reports. | First release |
| Public demo visitor | Browses sample dashboards, records, and reports. Uses search and filters. Accesses redacted sample data in read-only mode. | First release |
| Warehouse Manager | Oversees assigned warehouses, dispatches transfers, reviews discrepancies, and approves adjustments. | Future |
| Warehouse Operator | Receives stock, picks and ships orders, receives transfers, and submits counts within assigned warehouses. | Future |
| Purchasing Coordinator | Maintains suppliers, issues purchase orders, tracks open quantities, and closes outstanding remainders. | Future |
| Sales Coordinator | Maintains customers, confirms orders and reservations, and follows fulfillment. | Future |
| Read-only Auditor | Reviews posted documents, movement history, and reports for an authorized workspace. | Future |

### User and workspace information

- **Owner account.** Name, email, password hash, owner role, workspace membership, account status, and creation and update timestamps. Seed the account from deployment configuration. Support sign-in and sign-out.
- **Workspace.** Name, timezone, base currency, plan, subscription mode, and status. Set the base currency before the first posted operation. Use one currency per workspace.
- **Supplier and customer records.** Business name, contact name, email, phone, addresses, and status. Public signup, invitations, and portal logins are deferred.
- **Access boundary.** Public demo routes expose only the seeded sample workspace. The API derives private workspace access from the authenticated session and rejects unauthorized writes, including direct API requests.

## Screen inventory

| Screen | Route | Planned views and actions |
| --- | --- | --- |
| Landing | `/` | Product overview, warehouse workflow, example balances, screenshot gallery, pricing, FAQ, Explore Demo, and Sign in. |
| Sign in | `/login` | Owner login with validation and clear error states. Sign out appears in the workspace shell. |
| Public demo | `/demo` | Read-only operational views with seed data, filters, and a visible demo indicator. |
| Dashboard | `/app` | Warehouse filter, low-stock SKUs, open receipts, orders awaiting dispatch, and recent movements. Summaries link to filtered records. |
| Products | `/app/products` | List, detail, and create/edit. Search by SKU or name. Manage category, unit, threshold, default cost, and price. View balances and movements. Archive inactive products. |
| Suppliers | `/app/suppliers` | List, contact detail, create/edit, and archive. View linked purchase orders. |
| Customers | `/app/customers` | List, contact detail, create/edit, and archive. View sales orders, shipping addresses, and shipment history. |
| Warehouses and bins | `/app/warehouses` | List and detail. Create and edit warehouses and bins. Browse bin-level stock and archive after clearing stock and open operations. |
| Inventory | `/app/inventory` | Search and filter by SKU, warehouse, bin, and low stock. Show on hand, reserved, and available by bin, with incoming totals at warehouse level. |
| Workspace and profile | `/app/settings` | Edit owner name, workspace name, and timezone. Edit base currency before the first posted operation. |

Use searchable, paginated lists with clear loading, empty, and error states. Order and stock forms support keyboard use, responsive layouts, and a review step before posting.

## Operational screens

| Screen | Route | Planned views and actions |
| --- | --- | --- |
| Purchase orders | `/app/purchase-orders` | List, draft form, and detail. Set supplier, receiving warehouse, expected date, line quantities, and costs. Issue, cancel before receiving, or close an outstanding remainder with a reason. |
| Receiving | `/app/receipts` | Receiving queue, receipt form, and posted detail. Enter quantities arriving now and select bins. View posted receipts and open quantities on the source purchase order. |
| Sales orders | `/app/sales-orders` | List, draft form, and detail. Set customer, fulfillment warehouse, ship date, quantities, and prices. Confirm to reserve from bins, view shortages, and cancel before shipment. |
| Fulfillment | `/app/shipments` | Pick queue, pick list, shipment confirmation, and shipment history. Show SKU, bin, and quantity. Record an optional tracking reference. |
| Movement history | `/app/movements` | Filter physical movements by date, SKU, warehouse, and type. Show quantity, origin or destination, actor, timestamp, and linked document. |
| Stock transfers | `/app/transfers` | List, draft form, and detail. Select source and destination warehouses, allocate source bins, dispatch, and receive into destination bins. Show in-transit stock. |
| Stock counts | `/app/counts` | List, bin count form, variance review, and posted detail. Compare expected and counted units, capture the adjustment reason, and link the movement. |
| Reports | `/app/reports` | Current inventory, low stock, outstanding purchase quantities, and movements. Apply filters and export matching rows to CSV on Pro. |
| Billing | `/app/settings/billing` | Show plan, warehouse usage, benefits, simulated upgrade and downgrade actions, and specific downgrade blockers. |

**Navigation.** Dashboard, Products, Contacts, Inventory, Purchasing, Sales, Reports, and Settings. Put receipts under Purchasing, fulfillment under Sales, and transfers, counts, and movements under Inventory.

## Inventory workflows

This example follows one SKU from a supplier order through fulfillment and a physical stock count.

| Action | On hand | Reserved | Available | PO open |
| --- | ---: | ---: | ---: | ---: |
| Issue a purchase order for 100 | 0 | 0 | 0 | 100 |
| Receive 60 into bin A-01 | 60 | 0 | 60 | 40 |
| Confirm a sales order for 30 | 60 | 30 | 30 | 40 |
| Pick and ship those 30 | 30 | 0 | 30 | 40 |
| Close the remaining PO units | 30 | 0 | 30 | 0 |
| Count 29 and post a -1 adjustment | 29 | 0 | 29 | 0 |

### Purchase order and receiving

**Draft → Issued → Partially Received → Received.** Issuing records expected stock. Each confirmed receipt posts only the units received. Cancel an unreceived order or close the remainder of a partially received order with a reason. Keep original ordered, received, and closed quantities visible.

### Sales order and fulfillment

**Draft → Confirmed → Picked → Shipped.** Confirmation reserves the full order from available bins in one warehouse. Picking records that units are prepared. Shipping reduces both on-hand and reserved quantities. Canceling before shipment releases reservations and requires any picked items to be returned to their assigned bins.

### Inter-warehouse transfer

**Draft → In Transit → Received.** Dispatch the full transfer from available source stock. The units remain in transit until receipt places them into destination bins. Allow draft cancellation. After dispatch, preserve the in-transit record until the transfer is completed.

### Stock count and adjustment

**Draft → Reviewed → Posted.** Enter the counted quantity for a bin, review the difference, and post an adjustment with a reason. When counts match, record the completed count without a movement. If the bin balance changed during counting, require a review or recount before posting.

## Business rules and acceptance

| Rule | Acceptance condition |
| --- | --- |
| Inventory quantities | On hand is physical stock in a bin. Reserved units are committed to sales orders. Available equals on hand minus reserved. Expected and in-transit stock becomes available at the destination upon receipt. |
| Receipt bounds | A purchase order for 100 can receive 60, then at most 40. Closing the final 40 records a reason and creates no movement. Receipt lines use active bins in the receiving warehouse. |
| Sales shortages | An order requiring more than available stays Draft with the shortage shown by line. Balances and reservations stay as they were before the attempt. |
| Safe concurrency | When two requests compete for the last unit, only one reserves it. Retrying a posted receipt or shipment returns the existing result without duplicate movements. |
| Shipment and cancellation | Dispatch consumes the matching reservation. Canceling an unshipped order releases it. Return processing for shipped orders is deferred. |
| Transfer state | After dispatch, units appear in transit and are unavailable at either warehouse. Destination stock increases exactly once on receipt. |
| Counts and traceability | Prevent count adjustments that take on-hand stock below reservations and show the orders blocking the adjustment. Keep posted movements immutable and record corrections as new entries. |
| Isolation and plan enforcement | Demo requests cannot mutate records or read private data. The API denies gated actions on Starter and blocks downgrades that violate plan rules. |

### Stock movement and order audit data

Capture SKU, quantity, reason or movement type, source and destination, reference document, actor, and timestamp. Keep reservation and release events on the sales order timeline. Use recorded opening-balance adjustments for initial stock.

## Architecture and packages

A TypeScript MERN application with a React web client, an Express REST API on Node.js, and MongoDB Atlas for persistence.

| Layer | Technologies and packages | Use |
| --- | --- | --- |
| Web application | React, Vite, TypeScript, React Router | Public pages, app routes, and demo interface. |
| UI and data | Tailwind CSS, shadcn/ui, TanStack Query, TanStack Table | Responsive components, server-state caching, and searchable tables. |
| Forms and validation | React Hook Form, Zod | Client forms and API input validation. |
| Server and data | Node.js LTS, Express, MongoDB Atlas, Mongoose | REST actions, business logic, indexes, and transactions. |
| Authentication | `express-session`, `connect-mongo`, `argon2`, `helmet`, `express-rate-limit` | Session persistence, password hashing, HTTP headers, and login rate limiting. |
| Exports and QA | `csv-stringify`, Vitest, Supertest, Playwright | CSV generation, API and stock-rule tests, and a browser workflow test. |

### Data model

- **Identity.** Users and workspaces.
- **Master data.** Products, suppliers, customers, warehouses, and bins.
- **Operations.** Purchase orders, receipts, sales orders, reservations, shipments, transfers, stock counts, stock balances, and stock movements.

Index SKU per workspace and stock balances by workspace, product, and bin. Preserve line prices and quantities on order documents so later product edits preserve history. Use whole-unit quantities and store money in integer minor units.

### Security, consistency, and hosting

Use secure HTTP-only session cookies, server-side authorization, CSRF protection for write requests, and workspace-scoped queries. Deploy the frontend and API behind one HTTPS origin, with credentials in environment configuration.

Commit document status, balance changes, and movements in one MongoDB transaction per posting action. Use conditional stock updates for reservations and unique operation keys to prevent duplicate posting. Use a replica-set environment for transaction tests.

## Delivery and approval

| Milestone | Demonstration outcome |
| --- | --- |
| 1. Foundation | Owner sign-in, workspace isolation, catalog, contacts, warehouse and bin setup, and seeded sample data. |
| 2. Purchase to receipt | Issue a purchase order, receive it in parts, close an unreceived remainder, and verify movement history. |
| 3. Order to shipment | Reserve from bins, manage shortages and cancellation, pick an order, and confirm dispatch. |
| 4. Warehouse operations | Complete a transfer and stock count, then validate low-stock and movement reports. |
| 5. Portfolio release | Apply plan rules, connect the read-only Pro demo, add real screenshots to the public landing page, and run release checks. |

### Deferred functionality

Live payments, full accounting, tax invoicing, payroll, manufacturing, AI forecasting, storefront and carrier integrations, barcode scanning, returns, expiry and serial tracking, partial sales shipments, split fulfillment, and additional user roles.

### Approval criteria

Confirm the target audience, single-owner access model, simulated plans, public portfolio experience, and release boundaries. After approval, use the screen map and acceptance checks to break work into implementation tasks.

### Reference material

- [Zoho Inventory — Partial purchase receipts](https://www.zoho.com/us/inventory/kb/purchase-order/po-receives.html)
- [Odoo — Stock reservation methods](https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/inventory/shipping_receiving/reservation_methods.html)
- [Odoo — Inventory adjustments](https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/inventory/management/inventory_adjustments.html)
- [Shopify — Inventory states](https://help.shopify.com/en/manual/inventory-and-locations/fundamentals/inventory-states)
- [Zoho Inventory — Plan structure](https://www.zoho.com/us/inventory/pricing/)
- [MongoDB — Multi-document transactions](https://www.mongodb.com/docs/manual/core/transactions/)

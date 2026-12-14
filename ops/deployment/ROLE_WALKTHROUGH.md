# Multi-role portfolio walkthrough

This is an exploration and recording script for Stockroom’s Phase 15 multi-role private workspace. It is **not** Phase 14 qualification evidence.

P00–P13 plus Phase 15 implementation must be buildable and provisioned before following this script. Published credentials appear on `/login` under **Try every role**. There is **no data reset** — treat the workspace as a shared sandbox that drifts over time.

## Opening (30–60 seconds)

1. Open the landing page (`/`). Stockroom is a distributor inventory ERP connecting purchasing, receiving, reservations, picking, shipments, transfers, counts and reports.
2. Click **Sign in** (there is no public `/demo` anymore).
3. On `/login`, expand **Try every role**. Show/hide passwords and use **Fill credentials** for the role you want, then Sign in.

### One-SKU story to narrate

Issue PO → receive into a bin → confirm SO (reserves stock) → pick → ship → optional transfer Surat↔Ahmedabad → count with variance. Available = on hand − reserved.

## Per-role scripts

### Owner / Admin

**After sign-in:** Full dashboard; all nav groups including Settings, Plan details and Team.

1. Open **Team** (`/app/team`) — show staff roles and warehouse assignments for Manager/Operator.
2. Open **Settings** / **Plan details** — Owner-only edits.
3. Open **Products**, **Warehouses**, **Reports** — full access.
4. Optional denial check: sign out, sign in as Auditor, show Settings missing from nav.

### Warehouse Manager

**After sign-in:** Emphasis on assigned-warehouse inventory, transfers and counts.

1. Open **Transfers** and **Counts** — create/dispatch/receive and review/post within assigned warehouses.
2. Open **Inventory** / **Warehouses** — scoped views.
3. Attempt **Purchase orders** create or **Settings** — should be denied / hidden.

### Warehouse Operator

**After sign-in:** Receiving queue, pick/ship emphasis.

1. Open **Receipts** and **Shipments** — receive / pick / ship within assigned warehouses.
2. Open a **Count** draft entry (cannot review/post if matrix denies).
3. Attempt **Transfers** dispatch or **Sales order** create — denied / hidden.

### Purchasing Coordinator

**After sign-in:** Open POs and outstanding purchase emphasis.

1. Open **Suppliers** and **Purchase orders** — draft, issue, close remainder.
2. Open **Reports** (outstanding purchases / low stock).
3. Attempt **Shipments** pick or **Settings** — denied / hidden.

### Sales Coordinator

**After sign-in:** Orders awaiting confirmation/shipment emphasis.

1. Open **Customers** and **Sales orders** — draft, confirm, cancel.
2. Follow fulfillment status read-only where permitted.
3. Attempt **Receipts** receive or warehouse create — denied / hidden.

### Read-only Auditor

**After sign-in:** Broad read summary; no write controls.

1. Browse **Dashboard**, **Movements**, **Reports** (CSV if Pro entitlements allow for auditor).
2. Open PO/SO/transfer/count detail — read only.
3. Confirm mutation buttons absent; direct write API would return `ROLE_FORBIDDEN`.

## Cross-role end-to-end sequence (recording)

1. **Purchasing Coordinator** — issue a PO for Surat.
2. **Warehouse Operator** — post partial receipt into Surat bins.
3. **Sales Coordinator** — confirm an SO against available stock.
4. **Warehouse Operator** — mark picked and ship.
5. **Warehouse Manager** — dispatch a transfer Surat→Ahmedabad (or receive inbound) and review a count.
6. **Auditor** — open movement history and a report filter for the same SKU.
7. **Owner** — show Team assignments and plan/settings briefly.

## Operator prep (before a live client session)

1. Provision Owner (`provisionOwner`) and staff (`provisionRoleUsers`) with `STOCKROOM_ROLE_DIRECTORY_JSON` set.
2. Optionally run `seedPrivateStoryline` against the private workspace so lists are not empty.
3. Confirm API `STOCKROOM_SERVE_MODE=open` and web origin match.
4. Rehearse once — remember shared credentials mean concurrent visitors can change data mid-demo.

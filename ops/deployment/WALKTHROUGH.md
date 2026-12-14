# Developer and portfolio walkthrough draft

P00–P13 implementation completion means buildable behavior, not release readiness. Tests, browser/keyboard/AT checks, actual hosted behavior, screenshots, runtime recovery and formal acceptance remain P14. No walkthrough has been executed or captured in P13.

**Phase 15 update:** the public `/demo` path is removed. Use `/login` with the published role-directory accordion, and follow [ROLE_WALKTHROUGH.md](ROLE_WALKTHROUGH.md) for multi-role client/recording scripts.

Use Node 24.22.1, pnpm 10.34.5, the frozen lockfile and the root build scripts. Follow [local setup](../local/README.md) for an independently owned replica set and synthetic binding. The API does not load `.env` automatically: use an explicit reviewed process environment; the example is `backend/.env.example`. Build contracts before either development server. `pnpm dev:api` and `pnpm dev:web` run the loopback API and Vite origin/proxy. Native production uses the [release layout](README.md) and one same-origin Express process; it does not use Vite's preview server. Credentials and datasets are never created at startup.

For a separately authorized sample setup, use the existing compiled `seedDemo` plan/apply/verify tooling with the exact `stockroom-office-demo` v1 dataset, independent target and original operation identities. Read its owning D32/D35 contract and CLI before use. Do not seed, reset or publish merely to run this draft. A missing/disabled/unverified demo remains unavailable; it never falls back to private data. Real owner provisioning/recovery are separate explicit operations.

The intended portfolio path is read-only, against a fixed verified synthetic Pro binding:

1. Open `/`: explain the distributor workflow, benefits, illustrative $0/$29 USD simulated plans and FAQ. No payment is charged. Landing content makes no private operational reads.
2. Enter `/demo`: retain the read-only indicator. Review dashboard scope and its supported drill-down links. Missing data or verification should show an honest unavailable state.
3. Open sample products, contacts and warehouses; search/paginate and follow a bin into inventory. Contacts show approved synthetic aliases/location fields only. Recorded names and commercial snapshots are separate from current metadata.
4. Follow purchase orders to recorded receipts and linked physical movements. Issuing creates expected supply; receiving places only arriving-now quantities. Demonstrate existing history, never post from the public demo.
5. Follow sales orders, allocations/picking and recorded shipments. Reservations reduce available stock; shipment consumes the owning reservations and physical stock. The POC excludes partial shipments and split fulfillment.
6. Follow transfers/counts/movements. Dispatch is unavailable transit until receipt; count adjustments retain review/variance/reason, and zero variance produces no physical movement. Read existing records only.
7. Review inventory, low-stock, outstanding-purchase and movement reports, supported filters and context links. Demo CSV is denied. Private Pro CSV is a separate authorized workflow; report qualification remains P14.
8. Open supported sample workspace/plan views, then leave for landing/login. Demo/private request caches and access lifetimes are isolated; entering demo preserves the private server session. Do not claim plan changes, writes or privileged reset capability in demo.

Use the implemented demo navigation and record IDs returned by its safe DTOs; never paste a private ID, invent omitted revisions or guess a generic forwarding endpoint. An unavailable view or stale refresh is a limitation to show truthfully, not a reason to fabricate data. Meaningful exact sample facts come from D32 and its independent literal oracle; current user edits must not be overwritten to make a demonstration match.

Three actual WebP assets remain outstanding under P14-S12-T041/T042: seeded dashboard, warehouse inventory and sales-order/picking or shipment captures. Keep the existing honest unavailable-image slots until those real captures are qualified and integrated. No mock screenshots, browser claims, recovery-time guarantees, scalability claims or release badges are supplied by this draft.

Resume from [HANDOFF](../../Documents/Implementation/HANDOFF.md) and generated [PROGRESS](../../Documents/Implementation/PROGRESS.md). P14 should bind exact candidate commits and environments, author/execute required tests, collect real captures and evidence, qualify custody/restore/proxy/security/workloads, and reconcile formal traceability before any release decision. Private deployment, remote push and publication require separate authority.

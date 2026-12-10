# Stockroom Session Handoff

> Updated: 2026-12-10 (Asia/Calcutta)
> Scope: P00–P07 implementation complete; qualification/release OPEN in P14

## Integration and preserved work

Phase 7 completes all 13 active tasks on codex/p07-picking-shipments in C:/Users/PC/.codex/worktrees/p07-picking-shipments/ERP, based on main bf82c5a. Earlier groundwork bf64e3e and backend/contracts 787caff precede this UI/completion slice. Phase 7 source at e6cdbfd is integrated into main by this merge commit in C:/Users/PC/.codex/worktrees/phase-integration/ERP. All phase branches remain. Original D:/POC/ERP staged P08/P09 plans, ops/local/close-phase-records.mjs and untracked P10 plan remain preserved.

## Implemented behavior

Reused canonical sales source/snapshots, coordinator, bounded transaction runner, exact own-reservation and control-only balance primitives. Full pick acknowledgement checks require current Confirmed revision, active masters and complete accepted commitments; Picked changes no H/R or stock business revision. The same cancellation owner handles Picked original-bin full return acknowledgements, releasing only its own rows and preserving other orders, history and Draft/Confirmed behavior.

Full shipment validates the reviewed Picked source and complete own set, then atomically consumes reservations, reduces H/R, writes one source-derived immutable shipment, one negative physical movement per allocation, source/stamp/event and accepted result last. IDs are attempt-stable, currency-lock provenance is retained and historical replay precedes new state gates. Shipment model index registration now uses the collection schema; storage manifest definitions were reused without schema apply.

Coherent scoped reads provide default To pick, Ready to ship and explicit posted history with separate planned/local event date semantics, exact filters, full counts and safe pagination. Pick lists retain complete recorded walking order and active/released/consumed provenance, including historical Cancelled/Shipped plans. Shipment detail/history retain original customer/address/product/unit/price/location/tracking facts.

Client routes implement fulfillment queues/history/detail, read-only recorded pick lists, full preparation/return checklists and shipment review. Checklists start unchecked; original revision and raw tracking remain stable during background reads, with explicit discard/reload. Shared dirty-form/save/posting/access lifetimes preserve duplicate guards, marker-before-dispatch, frozen memory-only payloads, bounded lookup and explicit surviving-original replay. Accepted outcomes and late resolutions precede refresh; stale reads and refresh failures stay separate. Source/customer/bin/product/inventory/movement/accepted links, safe login-return reads and affected cache invalidations are connected. Tracking is immutable plain text, not a carrier link/status.

## Compile/build and pending qualification

Workspace pnpm typecheck PASS; full pnpm build PASS; targeted ESLint over changed source PASS. Final frontend refinements also passed targeted lint and production frontend build. Vite retains its nonblocking main-chunk warning (about 785 kB minified). Progress generation/check reports Errors: 0.

Acknowledgement sets, all-own commitments with zero free availability, exact other-order preservation, atomic effects/replay, dirty/stale reviews, marker/access retirement, late acceptance, historical reads, pagination and timezone handling were reviewed in code only. Runtime rollback/contention/pick-ship-cancel races, workload, security/isolation, marker failures, browser/accessibility/AT, test suites, evidence and formal acceptance remain P14-S08; no new qualification PASS is claimed. No schema apply, seed/reset, actual stock posting, deployment, remote push or PR occurred.

## Exact next action

Phase 7 is implementation complete and locally merged, with its branch preserved. Next implementation task is P08-S01-T001 in Phase_08_Inter_Warehouse_Transfers/P08-S01_Transfer_Drafts_Source_Allocation_and_Dispatch.md. Reuse the same source posting adapter and reservation/stock controls. Transfer lifecycle/Pro enforcement stays P08; qualification stays P14.

# Phase 7 active checkpoint

Updated 2026-12-10 (Asia/Calcutta). Branch codex/p07-picking-shipments, attached worktree C:/Users/PC/.codex/worktrees/p07-picking-shipments/ERP, based on main bf82c5a. Active task P07-S01-T002 remains IN PROGRESS. No Phase 7 completion or merge is claimed.

Added the strict pick-list DTO and shared pick action input export. Extended the same sales posting owner with exact full acknowledgement validation, own commitment provenance checks, active-master checks, control-only balance participation and picked event/stamp groundwork. Extended its cancellation path with exact Picked-return acknowledgements retained in source/event; existing Draft/Confirmed behavior remains. No pick endpoint or screen has been enabled; the complete return checklist must precede that promotion.

Checks for this slice: workspace typecheck PASS, full production build PASS, targeted lint PASS, progress --check Errors: 0. Vite retains its nonblocking bundle-size warning. No test suites or evidence work ran.

Remaining: finish pick-list/queue readers and contracts, UI checklists/recovery integration, shipment contracts/posting/history/detail/screens, source/context/cache links and all remaining active tasks. Next: finish P07-S01-T002 and its scoped read consumer. Tests, evidence and formal runtime qualification remain P14-S08. No schema apply, seed/reset, actual posting, deployment, remote push or PR occurred. Original checkout changes are preserved.

---

# Stockroom Session Handoff

> Updated: 2026-12-10 (Asia/Calcutta)
> Scope: P00–P06 implementation complete; qualification/release OPEN in P14

## Integration and preserved work

Phase 6 completes all 16 active tasks on codex/p06-sales-reservations in C:/Users/PC/.codex/worktrees/p06-sales-reservations/ERP, based on integrated main 42784a5. Contract slice ca259d2 and backend slice f7cbbfe precede this UI/completion slice. Phase 6 source at 81aee9c is integrated into main by this merge commit in C:/Users/PC/.codex/worktrees/phase-integration/ERP. All phase branches remain. Original D:/POC/ERP staged P08/P09 plans and ops/local/close-phase-records.mjs plus the untracked P10 plan remain preserved.

## Implemented behavior

Sales Draft create/complete replacement preserves stable lines, original revisions, retained commercial/destination snapshots, exact money, unit/currency controls and the union of old/new dependencies. Source changes and finite timeline events are atomic; no-op saves add no material revision/event. Drafts reserve no stock. Scoped lists/detail/events support repeated statuses, active warehouse scope and safe pagination. Existing shipment-history reads retain their surface with sequential snapshots and local posted-date boundaries.

Read-only preview examines the full eligible warehouse candidate set and applies bin-code/ID greedy allocation. It returns complete ready plans or full shortages without partial allocations. Keyed confirmation recomputes and validates original plan/bin/balance revisions under the shared workspace boundary; source, exact active reservations, reserve event, currency-lock facts and acceptance commit together. Draft/Confirmed cancellation releases only the complete matching own set, retains terminal reservation history and creates no physical movement. Existing transaction runner, accepted coordinator, reservation primitives and storage definitions are reused.

Client routes provide sales list/detail, Draft create/edit, full confirmation preview/review and whole-order cancellation review. Shared forms/selectors preserve dirty fields, reviewed revisions and deliberate snapshot refresh. Full shipping destinations, recorded/current links, paginated timeline, accepted history and actionable shortage/stale states are visible. Shared save/posting providers retain duplicate-dispatch, marker/storage, unresolved delivery, explicit replay and access-retirement policies; known acceptance precedes refresh. New read routes are safe login-return destinations. Customer/archive links reach implemented sales reads.

## Compile/build and pending qualification

Workspace pnpm typecheck PASS; full pnpm build PASS; targeted ESLint for changed source PASS. Final frontend refinements also passed targeted lint and production frontend build. Vite retains its nonblocking chunk-size warning (about 766 kB minified). Progress generation/check reports Errors: 0.

Stale Drafts, retained snapshots, allocation/cancellation ownership, duplicate dispatch, uncertainty, retired access, filters/pagination and date handling were reviewed in code only. Tests, runtime concurrency/rollback/replay, candidate/last-unit races, archive/currency races, marker failures, isolation, accessibility/AT, workload and formal evidence remain P14-S07. No new qualification PASS is claimed. No schema apply, seed/reset, actual stock posting, suite/browser/evidence run, deployment, remote push or PR occurred.

## Exact next action

Phase 6 is implementation complete and locally merged, with its branch preserved. Next implementation task is P07-S01-T001 in Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md. Reuse the frozen source allocations, exact own-reservation primitives, sales public reader and existing sales cancellation owner. P07 must complete Picked original-bin return acknowledgements before enabling picking; pick/ship endpoints and screens remain with P07.

# Stockroom Implementation Handoff

> Updated: 2026-12-14 (Asia/Calcutta)

P14 qualification remains IN PROGRESS, with current work integrated into main in D:/POC/ERP at the user's explicit request on 2026-12-14. Merge900c273 consolidated codex/p14-qualification-split into codex/p14-local-qualification; merge62c454c integrated the consolidated branch into main. Both phase branches and all linked checkouts are retained. The original-checkout-only workflow remains in force. Screenshots, external/host/custody/manual-AT and release gates stay open. Earlier instructions to defer this integration are superseded by the latest user request; merging does not mark Phase14 DONE.

Current checkpoint: P14-S06-T019 receiving races/rollback.39 controlled race cases PASS;7 final regression cases PASS, including53 after-real-write faults across virgin/existing receipts, closure and cancellation. Four exact purchasing VERIFY checks PASS; tasks and Phase14 remain IN PROGRESS. Next: remaining placement/API/security and unknown-delivery/recovery branches. This test-only commit excludes concurrent unrelated UI/bootstrap/port/dependency edits. See the final checkpoint and evidence below; older next-action prose is historical.


Scope baseline P14-S13-T001 establishes actual scope, fixtures and baseline. Frozen-lockfile install and baseline/current production builds PASS. Initial contracts: 15 PASS/1 stale assertion FAIL; corrected status-array/distinct-filter vectors: 16 PASS. API units: 11 existing PASS, expanded intent/BSON/timezone/CSV corpus 36 PASS. Frontend: baseline 30 PASS/8 stale fixture/assertion FAIL; corrected existing/placeholder corpus 38 PASS; separate marker corpus 8 PASS. Initial integration 16 PASS/4 FAIL; first sample construction and later same-key replay pass against 34 accepted operations, 30 movements, 23 balances and independent D32 stock/report literals. These aggregate runs do not close unrelated qualification rows.

A genuine HTTP defect was found: keyed posting used ordinary access metadata with replayed=null, failing response encoding after acceptance. apiResponse.ts now selects a finite keyed envelope while retaining strict ordinary validation. Private purchase issue/replay plus transaction runner targeted rerun: 11 PASS. Issue/replay produces one accepted operation and no physical stock. Old invalid raw fixtures now use normal owner/API setup. Original failures and a temporary diagnostic are retained externally and sanitized runner excerpts are in Documents/Implementation/Evidence/P14/P14-S13-T001/20261211T110250Z-r01. Production diagnostic instrumentation was removed. Failed/uncertain owned synthetic databases were preserved by the harness, not reset or deleted.

Three inline SVG dashboard/inventory/fulfillment placeholders visibly say “Illustrative placeholder — not an application capture”. They use neutral token-based shapes without invented figures, private data or future real asset paths. P14-S12-T041/T042 and dependent real-image assertions remain unchecked/NOT RUN. No actual portfolio capture, browser/AT qualification, hosted/native recovery job or release acceptance is claimed.

Next: finish pinned full unit/integration reruns, execute installed Playwright lanes against owned fixtures, fix concrete failures and expand missing branch cases. Complete typecheck/build/lint/format and test-source typechecks, then bind exact assertions and evidence in canonical P14/D37 controls. Only scope VERIFY-001 has been marked PASS so far; task/phase remain IN PROGRESS. Keep final merge deferred. No private/deployed operations, paid services, external publication, push or PR occurred.


## 2026-12-14 continuation and original-checkout override

All subsequent execution is in D:/POC/ERP on codex/p14-local-qualification. Main was safely freed from the clean phase-integration checkout, checked out in the original repository, then the qualification branch was selected there to retain the unmerged work. Both prior integration/qualification linked checkouts are detached, retained and not used for new execution. Existing changes were preserved in cbd4be4; no reset, stash, worktree deletion, remote action or merge occurred. The new desktop attachment request did not return before cancellation; attachment completion is not claimed.

Last-unit fixture first failed closed because deps.db differed by object identity from the trusted authority's Db handle. Fixture now passes authority.db; production guard unchanged. The rerun PASS proves one of two concurrent one-unit confirmations wins, the loser remains Draft, exact cancellation release, later pick/ship with matching owning reservation, zero final H/R and no duplicate movement on replay. A sales conflict target incorrectly identified purchaseOrder; corrected to salesOrder with a focused regression. API unit corpus now 37 PASS, affected API typecheck/build PASS and test-source typecheck PASS.

Initial browser matrix on Dec 11: 12 PASS/2 FAIL (stale scaffold assertion; one WebKit launch exit before test). The expanded 30-case matrix started before the original-checkout steering and is being allowed to settle safely. It already reproduces page-wide landing overflow at 320px (scroll width 361) and intermittent WebKit launch exits. Landing table now has a labeled keyboard-focusable horizontal scrolling region; new frontend build and affected landing reruns are required before declaring the fix qualified. Do not weaken the reflow assertion. Full core tests now run on all five configured browser projects, with screenshots disabled and actual browser metadata logged by the landing case. No manual AT/native Safari claim follows.

Next: let the existing owned browser run settle, preserve its exact results, then build and rerun affected landing lanes from D:/POC/ERP only. Run final local suites/checks and complete per-assertion bindings. Keep P14 IN PROGRESS, real captures/external gates open and final merge deferred. Failed/uncertain synthetic targets remain retained for ownership/outcome review.

Original-checkout production build PASS on 2026-12-14; existing Vite chunk warning retained. Targeted lint PASS. Corrected frontend artifacts are index-ClqhXnL5.js / index-B6QtJT8I.css. Await the prior matrix teardown before starting a new browser server on 4173.


Final checkpoint for this continuation: original-checkout landing rerun five lanes PASS across tested widths; separate Edge lifecycle PASS. Old expanded matrix was interrupted after 20 PASS/6 FAIL, with four remaining cases interrupted/unrun; affected synthetic targets retained. A bounded browser fixture close now rejects on timeout (never infers rollback), and test-source typecheck/lint/format pass. BLK-008 is resolved only for landing; broader T026 all-route/state work remains NOT RUN and no screenshot/AT/release gate closes. All new execution remains D:/POC/ERP. Next: finish remaining local source/domain/API/browser/workload cases, qualify failure/cleanup branches and reconcile exact per-assertion evidence; do not rerun unchanged passing cases indiscriminately. Final merge remains deferred.


## 2026-12-14 receiving qualification checkpoint

P14-S06-T019 active, with partial contribution to T017. New receiving corpus final rerun 2 PASS, including rejected16 against remainder15 with unchanged full business BSON, concurrent final receipts accepting once, immutable issued snapshots after product edit, exact replay and KEY_REUSE no-effect, and receipt-versus-closure conservation. Initial two test failures and an intervening sample-setup503 remain recorded; failed synthetic targets retained. Test-source typecheck, targeted lint/format PASS. No production code changed; previous valid production build reused. Evidence: Evidence/P14/P14-S06-T019/20261214T043338Z-r01/README.md. No whole VERIFY row is newly PASS.

Next exact action: extend the purchasing fixture to the required60/41/40 oracle and controlled pre-fence A-first/B-first/simultaneous overlap matrix, including receipt/cancellation and ten fresh overlaps; then add first/later-write fault rollback. Continue remaining source/security/browser/recovery/workload cases and bind only fully proven assertions. Cwd D:/POC/ERP, branch codex/p14-local-qualification, main0ff79ae unchanged. Real screenshots, external gates and final merge remain deferred.

## 2026-12-14 UI redesign (presentation-only)

Authorized visual upgrade on the existing blue/neutral token system (docs 08/26 addenda D08-13–15, D26-11–14). Built `frontend/src/components/ui/` primitives (Button, Card/SectionCard, Badge/StatusBadge, form controls, Dialog, Accordion, etc.), upgraded ServerTable/feedback, restyled public landing/login/shells, and restyled private domain pages (products, contacts, warehouses/bins, inventory/movements, purchasing, sales/fulfillment, transfers, counts, dashboard/reports, settings/billing, demo) onto that kit. No API/route/business-logic changes. `pnpm --filter @stockroom/web typecheck` and `build` PASS after follow-up commits `c186e2e` / `af672aa`. P14 qualification state is unchanged; visual/browser/AT re-checks remain P14.


## 2026-12-14 controlled receiving race and rollback completion

Active P14-S06-T019 remains IN PROGRESS because its API/identity/ambiguity/security branches are not all qualified. Receiving race and definite rollback matrix now PASS locally:39 cases across final-receipt/final-receipt, receive/cancel, receive/close, each A-first/B-first/simultaneous plus ten fresh overlaps; every case has its own verified synthetic database/workspace/PO/bin. Separate actual sessions and fence command dispatch are observed. Independent sequential snapshot reads reconcile source/receipt/accepted/movement/balance/control facts.

Final bounds/rollback/snapshot regression:7 PASS in 146.46s.53 faults after actual writes (new balances 22, established balances 18, closure 7, cancellation 6), each definite rolledBack with all 18 business BSON baselines unchanged. Constructor-injected observer belongs only to the owned Db; no global/prototype/public production hook.60/41/40, omitted lines, original snapshots, changed-key rejection, old accepted replay after progress and firstUse retention covered. API test-source typecheck, targeted lint/format PASS; no production module changed. Production/browser evidence retains its original scope and does not qualify concurrent unrelated UI changes.

Evidence: Evidence/P14/P14-S06-T019/20261214T051205Z-r01/README.md plus actual runner excerpts/source fingerprints. T017 source T004-VERIFY-001/003 and T019 source T006-VERIFY-002/003 are PASS. Other checks stay NOT RUN; no whole purchasing task closes. Earlier failures stay in prior evidence. Successful targets cleaned only after tracked drain/capability review; no private/deployed operations or blanket cleanup.

Next exact action: qualify T017 placement/relationship/boundary matrix (including 200 placements) and distinct new-receipt/changed-intent branches, then T019 direct API/current authority and commit-loss/lookup/recovery checks. Native failover/custody/host/AT and real screenshots remain open. Continue in D:/POC/ERP on codex/p14-local-qualification only; main remains0ff79ae and final merge is deferred. Preserve unrelated UI/bootstrap/port/dependency files currently modified by other work.

Qualification commit: d9a4147. Concurrent UI work landed as8713da1 before that commit; its files were excluded from our path-scoped commit and its browser/build qualification is not credited by these backend tests. Initial backend baseline4611666 and executed support/test fingerprints remain recorded. Main is still0ff79ae; unrelated current edits are preserved and the index was empty after the qualification commit.

## 2026-12-14 full UI re-platform (implementation complete; P14 visual re-check open)

Broader private-app re-platform is implementation-complete on `codex/p14-local-qualification`: light+dark theming (private-app-only `.dark` via `ThemeProvider`/`ThemeShell`/`ThemeToggle`), indigo/slate tokens and denser 36/40/32px controls, Recharts `components/charts/*`, Framer Motion landing motion, `FilterBar`/`Pagination`, collapsible sidebar, marketing landing rebuild, and additive `GET /api/v1/dashboard/trends` (+ demo mirror). Spec addenda: D26-15…20, D08-16…21, D27-13…16, D23-12…17, D25-13…16 (docs 06/08/23/25/26/27/30). Commits include `9cbf02b` (docs), `3628c33` (trends API), `7052135` (landing/login), `007ddd4` (theme/shell/charts/tables). `pnpm --filter @stockroom/web typecheck` and `build` PASS. No PROGRESS task status changed; browser/AT/dark-mode qualification remains P14.

## 2026-12-14 Design System v2 (implementation complete; P14 visual re-check open)

Reference-informed visual rebuild on `main`: numbered teal primary ramp + warm ink neutrals (D26-21…26), 40/32/48px controls, Inter/JetBrains Mono, `KpiCard`/`ChartCard`, split-screen `AuthLayout` for `/login`, landing/dashboard/report presentation wrappers. Spec addenda: D26-21…26, D08-22…24, D27-17…20, D23-18, D25-17…18. Visual/structural only — no power-user interaction features, no API changes. `pnpm --filter @stockroom/web typecheck` and `build` PASS. Browser/AT/contrast qualification remains P14.


## 2026-12-14 branch consolidation and main integration

User explicitly requested committing the outstanding changes, combining both P14 branches and merging into main. The older qualification-split branch owns the DEC-023 migration history and one additional plan/helper commit6ee9231; local-qualification owns later qualification, fixes and UI implementation. Neither branch is deleted.

Committed the pending runtime ports/env loading/manual POC bootstrap as d685b7d, seed-prefix classification fix as20f45fb, and workflow override as2838c3f. The bootstrap was inspected and committed, not executed; it is not qualification of the hosted operator workflow. Added a focused real synthetic sample-prefix assertion in e5bb333. Consolidation merge900c273 and main merge62c454c completed without conflicts in D:/POC/ERP. Both phase branch tips are ancestors of main, with zero unmerged commits. No stashing, reset, force, linked-worktree execution, remote push, deployment or private-data operation occurred.

Validation: workspace pnpm typecheck PASS; production pnpm build PASS (existing bundle-size warning, current JS1784.56kB); API unit37 PASS; owned synthetic sample/prefix/restart/replay integration1 PASS (15.18s). Targeted lint and formatting PASS after formatting pending files. Prefix analysis now checks only the first incomplete step for drift blockers and preserves the legal pre-posting prefix; normal full dataset34 operations/30 movements/23 balances and replay still reconcile. These runs close no additional qualification family. Evidence: Evidence/P14/P14-S13-T001/20261214T063435Z-r01/README.md.

Current location: D:/POC/ERP, branch main. All current code changes are committed. Continue remaining local P14 qualification from main or an explicitly requested task branch in this same checkout. Receiving matrix and rollback proof remain valid at their recorded scope; placement/API/uncertainty/recovery, new UI browser/AT, real screenshots, external custody/host and release acceptance remain open. Do not run the historical close-phase-records helper to bypass acceptance. The integration is complete; Phase14 and release readiness are not.


Integration follow-up97ee9e0 committed the additional live edits that arrived during integration: local/test session-cookie profile, local-only Origin/Sec-Fetch relaxation, Vite LAN binding/5174-to4000 proxy, shared browser UUID fallback and signed demo quantity display. These were user working changes retained by the request to commit; they are not new security/browser acceptance. Local sharing/origin behavior, fallback operation-key generation and affected UI states require their owning P14 qualification. Staging/production Origin calls retain the strict default. Final workspace typecheck and API37-unit rerun PASS; frontend typecheck after the final snapshot PASS. The production build result above is from the earlier62c454c source candidate, before these late runtime/UI edits; do not promote it to runtime/browser proof for97ee9e0. Final checkout remains main in D:/POC/ERP; no uncommitted changes remained at the checkpoint. Branch history is retained and no remote push occurred.

## 2026-12-14 Phase 15 multi-role implementation

Active work completed in D:/POC/ERP on main for Phase 15 (DEC-026): multi-role membership in the private workspace, rolePolicy enforcement, published /login credential directory, role-aware shell/team/dashboards, /demo removal, private storyline seed script, and ops/deployment/ROLE_WALKTHROUGH.md. P14-S16 is the qualification placeholder (NOT STARTED). P14 purchasing qualification work remains open separately.

Next: configure STOCKROOM_ROLE_DIRECTORY_JSON, provision staff users, run seedPrivateStoryline against the private target, then continue P14 qualification. No automatic data reset; published credentials make the private workspace a shared portfolio sandbox.

## 2026-12-14 Detail / filter / table redesign (implementation complete; P14 visual open)

Presentation + bounded list-filter enrichment on `main` in D:/POC/ERP:

- Shared `DetailPageShell`, `DefinitionList`, `FilterBar` + draft `FilterModal` (Apply/Clear), `SimpleDataTable` / `tableStyles`, ServerTable align/variant meta and result summary.
- Detail pages (product, contacts, warehouse/bin, PO/receipt, SO/shipment, transfer, count, movement) use shell + KPI strips + related paged tables; receipt/shipment/transfer/count lines are tabular.
- All list/report FilterBars: search left, non-search filters in modal; view switchers remain page-level.
- API/contract addenda: `productId` on PO/SO/(receivable) lists, `supplierId` on receipt history, `warehouseId` (source or destination) on transfers. Spec addenda D08-25/26, D27-21…24, D30 enrichment note.
- Validation: contracts build PASS; `@stockroom/api` typecheck PASS; `@stockroom/web` typecheck + build PASS. Browser/AT/dark-mode visual re-check remains P14 / NOT RUN. No PROGRESS task status changed.

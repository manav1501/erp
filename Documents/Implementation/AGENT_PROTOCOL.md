# Stockroom Agent Execution Protocol

> Updated: 2026-12-09 (Asia/Calcutta); DEC-023

## 1. Authority and execution structure

Follow the user's scope, AGENTS.md, exact owning product contracts and canonical task records. P00–P13 own implementation; P14 owns qualification. This replaces the earlier per-task test/evidence closure cadence. Never ask for a development-versus-verification decision just because the user says complete an implementation phase.

## 2. Startup and task readiness

Inspect Git branch/worktree/status and applicable instructions; preserve unrelated changes. Read Documents README, requirements/scope, implementation index, master/schedule, brief PROGRESS/HANDOFF, relevant decisions/blockers, assigned phase/sprint and exact task domain/data/API/consistency/UI contracts. Inspect actual implementation and consumers before editing. Select one dependency-ready active task; do not spawn agents without explicit authorization.

Read actual producer code/interfaces to assess implementation readiness. A migrated qualification task or pending P14 test/evidence result is not an implementation prerequisite. Real missing contracts, interfaces, production invariants or safe-operation target guards still constrain the affected action. Continue independent authorized work when a real dependency is blocked.

## 3. Ownership and compatibility

Keep the nested Phase_XX_Name/00_Phase_Plan.md and PXX-SYY_Name.md layout. The active structure is 15 phases P00–P14 and 45 sprint files: 30 source sprints plus 15 P14 sprints. Original filenames/IDs remain stable. Work type MIGRATED anchors route to P14 and are excluded from implementation totals. MIGRATION_INDEX.md links every original task and sprint/phase register; MIGRATION_MAP.json preserves check/criterion identities and initial results.

Domain specs own behavior; D29/D30 own storage/wire contracts; D31 owns consistency. Sprint files own task state, phase plans own completion scope, PROGRESS is generated from them, HANDOFF supplies a brief resume path, and D37 owns full requirement/assertion/evidence links.

## 4. Implementation execution and completion (P00–P13)

Implement the smallest complete production outcome and affected API/UI/operator consumers. Accessible UI, authorization, inventory invariants, validation, atomicity and runtime outcome reconciliation remain required behavior. Test code/fixtures/fault matrices and formal proof move to P14. Fix introduced compile/type/build errors; do not default to authoring/running suites or collecting evidence.

Use NOT STARTED → IN PROGRESS → DONE, or BLOCKED for a real unresolved implementation dependency. DONE means the scoped implementation is complete and buildable, including its required consumers; no hidden production TODOs. Check the source task, update brief implementation records and continue dependency-ready development. It does not require qualification PASS or establish verified/release-ready behavior.

P00 establishes documentation/contracts. P12 resolves known implementation/integration gaps; if none remain, record the bounded inspection and do not invent filler. P13 prepares configuration, release/recovery tooling and handoff drafts. Actual deployment/backup/restore/reset and external actions retain their own authorization.

## 5. Qualification execution and completion (P14)

Ordinary entry follows implementation DONE across P00–P13. Earlier targeted qualification requires an explicit user request. Read the selected P14 task's original phase/sprint/task, contracts, implementation files and existing tests. Write/extend meaningful tests, run required independent layers and collect actual evidence. Fix defects through normal owners and rerun affected assertions; preserve first failures and reuse only valid unchanged proof.

Each required VERIFY/integration/exit row remains PASS, FAIL or NOT RUN. Qualification DONE requires every required result-bearing check PASS with existing valid evidence. Source inspection cannot prove a browser/AT/host/replica-set/recovery assertion. Pending qualification blocks its P14 acceptance, not independent development. All source and cross-phase qualification culminates in P14-S15 and the existing REL checklist.

New evidence lives in Evidence/P14/<P14-task>/<UTC>-rNN/ with actual revision, procedure, expected assertion, result, environment/date and limitations. Only explicitly mapped inherited checks can reuse their original source-task evidence. Keep restricted data/credentials/backup material outside published evidence. Lost business outcomes stay uncertain until the actual consistency/recovery contract resolves them.

## 6. Brief progress versus formal reconciliation

On implementation changes, update the canonical status/checkbox, sprint/phase headers and sprint summaries, brief PROGRESS active work and HANDOFF (branch, task, implemented changes, real blockers, exact next action). Material contract changes still update their owning specs/decisions. Full AC/VERIFY evidence, requirement bindings and release reconciliation belong to P14.

Run `node ops/progress/progress-sync.mjs --write` and `--check` after status changes; require Errors: 0 before claiming completion. Generated totals and Checklists must not be edited by hand. The tracker validates migration ownership, missing/duplicate checks, state and evidence without requiring source tasks to have PASS rows. `--audit-migration` compares initial migrated rows/results; ordinary later qualification changes use --check.

## 10. Git, handoff and communication

Follow root task-wise local commits and authorized phase-to-main merge rules. Do not stage unrelated changes, force-push, delete branches, open PRs or push without authorization. Default to one agent. Report implementation complete separately from qualification PASS and release readiness. Record unavailable qualification lanes under their P14 owners without asking to re-enable a mode.

Runtime and operational safeguards below remain required whenever their actions are actually authorized. Their qualification procedures now route to P14.

## 7. Inventory and mutation execution discipline

Use domain specifications [14](../14_Product_Catalog_Spec.md)-[24](../24_Subscription_Plans_and_Simulated_Billing_Spec.md) and exact documents 29-31. This section is an execution reminder, not another algorithm/schema owner.

### 7.1 Before accepting a business mutation

Verify current access, strict input, linked workspace/warehouse identity, lifecycle/archive/entitlement and required revision. Existing-workspace mutations include Draft/metadata saves, count actions, settings/plan changes, archive and trusted operator/seed work, not just physical stock posting.

Participate in document 31's real user/workspace/control write ordering and mutable precondition checks within the transaction. Middleware prechecks, snapshot-only predicates or an update that changes nothing cannot replace the required conflict boundary. First owner/workspace provisioning follows its separate coherent uniqueness/transaction rule.

Use the caller's one session consistently. Sequence operations inside a transaction; do not run them with Promise.all, nest unrelated transaction/retry loops or perform external side effects in a retried callback. Independent repository research/check processes outside that transaction are a different case.

### 7.2 Preserve physical and commitment truth

- Available equals on hand minus reserved, with valid nonnegative whole-unit balances/reservations.
- Incoming PO expectation and dispatched transfer transit are not destination on hand/available.
- Issue/reserve/release/pick/closure are not extra physical movements. Every physical change has its exact immutable source/line/contribution/leg/movement/actor/time linkage.
- Receipt bounds and full-order reservation rollback are enforced atomically; never accept a partial losing order.
- Ship only the full order's own commitments once. Picking does not deduct stock; picked cancellation enforces actual return acknowledgements without inventing another movement.
- Transfer dispatch/receipt conserves full quantity; no after-dispatch erase/cancel/reversal or partial destination receipt is invented.
- Counts use durable freshness and reservation floors, review/recount and reasons. Zero variance accepts the count without a zero movement.
- Preserve snapshots, currency lock and first-use/control provenance. Do not reset revisions, rewrite history or patch balances to make reconciliation pass.

Do not claim software observed physical handling it cannot verify. Unexpected returned/picked/received stock or damaged/partial arrival follows the documented workflow/incident scope; it is not permission to falsify a full action.

### 7.3 Every accepted action and uncertainty

Document 37's thirteen-action register includes nonphysical keyed actions as well as receipt/shipment/opening/transfer/count. Each consumer needs real state/effect/rollback/replay assertions. Non-keyed edits/settings/count review do not gain a fictitious accepted ledger by implication.

Use the exact workspace/action/key scope, frozen canonical intent, accepted-result ordering and bounded body/commit policy from document 31. Known accepted old-revision replay is not a new stale/plan action; current read authorization still applies. Conflicting key reuse is not a retry.

Treat response loss, client abort, timeout, process death and deployment interruption as uncertain when acceptance may have occurred. Driver cleanup and a timer do not prove rollback or cancel a commit.

| Observation | Required action |
| --- | --- |
| Matching accepted result is authoritative | Record acceptance once, refresh current views separately; never repeat the physical procedure because refresh failed |
| Original exact frozen payload/key is still available and permitted replay is deliberately chosen | Follow the same-intent coordinator under current security; no new key, revised quantities or reconstructed reason/allocation |
| Marker survives but full input is lost | Use current-authorized read-only result/source/history investigation; do not reconstruct the original command from today's form |
| Lookup sees no result, later auth/CSRF/plan/stale failure, or stock currently looks unchanged | Keep the original uncertain; these observations do not establish terminal no-effect |
| Non-keyed save/create response is lost | Inspect canonical current identity/state/revision/provenance under its contract; do not invent posting identity or blindly create again |
| Investigation remains inconclusive | Preserve unresolved disposition and use document 36's controlled investigation; no force-unlock/new-key/clear-marker shortcut |

The browser coordinator persists only its allowed minimal scoped marker before relevant dispatch; never full payload, price/count/contact, credentials or CSRF. Keep original intent frozen in memory where required, with no automatic paused/offline/reconnect mutation queue. Access-epoch checks prevent old responses/401 handlers/toasts from affecting a new private/demo context.


## 8. Access, plans, sample data and privacy

The backend derives private scope from the current configured owner's server session. Every read/write/aggregate/link/export is workspace-scoped. A guessed ID, client-supplied actor/workspace or plan label is not authority. Verify direct API misuse as well as hidden controls.

Use the single-owner, persisted-session, Argon2, exact Origin/CSRF, secure cookie/header/rate and invalidation rules in [12](../12_Authentication_Workspace_and_Profile_Spec.md)/[13](../13_Security_Privacy_and_Workspace_Isolation.md)/30/35. Do not replace them with a browser bearer token, production memory store, permissive CORS or status/plan snapshots used as current authority.

Apply [24](../24_Subscription_Plans_and_Simulated_Billing_Spec.md)'s server warehouse/transfer/export limits and downgrade blockers through genuine shared controls. Keep Starter base operations usable and valid history readable after downgrade. Simulated billing charges no money.

Use [25](../25_Public_Landing_Page_and_Read_Only_Demo_Spec.md)/[32](../32_Seed_Data_and_Demo_Dataset_Spec.md)'s fixed synthetic Pro sample:

- No sample owner login or private fallback; owner cookies cannot elevate demo.
- Public reads use finite redacted projections; recognized writes and public CSV are denied at the API.
- Explicit plan/apply/verify uses trusted target/provenance and the same stock invariants. Normal reruns preserve private credentials/edits and recognized accepted identity.
- Keep seed work unpublished until complete verification; do not add public seed/reset routes or startup/import/install side effects.
- Real private currency/timezone/credentials are explicit configuration, not copied from sample geography.
- Landing WebP slots are actual verified-sample captures, never mocks represented as running evidence.

Keep real passwords/hashes, session/cookie/CSRF, credential URIs, private bodies/contacts and private operation keys/digests out of Git, normal logs and published evidence. Fixed synthetic seed/test identities stay within their documented server fixture/manifest scope, not public projections. Restricted encrypted backup archives may legitimately contain private data/hash records only under document 36's custody; they are not publishable evidence.

Redact before serialization, including nested driver/config/child errors. Do not dump environment files, whole records, browser storage or tool errors into a handoff or chat to simplify diagnosis.


## 13. Deployment, recovery and destructive-action protocol

Use D35/D36's exact selected operator inputs/modes/target checks and actual implemented scripts. No bare/default-target command, ad hoc public admin route, hidden force flag or provider shell assumption substitutes for them.

Before the respective action establish authority, exact source/destination/environment/bindings, protected secrets, actual tool/runtime compatibility, network/cost/custody and owned target constraints. Qualification tasks then earn their results; do not demand a successful restore before its first rehearsal or mistake readiness for safe promotion.

Preserve these operational gates:

- Startup/install/import never implicitly migrates, provisions, seeds or resets.
- Explicit normal owner provisioning preserves an existing exact relationship/credential/private data; recovery is a separate scoped action.
- One open API process/authoritative business database is preserved under the D35 maintenance barrier. Local limiters/export permits are not distributed coordination.
- Actual CSV edge delivery must preserve the D23/D30 uncompressed complete byte/Content-Length contract; local success cannot waive it.
- Backup/restore uses trusted encrypted artifacts, real custody, quiesced writers and an owned clean isolated target, with full D36 reconciliation and fresh session/credential handling.
- An older coherent backup cannot settle later accepted/physical effects. Resolve tail/security before normal posting; no selective movement import, balance patch or new-key replay to guess the lost history.
- Destructive demo reset is separately authorized synthetic-only work, never normal seed rerun or private-data recovery. Preserve the private baseline and publication gates.

Test/setup and recovery target ownership are different from a convenient name prefix. Verify before cleanup as well as apply. Never run destructive test/reset/restore against private or deployed data by fallback.

External waits/resources and failed target qualification stay visible. Do not buy a tier/proxy/device service, change host architecture, weaken controls or keep a Free service awake with a ping loop to fit a schedule. Reconcile actual provider behavior/current official sources in the owning standards when needed.

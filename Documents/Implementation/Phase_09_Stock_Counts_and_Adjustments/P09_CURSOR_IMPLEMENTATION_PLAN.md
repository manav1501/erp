# Phase 09 Cursor implementation plan

> Project — Stockroom Inventory and Warehouse ERP
>
> Prepared — 2026-12-09, Asia/Calcutta
>
> Coverage — 30 existing tasks across two sprints
>
> Operating mode — Development first

## 1. Assignment and workflow

When assigned to implement Phase 09, deliver fixed-bin count capture, deliberate entry, saved variance review, explicit recount, unposted cancellation and one atomic fresh, floor-safe post. Keep signed physical adjustments, zero-variance completion, immutable history and recovery on the existing stock and accepted-operation owners. The [phase plan](00_Phase_Plan.md) owns scope and exits. [Sprint 01](P09-S01_Bin_Counts_Variance_Review_and_Stale_Balances.md) and [Sprint 02](P09-S02_Adjustment_Posting_Reservation_Guards_and_Audit.md) own task IDs, dependencies and AC/VERIFY. Use the [master plan](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [agent protocol](../AGENT_PROTOCOL.md), and [master execution prompt](../MASTER_EXECUTION_PROMPT.md) for authorized execution. Historical status and baseline estimates retain their original context. This file is planning material for a later Cursor assignment.

### Development-first mode

- Apply [AGENTS.md §3](../../../AGENTS.md) and the [Cursor development-first rule](../../../.cursor/rules/development-first.mdc). Implement compiled contracts, backend and React behavior with one active task. Fix introduced compile/type errors and continue independent dependency-ready development.
- Defer routine test suites, expanded matrices, evidence writing, AC/VERIFY closure, phase exits and D37/PROGRESS/HANDOFF reconciliation until explicitly enabled. Leave required unrun checks open. Unavailable browser, AT and host lanes leave qualification pending while feature code advances.
- Preserve required product and admission gates in §3. Build normal APIs and UI while holding live Post count dispatch until its actual source-specific safety procedure passes. Use actual producer code and owned action composition when the applicable procedure is authorized. Keep code delivery separate from earned action readiness.

### Future Git workflow

1. Refresh Git status, worktree and log. Start or resume `codex/p09-stock-counts-adjustments` on the agreed integration baseline with usable consumed P02–P04 capabilities. Preserve unrelated tracked and untracked work.
2. Stage changes for one finished code task or tightly coupled slice. Make a local Conventional Commit, for example `feat(P09-S02-T004): post floor-safe stock counts atomically`. Follow the [task-wise commits rule](../../../.cursor/rules/task-wise-commits.mdc). A code commit leaves deferred acceptance open.
3. When applicable Phase 09 requirements and owning records support completion for the authorized scope, inspect integration state, check out `main` and merge with a merge commit such as `git merge --no-ff codex/p09-stock-counts-adjustments -m "merge(P09): stock counts and adjustments"`. Report both tips. Retain the branch unless asked to delete it. Remote pushes, PRs and deployment require separate assignment.

## 2. Starting snapshot and source reuse

The final 2026-12-09 inspection in `D:\POC\ERP` found `codex/p03-catalog-contacts-locations` at `f5f95a2` and local `main` at `3e9c827`. Inventory read work was committed during authoring. Both P09 sprints exist. The inspected Counts module had the stock count model and the private Counts route was a placeholder. Refresh the checkout and verify actual compiled/routed producer capabilities before consuming them.

| Capability | Existing code and producer locators |
| --- | --- |
| Count, balance, reservation and immutable stock history | [Count model](../../../backend/src/modules/counts/models/stockCount.model.ts), [balance model](../../../backend/src/modules/inventory/models/stockBalance.model.ts), [reservation model](../../../backend/src/modules/inventory/models/reservation.model.ts), [movement model](../../../backend/src/modules/inventory/models/stockMovement.model.ts), [accepted operation model](../../../backend/src/modules/inventory/models/postingOperation.model.ts), [inventory reads](../../../backend/src/modules/inventory/inventoryReadService.ts) |
| Setup, real client/session and checked guards | [Model registry](../../../backend/src/infrastructure/database/registerModels.ts), [database setup](../../../backend/src/scripts/database/setupDatabase.ts), [Core runner](../../../backend/src/infrastructure/database/transactionRunner.ts), [checked primitives](../../../backend/src/infrastructure/database/checkedPrimitives.ts), [Phase 04 Cursor plan](../Phase_04_Inventory_Core_and_Stock_Integrity/P04_CURSOR_IMPLEMENTATION_PLAN.md). Inspect the actual P04-S02 stock, canonical first row, freshness, coordinator and recovery owners. |
| Current authority, scope and masters | [Workspace access](../../../backend/src/modules/workspaces/workspaceAccess.ts), [HTTP security](../../../backend/src/http/accessSecurity.ts), [API router](../../../backend/src/http/router.ts), [product service](../../../backend/src/modules/products/productService.ts), [warehouse service](../../../backend/src/modules/warehouses/warehouseService.ts), [location archive](../../../backend/src/modules/warehouses/locationArchive.ts). Verify real scope eligibility, monotonic unit use and open-source dependencies. |
| Compiled and scoped web patterns | [Contract exports](../../../packages/contracts/src/index.ts), [scalar codecs](../../../packages/contracts/src/common/scalars.ts), [app router](../../../frontend/src/app/router/AppRouter.tsx), [providers](../../../frontend/src/app/providers/AppProviders.tsx), [transport](../../../frontend/src/lib/api/accessApi.ts), [URL parser](../../../frontend/src/lib/query/readUrl.ts), [list hook](../../../frontend/src/lib/query/useReadList.ts), [selector](../../../frontend/src/components/forms/IdentitySelect.tsx), [dirty baseline](../../../frontend/src/components/forms/dirtyBaseline.ts), [review dialog](../../../frontend/src/components/ui/ReviewDialog.tsx), [outcome panel](../../../frontend/src/components/feedback/OperationOutcomePanel.tsx) |

Start with `P09-S01-T001`. Compare current source with [HANDOFF](../HANDOFF.md), [PROGRESS](../PROGRESS.md), [decisions](../DECISIONS_LOG.md), and [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md). The central hard predecessor is P04-S02. Verify actual P02 authority and P03 masters/location and archive interfaces. S02 consumes real S01 Reviewed sources. P05–P08 supply relevant normal stock or fulfillment contenders per assertion. Actual P06 commitments are required for the R4 floor and authorized blocker branches. Keep missing producer-specific assertions open while independent work proceeds.

## 3. Contracts, gates and routes

| Area | Owning specifications |
| --- | --- |
| Fixed counts, stock freshness, floors and canonical inventory | [D22 §§3–11](../../22_Stock_Counts_and_Adjustments_Spec.md), [D17](../../17_Inventory_Balances_Movements_and_Audit_Spec.md), [D19](../../19_Sales_Orders_and_Reservations_Spec.md) |
| Persistence, wire, control and accepted operations | [D29 §§7, 11–13, 15–16](../../29_Data_Model_Spec.md), [D30 §§2–6, 11, 13–15](../../30_API_Contract_Spec.md), [D31 §§4–8, 12, 14–16](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) |
| Current authority, plans, currency and master scope | [D12](../../12_Authentication_Workspace_and_Profile_Spec.md), [D13](../../13_Security_Privacy_and_Workspace_Isolation.md), [D14](../../14_Product_Catalog_Spec.md), [D16](../../16_Warehouses_and_Bins_Spec.md), [D24](../../24_Subscription_Plans_and_Simulated_Billing_Spec.md) |
| Client state, UI and routes | [D07](../../07_State_Management_Architecture.md), [D26](../../26_Design_Tokens.md), [D27](../../27_Shared_Component_Spec.md), [D28](../../28_Web_Routes_Screens_and_Form_Behavior.md) |
| Acceptance, data and later consumers | [D10](../../10_User_Journeys_and_Acceptance_Criteria.md), [D23](../../23_Dashboard_Reports_and_CSV_Export_Spec.md), [D32](../../32_Seed_Data_and_Demo_Dataset_Spec.md), [D34](../../34_Testing_Strategy_and_Test_Data.md), [D35](../../35_Deployment_and_Environment_Standards.md), [D36](../../36_Monitoring_Backup_and_Recovery.md), [D37](../../37_Requirements_Traceability_Matrix.md) |

- **Count capture and review.** Starter and Pro both admit eligible count actions. Capture one active bin within its warehouse and 1–100 distinct selected products. Use real same-client genuine controls, coherent server-owned H/R/revision snapshots and canonical balance identity. Capture can create a durable zero row but does not freeze stock. Preserve fixed scope and original capture through recount. Null is unentered. Review consumes saved complete entries and stores the new reviewed source revision with current generation. Control-only use, source revisions, selection metadata and business balance freshness are distinct.
- **Fresh whole post.** `count.post` uses original `Expected+{snapshotGeneration}` and saved review/entries/reason. Compare exact balance identity/revision/H/R, evaluate every floor, and require reason for any nonzero line even when the net variance is zero. Set H to the counted quantity and leave R unchanged. Advance stock and control revision on every accepted line, including all-zero completion. A legitimate change away and back, reserved-only change, release or overlapping zero post can stale an old review. Recount is a separate intentional action with physical re-entry and review.
- **Ownership and first accepted dispatch.** Use actual P04 accepted preflight, mandatory same-session recheck, abort of provisional controls on a hit and fresh authorized primary-majority reconfirmation. Gate `count.post` browser dispatch under SG-04 on real signed and zero source/API/lookup/marker/frozen intent/security/epoch/outcome behavior. Non-keyed capture/save/review/recount/cancel inspect current state after uncertain delivery. Before mutable procedures establish independent D34/D35 app/database/topology/run/worker/port/constraint and exact cleanup capability. Quiesce and reconcile unknown work before owned cleanup.
- **Corrections and history.** Posted results retain original/final snapshot and review facts. Corrections follow a new legitimate count. First accepted count post, including zero, establishes currency lock if absent and allowed firstUse. Capture/review/recount/cancel leave permanent currency lock and firstUse unchanged. As applicable, monotonic product unit-use and monetary-data guards still participate, including catalog money fields with zero price.

| API under `/api/v1` | Private web |
| --- | --- |
| `GET/POST /stock-counts`, `GET/PATCH /stock-counts/:id` | `/app/counts`, `/app/counts/new`, `/app/counts/:countId`, `/app/counts/:countId/edit` |
| `POST /stock-counts/:id/review`, `POST /stock-counts/:id/post` | `/app/counts/:countId/review` with saved review then explicit post |
| `POST /stock-counts/:id/recount`, `POST /stock-counts/:id/cancel` | Explicit whole-source review/dialogs from existing count screens |
| `GET /stock-counts/:id/blockers` | Current scoped floor context and paginated authorized order/allocation links on unposted sources |
| Existing `POST /operations/lookup`, `GET /operations/:operationId` | Current-authorized source-bound outcome/history through shared owners |

Use D30 strict shapes/methods, safe Problems, finite no-store responses and server-derived workspace. `count.post` alone requires `Idempotency-Key`. Lookup is protected and uses the exact action/key/source body without that header. Demo count collection/detail projections omit trusted mutation facts and owner cookies cannot enable recognized demo actions, blockers or private lookup.

## 4. Sprint P09-S01 — Capture, entries, review and explicit recount

Use the [S01 task blocks](P09-S01_Bin_Counts_Variance_Review_and_Stale_Balances.md) and their actual external dependencies. Deferred verification remains with the original gates and procedure owners.

### P09-S01-T001 — Establish count and stock-freshness readiness

**Depends on** inspection of actual P04-S02, P02/P03 and consumed producer capabilities.

Verify canonical zero materialization, business freshness versus control revision, firstUse/opening history, same-client ordinary controlled mutations, current access/CSRF/both-plan eligibility, master/archive/use controls, compiled contracts and actual installed definitions. Map real normal stock or commitment producers to their oracles, especially P06 for R4. Inspect owned target/cleanup and available browser resources for later authorized procedures. State the precise next task or missing consuming interface.

### P09-S01-T002 — Fixed count, snapshot and source contracts

**Depends on** T001.

Implement exact `CountCreate` and `CountPatch`. Scope is one reviewed warehouse/bin and 1–100 unique product selections. PATCH uses original `Expected` plus optional counted entries or nullable saved reason, with at least one editable field. Supplied entries carry every fixed line exactly once with `InQty` or null. Define finite `StockCount`, `CountRow`, balance snapshots, `ReviewStamp`, observed eligibility, floor query/blocker and Problem context, safe scalars and terminal null eligibility. Keep one canonical D29 model, index owner and exact exports. S01 actions are non-keyed protected writes on both plans.

### P09-S01-T003 — Coherent fixed capture and canonical zeros

**Depends on** T002.

Implement protected capture using current reviewed active scope/unit context, genuine user/workspace/master/product/balance controls and one sequential session. Set monotonic product unit use and direct dependencies. Ensure canonical balance tuples, creating guarded zero rows for true absence. Coherently capture trusted H/R/revision and real identity for every selected line. Store identical initial/current snapshots and capture time at generation 1, null counted/variance and Draft with null review/post/cancel. Commit source and row/dependency facts atomically, without stock quantity change, physical movement, firstUse or permanent posting lock. GET and failing reads perform no materialization.

### P09-S01-T004 — Saved entry and review invalidation

**Depends on** T002 and T003.

Require current unposted Draft/Reviewed and original revision for complete fixed entries when present, or reason-only edit. Validate nonnegative whole or null values, trim/NFC bounded plain reason or null, and compute exact variance from saved H. Preserve all scope/line/balance identities, snapshots, generation, H/R and lock/use context. A material reason/value change resets active Reviewed to Draft, clears review and advances source revision once. Fresh unchanged save retains existing material revision, time, review and state. Stale equality still conflicts. T006 earns real review→edit→review cases.

### P09-S01-T005 — Fixed scope, forms and bounded count reads

**Depends on** T003 and T004.

Implement count list/detail with literal reference q, lifecycle/warehouse/bin/product/created Day filters, created-at descending and stable ID tie-break, 25 default/100 max, full matching metadata and coherent scoped eligibility. Use exact terminal null eligibility and propagate failed required reads. Wire real new/edit/detail/list with deliberate fixed scope, returned server identities, blank/null versus explicit zero, exact units/variance and complete entry access. Preserve dirty physical observations on refetch. Explain wrong scope requires cancellation and a new capture. Use canonical source/list inspection for non-keyed response loss.

### P09-S01-T006 — Saved review and authorized floor preview

**Depends on** T004 and T005.

Implement explicit `Expected` review of a complete saved Draft. Under current authority/master/balance controls compare exact all-line snapshot ID/revision/H/R. Return `COUNT_STALE` without source or baseline change on mismatch. CAS Reviewed and stamp `reviewedRevision` with the new source revision and `generation` with current `snapshotGeneration`. Leave physical and permanent lock facts unchanged. Produce coherent eligibility and actual current reservation/order blockers. Inline CountContext shows unique blocking-order count, at most 25 order refs and truncation. Floor pages count matching active allocation rows with validated optional source `lineId` and reference order. Failed inputs/reads stay unavailable or safe errors. A fresh complete review may be nonpostable because of floor or absent reason. Wire complete saved review UI and the real material-edit/re-review/no-op behavior. Keep Post count gated for S02.

### P09-S01-T007 — Whole recount and unposted cancellation

**Depends on** T003–T006.

For Draft/Reviewed and original revision, explicit recount captures one coherent current baseline under genuine controls, preserving fixed IDs and initial snapshot/time. Advance source revision, capture time and generation, clear every counted value, variance and review, return Draft and allow retained reason for reconsideration. Keep H/R and stock freshness unchanged. Unposted cancel sets Cancelled with trusted provenance, preserves fixed facts and permitted historical review, leaves durable zero and permanent/use facts untouched and ends its dependencies. Preserve documented narrowly scoped archived-reference cleanup. Make destructive-to-entries recount and abandonment consequences explicit in the UI. Reconcile uncertain actions by canonical source/generation before another decision.

### P09-S01-T008 — Freshness, eligibility and zero-use qualification, deferred

**Depends on** T003, T004, T006, T007.

When authorized, prove normal reserved-only and H-away/back staleness, control-only unchanged freshness, fixed identity over multiple recounts and genuine master dependencies. Show cancelled never-used zero remains durable and may be used by lawful guarded opening only under all D31 predicates. Prove an overlapping open count or prior actual use blocks opening. Preserve monotonic unit and monetary-data/currency boundaries and leave completed zero proof to S02.

### P09-S01-T009 — First-row and source-control faults and races, deferred

**Depends on** T003, T004, T006, T007, T008.

When authorized, inject real after-write aborts across zero/source/control/unit/review/recount/cancel and compare complete independent before/after facts. Race capture/capture and capture versus actual intake on one absent tuple, with one canonical ID and a legal coherent original snapshot. Race review versus edit/stock and recount versus cancel/review at original revision. Use separate sessions and pre-fence barriers, both reachable orderings and D34 repeated overlaps. Preserve earlier accepted stock and scope facts.

### P09-S01-T010 — Non-keyed uncertainty and source/form lifetimes, deferred

**Depends on** T004, T005, T006, T007, T009.

When authorized, test actual response loss/outage/abort for every S01 action. For lost capture ID use current authorized list/source inspection without inferring a unique match or automatically repeating. Preserve input, original revision/generation, separate saved and reviewed outcomes, and safe recount inspection. Verify reload/close/access retirement and late callback isolation. S01 current-state inspection does not qualify `count.post` recovery.

### P09-S01-T011 — Both-plan scope, floor privacy and demo denial, deferred

**Depends on** T003, T004, T005, T006, T007, T008, T010.

When authorized, prove actual Starter and Pro ordinary actions, strict scope/security/verbs/parent relationships, source-bound floor paging and actual authorized order links. Verify fixed demo read projection only, omission of trusted eligibility/snapshot/operation fields, direct owner-cookie action and blocker denials, and retired private form/result isolation. Check documented legacy cleanup without inventing a normal archive-with-open-count positive.

### P09-S01-T012 — Current UI, bounded reads and independent snapshots, deferred

**Depends on** T005–T011.

When authorized, compare real fixed scope/identity/coherent H/R/variance/generation/review facts independently. Measure query/index/count/deadline and bounded floor totals. Use §6 current lanes for every source, capture, entry, intentionally blank/zero, review, floor, recount and cancel state with complete 100-line traversal and truthful uncertain save. Keep actual R and unavailable current qualification branches open.

### P09-S01-T013 — Real Reviewed source handoff, deferred

**Depends on** T008–T012.

When authorized, validate genuine complete saved Reviewed source, fixed identities/current snapshot, saved reason, review/source binding and current floor/eligibility. Handoff exact `Expected+snapshotGeneration` and current callback collaborators to S02, while assigning real signed/zero posting, current floors, recovery and conservation to its owners. Available source and types can support development before formal handoff proof is enabled.

### P09-S01-T014 — Sprint acceptance and resumable records, deferred

**Depends on** T013.

When authorized, reconcile actual S01 AC/VERIFY and phase/D37/PROGRESS/HANDOFF with sanitized facts, revision, blockers and exact next S02 task. Preserve real prior evidence and failures. Keep full Phase 09 and M4 separate from S01 completion.

## 5. Sprint P09-S02 — Atomic adjustments, reservation floors and history

Use the [S02 task blocks](P09-S02_Adjustment_Posting_Reservation_Guards_and_Audit.md) and real S01 source producers for data-backed work.

### P09-S02-T001 — Inspect Reviewed producer and posting platform

**Depends on** inspection of actual S01 source and consumed P04/P02/P03 capabilities.

Verify intact normal Reviewed source, fixed initial/current snapshot IDs/H/R/revision, saved counted/reason, review binding and real floor context. Inspect P04 intent digest/accepted coordinator/canonical effects, actual caller sessions and installed definitions. Map actual R4 orders, away-back, first intake/opening and stock contenders to each procedure. Confirm owned target/workload and cleanup before mutation qualification. Identify exact missing producers without blocking independently ready code.

### P09-S02-T002 — Exact keyed input, effect and result contracts

**Depends on** T001.

Implement strict `Expected+{snapshotGeneration:Rev}`, `count.post` and source type `stockCount`, exact positive revision and checked quantity/Delta conversions, and duplicate decoded JSON-member rejection. Saved entries/reason/location/snapshots remain server-owned. Require final generation and reviewed source binding with Posted revision=reviewedRevision+1. Map finite `AcceptedOperation`, lookup/history and CountContext. Verify actual installed action-key/source-action and movement source-effect uniqueness, canonical balance tuple and count reference definitions. Preserve ordered effect IDs and exact null/empty fields.

### P09-S02-T003 — Shared command and protected source lookup

**Depends on** T002.

Bind exact normalized original source/action/body/key to V1 intent and preallocate stable operation/movement identities across permitted retries. Apply current auth/CSRF/origin, source binding and shared accepted ordering from §3. Call T004 through one coordinator and transaction owner. Wire exact current protected POST lookup and GET history, with scoped recorded result and bounded unresolved outcome on missing evidence. Keep the key out of URLs and real form dispatch gated until the consumer qualifies.

### P09-S02-T004 — Complete atomic whole-count post

**Depends on** T003.

For new work acquire genuine ordered user/workspace/currency/master and balance controls. Require current fixed active scope, Reviewed, original revision/generation, exact initial/current saved identities, complete saved entries and `ReviewStamp` matching generation and current source revision. Require saved reason for any nonzero variance. Re-read all balance revisions/H/R and active reservation context. Reject the entire body on stale, floor, invalid master or integrity failure. Update each fixed balance once in stable tuple order with full baseline CAS. Set H=counted, preserve R, advance stock revision and `controlRevision` even at zero variance, and set allowed `firstUse` only if null. Final source CAS sets Posted/stamp/revision and retains full review and captured facts. Insert one signed `countAdjustment` movement per nonzero line with source type `stockCount`, `sourceLineId=contributionId=count line`, adjustment leg, balance/snapshots, saved reason and null counterpart. Complete first permanent currency lock if absent and insert accepted evidence last. Preserve ordered nonzero movement IDs, empty reservation IDs and unrelated nulls. All-zero stores `movementIds:[]` and genuine changed freshness/provenance. Return recorded acceptance after majority commit.

### P09-S02-T005 — Posted history, terminal guards and durable use

**Depends on** T004.

Integrate immutable original/final capture, counted/variance/reason/review/post history with recorded labels and accepted/movement links. Display explicit zero completion without a movement. Enforce terminal boundaries and make corrections a fresh normal count. Update actual parent archive dependencies with terminal rules while preserving unrelated stock/commitment/child blockers. Retain used zero and firstUse with monotonic currency/unit provenance. New opening rejects completed/prior use on the same zero tuple, while exact original opening replay does not replenish. Keep cancelled never-used capture subject to exact D31 guards.

### P09-S02-T006 — Exact pre-dispatch marker and recovery interface

**Depends on** T003 and T004.

Reuse P04 route-lived coordinator. Freeze original normalized `Expected+snapshotGeneration`, source/key/epoch in authorized memory. Before any new `count.post`, including zero, persist only the exact closed minimal `stockroom.operations.v1` marker with version, principal/workspace, action, source, key, submittedAt and nullable operationId. Enforce 20 unresolved per tab and 2 KiB UTF-8 each. Handle corrupt/full/unavailable storage by gating new sends and keeping authorized reads available. Apply bounded lookups at 1/2/4/8 seconds respecting `Retry-After` and stop conditions. Explicit replay needs original surviving memory and current authority. Guard cache/toast/navigation and marker visibility by scope. Preserve unknown through close and later denial or absence.

### P09-S02-T007 — Actual Post count review and outcomes

**Depends on** T004, T005, T006.

Show full fixed scope, capture times, expected physical H, reserved context, deliberate counted/variance, saved reason, generation/review and current eligibility. Require deliberate save/re-review after material edits. Integrate actual blocked floor pages/order links, stale versus floor explanations, and deliberate recount/re-entry. Freeze exact keyed review and use `retry:false`, `networkMode:always`, known-offline/local duplicate guard and no queue. Promote only after normal signed/zero source/API/lookup/storage/epoch/replay/outcome safety. Record acceptance before invalidating actual scope/count/stock/freshness/movement/floor/archive/report/currency contexts. Separate accepted refresh failure, unknown, explicit no-movement finish and safe Close/Escape.

### P09-S02-T008 — Original-key and source/effect uniqueness, deferred

**Depends on** T004, T005, T007.

When authorized, prove normal signed/mixed/zero replay after source progression/restart, same-key overlap with mandatory recheck and changed source/revision/generation conflict. Verify exact old original result, fresh-key protected `ALREADY_POSTED` even for zero, and installed named uniqueness. After definite conditional/duplicate failure reconcile current evidence through shared owner. Incoherent duplicate effect remains investigation, with no skipped line or synonym key.

### P09-S02-T009 — Freshness, floors and real concurrent writers, deferred

**Depends on** T004, T005, T008.

When authorized, prebuild actual R4 with normal sales reservations. Show counted3/0 full rejection and safe paged blockers. Release normally and prove the old review is stale even when the floor passes. Race overlapping zero/zero, zero/nonzero and nonzero posts and post versus saved edit/review/recount/cancel and available normal stock writers. Use original revisions, real control ordering, separate sessions, both legal orderings and ten critical fresh pre-fence overlaps. Keep precise later normal source combinations under their owners.

### P09-S02-T010 — Driver bounds and uncertain recovery, deferred

**Depends on** T006–T009.

When authorized, measure exact shared 8-second body budget, at most three body attempts, 15-second response/20-second client, at most three same-transaction commit calls with 2-second server limit and at least 2.5 seconds left to schedule. Observe actual driver transport, retry and settlement. Contrast definite-abort retry with same-transaction commit-only or lookup after possible commit. Suppress real signed and zero accepted replies. Exercise actual marker/storage, lookup timing, body loss, scope retirement and no blind repost/recount. Own late work through settlement before cleanup.

### P09-S02-T011 — Complete write-boundary rollback, deferred

**Depends on** T004, T005, T009, T010.

When authorized, use actual signed, mixed later-line, unreserved-to-zero and legal first all-zero cases. Fault after each applicable genuine control/balance/freshness/firstUse/source/movement/currency/accepted write and before commit. Compare all independent before/after facts including tentative controls. Include all-zero's real commits without a movement and mixed net zero's separate signed contributions. Distinguish required artifact failure and optional post-commit diagnostic failure. Handle actual ambiguity in T010.

### P09-S02-T012 — Both-plan posting, floor/result scope and demo proof, deferred

**Depends on** T005, T007, T008, T010, T011.

When authorized, prove actual eligible Starter and Pro, current private session/origin/CSRF and exact source/parent/line/balance/order/operation binding. Verify authorized floor pages and current access before historical replay/result disclosure. Test safe demo projection and direct denial of writes/blockers/private lookup with owner cookie. Guard late private result/cache/toast/navigation/marker access. Retain actual host/public sample scope separately.

### P09-S02-T013 — Independent stock, floor and physical-history oracles, deferred

**Depends on** T005, T008, T009, T010, T011, T012.

When authorized, use §6 expected values and independent coherent signed-movement, active-reservation, snapshot/review/source/operation facts. Prove valid new correction and retained used-zero identity with exact original versus fresh opening behavior. Where actual no-opening P05/P06/P07 prefix exists, run PO100/receive60/reserve-pick-ship30/close40/count29 and expect H29/R0/A29, outstanding0 and exactly +60/-30/-1. Keep this integrated branch open if producer unavailable, with P12 ownership for remaining whole-system procedure. Preserve other current required count/floor proofs.

### P09-S02-T014 — Current UI, read coherence and workload, deferred

**Depends on** T007, T009, T010, T011, T012, T013.

When authorized, verify exact `CountQuery`, scoped `FloorQuery`, terminal `STATE_CONFLICT` for blockers and null terminal eligibility. Measure query/index/timing, encoded size and cleanup with representative workload and separate max-line observations. Posting during an internal read must not mix generations or rows/totals/context. Apply workspace timezone inclusive-start/exclusive-end conversion. Qualify §6 current normal signed/zero/mixed/floor/recount/correction/recovery UI and assistive lanes.

### P09-S02-T015 — Validate phase exits and downstream interfaces, deferred

**Depends on** T008–T014.

When authorized, assess actual both-sprint gates, `P09-V01`–`P09-V22`, all current required evidence and exact remaining limitations. Hand P10 canonical count/history/freshness/floor/physical adjustment facts together with its P05/P07/P08 hard inputs. Hand P11 normal count/accepted identity and finite projection interfaces, P12 full-system/producer-limited branches and P13 tracked late-work and operational reconciliation scope. Preserve actual milestones and later requirements.

### P09-S02-T016 — Reconcile evidence, traceability and resumable handoff, deferred

**Depends on** T015.

When authorized, reconcile `P09-EXIT-001`–`P09-EXIT-022`, actual AC/VERIFY, revision/context and safe D37 evidence. Keep prior failures and unresolved outcomes. Update existing status/decisions/blockers/HANDOFF with precise current and next receiving capability. Full M4 also depends on applicable P08/P10 outcomes. Later full report/sample/system/native-host/restore and release stay with their owners.

## 6. Build checks and retained qualification

- Confirm actual Node/pnpm, lockfile and scripts in [root package.json](../../../package.json). Build shared contracts before consumers. Use `pnpm run typecheck` and `pnpm run build` for affected API/web integration, with scoped compile checks during development. Inspect mounted routes/runtime exports and task diffs before committing.
- Keep S01-T008–T014 and S02-T008–T016, plus exact mixed-task qualification and live posting gates, open until explicitly enabled and run. Use actual normal fixtures and relevant scoped format/lint, unit/component/API/real replica and Playwright checks. For independent assertions, H=sum signed physical effects, R=sum matching active reservations and A=H-R. Starting H10/R4, count9 yields H9/R4/A5 and -1, count3 or 0 rejects all, and count10 preserves H10/R4/A6 with new freshness and no movement. Separately assert unreserved10→0 produces -10, initial canonical0→5 produces +5, initial0→0 sets use/lock/freshness without a movement, and mixed -1/+1 needs reason and both movements. Original accepted replay adds no effect or revision.
- Cover stable Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit. Use applicable 320×800, 390×844, 768×1024, 1024×768 and 1440×900, with each changed screen at least 390 and 1440. Label touch emulation. Include actual keyboard and NVDA/Edge, contrast, 200% text and zoom, 320 CSS-pixel reflow, spacing, forced colors and reduced motion. Record missing current lanes `NOT RUN`. When enabled, bind actual evidence via [D37 §14](../../37_Requirements_Traceability_Matrix.md) and the [evidence guide](../Evidence/README.md).

Stop at the Phase 09 boundary. Final reports/CSV, full sample/publication, later integrated and deployed recovery work remain with their assigned phases.

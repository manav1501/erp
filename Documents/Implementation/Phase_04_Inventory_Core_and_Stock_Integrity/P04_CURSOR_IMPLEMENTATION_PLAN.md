# Phase 04 Cursor implementation plan

**Current execution contract (DEC-023):** This guide is implementation scope only. P00–P13 DONE means complete buildable implementation and brief progress/handoff updates; continue without asking to run deferred checks. All test authoring/execution, evidence, accessibility/AT qualification and formal reconciliation in the older guide below are routed to [P14](../Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md) through the [migration index](../Phase_14_Verification_Testing_and_Reconciliation/MIGRATION_INDEX.md). Source task records/protocol own current completion rules. Preserve required production behavior.

> Project — Stockroom Inventory and Warehouse ERP
>
> Prepared — 2026-12-08, Asia/Calcutta
>
> Coverage — 28 existing tasks across two sprints
>
> Operating mode — Development first


**Current resume authority (2026-12-09):** read [HANDOFF](../HANDOFF.md), [PROGRESS](../PROGRESS.md) and the canonical task state before acting. Historical branch/HEAD/task-start instructions in this prompt are superseded by those records. P01/P02 source exists with qualification open; P03 already has partial catalog/contact/location API/UI code on the existing P03 branch. Do not restart P02 or scaffold P03 from an old checkpoint. This prompt owns no task status, verification pass or automatic phase merge.

## 1. Assignment and workflow

When assigned to implement this plan, build the canonical inventory core, auditable internal opening, durable accepted operations, current stock and movement reads, and shared posting recovery. The [phase plan](00_Phase_Plan.md) owns scope and exits. [Sprint 01](P04-S01_Balances_Movements_and_Opening_Stock.md) and [Sprint 02](P04-S02_Atomic_Posting_Idempotency_and_Concurrency.md) own the task dependencies, acceptance assertions, and checkboxes. The [master plan](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [agent protocol](../AGENT_PROTOCOL.md), and [master execution prompt](../MASTER_EXECUTION_PROMPT.md) describe the execution workflow. Historical authoring snapshots in those files describe their original context. This handoff authorizes no execution on its own.

### Development-first mode

- Follow [AGENTS.md §3](../../../AGENTS.md) and the [Cursor development-first rule](../../../.cursor/rules/development-first.mdc). Implement across `packages/contracts`, `backend`, and `frontend`, keep one active task, and fix compile/type failures before moving to the next ready code task.
- Defer routine test suites, expanded verification matrices, evidence writing, AC/VERIFY closure, D37 bindings, and phase/PROGRESS/HANDOFF reconciliation until explicitly re-enabled. Missing browser, AT, or host lanes leave qualification open while code work proceeds.
- Preserve the runtime gates in §3. Keep the first physical execution and dependent use of a qualified opening fixture pending when their required procedure is deferred. Develop the read, kernel, lookup, and client code that can be built independently. Resume gated assertions in owner order when qualification is authorized. Leave every unearned acceptance open.
- Use the owning contract or decision record to resolve discrepancies. Ask only when a material choice remains unresolved. Carry forward independently ready work while a gated operation is waiting.

### Future implementation commits and merge

1. Refresh branch, worktree, log, and status. Start or resume `codex/p04-inventory-core` from the agreed integration baseline containing the required P01/P02/P03 capabilities. Preserve unrelated tracked edits and untracked files.
2. Stage only the task's changes. Make a local Conventional Commit for each finished code task, or a single commit for a tightly coupled sprint slice, for example `feat(P04-S01-T007): add guarded inventory intake`. Leave deferred checks open in the owning records. Follow the [task-wise commits rule](../../../.cursor/rules/task-wise-commits.mdc).
3. When the applicable Phase 04 requirements and owning records support completion, inspect the integration state, check out `main`, and merge with a merge commit such as `git merge --no-ff codex/p04-inventory-core -m "merge(P04): inventory core and stock integrity"`. Report both tips. Keep the phase branch while completion is pending. Preserve it after merge unless the user requests deletion. Remote pushes, PRs, and deployments require separate assignment.

## 2. Starting snapshot and source reuse

The final 2026-12-08 inspection in `D:\POC\ERP` found `main` at `3e9c827` (`merge(P01-P02): foundation and authentication shell`), `codex/p02-auth-shell` at `1e06bdb`, and `codex/p03-catalog-contacts-locations` at `9d3a9d2`. The checkout changed during authoring and has pre-existing untracked Phase 03 source and other files. Both P04 sprint files exist. The inspected inventory module contains models and shared snapshots; the Core transaction runner, Phase 02 controls, and shared UI infrastructure exist. Inventory and Movements still appear as unavailable pages. Refresh this snapshot when starting and confirm working Phase 03 product and location producers before selecting a Phase 04 implementation baseline.

| Capability | Existing source to inspect and extend |
| --- | --- |
| Business-client/session ownership, checked BSON operations, and Core transactions | [Client](../../../backend/src/infrastructure/database/client.ts), [checked primitives](../../../backend/src/infrastructure/database/checkedPrimitives.ts), [Core runner](../../../backend/src/infrastructure/database/transactionRunner.ts) |
| Installed definitions and independently owned target | [Model registry](../../../backend/src/infrastructure/database/registerModels.ts), [setup tool](../../../backend/src/scripts/database/setupDatabase.ts), [target safeguards](../../../backend/src/infrastructure/database/target.ts) |
| Canonical inventory persistence and exact scalars | [Balance](../../../backend/src/modules/inventory/models/stockBalance.model.ts), [reservation](../../../backend/src/modules/inventory/models/reservation.model.ts), [movement](../../../backend/src/modules/inventory/models/stockMovement.model.ts), [posting operation](../../../backend/src/modules/inventory/models/postingOperation.model.ts), [contracts exports](../../../packages/contracts/src/index.ts), [scalars](../../../packages/contracts/src/common/scalars.ts) |
| Current access, workspace/currency/plan controls, and HTTP composition | [Access security](../../../backend/src/http/accessSecurity.ts), [workspace access](../../../backend/src/modules/workspaces/workspaceAccess.ts), [billing policy](../../../backend/src/modules/billing/billingPolicy.ts), [API router](../../../backend/src/http/router.ts), [response boundary](../../../backend/src/http/apiResponse.ts) |
| P03-dependent reads and mutation controls | Inspect actual P03 product eligibility, grouped unit use, warehouse/bin parent and eligibility, and narrow scoped stock/history reads. Start from the [product model](../../../backend/src/modules/products/models/product.model.ts), [warehouse model](../../../backend/src/modules/warehouses/models/warehouse.model.ts), and [bin model](../../../backend/src/modules/warehouses/models/bin.model.ts) when tracing their owners. |
| Private web, typed transport, tables, and route-lived feedback | [Router](../../../frontend/src/app/router/AppRouter.tsx), [providers](../../../frontend/src/app/providers/AppProviders.tsx), [transport](../../../frontend/src/lib/api/accessApi.ts), [list hook](../../../frontend/src/lib/query/useReadList.ts), [URL parser](../../../frontend/src/lib/query/readUrl.ts), [server table](../../../frontend/src/components/tables/ServerTable.tsx), [settings operation lifecycle](../../../frontend/src/app/providers/SettingsOperations.tsx), [outcome panel](../../../frontend/src/components/feedback/OperationOutcomePanel.tsx) |

Begin at `P04-S01-T001`. Check the source, actual caller interfaces, locked versions, resolved business client and installed definitions the selected task uses. Review [HANDOFF](../HANDOFF.md), [PROGRESS](../PROGRESS.md), [decisions](../DECISIONS_LOG.md), and [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md) as context. If a Phase 01–03 prerequisite is missing, identify its owning task and the dependent P04 behavior. Continue independent P04 work and keep that consumer gated until its real prerequisite exists.

## 3. Contracts and execution gates

| Area | Owning references |
| --- | --- |
| Requirements, acceptance, and boundaries | [D02](../../02_Features_and_Requirements.md), [D10](../../10_User_Journeys_and_Acceptance_Criteria.md), [D11](../../11_POC_Scope_and_Future_Roadmap.md), [D37](../../37_Requirements_Traceability_Matrix.md) |
| Stock semantics, opening, movements, and reporting context | [D17](../../17_Inventory_Balances_Movements_and_Audit_Spec.md), [D23](../../23_Dashboard_Reports_and_CSV_Export_Spec.md), [D32](../../32_Seed_Data_and_Demo_Dataset_Spec.md) |
| Exact BSON, indexes, wire DTOs, intent, and transactions | [D29 §§2–4, 7, 12–13, 15–18](../../29_Data_Model_Spec.md), [D30 §§2–6, 12–15](../../30_API_Contract_Spec.md), [D31 §§4–8, 13–18](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) |
| Current authority, currency, plan, product, and location | [D12](../../12_Authentication_Workspace_and_Profile_Spec.md), [D13](../../13_Security_Privacy_and_Workspace_Isolation.md), [D14](../../14_Product_Catalog_Spec.md), [D16](../../16_Warehouses_and_Bins_Spec.md), [D24](../../24_Subscription_Plans_and_Simulated_Billing_Spec.md) |
| Source lifecycle and later action adapters | [D18](../../18_Purchase_Orders_and_Partial_Receiving_Spec.md), [D19](../../19_Sales_Orders_and_Reservations_Spec.md), [D20](../../20_Picking_and_Shipment_Confirmation_Spec.md), [D21](../../21_Inter_Warehouse_Transfers_Spec.md), [D22](../../22_Stock_Counts_and_Adjustments_Spec.md) |
| Query lifetimes, interface, and exact routes | [D07](../../07_State_Management_Architecture.md), [D26](../../26_Design_Tokens.md), [D27](../../27_Shared_Component_Spec.md), [D28](../../28_Web_Routes_Screens_and_Form_Behavior.md) |
| Local target safety, qualification, and unresolved operations | [D34](../../34_Testing_Strategy_and_Test_Data.md), [D35](../../35_Deployment_and_Environment_Standards.md), [D36](../../36_Monitoring_Backup_and_Recovery.md) |

### Gates that stay in force

- **First physical opening.** SG-04 requires the complete S01 identity, runner, coordinator, guards, and effect code with the applicable pre-dispatch readiness before the first real `opening.post`. T008 is the first legitimate acceptance procedure. T009 qualifies that producer before its stock can be used as an auditable fixture in T010–T013 or S02. T008 and T009 earn their own results. Use the same implementation across both sprints.
- **Owned data actions.** Before any write, fault procedure, or cleanup, confirm independent D34/D35 target identity, run/app/worker/database/topology/port bindings, installed constraints, and the exact allowed action. Use a verified isolated synthetic target. Retain and reconcile ambiguous outcomes before quiesced cleanup. The planning handoff does not select or provision an environment.
- **First browser `K` action.** The receiving normal source task must integrate its real API/action and accepted-result path with the exact marker, frozen review, access epochs, lookup, and replay before enabling dispatch. Phase 04 builds shared facilities and private read integration. Keep opening internal and public sample data behind P11.

## 4. Sprint P04-S01 — Balances, movements, and opening stock

Use the [S01 task blocks](P04-S01_Balances_Movements_and_Opening_Stock.md) for exact steps and assertions. The dependency lines retain the owning task references even when a task's verification portion is deferred.

### P04-S01-T001 — Inspect actual prerequisites

**Depends on** consumed P01/P02 capabilities and P03 product and location producers.

Inspect compiled contracts, installed constraints, checked persistence, same-client session/runner, current access and workspace controls, and the P02 query/UI interfaces. Trace P03 product select/review/unit-use and warehouse/bin eligibility, current parent relation, and source read ports. Identify the exact owned test target safeguards and the guarded plan service needed for any future Pro fixture. Separate implementation prerequisites from qualification and from later source services. Produce an actionable readiness assessment for T002 without changing producer records during ordinary coding.

### P04-S01-T002 — Inventory schemas, arithmetic, and persistence

**Depends on** T001.

Align existing D29 models/validators and D30 DTO decoders. Use checked BSON Long/bigint for Qty, Minor, Delta, revisions, controls, and aggregates with the specified string/number boundaries. Persist one balance per workspace/product/bin with validated warehouse, `0 <= R <= H`, durable identity, separate freshness and control values, nullable `firstUse`, and derived `available`. Represent immutable nonzero movements with typed source, line, leg, contribution, recorded snapshots, actor, timestamp, and reason. Map accepted-only evidence, typed opening source, and bounded result. Verify definitions for `uq_balances_tuple`, `uq_operations_action_key`, `uq_operations_single_source_action`, `uq_movements_source_effect`, and reservation uniqueness in the existing setup owner. Receipt multiplicity and opening self-source follow their exact exceptions.

### P04-S01-T003 — Canonical V1 intent and frozen opening descriptors

**Depends on** T002.

Validate a closed opening intent with reason, 1–100 ordered positive lines, distinct product/bin tuples, stable unique line IDs, and reviewed product/warehouse/bin identities and revisions. Allocate prospective operation/self-source and generated effect identities ahead of the first body. Key identity uses workspace/action/lowercase UUIDv4 key. Semantic intent includes source and reviewed data, using D31 code-point key ordering, ECMAScript string escaping, preserved array order/nulls, and exact UTF-8 bytes. Exclude transport, credentials, key, actor, generated effect IDs, acceptance time, and mutable live joins from the digest as specified. Detect duplicate decoded JSON member names at ingress with D30's syntax-versus-shape status and safe details. Omit zero contributions at the trusted manifest level. Explicit empty/zero opening input fails validation.

### P04-S01-T004 — Complete the bounded Core runner before opening

**Depends on** T001–T003.

Extend the existing same-client Core runner using primary/snapshot reads and majority journaled commit. Use one monotonic 15-second response budget, at most three body attempts in the shared first eight seconds, and at most three commit calls on one transaction, scheduled with at least 2.5 seconds left and server commit limit of two seconds. Apply D31 jitter and backoff. Retry a whole body only on applicable definite abort, with the original input and fresh authorized controls. After possible commit dispatch, use same-session commit retry or authoritative evidence; keep unresolved outcomes unknown. Own late commands, cursors, and sessions through settlement. Check actual selection, pool and transport settings and preserve the boundary between pre-dispatch readiness and earned first-opening proof.

### P04-S01-T005 — Accepted evidence, replay order, and coordinator

**Depends on** T002–T004.

Build current-authorized primary-majority preflight by exact workspace/action/key and compare source/version/digest. Within a fresh body, acquire the required genuine current context/workspace controls and repeat the evidence read on the same session before new-admission checks. When it finds existing evidence, abort provisional work and reconfirm through a fresh current-authorized primary-majority read before returning recorded acceptance. Give trusted opening a typed prospective self-source adapter. Keep all required business/effect/use/lock facts and the bounded accepted result in one transaction, inserting accepted evidence last. Translate named uniqueness or zero-match failures after whole abort and safe reconciliation. Preserve known acceptance through late encoding or delivery failure.

### P04-S01-T006 — Opening authority, master controls, and virginity

**Depends on** T002–T005.

Require trusted operator/seed context bound to the selected target. Acquire real workspace/currency and sorted product/warehouse/bin controls using the caller's same session/deadline. Reload active in-scope masters, validated parents, and original reviewed revisions. A virgin tuple requires zero H/R, null `firstUse`, and eligible accepted-history, count, commitment, and open dependency predicates. Use canonical query owners. Group product unit-use updates so one first material lock can preserve every line's reviewed product snapshot. Apply use and first currency lock only inside complete acceptance. Any settings race fixture must honor existing currency-bearing fields, including zero default prices.

### P04-S01-T007 — Guarded first row, intake, and opening effects

**Depends on** T002, T004, T006.

After control acquisition, insert a complete absent `0/0` row with initial revisions and null use under tuple uniqueness. An insert conflict aborts the attempt and reconciles through a fresh bounded read. Use an exact tuple/H/R/revision/control CAS, Long values, checked active commitment sums, positive non-overflowing intake, and exactly one matched and modified row. Build real balance-linked opening lines, reviewed recorded labels, one immutable positive contribution per line, and exact self-operation/line linkage. Freeze stable result order, winning actor/time and bounds. First use and effects commit through T008.

### P04-S01-T008 — Trusted positive opening through the shared coordinator

**Depends on** T003–T007 and SG-04 readiness for the first physical execution.

Compose internal `postOpeningStock` from strict frozen inputs, preflight/recheck, virginity controls, checked rows, reviewed snapshots, product use, allowed per-balance firstUse, first currency lock, one movement per line, and typed `OpeningSource`. Persist the accepted operation last in the one majority transaction. Opening source status/revision are null and result IDs use original order. Return known acceptance, definite current-attempt rejection, or unknown with original-identity reconciliation. A zero-only manifest produces no call or lock. Deliver the service in development-first mode and run the first real posting only with its required readiness and authorized procedure. Expose historical evidence through T010.

### P04-S01-T009 — Real opening qualification, deferred

**Depends on** T008.

When authorized, prove rollback after each real write class, unchanged exact replay after metadata changes, same-key conflicts, first-row/virgin contention, preflight visibility gaps, fresh majority reconfirmation, lost trusted-caller result/restart, and real commit ambiguity and late settlement. Exercise actual product/location/currency contention using legal fixtures. Use independent oracles and separate sessions with pre-fence barriers, both orderings, and the scoped D34 repetition requirements. This task gates broad use of opening-produced stock as a fixture. Keep the gate open while the qualification is deferred.

### P04-S01-T010 — Own-opening history and read-only reconciliation

**Depends on** T005, T008, T009. T009 gates use of real opening fixtures for qualification.

Implement current-authorized `GET /api/v1/operations/:operationId` with D30 `OperationHistory`, recorded accepted summary and typed own opening lines. Use safe scoped `404 RESULT_NOT_FOUND` and bounded coherent primary reads. Provide trusted read-only original-identity reconciliation through T005. Compare movement sums and active matching reservations to H/R, and inspect source/line/result/firstUse/unit/currency relations, orphan facts and zero distinctions under a coherent observation. Use the reconciliation result for diagnosis. Keep keys, digest, raw body, and after-balances out of the DTO.

### P04-S01-T011 — Inventory and movement APIs

**Depends on** T002, T003, T008, T009. T009 gates opening-populated conformance assertions.

Reuse the P03 scoped reads in one canonical owner for `GET /api/v1/inventory`, `GET /api/v1/movements`, and `GET /api/v1/movements/:id`. Validate filters, parent context, dates, allowed sorts and pagination. Use a bounded five-second primary observation for rows, full matching counts, and complete matching totals for each visible product/unit group. Generate `warehouseZero` or `binZero` only from complete successful active reads, honor durable zero identities, and flag archived nonzero anomalies. Compute warehouse-wide inclusive low-stock before bin narrowing. Query actual purchasing and transfer sources for separate, nonadditive warehouse context. Read outages remain unavailable. Movement rows use immutable affected/paired locations, source, reason, actor, signed quantity, and workspace date semantics. Apply strict DTO encoding and D30 method/no-store behavior.

### P04-S01-T012 — Inventory and movement pages

**Depends on** T010 and T011.

Wire `/app/inventory`, `/app/movements`, and `/app/movements/:movementId` into the private shell. Reuse D28 URL/query patterns, 300 ms IME-safe search, strict filter and parent validation, and 25 default/100 maximum page size. Display H/R/A with units, visible-group full-match totals, and separate warehouse incoming/transit. Render setup, durable and derived zero, no matches, offline/error, and stale/refetch states distinctly. Show recorded movement labels and authorized source links, with separate current metadata. Read opening history through the existing detail interaction using T010. Scope queries and late callbacks to current access epochs and keep accepted history visible through current-read refresh failure.

### P04-S01-T013 — Current sprint qualification, deferred

**Depends on** T001–T012.

When authorized, use current installed definitions, real owned fixtures and exact VERIFY rows to qualify canonical input, scope and private/demo boundaries, opening races/faults, stock/history reconciliation and the actual composed read APIs and browser routes. Check 25+1 pagination, full matches and groups, dates, thresholds, errors, no read effects, cross-scope canaries and resource budgets. Include the qualified target and browser/AT layers described in §6.

### P04-S01-T014 — Sprint record reconciliation and S02 handoff, deferred

**Depends on** T001–T013.

When authorized, reconcile actual acceptance, phase and D37 associations and record the safe S01 runner, opening/coordinator and read interfaces, exact fixture oracles, limitations, and next action in the existing records. Keep S02 generic primitives, lookup and browser recovery pending under their original owners. S02 implementation can inspect and extend available code while formal handoff waits. Real fixture consumption needs its earned qualification.

## 5. Sprint P04-S02 — Atomic posting, idempotency, and concurrency

Use the [S02 task blocks](P04-S02_Atomic_Posting_Idempotency_and_Concurrency.md). Extend the S01 code in place.

### P04-S02-T001 — Inspect the S01 mechanism and receiving context

**Depends on** S01 T004/T005/T007/T009/T010/T013/T014 and actual current P01/P02/P03 collaborators for the work selected.

Inspect the established runner, opening/evidence/read implementation, current target/constraint prerequisites, and remaining S01 results. Recheck session/security, QueryClient and transport interfaces, and available authoritative source-read ports. Identify coherent nonstock source contexts for defined lookup tests. Keep fixture-dependent procedures pending when S01 qualification or its actual handoff remains open. Use code inspection to identify independent S02 work.

### P04-S02-T002 — Exact action, intent, result, and source adapter types

**Depends on** T001.

Complete the closed D29 action set `opening.post`, `purchase.issue`, `purchase.cancel`, `purchase.close`, `purchase.receive`, `sales.confirm`, `sales.pick`, `sales.cancel`, `sales.ship`, `transfer.dispatch`, `transfer.receive`, `transfer.cancel`, and `count.post`. `PublicAction` contains the twelve private HTTP action kinds, excluding opening. Bind each action to its exact D30 body/source/result, with ordered allocations/placements/acknowledgments, review and reason fields, exact nulls and V1 compatibility. Define typed source-side read/admission/final CAS/effect/audit/result interfaces with nonoptional trusted workspace, actor, session and deadline. Draft CRUD, count capture/entry/review/recount/cancel, metadata/settings/billing writes, reads and CSV retain their own non-keyed contracts.

### P04-S02-T003 — Guarded quantity, freshness, and control primitives

**Depends on** T002.

Extend one balance owner for guarded intake, reserve, own release/ship, dispatch and count target. Use same-session scoped commitment facts, exact tuple and observed H/R/public revision/control predicates, operation-specific inequalities and checked Long updates. Reserve/dispatch require available quantity; release/ship require the exact order-owned allocations and matching R/H; count requires reviewed snapshot, checked target and reservation floor. Advance freshness on H/R changes and every accepted count post, including zero variance. Preserve freshness on control-only writes, combine applicable per-row control effects, and preserve stable IDs and monotonic firstUse. A zero-match aborts the complete caller body with original review retained.

### P04-S02-T004 — Reservation and source commitment collaborators

**Depends on** T002 and T003.

Implement one reservation with immutable allocation identity per accepted allocation. Use D29's `active`, `consumed`, and `released` statuses, with null terminal stamp while active and the exact `ActionStamp` on terminal transition. Match workspace/order/line/allocation/product/warehouse/bin/balance/quantity and confirmation evidence. Inspect full active commitments before changes. Sequence checked balance and reservation writes in the same caller transaction and enforce allocation and order-line/bin uniqueness. Keep whole-order lifecycle, acknowledgments, events, and final CAS in the owning sales services. Preserve other orders' reservations.

### P04-S02-T005 — Generic coordinator, source CAS, and constraints

**Depends on** T002–T004.

Extend S01 replay/preflight and mandatory in-transaction recheck. After finding no accepted identity, follow D31's genuine ordered current authority/plan/currency/master/balance controls and original source review. Execute whole source CAS, checked sequential reservation/source effects, typed receipt or shipment records, movements, finite sales events, and first-use/lock facts through source-owned adapters. Validate result and BSON bounds before commit; insert accepted evidence last. Reconcile exact action-key conflicts against fresh evidence; map accepted single-source fresh-key repeats to `ALREADY_POSTED` with D29's receipt and opening exceptions. An incoherent duplicate effect requires abort and investigation. Keep shared machinery independent of yet-unimplemented normal state transitions.

### P04-S02-T006 — Retry and resource boundaries

**Depends on** T005.

Inspect the reused runner and correct any D31 boundary gaps in the same owner before dependent dispatch. Preserve ambiguity precedence after possible commit dispatch, even when later labels or `NoSuchTransaction` would otherwise permit a body retry. Keep known acceptance and current-attempt classification separate from earlier unresolved work. When qualification is authorized, measure real driver wire calls, selection/pool/transport bounds and late cleanup on the owned topology. Record error-label policy cases separately from observed network ambiguity or process restart. Until then treat this qualification as deferred, with no claim that affected paths are qualified.

### P04-S02-T007 — Atomicity, contention and primitive proof, deferred

**Depends on** T003–T006.

When authorized, rerun affected S01 safety checks and prove whole-operation rollback, key/effect/first-row contention, legitimate authorizing writers, accepted replay and unknown commit handling using independently observed records and controls. Check kernel primitives through independent vectors and fully coherent real abort-only witnesses. Keep committed normal order, shipment, transfer and count proof with their real services. Quiesce and reconcile before owned cleanup.

### P04-S02-T008 — Protected operation lookup and history

**Depends on** T002, T005, T006. Consume valid runner behavior and retain pending real-topology qualification.

Implement `POST /api/v1/operations/lookup` with exact `{action: PublicAction, operationKey, sourceId}` and current private session/origin/CSRF checks on either plan. Scope and resolve the current source family/id first, then perform coherent primary-majority evidence lookup within two seconds. Return matching safe recorded acceptance, `409 KEY_REUSE` with safe context for a key bound to another source, or `unresolved` with `checkedAt` and `terminal:false`. Forbid `Idempotency-Key` on lookup. Preserve safe GET operation history and make acceptance independent of the source's current status/revision. Missing evidence leaves the original outcome unresolved. Implement real read adapters for supported source families; keep live public keyed dispatch gated on the first actual normal consumer.

### P04-S02-T009 — Minimal marker storage and access retirement

**Depends on** T002.

Use `sessionStorage` key `stockroom.operations.v1` for exact marker fields `version:1`, `principalId`, `workspaceId`, `action`, `sourceId`, `operationKey`, `submittedAt`, and nullable `operationId`. Enforce closed parsing, 20 unresolved markers per tab, and at most 2 KiB UTF-8 per marker. Validate/persist before Fetch. Storage failure blocks new required dispatch and still allows authorized existing-result reads. Store only marker metadata, keep original intent in active authorized memory, and hide unresolved markers on epoch/access retirement until current authority matches again. Retire only matching resolved identities. Demo access never enumerates private markers.

### P04-S02-T010 — Frozen dispatch and route-lived outcome coordination

**Depends on** T005, T006, T009.

At the app provider boundary, capture scope/epoch, freeze the exact reviewed body/source/key, prepare the marker, and guard duplicate local dispatch. Apply `retry:false`, `networkMode:always`, and a pre-Fetch offline guard without queued work. Treat failures after possible dispatch according to D30/D31 attempt outcome and preserve original uncertainty across later definite denials. Decode exact acceptance, settle the matching identity before scoped invalidation, and refresh current source separately. Preserve the accepted/unknown outcome across route and dialog changes. Retire callbacks by originating scope and epoch.

### P04-S02-T011 — Bounded inspection, explicit replay, and payload loss

**Depends on** T008–T010.

Use authorized read-only lookup for at most four automatic inspections after 1/2/4/8 seconds, respecting `Retry-After` and D30 stop conditions. A deliberate recheck can start another bounded sequence. Keep exhaustion, absence, conflict, and access/transport failures from clearing unresolved intent. Allow explicit same-key replay only under current authority while original complete frozen input remains in memory and replay is allowed. After reload or payload loss, allow safe source/history/lookup and operator guidance and disable replay. Guard late results and marker settlement so retired access never receives private DTOs, navigation, or notices.

### P04-S02-T012 — Shared outcomes and actual private reads

**Depends on** T010 and T011.

Compose accessible persistent submitting, accepted, rejected, unknown and reconciling states with separate current-read warnings. Preserve keyboard/focus and close/Escape behavior, reachable guidance and one state announcement. Closing a view can leave the server operation running. Use typed coordinator callbacks and safe source/history links. Integrate real inventory/movement and authorized own opening-history reads. Keep public-action recovery composition behind future real source integrations and test-only seams; opening has no browser dispatch, recovery marker, or standalone web route.

### P04-S02-T013 — Composed mechanism and privacy qualification, deferred

**Depends on** T001–T012.

When authorized, qualify current actual S01 regression, runner/kernel, lookup/history HTTP and database no-effect assertions, marker limits and storage-before-send, frozen dispatch, response loss, accepted with refresh failure, bounded inspection, replay and payload loss. Exercise real browser tabs/access epochs for logout, demo, reauth, reload and late callbacks. Keep controlled public-action transport results distinct from real owned paths and retain later normal HTTP acceptance checks under their actual source tasks.

### P04-S02-T014 — Phase exits and receiving owners, deferred

**Depends on** T001–T013 and both sprints' applicable results.

When authorized, reconcile `P04-EXIT-001`–`P04-EXIT-021`, actual task/procedure bindings, sanitized evidence, and the existing status/control records. Hand P05/P06 exact source/CAS/accepted-result/recovery interfaces plus their own P03 prerequisites, P07 the reservation/terminal effect collaborators, P08 keyed transfer and shared Pro/location controls, and P09 balance freshness, first-use, count, and control primitives. Require each normal source owner to prove its source/effect/audit/replay/race cases and the first public source consumer to meet SG-04 before dispatch. Preserve later P10 report and C32-01 assertions, P11 full seed/demo, P12 integrated stock-conservation and normal source scenarios, and P13 operational/host/restore work.

## 6. Build checks, deferred qualification, and stop point

### Development checks for Cursor

- Confirm actual runtime, pnpm lockfile and scripts in [root package.json](../../../package.json). Build shared contracts before consumers. Use `pnpm run typecheck` and `pnpm run build` for affected shared, backend and web integration; narrower checks are useful while a task is in progress. Review scoped diffs before committing.
- Keep the public contracts, actual API composition, private router, and relevant P03 consumers aligned. Review source ownership and dependencies before introducing any new module or package.

### Qualification to retain for explicit execution

- Keep S01-T009, S02-T006 qualification, S02-T007, both T013s, both T014s and every applicable inline AC/VERIFY open until its actual procedure runs and passes. Follow the sprint's exact setup and gates for first execution and fixture promotion. Label numeric/canonical vectors, real aborted kernel observations, qualified opening and actual normal-source acceptance at their respective layers.
- Use independent V1 golden bytes, numeric oracles, constraint/index inspection, before/after scoped data checks, real replica-set fault/rollback and bounded contention, real response-loss or caller restart, measured late-command cleanup, scoped reads and privacy checks. Preserve real evidence of unknown outcomes. Apply D34/D35 ownership safeguards before opening-derived fixtures or cleanup.
- Run scoped repository unit/integration/Playwright checks and the required supported Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit lanes. Cover required widths and touch emulation, keyboard, NVDA with Edge, contrast, zoom, text spacing, reflow, forced colors, focus, and reduced motion. Keep unavailable required lanes `NOT RUN` and retain native, workload, integrated-source, and actual deployed-host/restore assertions under their owners.
- When enabled, bind actual assertions and records through [D37 §14](../../37_Requirements_Traceability_Matrix.md) and the [evidence conventions](../Evidence/README.md). Use the two owning sprints for status, then reconcile phase exits and handoff. Only claim phase completion when the authorized scope and applicable completion conditions agree.

Stop at the Phase 04 boundary. Opening runs only through the trusted internal capability. Public normal business posting, full sample and reports, and host or restore procedures remain with their assigned phases.

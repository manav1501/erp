# 34 - Testing Strategy and Test Data

**Qualification routing (DEC-023, 2026-12-09):** P00–P13 own implementation; all test authoring/execution, evidence, accessibility/AT qualification and formal reconciliation now belong to [P14](Implementation/Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md). Earlier phase labels in procedure/traceability tables identify source context and route through the [migration index](Implementation/Phase_14_Verification_Testing_and_Reconciliation/MIGRATION_INDEX.md). They do not gate implementation completion. Product requirements and independent proof obligations are unchanged.


> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date and technical-source review: 2026-12-03 (Asia/Calcutta)  
> Location: `Documents/34_Testing_Strategy_and_Test_Data.md`  
> Status: selected verification strategy and fixture/workload contracts; all application, database, browser, accessibility, performance, deployment and restore checks described here are NOT RUN.

## 1. Purpose, authority and limits

Verify that Stockroom implements its requirements through independent assertions, safe reproducible data and evidence that identifies what actually ran. Use the [proposal](../Stockroom_ERP_Project_Proposal.md), [repository rules](../AGENTS.md), [documentation index](README.md), [requirements](02_Features_and_Requirements.md), [journeys/acceptance criteria](10_User_Journeys_and_Acceptance_Criteria.md) and [release boundaries](11_POC_Scope_and_Future_Roadmap.md).

[29_Data_Model_Spec.md](29_Data_Model_Spec.md) owns persisted types/fields/constraints, [30_API_Contract_Spec.md](30_API_Contract_Spec.md) the exact HTTP/DTO/security/error surface, [31_Inventory_Transactions_Concurrency_and_Idempotency.md](31_Inventory_Transactions_Concurrency_and_Idempotency.md) consistency/retry/outcome semantics, and [32_Seed_Data_and_Demo_Dataset_Spec.md](32_Seed_Data_and_Demo_Dataset_Spec.md) public sample/frozen seed identity. Their invariants are test oracles, not behaviors to weaken when a test fails. Domain owners 12-25 remain authoritative about workflows. Follow [03](03_Tech_Stack.md), [04](04_Project_Structure.md) and [33](33_Development_and_Agent_Coding_Standards.md) for selected tooling, package boundaries and proportional checks.

Client/visual obligations come from [07](07_State_Management_Architecture.md), [08](08_UI_UX_Guidelines.md), [26](26_Design_Tokens.md), [27](27_Shared_Component_Spec.md) and [28](28_Web_Routes_Screens_and_Form_Behavior.md). Planned [35](35_Deployment_and_Environment_Standards.md) and [36](36_Monitoring_Backup_and_Recovery.md) own actual host/command/secret/backup/recovery procedures; [37](37_Requirements_Traceability_Matrix.md) owns real requirement-task-check-evidence bindings. Missing future files are dependencies for affected execution, not permission to invent passing results or change deployment choices.

This request creates this document only. No runner/configuration, tests, fixtures, database, credentials, seed execution, browser sessions, screenshots or implementation controls are created. Check IDs below define verification scope; they are not sprint tasks, passed assertions or a competing progress tracker. A build, mock, seeded dataset or screenshot cannot alone establish stock correctness, direct API isolation, accessibility or release readiness.

## 2. Selected verification decisions

| Decision | Selected first-release policy |
| --- | --- |
| D34-01 | Use selected Vitest/Testing Library, Supertest and Playwright with actual resolved 03 pins; no new test service/package is introduced by this file. |
| D34-02 | Pure/schema/component, real API/database, browser/manual and deployed/recovery evidence remain distinct. |
| D34-03 | Transaction/race evidence requires an isolated real MongoDB replica set with actual constraints and 31's genuine controls; mocks/standalone servers cannot substitute. |
| D34-04 | Test databases, credentials, app bindings and clocks are run-owned and synthetic, with exact target guards before setup or cleanup. |
| D34-05 | Every assertion has an independent expected value/state/ID set; do not calculate all expected results through the production helper under test. |
| D34-06 | Domain fixtures are valid workflows; negative schema/anomaly/encoder-only fixtures are explicitly labeled and never become canonical public seed data. |
| D34-07 | Exercise both ordered race outcomes and true overlap, failures after intermediate writes, response loss and commit ambiguity without inventing a no-effect oracle. |
| D34-08 | Browser contexts/fixtures are isolated; stock mutations are not retried automatically by the test runner. Failed reruns remain visible. |
| D34-09 | Required browser/layout/assistive checks have explicit scope and actual version records; engine emulation is not native-device or universal WCAG evidence. |
| D34-10 | Qualify a declared representative workload and exact boundary fixtures against existing 23/30/31 budgets; no unmeasured capacity, percentile SLA or coverage percentage is invented. |
| D34-11 | PASS requires actual expected assertions on the recorded revision/environment; missing, skipped or unavailable required checks are NOT RUN, not waived. |
| D34-12 | Test work follows task/phase dependencies and proportional reruns; release requires reconciled requirements/contracts/implementation/evidence and operational checks. |

## 3. Test layers, locations and execution interface

| Layer | Location / selected tool | Proves / does not prove |
| --- | --- | --- |
| Shared contract tests | `packages/contracts/tests/`, Vitest Node environment | Finite schema, normalization, null/type/range/serialization examples; not database authorization/atomicity |
| Pure domain/policy tests | `backend/tests/unit/`, Vitest | Independent arithmetic/state/eligibility/canonical intent rules; not real transaction or driver behavior |
| Component/feature tests | `frontend/tests/`, Vitest/jsdom/Testing Library | User-visible form/query/state semantics, keyboard events and accessible relationships where appropriate; not actual layout, native navigation or assistive output |
| API/repository integration | `backend/tests/integration/`, Vitest/Supertest plus real isolated replica set | Protected/scoped HTTP, installed indexes/validators, actual transaction effects/rollback/contention; not deployed proxy/TLS or all browser behavior |
| Harness/support | `backend/tests/support/`, root `tests/fixtures/` | Guarded app/connection/clock/fault/fixture setup and independent expected data; excluded from production/browser runtime |
| Browser journeys | `tests/e2e/`, selected Playwright | Real UI/API/server/database flows and engine/layout behavior on isolated targets; mocked-response cases are labeled component/network tests |
| Manual/host/restore | Recorded procedures under 35/36 and implementation evidence | Real keyboard/AT/native client/proxy/runtime/backup outcomes on named environments; not inferred from local unit passes |

Use `*.test.ts`/`*.test.tsx` and root Playwright `*.spec.ts` under 04. Test names/metadata identify local V34 checks, exact AS criterion/requirement references and relevant V31/V32 obligations; actual test-file/task bindings go in 37. Prefer small focused tests over one opaque end-to-end script that hides which invariant failed. Shared fixture definitions and independent expectations remain separate from production stock/report helpers and the public seed manifest.

Retain planned root commands `pnpm run lint`, `format:check`, `typecheck`, `build`, `test:unit`, `test:integration` and `test:e2e`; inspect actual scripts/configs before use. Contracts build precedes consumer type/build/test resolution. Use frozen-lockfile reproduction after an established reviewed lockfile. Browser binaries must match the installed selected Playwright package; the [official browser guide](https://playwright.dev/docs/browsers) explains that coupling. No floating latest upgrade, alternative package manager, additional accessibility/load-test dependency or paid device service is selected here.

Initial harness limits: unit/component assertion/test 5 seconds, integration case 60 seconds and browser journey 120 seconds, with separately bounded fixture startup/teardown of 60 seconds per resource stage. These are selected test-harness ceilings, not new API latency budgets. Event-based polling/assertions replace arbitrary sleep; a slow valid setup is measured separately, not hidden by increasing application timeouts. Explicit long-running workload/restore jobs need a declared bounded procedure under 35/36 and do not inherit an unlimited timeout.

## 4. Safe environments, ownership and harness lifecycle

### 4.1 Test topology and target proof

Use document 03's selected runtime/dependencies/server line and record actual lockfile/resolved versions, OS/architecture, MongoDB patch/topology and browser revisions. Local transaction checks use a real self-managed single-member replica set or reviewed equivalent. A standalone database, fake session or successful ping is insufficient. Election/majority-loss/failover checks require an isolated multi-member topology; a single-member run cannot mark them passed. No host, container platform, external account or paid service is added here.

Give each run a new random UUID runId and an exact database name such as `stockroom_test_<32 lowercase runId hex>`; a parallel worker adds its bounded worker suffix. Namespaces and examples are selected harness data, not production environment variable names. Before mutation verify the explicit connection/cluster identity, exact generated database name, owning process/run capability, test app binding and forbidden private/deployed targets. A matching name prefix alone grants no reset authority. Never scan/drop every database whose name starts with stockroom, use the ordinary demo/private connection as fallback or accept a public request's runId as permission.

Keep run ownership in the supervisor's ephemeral test context/metadata, not a new business collection or public endpoint. Both setup and cleanup must revalidate that context against the actual target. Unsafe/ambiguous target fails before writes. Root/server configuration must reject test-only clocks, fault hooks and privileged fixture APIs in a production composition. Importing app/models does not connect, listen, provision, seed or reset.

### 4.2 Identity and fixture isolation

Each private test app binds exactly one configured owner/private workspace under 12/13; test credentials are ephemeral runtime secrets. A foreign second private workspace in the same isolated database supplies leakage cases, not an extra authorized seat/workspace selector. If a test needs another authorized binding, compose a separate test app with that explicit binding. A third demo has kind=demo/Pro, no owner user/login, and a distinct configured sample ID. Unknown/private/non-Pro/disabled/missing demo bindings must fail safely.

Fresh Supertest agents/browser contexts separate cookies/CSRF/client caches. The same owner may have multiple sessions, as 12 permits; this does not create another seat. Do not share one mutable fixture/owner across parallel tests. Initial stateful integration/browser execution uses one worker; independent workers may run only with separate owned database/app/ports/context and artifact paths. Deliberate contention tests alone share their fixture and use separate requests/transactions.

Setup installs and inspects 29's validators/named indexes through the guarded foundation path, provisions only synthetic test identities and builds valid stock through domain actions. Negative direct database writes may prove validator/unique rejection, but are labeled negative tests and must leave no invalid canonical baseline. Existing-seed rerun tests use 32's exact sample profile in their own isolated target; ordinary functional tests use smaller named fixtures.

### 4.3 Cleanup, clocks and deterministic assertions

Capture failure evidence and reconcile/quiesce tracked in-flight work before cleanup. Close cursors, sessions, agents, servers, clients and browsers; delete only this run's explicitly owned resources after target revalidation. If commit outcome, ownership or preservation safety is unresolved, retain the isolated target for bounded investigation rather than delete evidence or claim rollback. No cleanup action against private/deployed data is authorized by a test command.

Inject trusted domain/security clocks and fault dependencies through isolated composition. Use pure-unit fake timers only where no live driver/server depends on them; do not globally fake time around MongoDB networking/TTL or infer that advancing a clock deletes a session. A stored expired session may legitimately remain until TTL cleanup; access must already deny it. Production accepted timestamps remain real under 32, while date-boundary fixtures use their controlled trusted clock, never client backdate fields.

Use deterministic fixture IDs/ordered expected arrays and reproducible generator seeds where varied inputs help. Record that seed/replay procedure on failure. Assert eventual effects through observed checkpoints/conditions with a deadline, not a fixed pause. Normalize only actual nondeterminism such as requestId/observation timestamps when an assertion does not concern them; never strip quantities/revisions/keys/outcome fields that could expose a bug.

## 5. Fixture catalog and independent oracles

Local F34 names identify fixture definitions, not stored enums or new collections. All use run-owned namespaces and exact manifests/revisions/operation keys appropriate to their setup. Do not reuse the public sample's fixed keys for unrelated private test intents.

| Fixture | Construction and principal oracle |
| --- | --- |
| F34-01 Proposal | No opening; one SKU/bin PO100 -> receive60 -> reserve/pick/ship30 -> close40 -> count29. Final H29/R0/A29/openPO0; exactly +60/-30/-1 physical contributions. |
| F34-02 Reservation/fulfillment | H10; O1 reserves4, O2 reserves2. Pick has no H/R change; cancel O1 yields H10/R2/A8; independent ship branch yields H6/R2/A4. |
| F34-03 Last unit | One real available unit; two distinct Draft SOs reviewed for1, plus variants dispatching that unit. One accepted spender, no negative H/R or orphan source/evidence. |
| F34-04 Receipt bounds | PO100, prior receipt60; remaining40. Two old-revision receipts versus remainder closure, valid40/invalid41 and multi-bin/multi-line rollback; a separate unreceived Issued branch tests first receipt versus cancellation. |
| F34-05 Transfer | Source H12/R2, destination H3/R0; full transfer5. Dispatch source7/R2/A5, dest3, transit5; receipt dest8, transit0, bin H plus transit conserved15. |
| F34-06 Count | H10/R4: count9 -> H9/R4/A5 with -1; count3 blocked; count10 zero with real freshness/no movement. Independent reserved-only/away-back/overlap/absent-row generations. |
| F34-07 Master/history | Active/archived/unused/used products and contacts; A-01 in both warehouses, nonzero H with A0, open whole-source dependencies, historical amount1250 then default1500 and saved address removal/retain. |
| F34-08 Access/settings | Configured owner A, foreign records B and separate fixed demo D; Starter/Pro, disabled/current-version sessions, independent profile/settings revisions, monetary-data/currency branches. |
| F34-09 Report metrics | Document32 section16.1's legal combined A/B/Z workflow: A H10/R4 plus H2/R1, B H5/R1, threshold5, Z known zero; SKU card2/pair rows3; incoming7+2=9, transit3 separate. |
| F34-10 Matching26 | Exactly26 included physical contribution IDs plus outside-warehouse, outside-date and foreign exclusions; page25+1 and full26-row matching CSV. |
| F34-11 Public sample | Exact unedited 32 v1 profile in an isolated demo target, including its34 keys/descriptors,30 movements,23 balances and25 default inventory rows; preserve drift on rerun. |
| F34-12 Transport/scalars | Independent valid/invalid primitive, JSON/header/query, BSON/DTO/null/overflow and canonical byte/digest vectors from29-31. |
| F34-13 Limits/load | Section15's declared representative and exact boundary profiles; not extra public-demo rows. |
| F34-14 Recovery/visual | Controlled real commit/response suppression, slow/stale/unavailable reads, marker storage, epochs, long labels/errors/dialogs, report download faults and actual browser/AT scopes. |

Each fixture definition states owned target, initial records, ordered valid actions, frozen inputs/revisions, operation/contribution IDs, trusted clock, expected intermediate/final state and cleanup scope. Expectations are literal reviewed arithmetic/state/ID lists or independent oracle calculations, not calls to the production allocation/filter/total function. HTTP tests send real schema-conforming inputs, authenticate/bootstrap CSRF and inspect raw responses plus persisted evidence; do not insert a convenient end-state balance or reservation.

F34-11 public seed has30 physical movements and page25+5; it cannot substitute for F34-10. Its P01 receipt splits40/20 across two bins and therefore has four main-scenario movements, unlike F34-01's exactly three. Retain the original/durable-zero distinction and baseline status/revision/actor/result oracles from32 rather than retyping a competing complete seed manifest here.

Document32 C32-01 resolves the older23 incoming example: eligible partiallyReceived lines cannot have closedRemainder2. Use ordered10/received3/closed0 plus ordered2/received0/closed0 for incoming9; genuinely Closed ordered8/received3/closed5 and Draft100 contribute0. The combined stock setup in32 accounts for actual receipt/dispatch/shipment effects and greedy reservations. Carry the recorded discrepancy into owning report/traceability work when requested; never seed an invalid partial-close state.

## 6. Verification register and requirement coverage

Every check below starts NOT RUN. Expand its listed cases into actual tests/procedures and bind exact AS criterion IDs in37; a broad register row is not blanket coverage for every child criterion. Also consume all applicable V31-01..17, V32-01..12 and V33-01..08 obligations without duplicating their task/progress ownership.

| Check | Required scope / observable assertions |
| --- | --- |
| V34-01 Contracts/transport | Exact30 route family expansion, request/query/header/DTO/problem/status/media/limits, scalars and31 canonical intent; invalid/foreign values never echo secrets. |
| V34-02 Persistence | Actual29 BSON types, validators/index options, uniqueness/embedded identity, null/missing/extra and provenance constraints; no false admin-tamper-proof claim. |
| V34-03 Owner access | Real hash/verify, provisioning separation, session/CSRF/origin/cookie/rate/expiry/logout/invalidation/store-race behavior under12/13. |
| V34-04 Profile/workspace/currency | Independent revisions, full-save rollback, one currency/data guard/permanent first-post lock including zero count, exact amounts and historical values. |
| V34-05 Catalog/contacts | CRUD/search/archive, SKU use/uniqueness, same-name valid contacts, address/default pointers, select/retain/refresh and snapshot preservation. |
| V34-06 Locations/archive | Parent-scoped codes, active bins, full stock/open work/child blockers, no orphan admission and retained zero/history after archive. |
| V34-07 Opening | Positive virgin scoped manifests, one-time source/firstUse/lock/effects, all-zero no posting, conflict/replay/post-use rejection and concurrent first row. |
| V34-08 Purchasing | Valid Draft/issue/receiving/cancel/close states, partial bounds, exact costs/placements/progress/expectation, audit and rollback. |
| V34-09 Sales confirmation | Full greedy preview/confirmation, complete reviewed revisions/plan, shortages/complexity/phantoms, no partial reserves or other-warehouse fallback. |
| V34-10 Fulfillment | Full pick acknowledgement/no physical change, exact own reservation shipment, pre-shipment cancellation/full picked return and one terminal winner. |
| V34-11 Transfers | Full two-leg source/destination/transit conservation, Pro/direct guards, distinct parents, no after-dispatch cancel or partial receipt. |
| V34-12 Counts | Blank versus0, capture/review/generation/recount, stale/floor blocking orders, source edit/post/cancel races and genuine all-zero freshness. |
| V34-13 History/conservation | Immutable linked physical sources and separate sales events, independent coherent H/R/progress/transit/result reconciliation; no repair patch. |
| V34-14 Dashboard/report JSON | Distinct metric granularities, known zero, inclusive per-warehouse low stock, full filtered group totals/page metadata and one response observation. |
| V34-15 CSV | Same authorized matching predicate/all pages, fixed headers/encoding/formula rules, row/byte/preparation/permit limits, final Pro checkpoint and complete-transfer handling. |
| V34-16 Plans | Canonical warehouse usage, Starter1/Pro3 caps, all transfer mutation gates, exact-one downgrade/all blockers and retained historical accepted results. |
| V34-17 Demo/landing | Fixed synthetic binding and finite read/projection register, direct write/result/CSV denials, owner-cookie isolation, entry/copy and public data safety. |
| V34-18 Routes/shared UI | Every28 route/screen/state, keyboard/forms/selectors/modals/reflow/contrast/motion and section13's actual browser/AT matrix. |
| V34-19 Recovery/access lifetimes | Accepted/definite-attempt/unknown distinctions, original intent/key, marker bounds/loss, bounded lookups, retired epochs/tab/relogin/demo/unmount and no queued posting. |
| V34-20 Seed preservation | Exact32 baseline/identity, interrupted prefix, accepted frozen replay, no-op complete rerun, preserved edits/unprovable history, target/publication/reset separation. |
| V34-21 Races/faults/retries | Both legal orderings/true overlap, failure at every required write boundary, genuine driver/commit/response loss and bounded body-versus-commit behavior. |
| V34-22 Resource/workload | Measured section15 profiles, budgets/overflow/admission/query plans, bounded row/byte/memory behavior and single-process limits. |
| V34-23 Build/host/restore | Actual toolchain/runtime exports/bundles/native/TLS/proxy/session configuration, isolated coherent backup/restore and deployment smoke under35/36. |
| V34-24 Capture/evidence/release | Actual safe WebP sources, revision/environment/procedure/results, complete requirement bindings, phase exits and unwaived required failures/NOT RUN. |

| Acceptance family | Primary checks / fixtures; expand every criterion from10 |
| --- | --- |
| AS-001 Receive-to-ship arithmetic | V34-08/09/10/12/13; F34-01 |
| AS-002 Receipts/bounds/rollback | V34-08/21; F34-04 |
| AS-003 Full order or no reserve | V34-09/13/21; F34-02/03 |
| AS-004 Last-unit competition | V34-09/21; F34-03 |
| AS-005 Duplicate/lost response | V34-01/19/21; F34-12/14 |
| AS-006 Pick/cancel boundaries | V34-10/21; F34-02 |
| AS-007 Transfer conservation | V34-11/16/21; F34-05 |
| AS-008 Count freshness/floor/zero | V34-12/13/21; F34-06 |
| AS-009 History/archive | V34-05/06/13/21; F34-07 |
| AS-010 Workspace/demo isolation | V34-01/03/17/19; F34-08/11 |
| AS-011 Plan/usage concurrency | V34-06/16/21; F34-08 |
| AS-012 Downgrade/history | V34-16/21; legal transfer-completion/archive branch and labeled policy anomaly |
| AS-013 Reports/full CSV | V34-14/15/22; F34-09/10/13 |
| AS-014 Owner/protected writes | V34-03/17/19/23; F34-08/14 |
| AS-015 Currency/exact history | V34-01/04/05/12/21; F34-07/08/12 |
| AS-016 Seed/private separation | V34-07/20/23; F34-11 |
| AS-017 Operational UI/public experience | V34-14/15/17/18/19/24; F34-11/14 and every28 screen |
| AS-018 Release/restore/traceability | V34-02/22/23/24; actual35/36 environment and37 bindings |

FR coverage includes access/settings, catalog, contacts, warehouses/bins, balances/opening/movements, purchasing, sales/fulfillment, transfers, counts, dashboard/reports/export, simulated plans, landing/demo, shared screens and seeds through those module checks. BR-001 through BR-027 and NFR-001 through NFR-018 remain cross-cutting obligations, not satisfied by a group label. Document37 must bind individual requirement/criterion rows to real tests/manual evidence and identify missing cases.

## 7. Contract, database and boundary test procedures

### 7.1 Strict wire/scalar corpus

Test every30 schema branch with valid minimum/maximum, adjacent invalid values, required null versus omission, unknown keys, unsupported enum/sort/view, Unicode normalization/limits, malformed/wrong-parent/foreign IDs and duplicate line/product/bin/address identities. Use numbers as numbers only where permitted; quantities/minor amounts/revisions in requests are canonical strings. Include empty/blank/leading-zero/exponent/fraction/negative/boolean/unsafe integer input, zero price/count, range overflow and precise unit/line/order/aggregate arithmetic. Exercise all supported currency exponent pairs, including JPY0, without converting stored historical money through binary floats. Use independent pure numeric and isolated database-expression vectors for huge intermediate/aggregate boundaries; do not create millions of rows or invalid business balances just to overflow an aggregate. Record whether a result proves helper/expression behavior or an actual end-to-end workload boundary.

Use31's literal157-byte canonical purchase.issue vector and expected digest, plus reordered object properties, meaningful array reorder, Unicode/escape/null, changed revision/source/quantity/reason/tracking, conflicting key reuse and omitted transport fields. Expected bytes/digests are independent reviewed fixtures; never canonicalize both expected and actual with the same production function. Inspect actual JSON/CSV conversion from hydrated, lean and aggregate Long/BigInt values; raw BSON/Extended JSON wrappers and lossy Number conversion are failures.

Expand every explicit endpoint and family in30 into a method/access/input/output register before reporting API coverage. Assert first/replay status/Location/recorded data, finite list arrays/meta/defaults/page bounds, replay/no-op flags, actual headers, problems/context limits, GET/HEAD no effects and no HEAD /auth/csrf allocation. OPTIONS/Allow, unsupported verbs, unknown API versus SPA paths, demo denial precedence and export media/errors need direct calls. Prefer one invalid factor per test where precedence is unspecified; multi-error tests still require no effect/leak without inventing an undocumented controller order.

Use raw isolated HTTP requests when a high-level/browser client normalizes duplicate headers, forbids GET bodies or cannot express duplicate decoded JSON member names. Assert31's duplicate-member rejection, actual malformed syntax, compressed/media/charset rejection, body/depth/query/encoded-target limits and safe request correlation/no-store. Distinguish application normalization from35's upstream parser/edge behavior; an upstream rejection cannot be claimed to contain an application-generated requestId unless actually implemented/observed.

### 7.2 Stored constraints and immutable evidence

Inspect actual named index keys/order/unique/partial/TTL options and validators from the isolated database against29, including owner uniqueness, archive-reserved codes, balance tuples, reservation identities, shipment/order, operation action/key/source, movement effect, event/source revision and seed keys excluding version. Unique multikey intention cannot replace embedded identity checks. Verify business history has no TTL and sessions alone use their selected adapter expiry index.

Submit isolated negative schema writes for wrong BSON types, missing/extra keys, inconsistent same-document arithmetic/state/stamps, duplicate embedded IDs and invalid bounds; assert rejection and unchanged before-state. Test valid duplicate contact names/emails and same bin code in different warehouses. Confirm real concurrent creates hit installed constraints, not only a mocked repository exception. Use guarded actual service updates for positive cases so cross-record rules remain exercised.

Read raw stored Long/Date/Int32/ObjectId shapes and required nulls; inspect31's real control writes, firstUse, public edit versus balance freshness and revision exhaustion. Source/movement immutability is enforced by the supported API/repository/privilege surface, not a false claim that JSON Schema prevents an administrator from replacing a valid-shaped record. Test absence of edit/delete paths and unauthorized methods; do not demand an impossible old/new comparison from a schema validator alone.

## 8. Functional workflow and conservation procedures

Run each branch on a fresh fixture or deliberate immutable prefix; assert response, exact persisted effects and unaffected related records. State transitions and snapshot rules follow owning12-25/29/30, not string labels inferred from UI. Visit action URLs/GET/reload before submission and verify they create no business change.

- Purchasing: valid complete Draft/header/line selection, issue/expected-only behavior, repeated partial receipts/remaining bounds/active correct bins, unreceived Draft/Issued cancellation, partial remainder closure with reason and preserved ordered/received/closed facts. Inject a later-line failure and compare all earlier tentative effects to baseline.
- Sales: valid Draft/address-null setup, deliberate select/retain and historical prices/addresses, canonical greedy complete preview, shortages leaving every line Draft/unreserved, more-than200 plan complexity distinct from stock shortage, changed/new candidate or away-back balance yielding stale review instead of automatic substitution.
- Fulfillment: exact full per-allocation pick checklist, no H/R deduction on pick, own active reservation shipment, independent other order commitment preserved, Confirmed release and full Picked return, no partial ship/shipped cancellation/reopen or extra return movement.
- Transfers: full distinct-warehouse/active-parent source dispatch, unavailable transit, complete exactly-once destination placements and genuine effect legs/counterparts; Draft cancel only. Insufficient, wrong/archived/foreign bin, partial/damaged/fullness input and every new mutation's Pro gate fail without partial stock.
- Counts: real missing-row capture, fixed selected scope, unentered versus0, complete save/review binding, reason edit invalidation, explicit whole-count recount clearing entries/generation, reserved-only/away-back stale detection, whole-source floor blockers and all-zero revision write. Verify posted/cancelled terminal history and no automatic recount/post.
- Masters/settings: product unit first-use versus correction, immutable canonical codes, address/default pointer replacement and historical snapshot retention, full archive blockers including zero-A/nonzero-H and active child bins, independent profile/workspace/plan revisions and full blocked-currency-save rollback.

For each accepted action take an independent coherent post-snapshot: H equals complete physical contribution sum per actual balance, R equals active matching reservation sum and0<=R<=H. Verify source progress against immutable receipts, shipment plus exact consumed reservation set, transfer accepted legs/transit, count generation/snapshot/variance/floor, and operation result IDs/stamps/actor/time. Include durable zeros and missing-row zero distinctions; no current page or application total helper is its own oracle. Reservation/pick/release/closure and zero count never appear as physical movements.

Preserve31's first posting/currency lock source, product unit-use fact and effect identity under cancellations/zero/archive. New-key repetition of protected source actions rejects; legitimate next receipts remain distinct. A physical/history mismatch is a test failure/investigation input, not authorization to patch stock or remove evidence.


## 9. Concurrency, rollback and fault-injection method

### 9.1 Prove overlap and both legal orderings

For each race, coordinate two separate requests/ClientSessions from a barrier before user/workspace fence acquisition, or pause the first admitted transaction while the second attempts admission. Never wait for both to reach a stage that31 correctly serializes. Client dispatch may run concurrently; repository operations within one transaction remain sequential. Record arrival/admission/checkpoint/outcome ordering with safe correlation, not raw payloads/keys.

Use independent fixtures for first-writer A, first-writer B and a simultaneously released pair. Deterministic coordination establishes the required ordering; an additional bounded10-iteration fresh-fixture overlap run per affected critical race probes scheduling variation at initial qualification. This is a method bound, not a probability/correctness proof or instruction to repeat unrelated suites after every edit. Preserve each failure's iteration/replay seed.

| Race family | Required valid outcome |
| --- | --- |
| Confirm versus confirm / dispatch | Only one spends the last available quantity; no negative H/R or partial order reservation |
| New earlier bin/stock candidate versus confirm | Current full greedy candidate policy is recomputed under the shared boundary; old reviewed plan is accepted only in its legal ordering, otherwise stale/shortage |
| Receipt versus receipt / close / cancel / Draft edit | Original source revision/state/remaining bound controls one valid ordering; no over-receipt, closed-and-received overlap or frozen-line rewrite |
| Pick versus cancel / ship versus Picked cancel | Exact source state and own commitments yield one complete transition; no mixed consumed/released set |
| Transfer dispatch/receive/cancel versus itself | Full leg accepts once, transit retained/resolved coherently; no dispatched cancellation or duplicate intake |
| Count post versus stock/reservation/post/edit/recount/cancel | Stored snapshot/generation/floor and true balance freshness decide; zero post also stales overlapping old counts |
| First balance/opening/capture versus intake | One durable tuple; firstUse/history exclusions and zero-capture distinction preserved |
| Unit/metadata/archive versus dependent work | Shared master/parent/workspace conflict writes prevent stale select, unit change after use and orphan/hidden-stock archive |
| Currency edit versus monetary data/first posting | One valid currency/data/lock ordering, including zero money/count; no partial settings save |
| Warehouse last slot / transfer unfinished work versus plan change | Current canonical usage/unfinished controls and exact-one predicate; no over-cap or hidden Draft/In Transit blocker |
| Credential/status/eligibility invalidation versus admission | Current authVersion/eligible boundary orders admission; later new requests cannot reuse invalidated access |

Do not require both contenders to succeed after internal retry: the original expectedRevision/review is not rebased. Assert the permitted typed denial/unknown classification and independent final state, not a lucky request order. A race with an impossible precondition is a test design error. In particular, unfinished transfers normally require two active warehouses; an unfinished-only downgrade blocker is a labeled pure-policy/anomaly case under24/32, not an illegal archive workflow.

### 9.2 Required write-boundary failures

For each affected action inject a deterministic failure after its first balance/reservation write, after later-line writes, source CAS, receipt/shipment, movement/event, accepted-operation insert and immediately before commit where those stages apply. Snapshot the relevant business records before action and after authoritative definite abort: no partial source/status/quantity/reservation/movement/event/operation/currency/use/control change may remain. Pre-existing independent evidence is unchanged. Include first-post currency lock and zero count, whose result has no physical movement.

Support hooks are constructor-injected test capabilities in isolated composition; no public test header/route or production failpoint switch. A thrown audit insert proves a real surrounding database transaction only when the other writes actually ran on the replica set and their absence is independently observed. Unit stubs alone establish control flow, not rollback. Do not bypass validators or delete tentative artifacts to simulate abort.

Faults after known majority commit are different: suppress output/refresh/logging and assert accepted evidence/effects remain. Optional diagnostic logging failure must not cause a new posting or reinterpret known acceptance. If failure occurs after output starts, verify the connection/file handling rather than expecting a second JSON response.

### 9.3 Driver ambiguity and failover qualification

Observe actual runner body attempts, commit calls/transaction identity, genuine control updates and the monotonic budget. A labeled transient definite-abort case can rerun a fresh body with original input/key/IDs; unknown commit can only retry commit on that same transaction within the exchange. Assert31's body/commit counts, shared8-second body/15-second response budget and no new scheduling after deadline. maxCommitTimeMS and familiar timeoutMS names do not themselves prove the locked driver's overall timeout protection.

For one deterministic ack-loss case, invoke the real commit, independently verify majority-visible accepted evidence, then suppress its acknowledgement at an isolated adapter/transport seam so the runner exercises unknown-result handling. Record exactly that injected mechanism; it is not a claim of a real packet drop/election. Separately exercise actual connection interruption/response loss on the test topology. Test pending/absent majority evidence while an original request can still commit. Commit-only retry/new authorized lookup must converge to acceptance or honest unresolved, never a replacement-key second effect.

Step-down, unavailable voting majority and process restart faults use a verified isolated multi-member/server process procedure with permissions under35/36; never target Atlas/private/deployed systems opportunistically. If the harness/topology cannot perform one, keep that assertion NOT RUN. Restore faults and acknowledged-result rewind are covered separately; process exit/abort cleanup/elapsed lifetime is not proof that an already dispatched commit failed.

## 10. Idempotency, outcome recovery and client lifetimes

Use real persisted accepted operations and the exact31 digest scope `(workspace,action,key)`. Test all12 public K actions plus internal opening, including nonphysical issue/pick/cancel/closure and all-zero count. Identical accepted replay with original old revision returns the same recorded data/IDs; changed source/quantity/order/reason/revision under the accepted identity conflicts. Fresh-key protected source repeats reject; distinct genuine PO receipts are allowed only with their current reviewed bounds. No pending/failed ledger rows or accepted-key expiry appear.

Test lookup with valid current authority/CSRF and bound source, after legal downgrade/source advancement, after restart, with conflicting source, absent result and unavailable store. Do not use an operation key in a URL or infer no effect from404/absent evidence. If an in-transaction accepted check aborts provisional fences, verify31's fresh majority evidence reconfirmation before success; an aborted snapshot alone does not certify a durable replay.

Browser recovery uses a real committed operation whose response is suppressed, plus independent cases of pre-dispatch denial, definite current-attempt rollback, response-lost pick/cancel/zero count and accepted response followed by failed view refresh. Assert marker-before-dispatch, exact30 shape,20-entry/2KiB bounds and storage unavailable/corrupt/full behavior. No quantities/payloads/reasons/DTOs/tokens/digest persist. The four read-only inspections use1/2/4/8-second delays with Retry-After/access/unavailability rules; elapsed polling remains unresolved. Tests may observe coordinator timers independently, but at least one real browser/server recovery journey must exercise the actual timing/lookup semantics.

Lose the full in-memory payload by reload and show only authorized result/source/history recovery from the minimal marker; never reconstruct an allocation/return/reason from current edits. Explicit same-key replay is tested only while exact original intent exists. A later401/403/422/stale response cannot settle the original unknown attempt. Non-keyed CRUD/settings/count review has inspect-current-state behavior, not a fabricated operation result.

During unmount, dirty edits, logout initiation/failure, reauthentication, private-demo-private transition, BroadcastChannel/fallback hints, restored history/pageshow, focus/reconnect and delayed old401, assert captured epochs before every cache write/toast/navigation. Retired private DTOs/forms/CSRF/CSV and selected records cannot reappear. Owner cookies persist through demo browsing but never elevate it; returning to private resolves authority anew. Offline/reconnect and runner reruns must not queue another mutation. A dirty/unload warning is a separate browser capability, never proof that a commit was cancelled.

## 11. Security, owner, plans and demo procedure

### 11.1 Owner/session/HTTP protection

Verify12's actual configured-owner provisioning and real Argon2id hash/verify at selected work factors on each claimed runtime target; dummy hash/error family for unknown/ineligible identities, exact password Unicode/length/no-trim and generic failure without credential echo. A mocked verifier can isolate UI/rate policy tests but cannot replace real native/hash evidence. Normal provision/seed rerun preserves existing owner credentials/profile/authVersion/private data.

Check anonymous10-minute/authenticated8-hour absolute deadlines, persisted adapter shape and unchanged expires/cookie deadline across get/touch/bootstrap/activity. Login regenerates session/token and awaits store save; logout waits for intended destruction. Reuse old tokens/session IDs, disabled membership/workspace, authVersion rotation/reactivation, store read/save/destroy failure, concurrent request resave/touch and API process restart. Destroyed/expired sessions must not regain access; logout cannot undo an already admitted stock action. TTL deletion is not the access clock.

Assert production-style HTTPS __Host cookie properties and actual proxy/IP trust in the isolated deployed-style lane; loopback development-cookie tests alone do not qualify Secure behavior. Cover CSRF/method/origin/Referer/fetch-metadata rules including bootstrap/login/logout/protected lookup/export, null/different origin, absent/malformed token and the exact supported fallback. No permissive CORS or route visibility substitutes for direct denial. Exercise normalized unknown/known email-IP5/15min, IP30/15min and bootstrap60/min boundaries using isolated stores/clock; inspect real IPv6/proxy/spoof handling separately.

### 11.2 Scope, projections and entitlements

For each route/query/aggregate/export/linked selector in30, test configured private positive behavior, no-session/expired/foreign identity, same-workspace wrong parent, missing/foreign IDs and safe error/options/summary projection. Private data from B cannot appear through A even when a guessed source/bin/actor ID is otherwise valid. Do not create a product workspace selector just to switch fixtures. Validate browser bundles/public static assets and logs against synthetic secret/contact sentinels; an API response containing a hidden forbidden field is failure even if the UI omits it. Store allowed markup-looking plain text and synthetic tracking/URL-like labels within domain limits; assert literal escaped presentation, no inserted active HTML/execution and no tracking link/integration created from that text.

Run Starter positive included workflows/report JSON separately from Pro transfer/CSV/cap behavior. Cover empty/one/three warehouse capacity, two final-slot requests, upgrade/no-charge copy, fresh same-plan no-op, stale/away-back plan revision, exact-one downgrade and every blocker category/count/link. Use a minimal real transfer-completion branch, legitimately archive its cleared source bins/warehouse, then downgrade and replay original accepted history; do not illegally archive unfinished transit. Isolate terminal-state and plan-negative factors when asserting exact codes.

For every enabled demo GET/HEAD validate fixed D binding, all nested positive DTO fields and omitted mutation/control/contact/security fields, search only published aliases, proper known-zero/report data and no business changes. Attach valid owner cookie/CSRF and try recognized create/edit/post/cancel/archive/plan/export/result paths, direct unsupported selectors, private IDs and invalid binding. Expect30's precise denial/register behavior; no arbitrary private-router proxy, fallback sample or owner session allocation. Synthetic seed data is not permission to expose raw persistence.

## 12. Reports, CSV, date and snapshot tests

### 12.1 Coherent observations and matching scope

F34-09 verifies per-warehouse inclusive low stock and known zeros: incoming/transit do not suppress a low pair, and distinct SKU card count differs from pair rows. Test every allowed23/28/30 search/filter/sort/status/view/warehouse/bin/product/contact/date combination, deterministic tie-breakers, no matches, invalid selectors, default25/max100/beyond-page and archived-history rules. Bin narrowing does not change whole-warehouse low-stock qualification. Receivable/pick/ready/history queues count the right documents/line granularity.

Assert meta.applied/page/observation and full-matching totals for exactly the visible group keys under30, not a sum of the current page or a falsely complete list of all groups. Incoming/transit context is warehouse-wide and separate. Pause between internal snapshot reads while a valid source posting commits: one response must remain coherent or fail unavailable. Separately post between page/export requests and compare each independent observation, not a frozen cross-request snapshot.

F34-10 fixes26 included contribution IDs, one out-of-warehouse, one out-of-day and one foreign. Use32's trusted test instants and literal independent sorted expected IDs. Assert page25+1, no excluded rows and matching export26 from either page with no page/pageSize in ExportInput. Explicit export pagination/selectedRows/column overrides reject; no truncated success or visible-page-only file.

### 12.2 Date boundary vectors

| Workspace local inclusive day | UTC interval, exclusive end | Expected length |
| --- | --- | --- |
| Asia/Kolkata 2026-12-03 | 2026-12-02T18:30:00.000Z to 2026-12-03T18:30:00.000Z |24 hours |
| America/New_York 2026-03-08 | 2026-03-08T05:00:00.000Z to 2026-03-09T04:00:00.000Z |23 hours |
| America/New_York 2026-11-01 | 2026-11-01T04:00:00.000Z to 2026-11-02T05:00:00.000Z |25 hours |

These independent calendar vectors use the reviewed [IANA North America rules](https://data.iana.org/time-zones/tzdb/northamerica); record actual Node/ICU/timezone data when running. Place contributions immediately before/start/last millisecond/end and assert inclusions. Planned dates compare as Day strings/calendars, not UTC-midnight events. Test leap/invalid/reversed/out-of-range dates and30's unrepresentable next-boundary rejection at the supported maximum; do not silently extend or clamp. Browser locale/timezone must not change server-authorized filter meaning, and a workspace timezone edit refetches the relevant scoped interpretation.

### 12.3 CSV oracle, limits and complete transfer

Use literal reviewed header arrays from23, an independent test-only CSV parser/byte oracle and spreadsheet import inspection for supported import software. Do not parse expectations with the same production encoder configuration or split naïvely on commas/newlines. Assert exact column order, UTF-8 BOM/comma/double-quote escaping/CRLF, observation columns/headers, optional-empty and valid zero-row header file. Formula prefix, whitespace/control/fullwidth prefix, quotes/delimiters/multibyte vectors remain safe; text "-3" differs from numeric movement -3, and SKU000123 remains text when imported correctly. No executable formula workaround or universal spreadsheet-typing promise.

Encoder-only CR/LF/control vectors are explicitly separate from domain fields that reject them. Construct persisted valid label/identifier cases through normal validation. Row boundaries are0/1/25/26/10000/10001 data rows; encoded-byte boundaries are10,485,760 and+1 including BOM/header/escaping/delimiters. Build exact byte vectors independently; validate their domain shape where used in integration. If a byte ceiling is unreachable with a particular legal finite DTO, test the low-level guard separately and report largest legal shape rather than corrupt storage to force it.

Hold an export preparation permit, race another same-workspace preparation, then test the process permit with distinct authorized test contexts/internal read admission without exposing multi-workspace product access. Check429/Retry-After and release after success/error/timeout/disconnect. Pause after snapshot/encoding and downgrade/revoke access before final headers: prepared bytes are discarded; after an admitted checkpoint a later downgrade does not recall the file. No stock/plan transaction persists through browser delivery.

Inject read/preparation/encoding failures before headers and transport interruption after output starts. Verify no premature attachment, no JSON appended to partial CSV, no stock/accepted-operation changes, exact uncompressed Content-Length/media/filename/observation headers/no-store, discarded retired-scope results and revoked Blob URLs. A completed browser download event alone is insufficient: inspect complete bytes/row IDs/media and the UI's outcome. Zero-match success is distinct from unavailable query.

## 13. Browser, layout, accessibility and navigation matrix

### 13.1 Selected support/qualification scope

Record actual OS, browser/package/binary version, channel, viewport, DPR, locale/timezone, input method and AT version for each executed row; no current release number is guessed here. Initial first-release desktop qualification targets current stable Chrome, Edge and Firefox on the actual supported Windows host. Playwright's matching Chromium/Firefox/WebKit projects are additionally required compatibility/layout evidence. Native Safari/mobile/other-OS claims need the native extension evidence below; unexecuted extensions are explicitly unqualified, not inferred from emulation.

| Lane | Required cases / interpretation |
| --- | --- |
| Desktop Chromium/Chrome and Edge | Full critical stock/access/recovery/report journey set plus all28 routes/common-state smoke; branded stable channels recorded where available |
| Desktop Firefox | Critical receive-to-ship, isolation/demo, filters/forms/dialog/keyboard/download and unknown-outcome flows; exact native/build recorded |
| Playwright WebKit | Public/private read/forms/dialog/layout/recovery/download compatibility at declared widths; not branded Safari certification |
| Viewports |320x800,390x844,768x1024,1024x768,1440x900 CSS px across representative login/master/order/count/report/billing/demo/landing states; every screen at least narrow390 and desktop1440 |
| Touch/mobile emulation | Chromium and WebKit390x844, portrait/landscape and touch-sensitive interaction; record emulated features, not a physical device pass |
| Manual desktop AT | NVDA with stable Edge on Windows for login, navigation, table/filter, selector/dialog, line-entry/review/error/unknown state; actual installed versions required |
| Native extension | Safari/macOS, iOS Safari with VoiceOver and Android Chrome with TalkBack: real device/native browser smoke and focus/touch/keyboard occlusion/download checks before claiming those clients/AT supported |

A required initial lane unavailable on the current test machine is NOT RUN and remains an open qualification item; it is not silently removed because tooling runs on Windows. Native extension absence limits the documented compatibility/AT claim, not evidence that a physical device passed. If release scope requires an extension, its checks become required exit obligations. No paid device service or extra platform purchase is authorized by defining this matrix.

Playwright [emulation](https://playwright.dev/docs/emulation) simulates selected browser/device properties; its [browser guidance](https://playwright.dev/docs/browsers) distinguishes patched WebKit from branded Safari. Keep engine, emulation, native browser and AT evidence labels separate. Tailwind's upstream browser floor in03 is not Stockroom's verified support matrix.

### 13.2 Screen and interaction procedure

Expand28's complete route register for unauthenticated, private Starter/Pro and demo, including direct links/reload/back/forward/unknown/foreign/archived/terminal states. No GET/action page or mount effect may save, reserve, count, ship or change plan. Verify correct navigation grouping, card drilldown filters, query-page reset/restoration, source/reference links and browser-vs-API path separation. Demo form/action suffixes remain unavailable rather than becoming owner forms.

Use role/label/text-oriented locators and user interactions, not implementation class selectors, force clicks or suppressed validation to make a broken flow pass. Examine initial loading/empty/error, invalid filter, background-stale, dirty input, shortage/floor/plan block, pending, definite rejection, accepted-refresh-failed and unknown. Test IME composition/debounce/Enter versus submit, blank versus0, removal/reorder identity, new parent invalidating selections, complete unprechecked acknowledgements and source-revision conflicts.

Qualification of dirty navigation is explicit: app-controlled link/Back/Cancel/modal dismiss must provide the documented stay/leave behavior; actual native SPA history Back/Forward, hard reload, cross-origin exit and tab close are tested separately on the selected declarative router/browser. Record exactly which unload/history warnings are supported, require real user activation where applicable and never promise custom warning text/delivery. Do not switch router modes/use private APIs to hide a failing case. A native-warning limitation cannot lose application-lifetime posting recovery, persist private forms or be mislabeled cancel/rollback. Any required app-controlled guard failure remains open.

### 13.3 Accessibility/visual procedure

Use08's applicable [WCAG2.2 AA target](https://www.w3.org/TR/WCAG22/),26's actual token pairs/sizes and27's component behavior. Automated DOM/role/name checks complement manual keyboard/AT/visual inspection; [Playwright accessibility guidance](https://playwright.dev/docs/accessibility-testing) notes that automation alone misses manual issues. No new scanner dependency is installed by citing it. Add one only through33's task/version review if justified.

Check landmarks/skip link/headings, meaningful field labels/descriptions/errors and persistent summaries, password paste/manager/autocomplete, status/sign text beyond color, exact focus visibility/restoration, child-before-parent Escape, modal tab containment/reachable close, selector list/IME behavior and one nonduplicated live announcement. Exercise known-zero versus unavailable, stale/floor blocker links and unknown recovery using AT, not only a screenshot. A disabled button requires a reachable explanation; hiding demo actions does not replace its persistent notice.

Inspect normal/hover/focus/selected/error/disabled token combinations against08/26 contrast/target requirements on assembled screens. At200% text/browser zoom,320 CSS-pixel equivalent reflow, user text spacing, reduced motion and forced colors, no clipped essential lines/actions/focus or page-wide overflow may be disguised by shrinking text. Labeled local scroll is allowed for genuine two-dimensional tables; forms/reviews and sticky/modal actions still reflow. Test real browser zoom/OS settings where required, not a CSS scale transform pretending to be text zoom. Touch emulation cannot establish actual soft-keyboard occlusion; use native extension evidence for that claim.

Visual snapshots use synthetic data, stable layout and controlled nonessential animation/fonts in an isolated context. Review changed baselines against intended behavior; never auto-accept them to silence a regression or repaint a stock value. Screenshots of the public landing/demo slots require actual verified32 data and real running views under25, not UI mocks. Record capture revision/route/generated source ID/scope/date/viewport and review pixels/alt/captions/metadata for privacy.

## 14. Seed, build, environment and restore verification

Exercise32's exact v1 public manifest on a fresh isolated target, verify its literal source/quantity/status/revision/operation/contribution oracles, rerun unchanged and compare seed-owned business projections/hashes/timestamps/controls. No normal rerun may write merely to certify completion. Interrupt after each representative committed boundary, especially accepted response loss, non-keyed count review, zero post and final mutable price edit. Explicit resume keeps original frozen descriptors/keys; holes/edited prerequisites/unsafe binding stop writes. Later legitimate edits/archives and private owner credentials are preserved; overwritten non-keyed history remains unprovable rather than restored.

Test plan/verify no writes, missing/disabled/non-Pro/private/wrong-version target denial, no import/install/dev/startup/GET seed, no public credentials/reset and maintenance-before-publication. Seed/build/test manifests and key registries never appear in browser/public assets or source maps. Preserved unsafe drift makes public readiness unavailable rather than silently repaired. Deleting missing effect/source evidence is not a valid seed-resume shortcut.

Build/type/lint/format checks use actual33/04 configurations and locked graph. Verify built runtime contract exports in API/web, Node ESM compiled startup, correct output roots, no server/test/private configuration in browser bundles, native Argon2 behavior and deliberate install-script permissions on claimed platforms. A dev server or editor type resolution cannot establish production package/runtime correctness.

35's actual HTTPS/proxy/static/SPA/API/cookie/session/limiter/secret configuration needs an isolated deployed-style smoke lane on the recorded host. 36 supplies the authorized backup/restore procedure and chosen recovery objectives before they can be judged; this document sets no invented RPO/RTO or free-tier backup assumption. Restore into a distinct verified isolated target, keep it unpublished/write-stopped, reconcile source/balance/reservation/movement/event/operation/seed/lock/plan identities, apply the selected restored-session invalidation/handling and test current access before reopening. Rewound accepted history and old markers need explicit operational treatment, not a replacement posting to rediscover state.

A backup file's existence or successful connection does not pass restore. Record measured backup/restore/reconciliation time, exact environment/procedure and objectives/limitations. Missing target/procedure/topology leaves that required release check NOT RUN while independent tests continue. No actual deploy, purchase, credential rotation, destructive reset or remote communication is authorized by authoring this file.

## 15. Representative workload, boundaries and measurement

### 15.1 Workload profiles

These are selected qualification datasets, not product quotas or throughput guarantees. They stay isolated from the small public sample. Builders use bounded valid domain transactions and independent exact manifests; fixture setup time is recorded separately from request measurements. W34-R/L construction uses a separate run-owned setup job with a selected30-minute overall cap and one writer; each individual action still obeys31. This does not lengthen an integration test or application deadline. A setup timeout leaves the profile unqualified for measurement and follows guarded evidence/cleanup, not direct data import. Do not create a single opening over100 lines, patch state or disable real limits to construct them.

| Profile | Exact selected size / purpose |
| --- | --- |
| W34-S Sample |32's12 products,2 active warehouses,6 active/1 archived bins,7PO/8SO/4transfers/8counts and associated exact histories; UI/small-profile checks |
| W34-R Representative |1000 active products,2 active Pro warehouses,5 active bins each;950 products stocked20 in every bin,50 entirely known-zero products; workflow/history additions below |
| W34-L Row boundary | Private Pro,1 warehouse/10 bins/1000 stocked products with one positive opening per product/bin=10000 inventory rows and movements; add product1001 in just one bin for10001, without other derived-zero pairs |
| W34-B Byte/shape boundary | Independently sized CSV10MiB/+1 byte and largest legal100-line/200-allocation/placement records; separate low-level guard vectors for unreachable JSON/BSON byte caps |
| W34-F Fault/admission | Tiny valid fixtures for timing/rate/permit/driver failures so workload volume does not conceal causal outcomes |

All private Pro workload fixtures provision the configured synthetic owner as Starter, then perform the legitimate simulated upgrade before a second warehouse/transfer/export; they do not patch plan or borrow the demo's initial-Pro exception. W34-R uses stable short synthetic labels, one unit per product, INR configured before monetary data, default cost100/sales150 minor units, threshold5. Initial9500 positive balance tuples are built in95 opening transactions of100 lines; each100-line batch covers10 products across their10 bins so first-use revisions are explicit. Zero50 products remain absent at both warehouses, yielding100 derived warehouse-zero rows and9600 default active inventory rows.

Add200 one-line POs on distinct products1..200, round-robin warehouses within each state group:80 Issued ordered10;80 Partially Received ordered10/received2 into first bin;20 fully Received ordered10/received10;20 Draft ordered10. There are180 issues,100 receipts/movements and160 positive outstanding lines/POs. Add200 one-line SOs on products201..400, quantity2:80 Confirmed,60 Picked,40 Shipped,20 Draft, round-robin warehouse; greedy first-bin stock is sufficient. There are180 reservations (140active/40consumed),180 confirmations,100 picks,40 shipments/movements and520 sales events including200 creations.

Add20 transfers on products401..420, source first bin of warehouseA to second bin ofB, quantity3:10 fully Received and10 In Transit, giving30 transfer movements. Add20 posted counts on products421..440 inA's first bin:10 counted19 versus20 with required reason and10 zero variance, giving10 physical adjustments and20 real freshness posts. These disjoint product ranges prevent hidden competition/extra balance tuples. All histories are real services, no extra pseudo-movements.

The resulting representative profile has9500 actual balances/9600 default inventory rows,9680 physical movements (9500+100+40+30+10) and745 accepted operations (95opening+280purchasing+320sales+30transfer+20count). These counts are independent fixture assertions, not copied implementation totals. Current stock/commitment/reservation/low-stock/report expectations still reconcile from its explicit action manifest. All writes finish before the read-only workload sample unless a named concurrency case deliberately overlaps.

W34-L requires100 opening transactions of100 lines for10000 tuples, plus a separate positive new tuple for the10001 case; row overflow must reject complete export while matching JSON pagination stays truthful. Byte stress uses legal bounded Unicode/quote/name/source facts where possible and measures actual escaped UTF-8, not character counts or an unbounded string. Record unreachable shape limits honestly and unit-test their guard instead of bypassing schema to publish oversized invalid data.

### 15.2 Request cases, budgets and observations

Measure public/private sample reads and representative product/contact search, inventory warehouse/bin/known-zero/low-stock filters, all four report sorts/filters, source queues/details, allocation preview, dashboard, operation lookup and matching CSV. Include first page/deep valid page/no matches/max page size. Maximum100-line/200-allocation source cases use their separate W34-B fixture, not new writes that silently change frozen W34-R counts. Capture actual explain plans for expensive scoped predicates/sorts/joins, elapsed database observation/transaction/preparation/encoding, end-to-end time, encoded bytes/rows, error/admission counts, peak RSS/heap and resource cleanup. Use a supported plan-inspection procedure for the same scoped predicate on a quiescent target and measure actual snapshot operations separately; explain output alone is not a transaction-latency result. No assumed index-only substring/computed/known-zero acceleration.

For each normal read case perform3 warmups and20 measured requests at concurrency1, paced within production-like30/120/300-per-minute limits and recorded windows. Avoid unrelated active clients consuming its workspace/IP budget. CSV gets one warmup then20 measured preparations spread over enough real windows for3/min and the one-preparing permit. Pacing/fixture time is excluded from request latency but reported; do not fake limiter clocks or disable security to claim end-to-end capacity. Separate boundary/admission tests may use injected clock/store for deterministic policy behavior and are labeled accordingly.

Report p50/p95/max and every timeout/error; percentiles are descriptive, not a new latency SLA. Normal valid representative cases must satisfy30/31's existing database5s/lookup2s, mutation response15s/body8s/commit bounds, CSV snapshot5s/preparation10s and client read8s/lookup5s/mutation20s/export60s contracts as applicable. No timeout/response-limit/truncated success is accepted as normal profile success. Unknown classification under an intentional fault may be correct but does not count as a successful normal latency sample.

Qualify one declared API process and the actual replica-set/host resources; record warm/cold startup/restart separately and keep multi-member/Atlas claims distinct. Repeat affected measurements after a relevant query/index/serialization/resource change; do not rerun the entire workload after every cosmetic edit. A constrained host failure requires the owning35/31 design/budget review, not lowered write concern, arbitrary truncation, hidden error removal or an unapproved paid service.

### 15.3 Admission and resource fault boundaries

Test30's JSON262144-byte/depth12/query32/target4096/response2097152-byte limits and29's1048576-byte application BSON cap at their appropriate boundary/adjacent cases. A transport guard vector can validly reach the parser while later schema validation rejects; label that result rather than claim a huge valid domain object. At the maximum legal domain shape assert actual bytes and correct preflight behavior.

Check fixed-window login/bootstrap/general/public/private/business-write/expensive-read/CSV policies, remaining-window Retry-After and restart-local limitations. Exercise8192 active limiter keys and capacity failure through the bounded store/component, plus real HTTP representative admission/expiry/proxy/IPv6 cases; do not bombard a deployed target or trust spoofed forwarding headers to synthesize IPs. Test concurrent export permits, cursor cancellation, pool/server/commit/read timeout and no resource leak after completion/abort. Observe that a request timeout cannot silently extend by each retry or schedule another application commit after its deadline.

## 16. Runner policy, flakiness and change scope

Initial gate suites use retries=0 at Vitest/Playwright layer. Do not automatically rerun a failed stock-mutating journey against dirty state. [Playwright retries](https://playwright.dev/docs/test-retries) are test-runner behavior, not business idempotency. An explicit diagnostic rerun uses a fresh owned fixture or verified original intent as the case requires, preserves the first failure and records the subsequent outcome/revision. A flaky test is investigated; a second pass does not erase its failure or justify quarantining required acceptance silently.

Unit/component responses may be mocked for a named presentation branch, with real server/schema coverage elsewhere. Full stock/security/recovery browser acceptance uses the real isolated API/database. Route interception can suppress/delay output but must not fabricate the underlying accepted operation. Test helpers cannot pass their own totals as server responses and then certify inventory correctness. Avoid shared account mutations across workers, fixed timing sleeps, global cache leakage and arbitrary selector/animation workarounds.

Run task-relevant checks and required phase exits, fix introduced failures and reuse valid evidence against unchanged code. Broadening is justified by affected contracts/consumers, failures, new risks or release gates. Documentation-only work uses content/path/consistency review; reversible low-impact edits do not need tests that mirror implementation. A required check unable to run is NOT RUN with exact dependency and next action, not PASS with a screenshot slot or planned command. Pre-existing unrelated failures are identified separately; do not suppress assertions, widen unsafe casts/exclusions, change fixture quantities or reduce requirements to produce green output.

## 17. Evidence, completion and release exits

Use the planned [Evidence README](Implementation/Evidence/README.md), [progress](Implementation/PROGRESS.md), [handoff](Implementation/HANDOFF.md), [blockers](Implementation/BLOCKERS_AND_OPEN_QUESTIONS.md) and [release checklist](Implementation/RELEASE_ACCEPTANCE_CHECKLIST.md) when actually present during implementation. The current one-file authoring request creates none. Each evidence record includes task/check/requirement/AS references, revision/change context, date/timezone, exact command/procedure and fixture/run identity, actual runtime/topology/browser/AT/configuration, expected assertion, actual outcome, artifact links, limitations and next action.

Use PASS/FAIL/NOT RUN consistently. Task/progress states remain NOT STARTED/IN PROGRESS/BLOCKED/DONE under AGENTS; local V34/F34/W34 definitions are not their own live tracker. A phase exits only when its task checks and defined exits agree; release also needs full relevant requirement/criterion bindings, required matrix/workload/operational evidence and no hidden failed/unknown check. Coverage reports may expose unexercised branches but no arbitrary line-coverage percentage proves these invariants. Record skipped/unsupported/manual scope explicitly; do not convert it into evidence for every browser/criterion.

Artifacts contain synthetic data only and still require secret review. Secret-bearing assertions use redacted or boolean diagnostics so a failing expect cannot print a password/hash, CSRF or Set-Cookie value into the report. Automatic credential-form screenshots are disabled unless their safe capture/redaction procedure is established. Default retained traces/videos/auth-state files are off for authenticated/credential flows; capture minimal safe screenshots/summaries where appropriate. If local diagnostic traces are explicitly enabled, quarantine them in access-controlled temporary storage, inspect/extract redacted evidence and never upload/commit raw cookies, CSRF/passwords, operation keys/digests or private bodies. [Playwright trace viewer](https://playwright.dev/docs/trace-viewer) can expose DOM/network details, and [authentication guidance](https://playwright.dev/docs/auth) warns that saved state may impersonate a test account. Use isolated in-memory contexts or run-owned temporary auth state, never a committed storage-state fixture. No external trace upload/communication is authorized here.

Passing rows must identify whether evidence is static inspection, pure/component, real API/replica-set, actual browser/visual/manual or deployed/restore. One screenshot cannot establish a direct API denial; a mock transaction cannot prove rollback; a successful connection cannot prove restore. Keep optional logs after known commit separate from required audit correctness. Preserve unresolved business outcomes and required NOT RUN items through handoff rather than deleting evidence or declaring a new intent safe.

## 18. Implementation dependency and handoff

Foundation [P01-S01](Implementation/Phase_01_Foundation_and_Tooling/P01-S01_Repository_Tooling_and_Application_Scaffolds.md) owns actual scripts/type/build/package/test configuration; [P01-S02](Implementation/Phase_01_Foundation_and_Tooling/P01-S02_Database_Replica_Set_and_Test_Infrastructure.md) establishes isolated replica-set/schema/index/app/fixture infrastructure. Domain sprints implement their early contract/negative/race checks alongside features; [P11-S02](Implementation/Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S02_Seeded_Pro_Demo_Read_Only_Access_and_Data_Redaction.md) integrates the verified sample, not initial permission to add security later. Actual test files/check bindings and release work follow the master plan rather than this document becoming another task list.

| Boundary | Fixed here / remaining dependency |
| --- | --- |
| Q-001/Q-005 allocation/count consistency | Named valid/race/fault fixtures, whole-source/zero/floor/phantom/generation procedures; actual31 services/driver evidence still required |
| Q-002/Q-003 reports | Independent metric/matching26/date/snapshot/encoding/workload procedures and C32-01 reconciliation; actual queries/index plans/results and owning23 correction when requested |
| Q-004/Q-006 precision/recovery | Boundary/canonical/old-revision/unknown/marker/epoch/fault assertions; actual shared schema/transaction/client implementation and honest outcomes |
| Q-007 through Q-009 public/archive/plan | Direct demo/export/projection checks, full dependency/usage races and legal/anomaly separation; real server/bundle/UI evidence |
| Q-010 verification matrix/workload | Declared tools/levels, browser/layout/AT scope, representative and boundary datasets/budgets; measured actual versions/resources/results before qualification |
| Q-011/Q-012 environment/access/operations | Safe test target/session/native/proxy/failover/restore obligations; exact35/36 target/commands/recovery objectives and observed outcomes remain required |
| 37/control records | Bind every actual requirement/criterion/task/test/manual procedure and evidence; carry FAIL/NOT RUN/uncertain limitations without competing checkboxes |

Official references above were reviewed on2026-12-03 for relevant protocol/testing semantics, not as proof of installed pins or a verified browser/native device. All V34 checks and runtime claims remain NOT RUN at this authoring step. Carry these selected procedures/data contracts into later environment/operations/traceability documents and authorized implementation. Only this file is authored; existing specifications/index, source/configuration, test/seed data, assets, databases and implementation records remain unchanged.

# P09-S01 - Bin counts, variance review and stale balances

> Implementation status: DONE
> Work mode: IMPLEMENTATION; qualification belongs to P14-S10
> Updated: 2026-12-11 (Asia/Calcutta)

## 1. Sprint objective, outcomes and scope

Deliver the implementation outcomes in the active task index below. Inspect real prerequisite code and owning specifications before use. P00 establishes the requirements/contracts baseline; it does not claim application behavior. P12 addresses known implementation gaps; P13 prepares deployment tooling and drafts. Actual deployment/publication is separately authorized.

P00–P13 DONE means implementation complete and buildable. Test authoring/execution, evidence, browser/AT qualification and formal reconciliation are owned by [P14](../Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md). Continue dependency-ready development without requesting a qualification-mode decision.

## 2. Authority and exact contract reading

Read [AGENTS](../../../AGENTS.md), [protocol](../AGENT_PROTOCOL.md), [phase](00_Phase_Plan.md), [master](../00_Master_Implementation_Plan.md) and each task's exact contracts. Product behavior, storage/wire rules, transaction safety, accessibility implementation and runtime recovery remain required.

## 5. Task index and intended execution order

| Task | Implementation outcome | Status / kind | P14 qualification owner |
| --- | --- | --- | --- |
| [P09-S01-T001](#p09-s01-t001) | Establish actual count, stock-freshness and current-access readiness | DONE | [P14-S10-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t001) |
| [P09-S01-T002](#p09-s01-t002) | Integrate fixed count, snapshot and source-action contracts | DONE | [P14-S10-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t002) |
| [P09-S01-T003](#p09-s01-t003) | Implement coherent fixed capture and durable zero identities | DONE | [P14-S10-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t003) |
| [P09-S01-T004](#p09-s01-t004) | Implement saved entries and review-invalidation policy | DONE | [P14-S10-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t004) |
| [P09-S01-T005](#p09-s01-t005) | Deliver fixed scope selection, entry forms and bounded count reads | DONE | [P14-S10-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t005) |
| [P09-S01-T006](#p09-s01-t006) | Deliver saved complete review and authorized floor preview | DONE | [P14-S10-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t006) |
| [P09-S01-T007](#p09-s01-t007) | Deliver explicit whole recount and unposted cancellation | DONE | [P14-S10-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t007) |
| [P09-S01-T008](#p09-s01-t008) | Qualify durable freshness, current eligibility and zero-use boundaries | MIGRATED | [P14-S10-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t008) |
| [P09-S01-T009](#p09-s01-t009) | Prove first-row, source-control faults and valid S01 races | MIGRATED | [P14-S10-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t009) |
| [P09-S01-T010](#p09-s01-t010) | Qualify non-keyed uncertainty and current source/form lifetimes | MIGRATED | [P14-S10-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t010) |
| [P09-S01-T011](#p09-s01-t011) | Verify both-plan scope, floor privacy and fixed-demo denial | MIGRATED | [P14-S10-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t011) |
| [P09-S01-T012](#p09-s01-t012) | Qualify current UI, bounded reads and independent snapshot oracles | MIGRATED | [P14-S10-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t012) |
| [P09-S01-T013](#p09-s01-t013) | Validate real reviewed-generation handoff to posting sprint | MIGRATED | [P14-S10-T013](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t013) |
| [P09-S01-T014](#p09-s01-t014) | Reconcile current sprint acceptance and resumable records | MIGRATED | [P14-S10-T014](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t014) |

## 6. Atomic tasks

### P09-S01-T001

**Establish actual count, stock-freshness and current-access readiness**

- [x] P09-S01-T001 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p09-stock-counts-adjustments; attached isolated worktree from main de1d089 |
| Execution/evidence | Inspected integrated main de1d089, canonical stock/commitment controls, private access and both-plan count eligibility; reused existing owners. Workspace typecheck, production build and changed-source lint PASS; qualification remains P14-S10. |
| Blocking condition | None for implementation; P14 qualification remains pending. |
| Qualification owner | [P14-S10-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t001) |

#### 1. Objective and scope

Assess actual P04-S02 canonical balance/first-row/freshness/control and current P02/P03 owner/scope/master services before count consumers. Preserve existing foundation results without inferring a functioning count or stock platform.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete current outcome | Assess actual P04-S02 canonical balance/first-row/freshness/control and current P02/P03 owner/scope/master services before count consumers. Preserve existing foundation results without inferring a functioning count or stock platform. | FR-CNT-001/002 supporting; NFR-005/012/018; AS-018-C07; P09 §§4-6; master §7.10; schedule P04-S02→P09-S01; D22/29-31; protocol startup |
| Affected actual consumer/interface | No prior phase checkbox/model treated as producer; No second balance/count engine or raw normal source fixture; No application/DB/operator/seed/reset run implied by readiness authoring | P09 §§4-6; master §7.10; schedule P04-S02→P09-S01; D22/29-31; protocol startup; canonical ownership in D04 |
| Later/excluded boundary | Only count.post is K and S02. No new stock engine, raw normal source, accepted post/zero movement fixture, automatic recount/replay, full P09/M4/system/host/restore claim | Parent phase; D22/29/30/31; D11; central S01→S02 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CNT-001/002 supporting; NFR-005/012/018; AS-018-C07; P09-ENTRY-003/004; protocol | P09 §§4-6; master §7.10; schedule P04-S02→P09-S01; D22/29-31; protocol startup | Actual consumed capability map: Exact current usable canonical row/freshness/control/access/master service or precise missing capability recorded, no model/checked predecessor/raw source proof | P09-S01-T001-AC-001 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001/002 supporting; NFR-005/012/018; AS-018-C07; P09-ENTRY-005; NFR-012 | P09 §§4-6; master §7.10; schedule P04-S02→P09-S01; D22/29-31; protocol startup | Safe normal fixtures and required resources: Owned current scope/normal provenance/required replica/browser/AT/cleanup mapped; independent no-R/component not missing normal branch PASS | P09-S01-T001-AC-002 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001/002 supporting; NFR-005/012/018; AS-018-C07; AS-018-C07 | P09 §§4-6; master §7.10; schedule P04-S02→P09-S01; D22/29-31; protocol startup | Honest existing result/later scope: Preserve recorded local P01/DEC-021 caveat, no P09 normal app/security/count/AT/host/restore PASS inferred; next action exact | P09-S01-T001-AC-003 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assigned scope/root/phase/protocol; T001 readiness map | entry | Authorized task, sole active owner, actual branch/worktree/status/current source/scripts/isolated target and no conflicting writer | NOT RUN; Unassigned | Claim task through protocol; preserve unrelated work and inspect actual applicable instructions | Assess exact task scope/dependencies before mutation |
| Planned P09-S02 actual count.post and source-specific post consumers; atomic association UNBOUND | downstream | Final fresh whole-count atomic floor/reason/H=counted/R unchanged/nonzero movements/zero stock freshness/currency/source/accepted/journal/driver/history/current post UI | NOT RUN; not delivered by this source sprint | S01 never claims actual posting, used/completed-zero or full count family/host/restore acceptance | Pass only earned current source/control/interface; leave exact later assertions open |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Documents/Implementation/Phase_04_Inventory_Core_and_Stock_Integrity/P04-S02_Atomic_Posting_Idempotency_and_Concurrency.md; current P02/P03 producer records | Existing authored producers, actual capabilities/evidence must be inspected | Verify ordinary mutation/current auth/master/canonical row/control/freshness/read services | No prior phase checkbox/model treated as producer |
| backend/src/modules/counts/models/stockCount.model.ts; canonical inventory/database/public collaborators | Present foundation model/Core, operational count services not observed | Inspect actual schema/row/control/source/read and normal stock/commitment writer readiness | No second balance/count engine or raw normal source fixture |
| backend/tests/support/replicaSet.ts; existing Evidence guide; current manifests/targets | Existing foundation harness/policy, no P09 evidence | Establish owned isolated normal fixtures/resource/cleanup/current browser/AT readiness | No application/DB/operator/seed/reset run implied by readiness authoring |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual instructions/branch/status/writer scope, phase/master/schedule/protocol/source/control/evidence, preserving unrelated changes.
2. Inspect real P04 balance tuple/zero materialization/stock freshness versus control revision/ordinary mutation/firstUse/opening/history and coherent read primitives; P01 model/Core/harness evidence is supporting only.
3. Verify actual configured owner/session/CSRF/workspace, both-plan count eligibility and current product/bin/warehouse/unit/archive interfaces. Counts are not transfer-Pro actions.
4. Identify normal stock/reservation/away-and-back producers for each required branch, including actual P06 commitments where R4/blockers are asserted. No orphan R or universal new P05-P08 hard entry; missing current branch stays open.
5. Inspect actual manifests/run-owned replica/browser/AT/resource budgets/quiescent cleanup and record exact ready/missing interface/affected task/next action. Assessment can start without assuming its own future readiness proof.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P09-S01-T001-AC-001 | Inspect source/producers/evidence | Exact current usable canonical row/freshness/control/access/master service or precise missing capability recorded, no model/checked predecessor/raw source proof | P09-ENTRY-003/004; protocol | P09-S01-T001-VERIFY-001 |
| P09-S01-T001-AC-002 | Inspect actual stock/R/away-back producers and isolated targets/scripts | Owned current scope/normal provenance/required replica/browser/AT/cleanup mapped; independent no-R/component not missing normal branch PASS | P09-ENTRY-005; NFR-012 | P09-S01-T001-VERIFY-002 |
| P09-S01-T001-AC-003 | Review local foundation/current records and next consumer | Preserve recorded local P01/DEC-021 caveat, no P09 normal app/security/count/AT/host/restore PASS inferred; next action exact | AS-018-C07 | P09-S01-T001-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S10-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t001). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P09-S01-T002

**Integrate fixed count, snapshot and source-action contracts**

- [x] P09-S01-T002 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p09-stock-counts-adjustments; attached isolated worktree from main de1d089 |
| Execution/evidence | Closed count/snapshot/query/floor/error DTOs exported; corrected root count model index registration without schema apply. Workspace typecheck, production build and changed-source lint PASS; qualification remains P14-S10. |
| Blocking condition | None for implementation; P14 qualification remains pending. |
| Qualification owner | [P14-S10-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t002) |

#### 1. Objective and scope

Integrate exact fixed source/snapshots/generation/entry/review/recount/cancel/read/floor contracts in canonical counts/inventory/shared owners. Establish non-keyed S01 actions and both-plan access without selecting posting implementation or another ledger.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete current outcome | Integrate exact fixed source/snapshots/generation/entry/review/recount/cancel/read/floor contracts in canonical counts/inventory/shared owners. Establish non-keyed S01 actions and both-plan access without selecting posting implementation or another ledger. | FR-CNT-001/002; BR-003/015/020/024/025; NFR-004; D22 §§3-5/8/10; D29 §§4/7/11/15-18; D30 §§1-6/11/14-15; D31 §§4/12.1-12.2/16 |
| Affected actual consumer/interface | Actual API/form/read consumers; No mutable snapshot engine/event collection/accepted K action for S01; Schema component proof not real capture/review/current source | D22 §§3-5/8/10; D29 §§4/7/11/15-18; D30 §§1-6/11/14-15; D31 §§4/12.1-12.2/16; canonical ownership in D04 |
| Later/excluded boundary | Only count.post is K and S02. No new stock engine, raw normal source, accepted post/zero movement fixture, automatic recount/replay, full P09/M4/system/host/restore claim | Parent phase; D22/29/30/31; D11; central S01→S02 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CNT-001/002; BR-003/015/020/024/025; NFR-004; D29 §11; D30 §11; BR-003/024 | D22 §§3-5/8/10; D29 §§4/7/11/15-18; D30 §§1-6/11/14-15; D31 §§4/12.1-12.2/16 | Exact fixed source/input boundary: Closed CountCreate/fixed scope/complete supplied entries/null versus zero/reason and finite DTO identities/bounds exact; no client snapshot/variance/generation/extra line or Pro-only feature | P09-S01-T002-AC-001 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001/002; BR-003/015/020/024/025; NFR-004; D29 §§11/15-18; BR-025 | D22 §§3-5/8/10; D29 §§4/7/11/15-18; D30 §§1-6/11/14-15; D31 §§4/12.1-12.2/16 | Snapshot/review/history canonical model: One canonical source/row, immutable initial snapshot/shared durable balance identity, exact current generation/ReviewStamp/terminal historical context and named constraint ownership | P09-S01-T002-AC-002 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001/002; BR-003/015/020/024/025; NFR-004; D22/28/30/31; D04 §7 | D22 §§3-5/8/10; D29 §§4/7/11/15-18; D30 §§1-6/11/14-15; D31 §§4/12.1-12.2/16 | Non-keyed and current-plan classification: All S01 source actions protected W/no accepted posting replay or marker; counts both plans, only S02 count.post K/no source stock engine in contracts | P09-S01-T002-AC-003 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assigned scope/root/phase/protocol; T001 readiness map | entry | Authorized task, sole active owner, actual branch/worktree/status/current source/scripts/isolated target and no conflicting writer | NOT RUN; Unassigned | Claim task through protocol; preserve unrelated work and inspect actual applicable instructions | Assess exact task scope/dependencies before mutation |
| P09-S01-T001 | entry | Establish actual count, stock-freshness and current-access readiness; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| Planned P09-S02 actual count.post and source-specific post consumers; atomic association UNBOUND | downstream | Final fresh whole-count atomic floor/reason/H=counted/R unchanged/nonzero movements/zero stock freshness/currency/source/accepted/journal/driver/history/current post UI | NOT RUN; not delivered by this source sprint | S01 never claims actual posting, used/completed-zero or full count family/host/restore acceptance | Pass only earned current source/control/interface; leave exact later assertions open |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/counts/; packages/contracts/src/index.ts; packages/contracts/tests/ | Planned counts area, common contracts present | Strict CountCreate/CountPatch/Expected commands/finite StockCount/CountRow/CountEligibility/FloorQuery DTOs | Actual API/form/read consumers |
| backend/src/modules/counts/models/stockCount.model.ts; canonical stockBalance/reservation owners and setup/index owner | Present foundation model, exact completeness inspect | Fixed line/snapshot/initial-current generation/ReviewStamp/cancel/history and named scoped constraints | No mutable snapshot engine/event collection/accepted K action for S01 |
| backend/tests/integration/schema.validators.test.ts; targeted canonical index/schema tests | Existing/planned meaningful affected checks | Strict fixed identities/null versus zero/range/variance/BSON/state/revision/export constraints | Schema component proof not real capture/review/current source |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Read exact D22/29/30/31 with explicit root/D22/D28 counts on Starter and Pro; interpret compact protected W registry notation consistently, never copy transfer Pro admission.
2. Integrate CountCreate fixed warehouse/bin/products ProductSelect and CountPatch Expected+entries/reason: entries when supplied every fixed line exactly once, counted null or nonnegative InQty. No client expected H/R/variance/balance/generation/location/product scope replacement.
3. Integrate exact finite StockCount snapshots/ReviewStamp/eligibility/terminal null/history and bounded FloorBlocker/query/context DTOs. Separate current observation from initial/final source and source revision from balance freshness/control/master revision/generation.
4. Inspect canonical model/index/validators and runtime exports; retain one count owner/line IDs/original snapshot and no unbounded recount history, stock clone, usage counter or new operation schema.
5. Confirm create/save/review/recount/cancel are protected non-keyed W; only future count.post is K. No marker/PublicAction/durable accepted ledger for these S01 commands. Targeted meaningful schema/BSON/numeric/identity/boundary/export checks as affected, record actual consumers.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P09-S01-T002-AC-001 | Validate legitimate create/patch/Expected/DTO and invalid fields/identity/range/state | Closed CountCreate/fixed scope/complete supplied entries/null versus zero/reason and finite DTO identities/bounds exact; no client snapshot/variance/generation/extra line or Pro-only feature | D29 §11; D30 §11; BR-003/024 | P09-S01-T002-VERIFY-001 |
| P09-S01-T002-AC-002 | Inspect actual validators/indexes/revision/null/generation shapes | One canonical source/row, immutable initial snapshot/shared durable balance identity, exact current generation/ReviewStamp/terminal historical context and named constraint ownership | D29 §§11/15-18; BR-025 | P09-S01-T002-VERIFY-002 |
| P09-S01-T002-AC-003 | Consume shared contracts/registry across actual protected API/web | All S01 source actions protected W/no accepted posting replay or marker; counts both plans, only S02 count.post K/no source stock engine in contracts | D22/28/30/31; D04 §7 | P09-S01-T002-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S10-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t002). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P09-S01-T003

**Implement coherent fixed capture and durable zero identities**

- [x] P09-S01-T003 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p09-stock-counts-adjustments; attached isolated worktree from main de1d089 |
| Execution/evidence | Atomic fixed active scope capture, stable line and durable zero identities, original/current snapshots, monotonic unit use and balance controls. Workspace typecheck, production build and changed-source lint PASS; qualification remains P14-S10. |
| Blocking condition | None for implementation; P14 qualification remains pending. |
| Qualification owner | [P14-S10-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t003) |

#### 1. Objective and scope

Implement actual protected count creation as one current guarded write transaction: immutable single bin/product scope, coherent initial/current H/R/revision snapshots and canonical zero materialization where absent, with no stock/movement/permanent currency lock.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete current outcome | Implement actual protected count creation as one current guarded write transaction: immutable single bin/product scope, coherent initial/current H/R/revision snapshots and canonical zero materialization where absent, with no stock/movement/permanent currency lock. | FR-CNT-001; BR-003/015/020/024/025; NFR-005/012; AS-008-C06; D22 §§3-4; D29 §§4/7/11; D30 CountCreate; D31 §§4/8/12.1/14; P09-GATE-002 |
| Affected actual consumer/interface | No GET capture/client snapshot/direct stock editor; Single caller session/sequential operations, no duplicate tuple; No posting/accepted ledger/positive stock/first permanent lock; No raw positive count/balance/future Reviewed source | D22 §§3-4; D29 §§4/7/11; D30 CountCreate; D31 §§4/8/12.1/14; P09-GATE-002; canonical ownership in D04 |
| Later/excluded boundary | Only count.post is K and S02. No new stock engine, raw normal source, accepted post/zero movement fixture, automatic recount/replay, full P09/M4/system/host/restore claim | Parent phase; D22/29/30/31; D11; central S01→S02 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CNT-001; BR-003/015/020/024/025; NFR-005/012; AS-008-C06; FR-CNT-001; D22 §4; D31 §12.1 | D22 §§3-4; D29 §§4/7/11; D30 CountCreate; D31 §§4/8/12.1/14; P09-GATE-002 | Normal fixed coherent baseline: One source 201/Location, fixed server line IDs/coherent same initial-current H/R/revision/generation 1/null counts/variance; every selected product only/omitted scope untouched | P09-S01-T003-AC-001 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001; BR-003/015/020/024/025; NFR-005/012; AS-008-C06; AS-008-C06; V31-09 supporting; P09-V02 | D22 §§3-4; D29 §§4/7/11; D30 CountCreate; D31 §§4/8/12.1/14; P09-GATE-002 | Absent durable zero and no physical effect: One real canonical initialized zero tuple/source snapshot, genuine unit/dependency/control, no H/R/movement/reservation/opening/permanent currency lock/accepted operation; no GET materialization | P09-S01-T003-AC-002 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001; BR-003/015/020/024/025; NFR-005/012; AS-008-C06; BR-003/020/024; D29/D30 | D22 §§3-4; D29 §§4/7/11; D30 CountCreate; D31 §§4/8/12.1/14; P09-GATE-002 | Current immutable scope and source rejection: Exact safe rejection/no partial source/zero/unit/use/control facts; scope immutable and proper current revision/unit constraints, no implicit product substitution | P09-S01-T003-AC-003 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001; BR-003/015/020/024/025; NFR-005/012; AS-008-C06; D22 §4.2; D31 control/revision rules | D22 §§3-4; D29 §§4/7/11; D30 CountCreate; D31 §§4/8/12.1/14; P09-GATE-002 | Capture quantities versus bookkeeping: H=10 / R=4 / A=6/freshness/firstUse unchanged on existing row, source expected H10 not available 6, actual controls genuine and source captures no physical verification/freeze | P09-S01-T003-AC-004 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assigned scope/root/phase/protocol; T001 readiness map | entry | Authorized task, sole active owner, actual branch/worktree/status/current source/scripts/isolated target and no conflicting writer | NOT RUN; Unassigned | Claim task through protocol; preserve unrelated work and inspect actual applicable instructions | Assess exact task scope/dependencies before mutation |
| P09-S01-T002 | entry | Integrate fixed count, snapshot and source-action contracts; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| Actual P04-S02 and relevant P02/P03 current authority/master/stock/control capability | before action | Use genuine canonical balances, durable identity/business stock freshness/internal source-master controls and scoped current owner/eligible product/unit/bin; per-assertion normal producer where needed | Foundation inspected only; current count capability NOT RUN | Bind actual upstream task/evidence from existing records; precise absent branch stays open, no raw positive fixture/whole-phase assumption | Verify safe owned replica/API/current session before runtime procedure |
| Planned P09-S02 actual count.post and source-specific post consumers; atomic association UNBOUND | downstream | Final fresh whole-count atomic floor/reason/H=counted/R unchanged/nonzero movements/zero stock freshness/currency/source/accepted/journal/driver/history/current post UI | NOT RUN; not delivered by this source sprint | S01 never claims actual posting, used/completed-zero or full count family/host/restore acceptance | Pass only earned current source/control/interface; leave exact later assertions open |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/counts/counts.routes.ts; counts.controller.ts; counts.service.ts; counts.mapper.ts | Planned representative files, reuse actual equivalents | POST /stock-counts normal non-keyed 201 Draft/Location and trusted fixed snapshots | No GET capture/client snapshot/direct stock editor |
| backend/src/modules/inventory/ canonical row/control primitives; database/Core and product/warehouse/bin collaborators | Present foundation models, actual P04/P02/P03 services prerequisite | Genuine current scope/unit/dependency/balance control and canonical zero first row | Single caller session/sequential operations, no duplicate tuple |
| backend/src/modules/counts/models/stockCount.model.ts; packages/contracts/src/counts/ | Present/planned canonical source/contracts | Stable server count/reference/lines/initial-current snapshot/times/generation 1/null entry | No posting/accepted ledger/positive stock/first permanent lock |
| backend/tests/integration/counts.capture.test.ts; backend/tests/unit/ | Planned actual normal capture/zero/no-effect/negative cases | Independent coherent snapshots/identity/control/unit/source/scope assertions | No raw positive count/balance/future Reviewed source |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate current configured owner/workspace/origin/CSRF/both-plan and exact selected product/bin/warehouse revisions/parents; one fixed active bin and 1–100 distinct products, no hidden whole-warehouse scope.
2. Use one current genuine user/workspace/master/product-unit/balance-control boundary and sequential same-session operations. Set monotonic product use with correct current unit/snapshot semantics, direct scope dependencies and checked row identity.
3. For absent exact product/bin tuple create guarded canonical zero (revision/control initialized per D31), not a GET-derived zero or positive opening. Existing balance capture/control-only does not change H/R/business freshness/firstUse.
4. Capture all selected real balance IDs/current H/R/freshness at one coherent point, store same initial/current snapshots/initialCapturedAt/capturedAt/generation 1/count and variance null, Draft/no active review/post/cancel, all atomic with source/unit/zero/dependency facts.
5. Preserve configured currency/monetary guards but do not establish permanent posting lock, movement/reservation/H/R effect or accepted posting identity. Omitted products remain out of scope, fixed IDs/parents cannot later edit.
6. Verify normal multi-line existing/absent capture, product/bin/scope/scalar/foreign negatives, no side-effect ordinary reads and exact source/row/unit/control/lock facts. T009 broad first-row/fault contention, actual UI T005.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P09-S01-T003-AC-001 | Real current both-plan owner/active scope and existing balance products | One source 201/Location, fixed server line IDs/coherent same initial-current H/R/revision/generation 1/null counts/variance; every selected product only/omitted scope untouched | FR-CNT-001; D22 §4; D31 §12.1 | P09-S01-T003-VERIFY-001 |
| P09-S01-T003-AC-002 | Normal selected product/bin with absent balance, explicit create | One real canonical initialized zero tuple/source snapshot, genuine unit/dependency/control, no H/R/movement/reservation/opening/permanent currency lock/accepted operation; no GET materialization | AS-008-C06; V31-09 supporting; P09-V02 | P09-S01-T003-VERIFY-002 |
| P09-S01-T003-AC-003 | Wrong/inactive/foreign parent/product/duplicate/scope/range/client expected or generation fields | Exact safe rejection/no partial source/zero/unit/use/control facts; scope immutable and proper current revision/unit constraints, no implicit product substitution | BR-003/020/024; D29/D30 | P09-S01-T003-VERIFY-003 |
| P09-S01-T003-AC-004 | Existing H=10 / R=4 and capture/read/review-stage controls | H=10 / R=4 / A=6/freshness/firstUse unchanged on existing row, source expected H10 not available 6, actual controls genuine and source captures no physical verification/freeze | D22 §4.2; D31 control/revision rules | P09-S01-T003-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S10-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t003). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P09-S01-T004

**Implement saved entries and review-invalidation policy**

- [x] P09-S01-T004 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p09-stock-counts-adjustments; attached isolated worktree from main de1d089 |
| Execution/evidence | Revision-protected complete-entry/partial-value saves, exact variance, nullable normalized reason, no-op preservation and Reviewed edit invalidation. Workspace typecheck, production build and changed-source lint PASS; qualification remains P14-S10. |
| Blocking condition | None for implementation; P14 qualification remains pending. |
| Qualification owner | [P14-S10-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t004) |

#### 1. Objective and scope

Deliver normal Draft full fixed-line counted/reason saves, null versus explicit zero and the bounded transition policy that T006 consumes for Reviewed edits. Server variance uses captured H; no scope/snapshot/generation/stock updates. Actual normal Reviewed→edit/no-op/re-review integration is owned by T006 once its review producer exists.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete current outcome | Deliver normal Draft full fixed-line counted/reason saves, null versus explicit zero and the bounded transition policy that T006 consumes for Reviewed edits. Server variance uses captured H; no scope/snapshot/generation/stock updates. Actual normal Reviewed→edit/no-op/re-review integration is owned by T006 once its review producer exists. | FR-CNT-001/002; BR-003/015; NFR-004/007/008; AS-008-C06; D22 §§3/5/6; D29 §11; D30 CountPatch/no-op; D31 §12.1 |
| Affected actual consumer/interface | No stock/accepted action/partial hidden scope update; No raw expected/variance/generation or request post reason; Actual input forms T005, review producer T006 | D22 §§3/5/6; D29 §11; D30 CountPatch/no-op; D31 §12.1; canonical ownership in D04 |
| Later/excluded boundary | Only count.post is K and S02. No new stock engine, raw normal source, accepted post/zero movement fixture, automatic recount/replay, full P09/M4/system/host/restore claim | Parent phase; D22/29/30/31; D11; central S01→S02 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CNT-001/002; BR-003/015; NFR-004/007/008; AS-008-C06; FR-CNT-001; AS-008-C06; D30 CountPatch | D22 §§3/5/6; D29 §11; D30 CountPatch/no-op; D31 §12.1 | Deliberate null/zero and complete line arithmetic: All fixed identities retained, supplied entries exact full set, server counted-minus-H or null and valid saved reason, no blank→0/prefill or hidden dropped product | P09-S01-T004-AC-001 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001/002; BR-003/015; NFR-004/007/008; AS-008-C06; D29 §11; D30; BR-015 | D22 §§3/5/6; D29 §11; D30 CountPatch/no-op; D31 §12.1 | Review-invalidation policy and real Draft revision behavior: Material Reviewed edit policy clears active review/becomes Draft; fresh unchanged policy retains material state, stale source conflicts. Actual normal Reviewed roundtrip is T006's required consumer integration, not claimed by this bounded provider | P09-S01-T004-AC-002 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001/002; BR-003/015; NFR-004/007/008; AS-008-C06; BR-003/024; AS-008-C06 | D22 §§3/5/6; D29 §11; D30 CountPatch/no-op; D31 §12.1 | Full invalid/terminal save safety: Exact safe rejection and no partial accepted entries/source changes or stock effect/operation; no request reason override to future post or auto rebase | P09-S01-T004-AC-003 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assigned scope/root/phase/protocol; T001 readiness map | entry | Authorized task, sole active owner, actual branch/worktree/status/current source/scripts/isolated target and no conflicting writer | NOT RUN; Unassigned | Claim task through protocol; preserve unrelated work and inspect actual applicable instructions | Assess exact task scope/dependencies before mutation |
| P09-S01-T002 | entry | Integrate fixed count, snapshot and source-action contracts; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T003 | entry | Implement coherent fixed capture and durable zero identities; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| Actual P04-S02 and relevant P02/P03 current authority/master/stock/control capability | before action | Use genuine canonical balances, durable identity/business stock freshness/internal source-master controls and scoped current owner/eligible product/unit/bin; per-assertion normal producer where needed | Foundation inspected only; current count capability NOT RUN | Bind actual upstream task/evidence from existing records; precise absent branch stays open, no raw positive fixture/whole-phase assumption | Verify safe owned replica/API/current session before runtime procedure |
| T006 actual saved-review producer/Reviewed edit consumer | downstream | This bounded save/policy provider must be consumed by normal review→edit/no-op/re-review before T006/S01 handoff | NOT RUN; T006 not yet executed | T004 normal Draft and policy assertions do not require future normal Reviewed PASS or claim it | Deliver tested provider first, then T006 closes actual normal Reviewed roundtrip |
| Planned P09-S02 actual count.post and source-specific post consumers; atomic association UNBOUND | downstream | Final fresh whole-count atomic floor/reason/H=counted/R unchanged/nonzero movements/zero stock freshness/currency/source/accepted/journal/driver/history/current post UI | NOT RUN; not delivered by this source sprint | S01 never claims actual posting, used/completed-zero or full count family/host/restore acceptance | Pass only earned current source/control/interface; leave exact later assertions open |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/counts/counts.routes.ts; counts.controller.ts; counts.service.ts; counts.mapper.ts | Planned canonical source owner/reuse actual capture service | PATCH /stock-counts/:id normal protected non-keyed CountPatch | No stock/accepted action/partial hidden scope update |
| packages/contracts/src/counts/; canonical model/source revision/current helpers | T002 exact contracts/current source T003 | Complete fixed entries when present, nullable zero, normalized saved reason, material review invalidation | No raw expected/variance/generation or request post reason |
| backend/tests/integration/counts.entry.test.ts; backend/tests/unit/ | Planned real save/no-op/stale/negative tests | Independent source/arithmetic/review/no stock assertions | Actual input forms T005, review producer T006 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate current security/scope/original source expectedRevision and Draft/Reviewed, at least one editable field. Supplied entries cover every fixed line once, null for unentered, checked nonnegative whole values; reason-only PATCH may omit entries.
2. Compute variance=counted-snapshot.onHand or null exactly; validate nullable saved reason Text(500) / trim/NFC/no invalid Unicode/control/line breaks/nonnull blank. Blank form absence is deliberate null, not zero/text silently coerced.
3. Preserve fixed products/bin/line/balance IDs/initial-current snapshots/generation, recorded units and H/R/stock freshness/firstUse/currency lock. Genuine current source/master controls and atomic all-line save, no direct raw stock updates.
4. Material entry/reason edit of Reviewed clears active review and becomes Draft/public revision once. Fresh semantically unchanged save keeps material revision/time/state/review unchanged per D30 even if internal ordering controls genuine; stale expectedRevision conflicts even same values.
5. Reject terminal/scope/identity/negative/fraction/overflow/unknown/foreign input without partial earlier-line save. No new posting key/operation or automatic review/recount on uncertain save.
6. Verify actual normal Draft partial values/full IDs/explicit zero/null/variance/reason-only/no-op/stale/API no-stock behavior plus typed/source policy assertions for material Reviewed invalidation. Do not fabricate a positive Reviewed source to claim normal integration. T006 owns actual normal review→edit/no-op/re-review roundtrips before its handoff.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P09-S01-T004-AC-001 | Normal fixed count with some entered values/explicit zero/null/reason-only save | All fixed identities retained, supplied entries exact full set, server counted-minus-H or null and valid saved reason, no blank→0/prefill or hidden dropped product | FR-CNT-001; AS-008-C06; D30 CountPatch | P09-S01-T004-VERIFY-001 |
| P09-S01-T004-AC-002 | Typed Reviewed policy/source vector plus actual normal Draft fresh/no-op/stale saves | Material Reviewed edit policy clears active review/becomes Draft; fresh unchanged policy retains material state, stale source conflicts. Actual normal Reviewed roundtrip is T006's required consumer integration, not claimed by this bounded provider | D29 §11; D30; BR-015 | P09-S01-T004-VERIFY-002 |
| P09-S01-T004-AC-003 | Partial identity array/duplicates/unknown scope or expected/negative/fraction/invalid text/terminal source | Exact safe rejection and no partial accepted entries/source changes or stock effect/operation; no request reason override to future post or auto rebase | BR-003/024; AS-008-C06 | P09-S01-T004-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S10-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t004). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P09-S01-T005

**Deliver fixed scope selection, entry forms and bounded count reads**

- [x] P09-S01-T005 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p09-stock-counts-adjustments; attached isolated worktree from main de1d089 |
| Execution/evidence | Count list and capture/edit routes, bounded scoped reads, original dirty revisions, shared validation/selectors and deliberate reload. Workspace typecheck, production build and changed-source lint PASS; qualification remains P14-S10. |
| Blocking condition | None for implementation; P14 qualification remains pending. |
| Qualification owner | [P14-S10-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t005) |

#### 1. Objective and scope

Deliver actual normal count list/detail/new/edit consumers with exact fixed scope, deliberate blank/0 inputs, complete saves and coherent eligibility reads. Non-keyed save/capture uncertainty inspects actual source and never fabricates posting identity or automatically repeats.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete current outcome | Deliver actual normal count list/detail/new/edit consumers with exact fixed scope, deliberate blank/0 inputs, complete saves and coherent eligibility reads. Non-keyed save/capture uncertainty inspects actual source and never fabricates posting identity or automatically repeats. | FR-CNT-001/002; NFR-003/006/007/008/009/017; AS-017-C01/C07-C10; D22 §§3-5/10-11; D07/08/13/26/27/28; D29/30 CountQuery/StockCount; D31 §16.1 |
| Affected actual consumer/interface | No GET capture/false expected zero/extra list fields invented; Shared forms/query/tokens/access owners, no parallel stock cache; No stored private values or queued automatic save/create; Full review T006; full matrix/query qualification T012 | D22 §§3-5/10-11; D07/08/13/26/27/28; D29/30 CountQuery/StockCount; D31 §16.1; canonical ownership in D04 |
| Later/excluded boundary | Only count.post is K and S02. No new stock engine, raw normal source, accepted post/zero movement fixture, automatic recount/replay, full P09/M4/system/host/restore claim | Parent phase; D22/29/30/31; D11; central S01→S02 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CNT-001/002; NFR-003/006/007/008/009/017; AS-017-C01/C07-C10; FR-CNT-001; AS-017-C01; D22 §11 | D22 §§3-5/10-11; D07/08/13/26/27/28; D29/30 CountQuery/StockCount; D31 §16.1 | Actual fixed selection and deliberate editor: Real returned fixed identity/snapshots, blank not zero/prefilled, whole selected scope/units/reason/source save accessible, no product/bin override or hidden omission | P09-S01-T005-AC-001 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001/002; NFR-003/006/007/008/009/017; AS-017-C01/C07-C10; D30 CountQuery/StockCount; NFR-009/017 | D22 §§3-5/10-11; D07/08/13/26/27/28; D29/30 CountQuery/StockCount; D31 §16.1 | Coherent finite count reads: Bounded correct query/DTO/meta/initial-current snapshot/freshness context, unavailable not zero/current fresh, GET no source/stock effect, scoped parents | P09-S01-T005-AC-002 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-001/002; NFR-003/006/007/008/009/017; AS-017-C01/C07-C10; D07/13/30/31; AS-017-C07-C10 | D22 §§3-5/10-11; D07/08/13/26/27/28; D29/30 CountQuery/StockCount; D31 §16.1 | Dirty and non-keyed uncertain source lifecycle: No input/baseline overwrite/silent source rebase/auto duplicate create or posting claim, current canonical inspection with original useful input, no retired DTO/cache/toast/nav/queued action | P09-S01-T005-AC-003 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assigned scope/root/phase/protocol; T001 readiness map | entry | Authorized task, sole active owner, actual branch/worktree/status/current source/scripts/isolated target and no conflicting writer | NOT RUN; Unassigned | Claim task through protocol; preserve unrelated work and inspect actual applicable instructions | Assess exact task scope/dependencies before mutation |
| P09-S01-T003 | entry | Implement coherent fixed capture and durable zero identities; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T004 | entry | Implement saved entries and review-invalidation policy; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| Actual P04-S02 and relevant P02/P03 current authority/master/stock/control capability | before action | Use genuine canonical balances, durable identity/business stock freshness/internal source-master controls and scoped current owner/eligible product/unit/bin; per-assertion normal producer where needed | Foundation inspected only; current count capability NOT RUN | Bind actual upstream task/evidence from existing records; precise absent branch stays open, no raw positive fixture/whole-phase assumption | Verify safe owned replica/API/current session before runtime procedure |
| Planned P09-S02 actual count.post and source-specific post consumers; atomic association UNBOUND | downstream | Final fresh whole-count atomic floor/reason/H=counted/R unchanged/nonzero movements/zero stock freshness/currency/source/accepted/journal/driver/history/current post UI | NOT RUN; not delivered by this source sprint | S01 never claims actual posting, used/completed-zero or full count family/host/restore acceptance | Pass only earned current source/control/interface; leave exact later assertions open |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/counts/counts.queries.ts; counts.mapper.ts; counts.routes.ts | Planned/reuse canonical read owner | GET /stock-counts CountQuery and /:id finite StockCount/current CountEligibility | No GET capture/false expected zero/extra list fields invented |
| frontend/src/pages/counts/CountsPage.tsx; CountFormPage.tsx; CountDetailPage.tsx; frontend/src/features/counts/ | Planned representative wrappers/features; absent at inspection | Actual /app/counts,new,:id,:id/edit with fixed create-scope and complete entry/reason | Shared forms/query/tokens/access owners, no parallel stock cache |
| frontend/src/app/router/AppRouter.tsx; existing current access/query owners | Foundation router/providers present | Protected route/filter/current query/dirty lifetime and non-keyed canonical inspection | No stored private values or queued automatic save/create |
| backend/tests/integration/; frontend/tests/; tests/e2e/ | Planned normal source/API/read/form cases | Current fixed scope/blank versus zero/full rows/filters/eligibility/unavailable/stale/uncertain | Full review T006; full matrix/query qualification T012 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement exact finite CountQuery q/status/warehouse/bin/product/created-time/created-at-desc stableID/default 25/max 100/full matching meta/empty out-of-range, literal normalized reference only, scoped snapshots/eligibility and coherent one-response read.
2. Fail required eligibility/balance reads as unavailable, never fabricate fresh/postable/expected zero or materialize missing row in GET. Detail eligibility is observation, terminal null and list fields only exact D30 projection.
3. Create page explicitly selects one active parent/bin/1-100 products on both plans, explains omitted scope and physical owner observation. After actual capture use returned immutable scope/line/snapshot IDs; wrong scope cancel/new, no edit swap.
4. Implement RHF/shared schema entry/reason: start blank/null, explicit zero, units/expected physical H/reserved context distinct, full selected scope accessible. No prefill expected/no partial visible-page save; dirty refetch never changes observations/source revision/generation.
5. Use actual T003/T004 complete create/save/no-op/stale/error/API assignments and current source inspection on non-keyed lost response. No posting operation/key/marker/auto-retry/duplicate create or automatic save-review chain masquerading as one atomic result.
6. Route titles/focus/loading/empty/unentered/zero/field summary/unavailable/dirty/stale/current source states actionable. Actual complete review/recount/cancel producers in T006/T007, no enabled fake Post count until real S02.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P09-S01-T005-AC-001 | Normal both-plan scope/capture and partial values/explicit zero/full save | Real returned fixed identity/snapshots, blank not zero/prefilled, whole selected scope/units/reason/source save accessible, no product/bin override or hidden omission | FR-CNT-001; AS-017-C01; D22 §11 | P09-S01-T005-VERIFY-001 |
| P09-S01-T005-AC-002 | Exact allowed filters/pages/current eligibility and required read failure | Bounded correct query/DTO/meta/initial-current snapshot/freshness context, unavailable not zero/current fresh, GET no source/stock effect, scoped parents | D30 CountQuery/StockCount; NFR-009/017 | P09-S01-T005-VERIFY-002 |
| P09-S01-T005-AC-003 | Refetch/dirty entries/reason/stale source/capture or save lost response/retired context | No input/baseline overwrite/silent source rebase/auto duplicate create or posting claim, current canonical inspection with original useful input, no retired DTO/cache/toast/nav/queued action | D07/13/30/31; AS-017-C07-C10 | P09-S01-T005-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S10-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t005). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P09-S01-T006

**Deliver saved complete review and authorized floor preview**

- [x] P09-S01-T006 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p09-stock-counts-adjustments; attached isolated worktree from main de1d089 |
| Execution/evidence | Complete saved review with trusted generation/revision binding; coherent full commitment validation and paginated reservation-floor/order context. Workspace typecheck, production build and changed-source lint PASS; qualification remains P14-S10. |
| Blocking condition | None for implementation; P14 qualification remains pending. |
| Qualification owner | [P14-S10-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t006) |

#### 1. Objective and scope

Deliver actual non-keyed saved Draft review and complete review page, with current snapshot freshness, exact ReviewStamp binding and safe coherent floor preview. Review may be floor-blocked or lack nonzero reason; final posting is S02.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete current outcome | Deliver actual non-keyed saved Draft review and complete review page, with current snapshot freshness, exact ReviewStamp binding and safe coherent floor preview. Review may be floor-blocked or lack nonzero reason; final posting is S02. | FR-CNT-002; FR-CNT-003 supporting floor read; BR-015/016/024; AS-008-C01/C02/C03; NFR-009/017; D22 §5.2/6; D29 §11; D30 Expected/review/eligibility/FloorQuery/CountContext; D31 §12.2 |
| Affected actual consumer/interface | No entries/reason override/no posting ledger/stock freeze; S02 reuses same reader and adds final atomic floor enforcement; No enabled placeholder post or old saved values presented as new local review; Final post floor/count adjustments/genuine zero-variance post S02 | D22 §5.2/6; D29 §11; D30 Expected/review/eligibility/FloorQuery/CountContext; D31 §12.2; canonical ownership in D04 |
| Later/excluded boundary | Only count.post is K and S02. No new stock engine, raw normal source, accepted post/zero movement fixture, automatic recount/replay, full P09/M4/system/host/restore claim | Parent phase; D22/29/30/31; D11; central S01→S02 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CNT-002; FR-CNT-003 supporting floor read; BR-015/016/024; AS-008-C01/C02/C03; NFR-009/017; FR-CNT-002; D29/31; P09-V04 | D22 §5.2/6; D29 §11; D30 Expected/review/eligibility/FloorQuery/CountContext; D31 §12.2 | Exact saved fresh review binding: Reviewed one source advance, ReviewStamp.generation/current generation and reviewedRevision=new source revision, trusted stamp, no H/R/freshness/firstUse/movement/lock/accepted key. Actual normal Reviewed edit returns Draft/review null and requires saved re-review; fresh no-op retains material review, stale original revision rejects. | P09-S01-T006-AC-001 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-002; FR-CNT-003 supporting floor read; BR-015/016/024; AS-008-C01/C02/C03; NFR-009/017; AS-008-C03; D30/31; BR-015 | D22 §5.2/6; D29 §11; D30 Expected/review/eligibility/FloorQuery/CountContext; D31 §12.2 | Stale/incomplete/unsaved review safety: Exact typed rejection/no baseline/source refresh/partial review; save and review outcomes separate, recount explicit, no hidden local new values reviewed under old saved revision | P09-S01-T006-AC-002 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-002; FR-CNT-003 supporting floor read; BR-015/016/024; AS-008-C01/C02/C03; NFR-009/017; AS-008-C02; D22 §§5-6; D31 §12.2 | D22 §5.2/6; D29 §11; D30 Expected/review/eligibility/FloorQuery/CountContext; D31 §12.2 | Reviewable nonpostable reason/floor: Review may succeed with postable=false, counted/R/floor/reason context accurate, no clamp/release/stock effect or mandatory reason at review; terminal post remains real S02 consumer | P09-S01-T006-AC-003 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-002; FR-CNT-003 supporting floor read; BR-015/016/024; AS-008-C01/C02/C03; NFR-009/017; D30 FloorQuery/FloorBlocker/CountContext; NFR-003/017 | D22 §5.2/6; D29 §11; D30 Expected/review/eligibility/FloorQuery/CountContext; D31 §12.2 | Complete scoped blockers/read distinction: Full authorized paged allocation rows/specific links and bounded distinct-order inline context/truncation correct, no page-summed R/foreign leak/failed-read no blockers, terminal blocker read exact D30 | P09-S01-T006-AC-004 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assigned scope/root/phase/protocol; T001 readiness map | entry | Authorized task, sole active owner, actual branch/worktree/status/current source/scripts/isolated target and no conflicting writer | NOT RUN; Unassigned | Claim task through protocol; preserve unrelated work and inspect actual applicable instructions | Assess exact task scope/dependencies before mutation |
| P09-S01-T004 | entry | Implement saved entries and review-invalidation policy; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T005 | entry | Deliver fixed scope selection, entry forms and bounded count reads; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| Actual P04-S02 and relevant P02/P03 current authority/master/stock/control capability | before action | Use genuine canonical balances, durable identity/business stock freshness/internal source-master controls and scoped current owner/eligible product/unit/bin; per-assertion normal producer where needed | Foundation inspected only; current count capability NOT RUN | Bind actual upstream task/evidence from existing records; precise absent branch stays open, no raw positive fixture/whole-phase assumption | Verify safe owned replica/API/current session before runtime procedure |
| Actual normal stock/reservation/allocation source for each claimed current branch | before action | Genuine scoped writers/provenance for R-only, H-away-back, floor blockers, intake/opening/pick where applicable; no orphan R/raw future source | NOT RUN | T001 binds exact available producer; absent required normal branch not passed by no-R/component test, no universal P05–P08 phase gate | Run only valid isolated normal fixtures at their required layers; retain precise unmet branch |
| Planned P09-S02 actual count.post and source-specific post consumers; atomic association UNBOUND | downstream | Final fresh whole-count atomic floor/reason/H=counted/R unchanged/nonzero movements/zero stock freshness/currency/source/accepted/journal/driver/history/current post UI | NOT RUN; not delivered by this source sprint | S01 never claims actual posting, used/completed-zero or full count family/host/restore acceptance | Pass only earned current source/control/interface; leave exact later assertions open |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/counts/counts.service.ts; counts.routes.ts; counts.controller.ts | Planned/reuse actual source owner | POST /stock-counts/:id/review Expected only on complete saved fresh Draft | No entries/reason override/no posting ledger/stock freeze |
| backend/src/modules/counts/counts.queries.ts; counts.mapper.ts; canonical reservation/order readers | Actual current source/current commitments required | Finite coherent CountEligibility/authorized paged /:id/blockers preview, no R/order page-derived totals | S02 reuses same reader and adds final atomic floor enforcement |
| frontend/src/pages/counts/CountReviewPage.tsx; frontend/src/features/counts/ | Planned documented /app/counts/:countId/review wrapper/feature | Save local changes successfully first then explicit Review count and actual saved review/floor/reason context | No enabled placeholder post or old saved values presented as new local review |
| backend/tests/integration/counts.review.test.ts; tests/e2e/; frontend/tests/ | Planned normal complete review/stale/floor/no-stock/binding checks | Real source/control/current orders/reservations for blockers, complete normal UI | Final post floor/count adjustments/genuine zero-variance post S02 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate current owner/scope/original Draft expectedRevision, complete saved counted values and current active units/parents under genuine source/master/workspace/balance controls. Unsaved edits must save successfully first, no fields beyond Expected in review.
2. Require exact all-line snapshot balance ID/revision/H/R match, not just visible numeric equality/time. On stale safe COUNT_STALE/no source/baseline rewrite, explicit recount path; no new generation by review.
3. CAS Reviewed/new source revision and trusted ReviewStamp generation=snapshotGeneration/reviewedRevision=new source revision in same update. H/R/stock freshness/firstUse/movement/permanent currency lock unchanged, no accepted operation.
4. Compose current complete/fresh/postable/stale/floor observation and authorized full reservation/order context under one coherent read. Paged blockers use source-bound optional lineId/reference sort, allocation-row total distinct from inline unique order count/truncated≤25; failed commitment query unavailable, no approximate/blocker omission.
5. Allow complete fresh below-R or reason-absent nonzero review as not postable; expose actionable exact order links/saved reason requirement without force/clamp/release. Source reason/value edits invalidate review and need saved re-review, no new post reason input.
7. Wire actual page full expected/count/signed variance/captured reserved/current context/generation/physical handling/safe errors and explicit review. Coordinate picked goods under original-bin POC assignment; owner attests, no independent physical proof/stock freeze.
8. Verify normal complete review/new binding/no stock, incomplete/dirty/stale/parent/source errors and real floor/read pagination/both plan/current normal UI. Post count remains gated until S02 actual complete API/result/lookup/journal/current safety.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P09-S01-T006-AC-001 | Normal complete saved Draft/original source revision/generation | Reviewed one source advance, ReviewStamp.generation/current generation and reviewedRevision=new source revision, trusted stamp, no H/R/freshness/firstUse/movement/lock/accepted key. Actual normal Reviewed edit returns Draft/review null and requires saved re-review; fresh no-op retains material review, stale original revision rejects. | FR-CNT-002; D29/31; P09-V04 | P09-S01-T006-VERIFY-001 |
| P09-S01-T006-AC-002 | Incomplete entries/dirty unsaved input/source changed/snapshot stale/wrong scope | Exact typed rejection/no baseline/source refresh/partial review; save and review outcomes separate, recount explicit, no hidden local new values reviewed under old saved revision | AS-008-C03; D30/31; BR-015 | P09-S01-T006-VERIFY-002 |
| P09-S01-T006-AC-003 | Normal H=10 / R=4,counted 3 or complete nonzero without reason, current normal reservations | Review may succeed with postable=false, counted/R/floor/reason context accurate, no clamp/release/stock effect or mandatory reason at review; terminal post remains real S02 consumer | AS-008-C02; D22 §§5-6; D31 §12.2 | P09-S01-T006-VERIFY-003 |
| P09-S01-T006-AC-004 | Many active order allocations, optional valid/foreign lineId/pagination/unavailable reader | Full authorized paged allocation rows/specific links and bounded distinct-order inline context/truncation correct, no page-summed R/foreign leak/failed-read no blockers, terminal blocker read exact D30 | D30 FloorQuery/FloorBlocker/CountContext; NFR-003/017 | P09-S01-T006-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S10-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t006). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P09-S01-T007

**Deliver explicit whole recount and unposted cancellation**

- [x] P09-S01-T007 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p09-stock-counts-adjustments; attached isolated worktree from main de1d089 |
| Execution/evidence | Explicit whole recount clears entries/review and preserves original snapshots; terminal unposted cancellation retains identities and history. Workspace typecheck, production build and changed-source lint PASS; qualification remains P14-S10. |
| Blocking condition | None for implementation; P14 qualification remains pending. |
| Qualification owner | [P14-S10-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t007) |

#### 1. Objective and scope

Implement actual non-keyed recount/cancel with current source revision and complete normal UI consequences. Recount changes the current baseline/generation and clears observations; cancellation retains fixed facts/permitted historical review and ends dependencies without stock/freshness effect.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete current outcome | Implement actual non-keyed recount/cancel with current source revision and complete normal UI consequences. Recount changes the current baseline/generation and clears observations; cancellation retains fixed facts/permitted historical review and ends dependencies without stock/freshness effect. | FR-CNT-002/004 supporting; BR-015/018/020/024; AS-008-C03/C04; AS-017-C07-C10; D22 §§5.3/8-11; D29 §11; D30 Expected/recount/cancel; D31 §12.1/12.3 cancellation |
| Affected actual consumer/interface | No stock accepted replay/action/marker for S01 commands; No balance deletion or current H/R/freshness/firstUse mutation; No new /recount or /cancel browser page/scope swap/automatic action; Actual posted/zero/generation post branches S02 | D22 §§5.3/8-11; D29 §11; D30 Expected/recount/cancel; D31 §12.1/12.3 cancellation; canonical ownership in D04 |
| Later/excluded boundary | Only count.post is K and S02. No new stock engine, raw normal source, accepted post/zero movement fixture, automatic recount/replay, full P09/M4/system/host/restore claim | Parent phase; D22/29/30/31; D11; central S01→S02 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CNT-002/004 supporting; BR-015/018/020/024; AS-008-C03/C04; AS-017-C07-C10; AS-008-C03/C04; D22 §5.3; D31 | D22 §§5.3/8-11; D29 §11; D30 Expected/recount/cancel; D31 §12.1/12.3 cancellation | Explicit new coherent whole generation: Same fixed IDs/initial snapshot/time, all current snapshots/capturedAt/gen/source advance and every entry/variance/review cleared, reason only Draft retained; physical recount/re-entry required, no hidden rebase | P09-S01-T007-AC-001 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-002/004 supporting; BR-015/018/020/024; AS-008-C03/C04; AS-017-C07-C10; D31 §12.1/control revision; P09-V06 | D22 §§5.3/8-11; D29 §11; D30 Expected/recount/cancel; D31 §12.1/12.3 cancellation | Nonphysical truthful recount controls: Genuine scope/control use but no existing H/R/business freshness/firstUse/lock/movement, no old counts preserved/automatic action or new scope | P09-S01-T007-AC-002 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-002/004 supporting; BR-015/018/020/024; AS-008-C03/C04; AS-017-C07-C10; D22 §8; D29/31; P09-V15 | D22 §§5.3/8-11; D29 §11; D30 Expected/recount/cancel; D31 §12.1/12.3 cancellation | Unposted cancel retains legitimate history: Cancelled fixed snapshots/entries/permitted historical review/provenance, no post eligibility/open count dependency or H/R/freshness/lock/movement/zero-row deletion, no mandatory reason/foreign repair | P09-S01-T007-AC-003 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |
| FR-CNT-002/004 supporting; BR-015/018/020/024; AS-008-C03/C04; AS-017-C07-C10; D30/31; AS-017-C07-C10 | D22 §§5.3/8-11; D29 §11; D30 Expected/recount/cancel; D31 §12.1/12.3 cancellation | Non-keyed stale/repeated/terminal uncertainty: Exact current inspection/no automatic command replay or invented operation/marker, old useful input preserved until explicit choice, no terminal reopen/recount/cancel or false rollback | P09-S01-T007-AC-004 | This task's stated current branch; actual normal later post/terminal producer and full phase/global qualification remain S02/later as identified |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Current assigned scope/root/phase/protocol; T001 readiness map | entry | Authorized task, sole active owner, actual branch/worktree/status/current source/scripts/isolated target and no conflicting writer | NOT RUN; Unassigned | Claim task through protocol; preserve unrelated work and inspect actual applicable instructions | Assess exact task scope/dependencies before mutation |
| P09-S01-T003 | entry | Implement coherent fixed capture and durable zero identities; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T004 | entry | Implement saved entries and review-invalidation policy; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T005 | entry | Deliver fixed scope selection, entry forms and bounded count reads; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| P09-S01-T006 | entry | Deliver saved complete review and authorized floor preview; actual earned interface/results relevant to this consumer | NOT RUN; NONE RECORDED as P09 execution | Inspect producer code, contracts and exact required branch; checkbox/model alone not proof | Begin this consumer only when its consumed capability is usable; independent scoped assessment may continue |
| Actual P04-S02 and relevant P02/P03 current authority/master/stock/control capability | before action | Use genuine canonical balances, durable identity/business stock freshness/internal source-master controls and scoped current owner/eligible product/unit/bin; per-assertion normal producer where needed | Foundation inspected only; current count capability NOT RUN | Bind actual upstream task/evidence from existing records; precise absent branch stays open, no raw positive fixture/whole-phase assumption | Verify safe owned replica/API/current session before runtime procedure |
| Planned P09-S02 actual count.post and source-specific post consumers; atomic association UNBOUND | downstream | Final fresh whole-count atomic floor/reason/H=counted/R unchanged/nonzero movements/zero stock freshness/currency/source/accepted/journal/driver/history/current post UI | NOT RUN; not delivered by this source sprint | S01 never claims actual posting, used/completed-zero or full count family/host/restore acceptance | Pass only earned current source/control/interface; leave exact later assertions open |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/counts/counts.service.ts; counts.routes.ts; counts.controller.ts | Planned actual canonical source commands | POST /:id/recount and /:id/cancel Expected only, protected non-keyed W | No stock accepted replay/action/marker for S01 commands |
| backend/src/modules/counts/counts.queries.ts; inventory/master/current source helpers | Actual coherent baseline/control source required | New all-line coherent current snapshots/same real identities, zero/history preserved and archive dependency queries | No balance deletion or current H/R/freshness/firstUse mutation |
| frontend/src/pages/counts/CountDetailPage.tsx; CountReviewPage.tsx; frontend/src/features/counts/; shared review/dialog owners | Actual current source pages | Explicit recount clearing all entries/review/physical re-entry and unposted cancel retaining source history | No new /recount or /cancel browser page/scope swap/automatic action |
| backend/tests/integration/counts.recount-cancel.test.ts; tests/e2e/ | Planned normal generation/cancel/history/uncertain cases | Initial/current/source/control/no-effect and complete actual consumer assertions | Actual posted/zero/generation post branches S02 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. For Draft/Reviewed original revision, explicit recount acquires genuine current scope/balance controls and coherent full current baseline, preserves fixed scope/initial snapshot/time/identity, increments snapshotGeneration/source revision/capturedAt once, clears every counted/variance/review and returns Draft. Reason may remain Draft for deliberate reconsideration.
2. Do not advance existing stock freshness/H/R/firstUse/permanent lock or perform physical movement, preserve actual server unit/master controls. Recount always deliberate whole-count new observation, not no-op when numbers same.
3. For unposted cancel original revision/current authority, end source dependencies and set terminal Cancelled/provenance while retaining scope/snapshots/entries/permitted historical review, no active post eligibility/H/R/freshness/movement/lock undo/zero deletion or mandatory reason.
4. Retain documented safe same-workspace archived-reference cleanup for unposted source under exact owner guard; label inconsistent legacy fixture, no missing/foreign identity repair or post bypass. Posted/Cancelled terminal, actual posted branch requires S02 producer.
5. Wire complete review/dialog consequences: recount discards all entered quantities/review and requires physical recount/re-entry, no auto recount on stale/read error or scope swap. Save uncertainty must reconcile current source first; cancel is abandonment, not reversal.
6. Non-keyed response loss inspects source/revision/generation/cancel context; repeated stale/invalid transitions exact D30, no automatic replay/new key/marker/payload storage. Verify full normal API/UI/stale/generation/read/cancel/dirty/close effects, T010 broader lifetimes.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P09-S01-T007-AC-001 | Normal Draft/Reviewed and legitimate stock/reservation change then explicit recount | Same fixed IDs/initial snapshot/time, all current snapshots/capturedAt/gen/source advance and every entry/variance/review cleared, reason only Draft retained; physical recount/re-entry required, no hidden rebase | AS-008-C03/C04; D22 §5.3; D31 | P09-S01-T007-VERIFY-001 |
| P09-S01-T007-AC-002 | Recount at unchanged numeric stock or control-only metadata updates | Genuine scope/control use but no existing H/R/business freshness/firstUse/lock/movement, no old counts preserved/automatic action or new scope | D31 §12.1/control revision; P09-V06 | P09-S01-T007-VERIFY-002 |
| P09-S01-T007-AC-003 | Normal Draft/Reviewed cancellation and zero capture; labeled safe same-scope archived legacy cleanup | Cancelled fixed snapshots/entries/permitted historical review/provenance, no post eligibility/open count dependency or H/R/freshness/lock/movement/zero-row deletion, no mandatory reason/foreign repair | D22 §8; D29/31; P09-V15 | P09-S01-T007-VERIFY-003 |
| P09-S01-T007-AC-004 | Old source revision/repeated invalid recount-cancel/response loss, later actual Posted source | Exact current inspection/no automatic command replay or invented operation/marker, old useful input preserved until explicit choice, no terminal reopen/recount/cancel or false rollback | D30/31; AS-017-C07-C10 | P09-S01-T007-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S10-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t007). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P09-S01-T008

**Qualify durable freshness, current eligibility and zero-use boundaries — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S10-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t008) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P09-S01-T009

**Prove first-row, source-control faults and valid S01 races — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S10-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t009) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P09-S01-T010

**Qualify non-keyed uncertainty and current source/form lifetimes — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S10-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t010) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P09-S01-T011

**Verify both-plan scope, floor privacy and fixed-demo denial — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S10-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t011) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P09-S01-T012

**Qualify current UI, bounded reads and independent snapshot oracles — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S10-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t012) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P09-S01-T013

**Validate real reviewed-generation handoff to posting sprint — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S10-T013](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t013) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P09-S01-T014

**Reconcile current sprint acceptance and resumable records — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S10-T014](../Phase_14_Verification_Testing_and_Reconciliation/P14-S10_P09_Qualification.md#p14-s10-t014) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.


## 8. Sprint implementation completion

All active implementation tasks must be DONE with their scoped consumers and buildability intact. Migrated routing entries are excluded. Pending P14 checks do not block this sprint. Briefly record source changes, real implementation blockers and the exact next action; regenerate progress.

## Legacy section anchors

<a id="p09-s01---bin-counts-variance-review-and-stale-balances"></a>
<a id="1-sprint-objective-outcomes-and-scope"></a>
<a id="2-authority-and-exact-contract-reading"></a>
<a id="3-requirement-and-acceptance-contribution"></a>
<a id="4-inspected-baseline-and-readiness"></a>
<a id="5-task-index-and-intended-execution-order"></a>
<a id="6-atomic-tasks"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="7-sprint-integration-and-verification"></a>
<a id="8-sprint-exit-acceptance"></a>
<a id="9-deliverables-and-downstream-handoff"></a>
<a id="10-risks-decisions-blockers-and-records"></a>

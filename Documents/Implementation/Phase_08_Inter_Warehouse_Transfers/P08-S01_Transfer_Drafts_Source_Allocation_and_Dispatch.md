# P08-S01 - Transfer Drafts, source allocation and dispatch

> Implementation status: DONE
> Work mode: IMPLEMENTATION; qualification belongs to P14-S09
> Updated: 2026-12-10 (Asia/Calcutta)

## 1. Sprint objective, outcomes and scope

Deliver the implementation outcomes in the active task index below. Inspect real prerequisite code and owning specifications before use. P00 establishes the requirements/contracts baseline; it does not claim application behavior. P12 addresses known implementation gaps; P13 prepares deployment tooling and drafts. Actual deployment/publication is separately authorized.

P00–P13 DONE means implementation complete and buildable. Test authoring/execution, evidence, browser/AT qualification and formal reconciliation are owned by [P14](../Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md). Continue dependency-ready development without requesting a qualification-mode decision.

## 2. Authority and exact contract reading

Read [AGENTS](../../../AGENTS.md), [protocol](../AGENT_PROTOCOL.md), [phase](00_Phase_Plan.md), [master](../00_Master_Implementation_Plan.md) and each task's exact contracts. Product behavior, storage/wire rules, transaction safety, accessibility implementation and runtime recovery remain required.

## 5. Task index and intended execution order

| Task | Implementation outcome | Status / kind | P14 qualification owner |
| --- | --- | --- | --- |
| [P08-S01-T001](#p08-s01-t001) | Establish actual Pro, location and stock-platform readiness | DONE | [P14-S09-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t001) |
| [P08-S01-T002](#p08-s01-t002) | Reconcile the dispatch-review guarantee in its owning contracts | DONE | [P14-S09-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t002) |
| [P08-S01-T003](#p08-s01-t003) | Implement guarded manual Transfer Draft create and replacement | DONE | [P14-S09-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t003) |
| [P08-S01-T004](#p08-s01-t004) | Deliver manual Draft forms and bounded transfer list/detail | DONE | [P14-S09-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t004) |
| [P08-S01-T005](#p08-s01-t005) | Deliver Draft-only cancellation and exact own source retention | DONE | [P14-S09-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t005) |
| [P08-S01-T006](#p08-s01-t006) | Implement atomic full source dispatch and unavailable transit | DONE | [P14-S09-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t006) |
| [P08-S01-T007](#p08-s01-t007) | Deliver complete dispatch review and actual In Transit feedback | DONE | [P14-S09-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t007) |
| [P08-S01-T008](#p08-s01-t008) | Qualify canonical plan, unfinished work and master dependencies | MIGRATED | [P14-S09-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t008) |
| [P08-S01-T009](#p08-s01-t009) | Prove full dispatch faults, stock floors and source races | MIGRATED | [P14-S09-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t009) |
| [P08-S01-T010](#p08-s01-t010) | Qualify actual dispatch and cancel original-intent recovery | MIGRATED | [P14-S09-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t010) |
| [P08-S01-T011](#p08-s01-t011) | Verify current scope, Pro admission and fixed-demo denial | MIGRATED | [P14-S09-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t011) |
| [P08-S01-T012](#p08-s01-t012) | Qualify current UI, coherent reads and independent conservation | MIGRATED | [P14-S09-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t012) |
| [P08-S01-T013](#p08-s01-t013) | Validate real dispatch and unfinished-work handoff to S02 | MIGRATED | [P14-S09-T013](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t013) |
| [P08-S01-T014](#p08-s01-t014) | Reconcile current sprint acceptance and resumable records | MIGRATED | [P14-S09-T014](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t014) |

## 6. Atomic tasks

### P08-S01-T001

**Establish actual Pro, location and stock-platform readiness**

- [x] P08-S01-T001 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p08-inter-warehouse-transfers; isolated attached worktree |
| Execution/evidence | Inspected existing Pro/plan/unfinished controls, transfer storage and canonical stock/posting producers; no data operations performed. Qualification remains P14-S09. |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S09-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t001) |

#### 1. Objective and scope

Assess the actual P03-S03/P04-S02 and early P02 owner/session/CSRF/guarded plan services consumed by transfers. Produce a precise capability/target map without inferring operational Pro, locations or stock from foundation models.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Establish actual Pro, location and stock-platform readiness | Complete bounded outcome/consumers above; exact ordered steps and independent acceptance below. | FR-TRF-001/002/004 supporting; BR-026; NFR-005/012/018; AS-018-C07 |
| Current versus later boundary | T002 safely reconciles contracts; actual runtime consumers require usable P02/P03/P04 capabilities. Reserved-stock branch requires its real normal source, not a newly invented universal phase dependency. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title scope extension |
| This document request | Planned definition only, no assignment/implementation/run/sibling/evidence write | Root AGENTS one-file scope; protocol/template |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-001/002/004 supporting; BR-026; NFR-005/012/018; AS-018-C07 | P08 §§4-6; master §7.9; schedule P04-S02/P03-S03→P08-S01 and SG-03/04; DEC-008/012; protocol startup | Assess the actual P03-S03/P04-S02 and early P02 owner/session/CSRF/guarded plan services consumed by transfers. Produce a precise capability/target map without inferring operational Pro, locations or stock from foundation models. | P08-S01-T001-AC-001, P08-S01-T001-AC-002, P08-S01-T001-AC-003 | T002 safely reconciles contracts; actual runtime consumers require usable P02/P03/P04 capabilities. Reserved-stock branch requires its real normal source, not a newly invented universal phase dependency. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P03/P04/early P02 sources and current authority | before action | Readiness/owner content review can inspect missing runtime capability; dependent execution still needs normal Pro/location/stock/current guards/accepted service | Foundation local records present, operational P08 proof absent | Assess precise gap and gate only affected runtime consumer | No presumed Pro/H/R/source readiness or duplicate engine |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Documents/Implementation/Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md; Documents/Implementation/Phase_04_Inventory_Core_and_Stock_Integrity/P04-S02_Atomic_Posting_Idempotency_and_Concurrency.md | Existing authored producer plans; actual outcomes/evidence must be inspected | Verify distinct current active locations/guards and actual available-stock/control/accepted platform | Use actual authored external task IDs when inspected, otherwise capability binding UNBOUND |
| backend/src/modules/transfers/models/transfer.model.ts; backend/src/modules/workspaces/models/workspace.model.ts; backend/src/modules/inventory/ | Present foundation canonical model owners, no transfer service observed | Inspect actual persistence/current authority/plan/usage/stock/action consumers and constraints | No duplicate transfer/transit/stock engine |
| backend/src/infrastructure/database/; backend/tests/support/replicaSet.ts; existing Evidence guide | Present local foundation/harness policy | Verify safe isolated run-owned target/scripts/resource budgets/quiescent cleanup and current browser/AT access | No DB/test/provision/seed/reset started by readiness authoring |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect current root/scoped/protocol/phase instructions, branch/status and selected task ownership, preserving unrelated files and existing local foundation results.
2. Inspect actual early current owner/workspace/session/CSRF/guarded Starter→Pro service and lawful two-active-warehouse/product/bin setup, using actual producer evidence rather than raw plan/warehouse fixture flags. P11 billing UI is not a prerequisite.
3. Inspect actual P04 same-client/session genuine controls/CAS/source-effect/accepted runner/current-authorized lookup and normal stock producers. P01 models/Core/harness PASS is supporting foundation only.
4. Identify normal P06 reservation producer for AS-007 sourceR2 and relevant contender checks when that branch runs; do not introduce blanket P06/P07 hard entry or substitute an orphan R row. Independent no-R tests are a different scope.
5. Inspect manifests, safe owned replica/browser/AT resources and fixture teardown/quiescence. Record exact missing capability/affected consumer and next independent authorized action in existing executing records; readiness assessment itself can proceed without its future capability PASS.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S01-T001-AC-001 | Actual capability versus authored plan: Inspect actual Pro/location/stock/lookup producers and evidence | Exact current usable service or precise missing prerequisite recorded; no model/checkbox/raw Pro/H/R interpreted as operational readiness | P08-ENTRY-003/004; SG-03/04 | P08-S01-T001-VERIFY-001 |
| P08-S01-T001-AC-002 | Safe normal setup and scoped resources: Assess target/scripts/location/stock/reserved fixture dependencies | Guarded Pro/two-lawful-warehouse path, canonical stock/accepted/current security and safe owned resources mapped; missing branch remains open, no future P11 UI dependency | P08-ENTRY-005; NFR-012 | P08-S01-T001-VERIFY-002 |
| P08-S01-T001-AC-003 | Current and later evidence boundaries: Review foundation/local/native-host and normal reservation availability | Preserve local foundation PASS/DEC-021 caveat; no P08 domain or unavailable R2/browser/restore branch PASS inferred, next action exact | AS-018-C07; protocol | P08-S01-T001-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S09-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t001). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P08-S01-T002

**Reconcile the dispatch-review guarantee in its owning contracts**

- [x] P08-S01-T002 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p08-inter-warehouse-transfers; isolated attached worktree |
| Execution/evidence | DEC-024 aligns D21/D28 with the D29/D30/D31 Expected-only saved-source/current-stock dispatch guarantee. Content consistency reviewed; no new wire fields or preview endpoint. Qualification remains P14-S09. |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S09-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t002) |

#### 1. Objective and scope

Resolve P08-GATE-003 in the owning specifications and existing decision records before affected dispatch implementation or acceptance. Establish one explicit review guarantee consistent with exact storage/wire/transaction owners; this bounded reconciliation does not block independent Draft work whose exact contract is already settled.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Reconcile the dispatch-review guarantee in its owning contracts | Complete bounded outcome/consumers above; exact ordered steps and independent acceptance below. | FR-TRF-001/002/004; BR-003/013/014/023/024/025; NFR-004/018 |
| Current versus later boundary | T003 may implement already settled Draft/read contracts independently from T001 actual readiness; T006/T007 affected dispatch implementation requires this owning review guarantee closure. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title scope extension |
| This document request | Planned definition only, no assignment/implementation/run/sibling/evidence write | Root AGENTS one-file scope; protocol/template |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-001/002/004; BR-003/013/014/023/024/025; NFR-004/018 | P08-GATE-003/P08-EXIT-007; D21 §6.1; D29 §§4/10/13/15-18; D30 §§1-6/11/13-14; D31 §§4-8/11/14-18; root source ownership | Resolve P08-GATE-003 in the owning specifications and existing decision records before affected dispatch implementation or acceptance. Establish one explicit review guarantee consistent with exact storage/wire/transaction owners; this bounded reconciliation does not block independent Draft work whose exact contract is already settled. | P08-S01-T002-AC-001, P08-S01-T002-AC-002, P08-S01-T002-AC-003 | T003 may implement already settled Draft/read contracts independently from T001 actual readiness; T006/T007 affected dispatch implementation requires this owning review guarantee closure. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S01-T001 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| Actual P03/P04/early P02 sources and current authority | before action | Readiness/owner content review can inspect missing runtime capability; dependent execution still needs normal Pro/location/stock/current guards/accepted service | Foundation local records present, operational P08 proof absent | Assess precise gap and gate only affected runtime consumer | No presumed Pro/H/R/source readiness or duplicate engine |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Documents/21_Inter_Warehouse_Transfers_Spec.md; Documents/29_Data_Model_Spec.md; Documents/30_API_Contract_Spec.md; Documents/31_Inventory_Transactions_Concurrency_and_Idempotency.md | Existing authoritative owners; no sibling changed by current authoring | During authorized task execution reconcile D21 reviewed-balance stale wording versus Expected-only/current CAS, recording exact intended guarantee | No sprint-local input/token/endpoint/persisted review or silent guarantee waiver |
| Documents/Implementation/DECISIONS_LOG.md; BLOCKERS_AND_OPEN_QUESTIONS.md; parent00_Phase_Plan.md | Existing record owners; inspect applicable entries | Actual resolved authority/content or precise material decision/affected dispatch gap | Independent settled Draft/read/cancel contracts remain usable |
| Existing canonical transfer model, shared source contracts and current consumers if implemented | Present model/planned operational consumers; inspect actual implementation first | Read-only contract-to-source comparison and targeted changed-owner validation | T003 owns normal Draft schemas/model integration; T006 owns dispatch consumer code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Compare D21 §6.1's reviewed-balance stale promise with D30 Expected-only dispatch, D29 saved fields and D31 current full-plan availability/CAS; inspect existing decisions/actual consumers and state exact observable guarantee in conflict.
2. Resolve the discrepancy in owning sources and existing decisions under authorized task scope. Exact D29/30/31 storage/wire/consistency retain authority; no unselected caller balanceRevision/token/preview endpoint/persisted review or silently asserted frozen balance protection.
3. If materially intended behavior remains unresolved from authority/context, record focused blocker/question and affected dispatch branch. Do not mark this task/gate passed; independent T003/T004/T005 settled Draft/read/cancel work may proceed on actual capability without waiting for this dispatch-only closure.
4. Review final strict dispatch Expected/source revision/body/key, source/balance control/CAS and safe stale-versus-insufficient semantics across owners; if an actual contract change is required, reconcile all affected owning specs/decision before code and identify consumers explicitly.
5. Perform content/ID/path/owner consistency review for wording-only resolution; meaningful targeted source/contract tests only if actual executable/schema changes are required by authorized resolution. Do not fabricate app results for prose.
6. Bind real owning resolution or exact unresolved decision in current records and T006/T007 prerequisite. T003 independently implements settled Draft schemas/model/read contracts; no duplicated contract owner or global phase block.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S01-T002-AC-001 | Owning guarantee resolved consistently: Review D21 §6.1 versus exact D29/30/31 and source authority | Owners and existing decision record agree on actual dispatch review/current stock guarantee; no phase-only reinterpretation/hidden waiver/unselected wire or stale-protection claim. Material unresolved decision leaves this task and affected dispatch gate open | P08-GATE-003; P08-V01; P08-EXIT-007 | P08-S01-T002-VERIFY-001 |
| P08-S01-T002-AC-002 | Exact action/input/control alignment: Compare selected Expected-only source revision/current stock and error behavior across owning sources/actual consumers | One explicit observable contract and current guarded stock predicate, exact storage/wire authority retained; any material selected change reconciled in all owners before dependent code, not guessed by sprint | D29 §10; D30 §11; D31 §11; root source ownership | P08-S01-T002-VERIFY-002 |
| P08-S01-T002-AC-003 | Scoped gate and honest verification: Record actual resolution or precise missing decision and next independent work | Actual resolution evidence required before T006/T007; current check/result truthful, independent settled Draft/read/cancel not falsely blocked or declared dispatch-safe; no application PASS from authoring | P08-GATE-003; protocol; NFR-018 | P08-S01-T002-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S09-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t002). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P08-S01-T003

**Implement guarded manual Transfer Draft create and replacement**

- [x] P08-S01-T003 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p08-inter-warehouse-transfers; isolated attached worktree |
| Execution/evidence | Guarded canonical Draft/read/source posting services implement exact stock, identity, plan and accepted-operation contracts. Workspace typecheck, production build and changed-source lint PASS; runtime qualification remains P14-S09. |
| Blocking condition | No implementation blocker; qualification remains P14-S09 |
| Qualification owner | [P14-S09-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t003) |

#### 1. Objective and scope

Deliver normal Pro transfer Draft creation and complete replacement on the canonical transfer owner, with explicit complete source-bin allocations and stable identities. Planned quantities may exceed current A; saving never creates stock, reservation, transit or movement.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement guarded manual Transfer Draft create and replacement | Complete bounded outcome/consumers above; exact ordered steps and independent acceptance below. | FR-TRF-001; BR-013/020/024/026; NFR-004/005; AS-007-C05/C06; AS-017-C01 |
| Current versus later boundary | T004 integrates actual manual editor/list/detail; T005 Draft cancel and T006 full source dispatch reuse this owner and genuine plan/dependency boundary. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title scope extension |
| This document request | Planned definition only, no assignment/implementation/run/sibling/evidence write | Root AGENTS one-file scope; protocol/template |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-001; BR-013/020/024/026; NFR-004/005; AS-007-C05/C06; AS-017-C01 | D21 §§3-5; D29 §§4/10/15-18; D30 §§5-6/11/14; D31 §§4/11/14; SG-03 | Deliver normal Pro transfer Draft creation and complete replacement on the canonical transfer owner, with explicit complete source-bin allocations and stable identities. Planned quantities may exceed current A; saving never creates stock, reservation, transit or movement. | P08-S01-T003-AC-001, P08-S01-T003-AC-002, P08-S01-T003-AC-003 | T004 integrates actual manual editor/list/detail; T005 Draft cancel and T006 full source dispatch reuse this owner and genuine plan/dependency boundary. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S01-T001 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P03-S03/P04-S02 and actual early P02 current services | entry | Central actual current owner/session/CSRF/guarded Pro/two-lawful-parent/master/stock/control/accepted/lookup capabilities for this task, normal safe fixtures | NONE RECORDED for operational P08 normal consumers | Verify actual producer evidence and safe owned target; model/P01 PASS alone insufficient | No raw Pro/stock/source/accepted fixture or future P11 UI dependency |
| T002 dispatch-only owner reconciliation | before action | This task's settled Draft contracts/services may proceed from T001 actual readiness while T002 unresolved; affected dispatch T006/T007 may not | T002 NOT STARTED/NOT RUN | Record T002 exact material gap and mark it appropriately during actual execution; it is not a Draft dependency | Use exact settled29/30 Draft contract, no dispatch guarantee implied by this outcome |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/transfers/; packages/contracts/src/index.ts; packages/contracts/tests/ | Planned transfer schemas; common package/selected Draft wire contract settled in D29/30 | Implement exact Draft/Transfer/TransferRow/query/select-retain/NewOrExisting schemas and exports with canonical model/index validation | T004 read/form/T005 cancel/T006 dispatch reuse shared contracts, no duplicate owner |
| backend/src/modules/transfers/transfers.routes.ts; transfers.controller.ts; transfers.service.ts; transfers.mapper.ts | Planned representative files, reuse actual selected-layer equivalents | POST /transfers and PATCH /transfers/:id non-keyed complete Draft commands | Canonical transfer source owner, no public generic status write |
| backend/src/modules/transfers/models/transfer.model.ts; product/location/workspace public collaborators | Existing model owners; actual Pro/current services required | Genuine same-session owner/workspace/plan/master/unit/dependency controls and source CAS | No separate billing gate/counter or direct raw master update |
| packages/contracts/src/transfers/; backend/tests/integration/transfers.draft.test.ts; backend/tests/unit/ | Shared exact contract T002; tests planned | Normal full create/replace/identity/no-hold/plan/security/error assertions | No fake positive current Pro/location setup |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual P03/P04/P02 public collaborators and exact settled D29/30 Draft/DTO/model/index contracts; implement/reuse shared TransferCreate/TransferDraftReplace/finite Transfer/TransferRow/query schemas/exports and relevant canonical validators/indexes. This Draft scope may proceed independently while T002 dispatch-only guarantee is unresolved. Use one current mutation boundary with genuine user/workspace/planControlRevision and relevant product/location/unit/dependency guards, caller session sequentially.
2. Validate current Pro, distinct active same-workspace warehouses,1-100 distinct active products and explicit selected source-bin positive quantities/full line sums,≤200 allocations total. Same bin may serve different products, not repeat within one line; wrong/foreign/inactive parents reject safely.
3. Implement new/select-only creation with server transfer/reference/line/allocation identities and exact response assignments; no gap-free claim. Stable client keys correlate input, not idempotency/authorization/business identity.
4. Implement Draft-only complete replacement/original expectedRevision. Keep line/allocation IDs for unchanged product/bin relationship through quantity/order edits; replacement product/bin gets new identity, removed IDs cannot recycle; parent change cannot retain hidden incompatible bins.
5. Allow valid plans above current A and nullable absent source balance; no positive/zero stock manufacture/hold/reservation/transit/movement/accepted-posting identity. Product unit-use locks and direct source-bin/both-warehouse dependencies commit with Draft; quantity-only save doesn't establish first-posting currency lock.
6. Make source/references/use/control facts atomic. Fresh semantically unchanged replacement follows changed=false/no material public revision/time advance, stale revision conflicts even if values match; genuine internal ordering controls still apply.
7. Verify actual normal guarded create/replace/read DTO and invalid shape/identity/plan/scope/no-stock effects with independent pre/post snapshots and targeted fault where needed. Record consumers and exact remaining UI/dispatch ownership.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S01-T003-AC-001 | Complete manual normal Draft: Guarded Pro/two active warehouses/product/source-bin create and full replace | Exact stable source/reference/line/allocation/snapshots/assignments, complete manual sums and parent/uniqueness limits; no greedy/default/FIFO/implicit source selection | FR-TRF-001; D21 §4; D30 §11 | P08-S01-T003-VERIFY-001 |
| P08-S01-T003-AC-002 | Above-availability plan has no stock effect: Valid current source A too small or balance absent, save positive full plan | Draft saved as plan with allowed nullable identity, H/R/stock rows/transit/movements/accepted-posting count unchanged; unit/dependency/plan controls genuine, no first-posting currency lock from quantity-only Draft | D21 §4; D29 §10; D31 §11 | P08-S01-T003-VERIFY-002 |
| P08-S01-T003-AC-003 | Replacement identity, state and current admission: Reorder/quantity edit, replace product/bin/parent, stale/no-op/duplicate/foreign/inactive/Starter/terminal attempts | Exact select/retain/NewOrExisting and source revision rules; changed=false material semantics only, no recycled/hidden identity or partial accepted Draft; invalid attempt no new source/use effect | AS-007-C05/C06; BR-020/024/026; D30 | P08-S01-T003-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S09-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t003). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P08-S01-T004

**Deliver manual Draft forms and bounded transfer list/detail**

- [x] P08-S01-T004 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p08-inter-warehouse-transfers; isolated attached worktree |
| Execution/evidence | Manual Draft forms preserve dirty values, stable identities and reviewed snapshots; scoped list/detail support exact filters, pagination and local created-day boundaries. Workspace typecheck, production build and targeted lint PASS. Qualification/evidence remain P14-S09. |
| Blocking condition | No implementation blocker; qualification remains P14-S09 |
| Qualification owner | [P14-S09-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t004) |

#### 1. Objective and scope

Deliver actual scoped transfer list/detail and complete manual Draft create/edit consumers using normal T003 APIs, explicit parent-aware selections and non-keyed save uncertainty. Current In Transit read integration is completed on normal T006 dispatch in T007/T012; full receipt remains S02.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver manual Draft forms and bounded transfer list/detail | Complete bounded outcome/consumers above; exact ordered steps and independent acceptance below. | FR-TRF-001/004; NFR-003/006/007/008/009/017; AS-017-C01/C06-C10; AS-007-C05/C06 |
| Current versus later boundary | T005 actual cancel UI and T007 normal dispatch/read UI use complete current source; T012 qualifies full current browser/AT/query/conservation, actual destination receipt/history S02. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title scope extension |
| This document request | Planned definition only, no assignment/implementation/run/sibling/evidence write | Root AGENTS one-file scope; protocol/template |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-001/004; NFR-003/006/007/008/009/017; AS-017-C01/C06-C10; AS-007-C05/C06 | D21 §§4/10-11; D07/08/13/26/27/28; D29 read indexes; D30 §§4-6/11/14-15; D31 §16.1 | Deliver actual scoped transfer list/detail and complete manual Draft create/edit consumers using normal T003 APIs, explicit parent-aware selections and non-keyed save uncertainty. Current In Transit read integration is completed on normal T006 dispatch in T007/T012; full receipt remains S02. | P08-S01-T004-AC-001, P08-S01-T004-AC-002, P08-S01-T004-AC-003 | T005 actual cancel UI and T007 normal dispatch/read UI use complete current source; T012 qualifies full current browser/AT/query/conservation, actual destination receipt/history S02. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S01-T003 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P03-S03/P04-S02 and actual early P02 current services | entry | Central actual current owner/session/CSRF/guarded Pro/two-lawful-parent/master/stock/control/accepted/lookup capabilities for this task, normal safe fixtures | NONE RECORDED for operational P08 normal consumers | Verify actual producer evidence and safe owned target; model/P01 PASS alone insufficient | No raw Pro/stock/source/accepted fixture or future P11 UI dependency |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/transfers/transfers.queries.ts; transfers.mapper.ts; transfers.routes.ts | Planned/reuse actual source read owner | GET /transfers TransferQuery and /transfers/:id finite workspace/parent-scoped projection | Current source/history, no transit store or unbounded embedded event list |
| frontend/src/pages/transfers/TransfersPage.tsx; TransferDetailPage.tsx; TransferFormPage.tsx; frontend/src/features/transfers/ | Planned representative route wrappers/features; absent at inspection | Actual /app/transfers,new,:id,:id/edit with manual rows/parent-aware selections/review | Shared RHF/Zod/TanStack/token/component owners |
| frontend/src/app/router/AppRouter.tsx; shared current access/query owners | Foundation router/providers present; operational consumers prerequisite | Protected route/link/filter/query/cache and actual dirty/non-keyed save behavior | No local persisted private form/auto-post/placeholder server success |
| backend/tests/integration/; frontend/tests/; tests/e2e/ | Planned normal read/editor assertions | Actual source/save/list/read/filter/identity/keyboard/error/uncertain no-duplicate cases | Later normal dispatch membership/read branch T007/T012 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement exact scoped TransferQuery q/status/productId/sourceWarehouseId/destinationWarehouseId/D(createdAt), created-at descending/stableID only. Normalized literal reference search/default25/max100/full matching metadata/empty out-of-range and finite detail; no dispatch-time sort/view or transfer CSV invented.
2. Compose one bounded coherent read response under31 with scoped joins/current source context/recorded facts. Failed required query is unavailable, never empty or zero A/transit/usage; independent page/refetch/panel new observation.
3. Wire actual normal Draft form with distinct current parents/products, explicit source-bin/full quantities and stable temporary client keys separate from persisted IDs. Parent replacement visibly clears/invalidate incompatible choices; don't silently substitute same-code bin or auto-allocate.
4. Use actual T003 create/complete replace; dirty form never rebased/overwritten by background fetch. Show planned versus currently observed stock, allowed above-A plan and no stock hold; Pro/location restriction actionable.
5. Handle non-keyed save response loss by current canonical inspection/source revision and retained user intent, no invented posting lookup/key/automatic duplicate create because same warehouses/products. Fresh no-op and stale typed conflict reflected accurately; current security/epoch always guards results.
6. Deliver normal list/detail/new/edit loading/empty/error/stale/success/field summary/route focus behavior. Readonly terminal projections can be contract/component examples only until actual normal producer exists; T007/T012 must qualify real In Transit and cancelled history.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S01-T004-AC-001 | Actual full manual editor: Normal Pro source/product/bin selection, multi-line allocation, parent changes and real create/replace | Complete explicit plan editable/reviewable, identities and exact API assignments retained; no default allocation/hidden parent/partial body, above-A plan clearly not dispatch readiness | FR-TRF-001; AS-017-C01; D21 §§4/11 | P08-S01-T004-VERIFY-001 |
| P08-S01-T004-AC-002 | Finite scoped list/detail and read states: Normal Draft/current Cancelled when producer-ready and exact allowed filters/pages/read faults | Correct literal/status/product/location/created-time query/defaults/meta/stable order, finite detail/history context; unavailable distinct from empty/zero, no unsupported queue sort/foreign join | D30 §5/11; NFR-009/017 | P08-S01-T004-VERIFY-002 |
| P08-S01-T004-AC-003 | Dirty/non-keyed uncertain save: Background fetch, stale source, response loss/no-op/duplicate create risk, retired context | No silent rebase/input overwrite/automatic mutation queue/repeated create/invented posting result; canonical inspection/current revision/explicit review, no old-scope DTO/cache/toast/nav | D07/13/30/31; AS-017-C07-C10 | P08-S01-T004-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S09-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t004). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P08-S01-T005

**Deliver Draft-only cancellation and exact own source retention**

- [x] P08-S01-T005 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p08-inter-warehouse-transfers; isolated attached worktree |
| Execution/evidence | Draft cancellation has an explicit detail review, no physical effect, exact retained plan and shared keyed recovery. Workspace typecheck, production build and targeted lint PASS. Qualification/evidence remain P14-S09. |
| Blocking condition | No implementation blocker; qualification remains P14-S09 |
| Qualification owner | [P14-S09-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t005) |

#### 1. Objective and scope

Implement and qualify actual current-Pro Draft cancellation and its documented review/dialog/detail consumer on the same transfer owner. End unfinished work atomically with accepted identity while retaining the unexecuted plan and preserving all physical/reservation/currency facts.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver Draft-only cancellation and exact own source retention | Complete bounded outcome/consumers above; exact ordered steps and independent acceptance below. | FR-TRF-004; BR-014/018/021/023/026/027; NFR-007/008; AS-007-C04/C06 |
| Current versus later boundary | T006 and T009 share source/current plan/cancel controls; T008 can prove cancel-history replay after a separate lawful zero-stock warehouse cleanup/downgrade, full transfer-leg downgrade history remains S02. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title scope extension |
| This document request | Planned definition only, no assignment/implementation/run/sibling/evidence write | Root AGENTS one-file scope; protocol/template |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-004; BR-014/018/021/023/026/027; NFR-007/008; AS-007-C04/C06 | D21 §§5/8-11; D29 §§10/13/15-18; D30 §§11/13-14; D31 §§4-8/11/14/16; SG-04; P08-GATE-006 | Implement and qualify actual current-Pro Draft cancellation and its documented review/dialog/detail consumer on the same transfer owner. End unfinished work atomically with accepted identity while retaining the unexecuted plan and preserving all physical/reservation/currency facts. | P08-S01-T005-AC-001, P08-S01-T005-AC-002, P08-S01-T005-AC-003 | T006 and T009 share source/current plan/cancel controls; T008 can prove cancel-history replay after a separate lawful zero-stock warehouse cleanup/downgrade, full transfer-leg downgrade history remains S02. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S01-T003 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T004 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P03-S03/P04-S02 and actual early P02 current services | entry | Central actual current owner/session/CSRF/guarded Pro/two-lawful-parent/master/stock/control/accepted/lookup capabilities for this task, normal safe fixtures | NONE RECORDED for operational P08 normal consumers | Verify actual producer evidence and safe owned target; model/P01 PASS alone insufficient | No raw Pro/stock/source/accepted fixture or future P11 UI dependency |
| SG-04; P08-GATE-004/006; actual normal keyed consumer | before action | Source/API/result/lookup/minimal marker/frozen memory/current security/outcome qualifies before enabled cancel/dispatch form | NOT RUN | Earn within isolated normal consumer development, broad T010 later doesn't postpone base safety | No public bypass/fake ready/accepted response/queued mutation/physical resend |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/transfers/transfers.service.ts; transfers.routes.ts; transfers.controller.ts | Planned canonical source/action owner, reuse T003 | POST /transfers/:id/cancel K(transfer.cancel), Expected, Draft-only | Same source/plan/accepted boundary as dispatch, no release/cleanup engine |
| frontend/src/pages/transfers/TransferDetailPage.tsx; frontend/src/features/transfers/; shared review/coordinator owners | Actual T004 detail and selected27/28 components | Documented Draft cancellation review/dialog/detail action and actual safe keyed consumer | No new cancellation page/mandatory reason/status PATCH |
| backend/tests/integration/transfers.cancel.test.ts; tests/e2e/; frontend/tests/ | Planned normal cancellation/replay/consumer assertions | Current Pro/original revision/source identity/unfinished/physical no-effect and actual marker/lookup/outcome | Broad driver/race cases T009/T010 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate current auth/origin/CSRF/safe key/body/source and matching accepted preflight before new Pro/state/revision gates under31. For new cancel acquire genuine selected owner/workspace/plan/master/source controls and require Draft/original revision/no accepted dispatch.
2. CAS source Cancelled/cancellation stamp/public revision, end canonical unfinished classification and persist bounded accepted cancellation identity together. Retain source/destination/product/allocation snapshots; no H/R/stock/transit/movement/lock reset or mandatory reason.
3. Build actual detail review/dialog/complete consequence and explicit submit using exact Expected-only body and current scope. No invented page/API/partial cancellation or auto-cancel to resolve downgrade.
5. Record known acceptance before current-source/billing/archive refresh; refresh failure separate. Close/Escape/abort not business cancel/rollback; unknown uses original current-authorized lookup/allowed exact replay, no replacement key.
6. Verify normal cancelled Draft plan retained, no physical effects, canonical counts/own controls consistent, old-key original replay safe and Starter new cancel denied. Actual after-dispatch rejection/race uses T006/T009 normal producer, not raw In Transit state.
7. Record actual API/browser/replica consumer and affected current invalidations/remaining race/recovery branch.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S01-T005-AC-001 | Normal complete Draft cancellation: Actual Pro Draft/original revision then explicit cancel review | Cancelled retains all planned source facts/stamp/revision/accepted identity, canonical unfinished ends; H/R/transit/movements/currency lock unchanged, no reason required | AS-007-C04; D21 §8; D31 §11 | P08-S01-T005-VERIFY-001 |
| P08-S01-T005-AC-002 | Lifecycle/current Pro/original identity: Starter new cancel, stale/foreign/key conflict or repeated accepted cancel; later actual dispatch from T006 | Exact current denial/conflict/replay; no alias/stock effect/deletion/history loss or dispatch cleanup bypass; original accepted replay historical and currently authorized | AS-007-C04/C06; BR-023/026; D30 | P08-S01-T005-VERIFY-002 |
| P08-S01-T005-AC-003 | Actual keyed cancel consumer: Normal cancel form storage/security/lookup/freeze/close/accepted-refresh/response loss | Required safe minimal marker before dispatch, truthful accepted/unknown/current source and epoch guard, no private payload storage/automatic queue/new key/false rollback; safe close preserves unresolved identity | SG-04; D07/13/31; V34-19 | P08-S01-T005-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S09-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t005). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P08-S01-T006

**Implement atomic full source dispatch and unavailable transit**

- [x] P08-S01-T006 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p08-inter-warehouse-transfers; isolated attached worktree |
| Execution/evidence | Guarded canonical Draft/read/source posting services implement exact stock, identity, plan and accepted-operation contracts. Workspace typecheck, production build and changed-source lint PASS; runtime qualification remains P14-S09. |
| Blocking condition | No implementation blocker; qualification remains P14-S09 |
| Qualification owner | [P14-S09-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t006) |

#### 1. Objective and scope

Implement the actual normal transfer.dispatch producer on the existing transfer coordinator after owning review-contract reconciliation. Consume only currently available selected-bin stock, preserve every sales reservation and commit the full negative leg/source/In Transit/accepted facts together.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement atomic full source dispatch and unavailable transit | Complete bounded outcome/consumers above; exact ordered steps and independent acceptance below. | FR-TRF-002; BR-002/013/014/018/021/022/023/024/025/026; NFR-005/009; AS-007-C01/C03/C05 |
| Current versus later boundary | T007 consumes actual dispatch read/result; S02 owns real full destination placement/intake and two-leg completed history. No raw received/placement/receipt operation closes that future boundary. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title scope extension |
| This document request | Planned definition only, no assignment/implementation/run/sibling/evidence write | Root AGENTS one-file scope; protocol/template |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-002; BR-002/013/014/018/021/022/023/024/025/026; NFR-005/009; AS-007-C01/C03/C05 | D21 §§3/6/9; P08-GATE-003/004; D29 §§7/10/13/15-18; D30 §11; D31 §§4-8/11/14-18 | Implement the actual normal transfer.dispatch producer on the existing transfer coordinator after owning review-contract reconciliation. Consume only currently available selected-bin stock, preserve every sales reservation and commit the full negative leg/source/In Transit/accepted facts together. | P08-S01-T006-AC-001, P08-S01-T006-AC-002, P08-S01-T006-AC-003, P08-S01-T006-AC-004 | T007 consumes actual dispatch read/result; S02 owns real full destination placement/intake and two-leg completed history. No raw received/placement/receipt operation closes that future boundary. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S01-T002 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T003 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T005 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P03-S03/P04-S02 and actual early P02 current services | entry | Central actual current owner/session/CSRF/guarded Pro/two-lawful-parent/master/stock/control/accepted/lookup capabilities for this task, normal safe fixtures | NONE RECORDED for operational P08 normal consumers | Verify actual producer evidence and safe owned target; model/P01 PASS alone insufficient | No raw Pro/stock/source/accepted fixture or future P11 UI dependency |
| P08-S01-T002; P08-GATE-003 | before action | Actual owning D21 review guarantee aligned with exact D29/30/31 before affected dispatch implementation/acceptance | RECONCILIATION REQUIRED; NOT RUN | Do not add balanceRevision/token/route/state or silently waive/create promise | Verify real owning source/decision resolution; missing material decision blocks this affected branch |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/transfers/transfers.service.ts; transfers.routes.ts; transfers.controller.ts | Planned/reuse canonical source owner | POST /transfers/:id/dispatch K(transfer.dispatch), exact Expected body,200 accepted result | No source reallocation/status patch/separate stock engine |
| backend/src/modules/inventory/ canonical stock/movement/operation primitives; backend/src/infrastructure/database/ | Present foundation models/Core, actual P04 domain primitives required | Sequential same-session genuine controls/full grouped A/H/R CAS/negative effect/accepted runner | No direct balance repair or consumed sales reservation |
| backend/src/modules/transfers/models/transfer.model.ts; current workspace/product/warehouse/bin public collaborators | Existing canonical source/master owners | Stable frozen source/balance/allocation/leg/stamp/use/currency/plan/current source identities | No transit bin/counter/PO receipt/sales shipment |
| backend/tests/integration/transfers.dispatch.test.ts; backend/tests/unit/ | Planned targeted real normal dispatch/shortage/identity/failure cases | Normal stock→manual Draft→full dispatch literal oracle and exact negative effect set | No raw positive In Transit/H/R/accepted fixture |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Verify T002 actually reconciled owning D21 review/Expected/current CAS contract before affected implementation/acceptance. Inspect actual T003/T005/P04 current source/plan/cancel/stock interfaces and installed constraints.
2. Validate exact current security/key/body/source identity, matching accepted preflight then new Draft/original revision/Pro/current same-scope source/destination/product/unit/bin relationships under genuine selected controls. Preallocate stable operation/movement IDs once per reviewed intent for allowed body retries.
3. Read complete frozen Draft plan and full grouped current source A=H-R. Resolve null Draft balance IDs only to actual selected eligible tuple; absent/insufficient chosen bin rejects all, no stock materialization/substitution/trim/other-warehouse/pending supply. No sales allocator/auto-reservation/consumption.
4. Conditionally decrease every selected source H by own grouped q with current trusted tuple/H/R/revision/control and matched+modified checks; R remains exactly unchanged and floor preserved. Advance applicable balance freshness once; no destination H/positive counterpart movement.
5. Append one negative movement per source allocation, source transfer/sourceLineId transfer line/contributionId source allocation/leg dispatch/type transferDispatch/counterpart destination warehouse with exact29/31 snapshots/nulls/actor/time.
6. Freeze accepted actual source balance/line/allocation facts and CAS Draft→In Transit/original revision/stamp once; maintain canonical unfinished classification and genuine plan/currency/use controls, insert accepted operation last in same caller transaction. Transit derives as full quantity from accepted source state, no stored counter.
7. Normal pre-existing legal stock commonly already locked currency/firstUse. Preserve earlier accepted provenance; selected defensive lock branch can't be tested by deleting lock/history or forging unlocked positive stock. Required failure aborts all tentative effects, not earlier accepted stock.
8. Return committed accepted summary only after known acceptance; original-key historical replay no additional source/control/material effect, fresh protected repeat exact typed rejection. Qualify normal source12/R2/dest3→source7/R2/A5,dest3/transit5 and full multi-product/bin/shortage/source-state cases.
9. General dispatch consumer waits for T007 actual normal API/read/lookup/journal/current-security/outcome qualification. Producer may develop in isolated owned composition; no public bypass/partial writer/placeholder receipt. T009/T010 extend required faults/races/commit/lifetimes.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S01-T006-AC-001 | Full normal available-stock source leg: Legal source12/R2/dest3 manual Draft5, actual normal R2 producer, then dispatch | Source7/R2/A5,dest3/transit5 and per-product total15; exact whole source/status/stamp/negative per-allocation/accepted/use/plan facts once, no destination intake or reservation change | AS-007-C01; BR-002/013; V31-08 | P08-S01-T006-VERIFY-001 |
| P08-S01-T006-AC-002 | Selected-bin insufficiency/current saved plan: Source stock physically sufficient but R leaves A too small, absent tuple, wrong/foreign/inactive bin, stale source/invalid full plan | Full typed rejection/no new effects; cannot spend reserved/pending/other-bin stock or reallocate/trim, contract guarantee exactly T002 reconciled owner not invented old balance field | AS-007-C05; BR-024; P08-GATE-003 | P08-S01-T006-VERIFY-002 |
| P08-S01-T006-AC-003 | Atomic immutable accepted dispatch: Required persistence failure, same accepted original key and fresh-key repeated protected dispatch | Definite abort no tentative H/source/movement/control/use/identity; replay stable historical result/no extra committed effects, new repeat no alias/partial movement set | BR-021/023/025; V31-01/05 | P08-S01-T006-VERIFY-003 |
| P08-S01-T006-AC-004 | No after-dispatch escape or premature receiving: Actual normal In Transit source then edit/cancel/delete/reroute/partial/reverse/new status writes | Exact selected denial with accepted dispatch/H/R/transit/history intact; destination remains unavailable, no positive receipt/stock counter/PO shipment or invented reversal | AS-007-C04; D21 §§3/7/8; D30 | P08-S01-T006-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S09-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t006). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P08-S01-T007

**Deliver complete dispatch review and actual In Transit feedback**

- [x] P08-S01-T007 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p08-inter-warehouse-transfers; isolated attached worktree |
| Execution/evidence | Full dispatch review uses separate scoped stock observations and the DEC-024 Expected-only guarantee; shortages/read failures block review and original immutable input is submitted explicitly. Workspace typecheck, production build and targeted lint PASS. Qualification/evidence remain P14-S09. |
| Blocking condition | No implementation blocker; qualification remains P14-S09 |
| Qualification owner | [P14-S09-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t007) |

#### 1. Objective and scope

Integrate the actual full source dispatch review with complete saved manual plan/current stock observations, exact settled revision contract and shared operation coordinator. Enable explicit dispatch only after normal source/API/lookup/journal/security/outcome behavior qualifies.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver complete dispatch review and actual In Transit feedback | Complete bounded outcome/consumers above; exact ordered steps and independent acceptance below. | FR-TRF-002/004; BR-002/013/023; NFR-006/007/008/009/017; AS-007-C01/C03; AS-017-C06-C10 |
| Current versus later boundary | T008-T012 qualify current predicates/races/recovery/security/browser/query; T013 hands real immutable dispatch/unresolved source to S02, which builds actual full receipt and completed history. | P08 §§3/6/8/9/12; D21/24/29-31; no task-title scope extension |
| This document request | Planned definition only, no assignment/implementation/run/sibling/evidence write | Root AGENTS one-file scope; protocol/template |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-TRF-002/004; BR-002/013/023; NFR-006/007/008/009/017; AS-007-C01/C03; AS-017-C06-C10 | D21 §§6/7/9-11; P08-GATE-003/004/006; D07/08/13/26/27/28; D30 §§11/13-14; D31 §16; SG-04 | Integrate the actual full source dispatch review with complete saved manual plan/current stock observations, exact settled revision contract and shared operation coordinator. Enable explicit dispatch only after normal source/API/lookup/journal/security/outcome behavior qualifies. | P08-S01-T007-AC-001, P08-S01-T007-AC-002, P08-S01-T007-AC-003 | T008-T012 qualify current predicates/races/recovery/security/browser/query; T013 hands real immutable dispatch/unresolved source to S02, which builds actual full receipt and completed history. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P08-S01-T004 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T005 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P08-S01-T006 | entry | Actual defined bounded producer/interface and appropriate required proof, not checkbox alone | NONE RECORDED for P08; NOT RUN | Inspect actual source/test/interface/evidence and exact remaining scope | Start only authorized ready outcome; one active task per agent |
| P03-S03/P04-S02 and actual early P02 current services | entry | Central actual current owner/session/CSRF/guarded Pro/two-lawful-parent/master/stock/control/accepted/lookup capabilities for this task, normal safe fixtures | NONE RECORDED for operational P08 normal consumers | Verify actual producer evidence and safe owned target; model/P01 PASS alone insufficient | No raw Pro/stock/source/accepted fixture or future P11 UI dependency |
| P08-S01-T002; P08-GATE-003 | before action | Actual owning D21 review guarantee aligned with exact D29/30/31 before affected dispatch implementation/acceptance | RECONCILIATION REQUIRED; NOT RUN | Do not add balanceRevision/token/route/state or silently waive/create promise | Verify real owning source/decision resolution; missing material decision blocks this affected branch |
| SG-04; P08-GATE-004/006; actual normal keyed consumer | before action | Source/API/result/lookup/minimal marker/frozen memory/current security/outcome qualifies before enabled cancel/dispatch form | NOT RUN | Earn within isolated normal consumer development, broad T010 later doesn't postpone base safety | No public bypass/fake ready/accepted response/queued mutation/physical resend |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/pages/transfers/TransferDispatchPage.tsx; frontend/src/features/transfers/ | Planned documented /app/transfers/:transferId/dispatch wrapper/feature | Full source/destination/product/unit/bin/quantity/current H/R/A review and exact original source dispatch | No client allocator/quantity override or unselected balance token |
| frontend/src/ shared operation/access/query/coordinator owners | Actual P04/current shared coordinator prerequisite | Exact Expected memory intent/key/epoch/minimal journal/lookup/accepted-vs-current outcomes | No second store/payload journal/automatic reconnect action |
| backend/src/modules/transfers/transfers.queries.ts; transfers.mapper.ts; frontend detail/list readers | Actual T004/T006 source/read/result owners | Normal In Transit details/filtered list/negative leg/history and truthful destination unavailable | S02 receipt page/action not faked as completed capability |
| tests/e2e/; frontend/tests/; backend/tests/integration/ | Planned normal source/API/browser consumer cases | Full review/shortage/stale/dirty/key/result/journal/safe close/lifetime checks | T010/T012 broaden current recovery/browser/AT/query qualification |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Open actual current Draft and complete accepted plan, both parents/products/units/all source allocations and current H/R/A observation. Explain no prior hold, full dispatch/unavailable transit, all goods required; shortage selected source cannot silently reallocate.
2. Use reconciled T002 review guarantee and exact Expected-only dispatch wire, original source revision/key/epoch frozen in memory on explicit reviewed submit. Background refetch never rebases source/reallocates/overwrites dirty plan or turns a current stock observation into an invented held token.
3. Wire actual normal source/API/accepted result/current lookup/minimal marker/current CSRF/origin/security before enabling dispatch. No fake ready/source/accepted response, public test bypass or pending queue. T010 broadens faults, not basic per-consumer safety.
4. Use retry:false/networkMode always/local duplicate guard; required minimal predispatch marker closed safe fields, no quantities/notes/allocations/full input/response/token/digest persisted. Offline/focus/reconnect/history restore cannot send later.
5. Record acceptance before query invalidation, show current In Transit separately from historical accepted summary and stable source/movement/result links. Failed refresh stays accepted with warning, source/destination/transit read outage unavailable not zero.
6. Invalidate actual transfer list/detail, source product/bin/inventory/movements, transit/dashboard/report readers and relevant currency/plan/archive/blocker contexts; no optimistic H/destination/transit/status or client arithmetic as authority.
7. Preserve safe Close/Escape/unmount and original unresolved status. Unknown original outcome uses bounded current-authorized read-only lookup/allowed surviving exact replay, never new key/body reconstruction/physical resending or after-dispatch cancel.
9. Bind actual normal consumer gate and remaining exact recovery/UI/stock checks; T012 independently qualifies full current screen/query/history/conservation matrix.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P08-S01-T007-AC-001 | Actual full source review/dispatch: Normal Pro manual Draft with full positive selected stock, explicit review/submit | Exact entire plan/current H/R/A shown, no override/reallocation/held-stock fiction; actual accepted source7/R2/dest3/transit5 where AS-007 fixture used, correct source/detail/negative links | AS-007-C01; D21 §6; P08-GATE-004 | P08-S01-T007-VERIFY-001 |
| P08-S01-T007-AC-002 | Original review and required action safety: Dirty/refetched/stale source/shortage/duplicate/offline intent | Exact T002 owner guarantee/Expected/original key/body, no silent rebase/queue/new field; actual current source/API/lookup/minimal marker/security/outcome qualifies before enabled dispatch | P08-GATE-003/004/006; SG-04 | P08-S01-T007-VERIFY-002 |
| P08-S01-T007-AC-003 | Truthful accepted/unknown/In Transit feedback: Known acceptance with refresh failure, response loss, Close/Escape/reload/body loss | Acceptance retained before refresh; destination unavailable/read failures not zero, original unknown reconciliation/no new key/repeated physical send; complete actual source/history UI, no fake receipt/cancel escape | AS-005; AS-017-C06-C10; V34-19 | P08-S01-T007-VERIFY-003 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S09-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t007). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P08-S01-T008

**Qualify canonical plan, unfinished work and master dependencies — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S09-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t008) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P08-S01-T009

**Prove full dispatch faults, stock floors and source races — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S09-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t009) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P08-S01-T010

**Qualify actual dispatch and cancel original-intent recovery — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S09-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t010) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P08-S01-T011

**Verify current scope, Pro admission and fixed-demo denial — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S09-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t011) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P08-S01-T012

**Qualify current UI, coherent reads and independent conservation — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S09-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t012) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P08-S01-T013

**Validate real dispatch and unfinished-work handoff to S02 — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S09-T013](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t013) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P08-S01-T014

**Reconcile current sprint acceptance and resumable records — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S09-T014](../Phase_14_Verification_Testing_and_Reconciliation/P14-S09_P08_Qualification.md#p14-s09-t014) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.


## 8. Sprint implementation completion

All active implementation tasks must be DONE with their scoped consumers and buildability intact. Migrated routing entries are excluded. Pending P14 checks do not block this sprint. Briefly record source changes, real implementation blockers and the exact next action; regenerate progress.

## Legacy section anchors

<a id="p08-s01---transfer-drafts-source-allocation-and-dispatch"></a>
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

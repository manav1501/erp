# P04-S01 - Balances, movements and opening stock

> Implementation status: DONE
> Work mode: IMPLEMENTATION; qualification belongs to P14-S05
> Updated: 2026-12-10 (Asia/Calcutta)

## 1. Sprint objective, outcomes and scope

Deliver the implementation outcomes in the active task index below. Inspect real prerequisite code and owning specifications before use. P00 establishes the requirements/contracts baseline; it does not claim application behavior. P12 addresses known implementation gaps; P13 prepares deployment tooling and drafts. Actual deployment/publication is separately authorized.

P00–P13 DONE means implementation complete and buildable. Test authoring/execution, evidence, browser/AT qualification and formal reconciliation are owned by [P14](../Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md). Continue dependency-ready development without requesting a qualification-mode decision.

## 2. Authority and exact contract reading

Read [AGENTS](../../../AGENTS.md), [protocol](../AGENT_PROTOCOL.md), [phase](00_Phase_Plan.md), [master](../00_Master_Implementation_Plan.md) and each task's exact contracts. Product behavior, storage/wire rules, transaction safety, accessibility implementation and runtime recovery remain required.

## 5. Task index and intended execution order

| Task | Implementation outcome | Status / kind | P14 qualification owner |
| --- | --- | --- | --- |
| [P04-S01-T001](#p04-s01-t001) | Verify actual product/location, runner and owned fixture prerequisites | DONE | [P14-S05-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t001) |
| [P04-S01-T002](#p04-s01-t002) | Implement exact inventory schemas, arithmetic and persistence mappings | DONE | [P14-S05-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t002) |
| [P04-S01-T003](#p04-s01-t003) | Implement strict canonical intent and frozen opening descriptors | DONE | [P14-S05-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t003) |
| [P04-S01-T004](#p04-s01-t004) | Complete the bounded Core transaction runner needed before opening | DONE | [P14-S05-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t004) |
| [P04-S01-T005](#p04-s01-t005) | Implement accepted evidence, replay ordering and coordinator readiness | DONE | [P14-S05-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t005) |
| [P04-S01-T006](#p04-s01-t006) | Implement current opening master, unit, currency and virginity guards | DONE | [P14-S05-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t006) |
| [P04-S01-T007](#p04-s01-t007) | Implement guarded first-row, positive intake and immutable opening effects | DONE | [P14-S05-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t007) |
| [P04-S01-T008](#p04-s01-t008) | Post the first fully safe trusted positive opening through the shared coordinator | DONE | [P14-S05-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t008) |
| [P04-S01-T009](#p04-s01-t009) | Qualify real opening rollback, replay, contention and uncertain outcomes | MIGRATED | [P14-S05-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t009) |
| [P04-S01-T010](#p04-s01-t010) | Implement safe own-opening history and independent read-only reconciliation | DONE | [P14-S05-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t010) |
| [P04-S01-T011](#p04-s01-t011) | Complete real inventory and movement read contracts over auditable stock | DONE | [P14-S05-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t011) |
| [P04-S01-T012](#p04-s01-t012) | Build actual inventory, movement list and movement-detail screens | DONE | [P14-S05-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t012) |
| [P04-S01-T013](#p04-s01-t013) | Qualify complete current sprint contracts, APIs, UI and safe fixture evidence | MIGRATED | [P14-S05-T013](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t013) |
| [P04-S01-T014](#p04-s01-t014) | Reconcile S01 evidence and hand the safe mechanism to S02 | MIGRATED | [P14-S05-T014](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t014) |

## 6. Atomic tasks

### P04-S01-T001

**Verify actual product/location, runner and owned fixture prerequisites**

- [x] P04-S01-T001 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p04-inventory-core; isolated p04-inventory-core/ERP checkout; backend slice 52577a0 and completion slice |
| Execution/evidence | 2026-12-10: implementation complete. Workspace typecheck, production build and changed-source lint PASS; final runner classification API typecheck/build/lint PASS. No database apply, opening/stock execution, suite, browser or evidence run; qualification remains with the linked P14 owner. |
| Blocking condition | No implementation blocker. Deferred qualification and source-workflow integration remain with P14 and P05–P09 respectively. |
| Qualification owner | [P14-S05-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t001) |

#### 1. Objective and scope

Establish the real P01/P02/product/location capabilities and independent owned test context before inventory work, without requiring this sprint's future successful opening or P04-S02 completion as entry.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Establish the real P01/P02/product/location capabilities and independent owned test context before inventory work, without requiring this sprint's future successful opening or P04-S02 completion as entry. | FR-INV-001..004; NFR-003/005/012/018; AS-018-C01/C07; SG-04 |
| Exact consumed contracts | P04 sections 3.2/4-7; master/schedule/protocol; D14/D16/D17/D29-D31/D34/D35 | D17/D29/D30/D31 retain authority |
| Remaining boundary | T002-T007 establish safe code/readiness before T008 first opening; no application task is started by this plan. | P04 sections 3.2/6/12; central schedule |
| Current authoring | Definition only; no application/control/evidence action | Only requested Markdown authorized |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-001..004; NFR-003/005/012/018; AS-018-C01/C07; SG-04 | P04 sections 3.2/4-7; master/schedule/protocol; D14/D16/D17/D29-D31/D34/D35 | Independent scoped assertions below | P04-S01-T001-AC-001, P04-S01-T001-AC-002, P04-S01-T001-AC-003, P04-S01-T001-AC-004 | T002-T007 establish safe code/readiness before T008 first opening; no application task is started by this plan. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/check/context/result/limits and synchronized records | Applicable local AC/VERIFY rows | Only during authorized implementation, no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| T008 first complete opening and T009 real qualification | Downstream earned integration, not this task's entry | This task's declared readiness/contract code integrated into the first complete safe accepted path | NOT RUN; positive acceptance owned by T008/T009 | No requirement for future opening/S02 PASS before building its own prerequisites | Pass this task's actual scoped checks; T010 onward consumes opening fixture only after T009 |
| S02 and normal P05-P13 consumers | Downstream, not a current positive-fixture shortcut | Same code extended for generic kernels/public lookup/markers and actual normal source/full sample/host assertions | Actual atomic receiving association UNBOUND | Keep exact remaining branch owned/open; no duplicate engine or global AS/V PASS | Follow actual central dependencies before first public K dispatch |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual P01/P02/P03 source/contracts/schema/runner/harness/public interfaces and producer evidence | Inspect actual equivalents | Current authority/session/CSRF/business client and product/unit/parent/control/read capability | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| This task and existing phase/control/traceability context | Existing docs, no runtime evidence | Execution readiness only; no sibling change by authoring | Canonical owner; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect current instructions/Git/worktree/status, exact owning contracts and relevant producer tasks/source/tests; preserve unrelated edits and one-active-task ownership.
2. Verify real strict compiled contracts, installed validators/indexes, actual business-client session ownership, bounded runner and isolated replica harness from P01/P02.
3. Verify actual P03-S01 product selection/unit-use and P03-S03 warehouse/bin parent/eligibility/read interfaces; read current owner/workspace/currency/security context, not client claims.
4. Establish independent owned run/app/worker/database/topology/ports/bindings/target/constraint/cleanup capability before writes. No private/deployed/ordinary-dev/demo fallback.
5. Verify actual P02 guarded plan service for any Pro fixture and actual canonical source read ports; no raw plan/master/use/stock patch.
6. Classify safe supporting accepted-core construction before first opening inside S01. Successful opening is earned output; S02 extends same implementation and is not a reversed entry prerequisite.
7. Record exact actual missing capability/owner/context and next ready step; authoring this file performs no implementation or fixture action.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S01-T001-AC-001 | Consumed capability inspected | Actual security/client/schema/runner/product/unit/location/control interfaces usable or exact missing producer open | P04-ENTRY-003/004; AS-018-C01 | P04-S01-T001-VERIFY-001 |
| P04-S01-T001-AC-002 | Safe context established | Independent actual owned resource/binding/constraint capability before action or cleanup | P04-ENTRY-005; D34 section 4; D35 | P04-S01-T001-VERIFY-002 |
| P04-S01-T001-AC-003 | First-action dependency staged | No future-opening or S02-success gate to building its prerequisite; no temporary stock writer | SG-04; P04-GATE-003 | P04-S01-T001-VERIFY-003 |
| P04-S01-T001-AC-004 | Readiness recorded | Actual task/context/missing input and concrete next authorized action without fabricated run/evidence | AS-018-C07 | P04-S01-T001-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S05-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t001). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P04-S01-T002

**Implement exact inventory schemas, arithmetic and persistence mappings**

- [x] P04-S01-T002 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p04-inventory-core; isolated p04-inventory-core/ERP checkout; backend slice 52577a0 and completion slice |
| Execution/evidence | 2026-12-10: implementation complete. Workspace typecheck, production build and changed-source lint PASS; final runner classification API typecheck/build/lint PASS. No database apply, opening/stock execution, suite, browser or evidence run; qualification remains with the linked P14 owner. |
| Blocking condition | No implementation blocker. Deferred qualification and source-workflow integration remain with P14 and P05–P09 respectively. |
| Qualification owner | [P14-S05-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t002) |

#### 1. Objective and scope

Provide exact canonical inventory/operation models, browser-safe DTOs and checked Long/bigint boundaries without a second balance, movement or accepted-evidence store.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Provide exact canonical inventory/operation models, browser-safe DTOs and checked Long/bigint boundaries without a second balance, movement or accepted-evidence store. | FR-INV-001/003/004; BR-001/003/004/018/019/025; AS-015-C04 supporting; V31-15/V34-02 |
| Exact consumed contracts | D17 sections 3/5-6; D29 sections 2-4/7/12-13/15-17; D30 sections 2/4-6/12-13; D04 | D17/D29/D30/D31 retain authority |
| Remaining boundary | T003-T012 consume these exact models and schemas; source workflows and full money/count histories remain normal later consumers. | P04 sections 3.2/6/12; central schedule |
| Current authoring | Definition only; no application/control/evidence action | Only requested Markdown authorized |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-001/003/004; BR-001/003/004/018/019/025; AS-015-C04 supporting; V31-15/V34-02 | D17 sections 3/5-6; D29 sections 2-4/7/12-13/15-17; D30 sections 2/4-6/12-13; D04 | Independent scoped assertions below | P04-S01-T002-AC-001, P04-S01-T002-AC-002, P04-S01-T002-AC-003, P04-S01-T002-AC-004 | T003-T012 consume these exact models and schemas; source workflows and full money/count histories remain normal later consumers. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/check/context/result/limits and synchronized records | Applicable local AC/VERIFY rows | Only during authorized implementation, no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S01-T001](#p04-s01-t001) | Before consuming the declared earned output | Verify actual product/location, runner and owned fixture prerequisites | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| T008 first complete opening and T009 real qualification | Downstream earned integration, not this task's entry | This task's declared readiness/contract code integrated into the first complete safe accepted path | NOT RUN; positive acceptance owned by T008/T009 | No requirement for future opening/S02 PASS before building its own prerequisites | Pass this task's actual scoped checks; T010 onward consumes opening fixture only after T009 |
| S02 and normal P05-P13 consumers | Downstream, not a current positive-fixture shortcut | Same code extended for generic kernels/public lookup/markers and actual normal source/full sample/host assertions | Actual atomic receiving association UNBOUND | Keep exact remaining branch owned/open; no duplicate engine or global AS/V PASS | Follow actual central dependencies before first public K dispatch |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/inventory/index.ts and owned exact query/DTO/result/problem types; existing accepted-operation public export owner | PLANNED/reuse actual P01/P03 contracts | Finite Inventory/Movement/OperationHistory shapes, Action/PublicAction classification and numeric mapping | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| backend/src/modules/inventory/models/stockBalance.model.ts, reservation.model.ts, stockMovement.model.ts, postingOperation.model.ts; owned repositories/mappers/public entry | PLANNED canonical owners | Exact schema/index/null/revision/control/source/effect/result mapping | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| backend/src/domain/quantity.ts, money.ts and actual unit/constraint/BSON/serializer tests | PLANNED/reuse P01 helpers | Independent supported-range/overflow/type/immutable-history assertions | Canonical owner; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect/reuse actual P01 models, installed indexes/validators and numeric helpers. Correct owning gaps; no request-time syncIndexes or parallel model.
2. Implement exact Qty/Minor/Delta/Rev/control/aggregate bounds and safe canonical input-string/output-number mapping with BSON Long/bigint arithmetic, no unsafe Number cast/rounding/clamp.
3. Enforce unique balance workspace/product/bin and validated warehouse, H>=0 and 0<=R<=H, durable public freshness/control/firstUse distinctions and no stored available.
4. Map immutable nonzero physical movement type/leg/source/line/contribution/snapshots/reason/actor/time; no physical reserve/pick/close/zero-count event.
5. Map accepted-only posting operation/version/digest/typed OpeningSource/bounded result, no raw input/pending claim/after-balances/business TTL/new audit collection.
6. Inspect exact uq_balances_tuple, uq_operations_action_key, uq_operations_single_source_action partial filter, uq_movements_source_effect and reservation/source constraints; receipt multiplicity is not PO uniqueness.
7. Provide safe explicit DTOs and browser exports, preserving recorded versus current fields; PublicAction excludes opening.post while own OperationHistory may contain opening.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S01-T002-AC-001 | Numeric/scalar representation parsed | Exact input/output/BSON and checked H/R/Delta/quantity/money/revision/control bounds, no unsafe conversion | AS-015-C04 supporting; V31-15 | P04-S01-T002-VERIFY-001 |
| P04-S01-T002-AC-002 | Canonical metadata inspected | Exact installed tuple/action-key/source-effect/partial-source constraints and accepted-only schemas, no extra state store | BR-025; D29 section 15; V34-02 | P04-S01-T002-VERIFY-002 |
| P04-S01-T002-AC-003 | History/result shape mapped | Finite recorded immutable source/movement/opening/result and safe public projection without raw controls/input/key/digest | BR-018/019; D29/D30 | P04-S01-T002-VERIFY-003 |
| P04-S01-T002-AC-004 | Runtime package boundary consumed | Compiled browser-safe contracts resolve in web/API and reuse canonical helpers/models | D04; AS-018-C01 | P04-S01-T002-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S05-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t002). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P04-S01-T003

**Implement strict canonical intent and frozen opening descriptors**

- [x] P04-S01-T003 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p04-inventory-core; isolated p04-inventory-core/ERP checkout; backend slice 52577a0 and completion slice |
| Execution/evidence | 2026-12-10: implementation complete. Workspace typecheck, production build and changed-source lint PASS; final runner classification API typecheck/build/lint PASS. No database apply, opening/stock execution, suite, browser or evidence run; qualification remains with the linked P14 owner. |
| Blocking condition | No implementation blocker. Deferred qualification and source-workflow integration remain with P14 and P05–P09 respectively. |
| Qualification owner | [P14-S05-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t003) |

#### 1. Objective and scope

Freeze exact normalized opening workspace/action/key/source/input and attempt-stable identities, with independent V1 canonical bytes/digest and strict ingress equality.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Freeze exact normalized opening workspace/action/key/source/input and attempt-stable identities, with independent V1 canonical bytes/digest and strict ingress equality. | BR-023/025; NFR-004/014; AS-005-C03 supporting; V31-15; SG-04 |
| Exact consumed contracts | D29 section 13; D30 sections 2-3/6/13; D31 section 5; D32 sections 3-4/6/12/14; D35 section 10 | D17/D29/D30/D31 retain authority |
| Remaining boundary | T005/T008 use the same frozen original input; existing seedDemo interface/full dataset and any normal public input consumer remain their owning later scope. | P04 sections 3.2/6/12; central schedule |
| Current authoring | Definition only; no application/control/evidence action | Only requested Markdown authorized |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-023/025; NFR-004/014; AS-005-C03 supporting; V31-15; SG-04 | D29 section 13; D30 sections 2-3/6/13; D31 section 5; D32 sections 3-4/6/12/14; D35 section 10 | Independent scoped assertions below | P04-S01-T003-AC-001, P04-S01-T003-AC-002, P04-S01-T003-AC-003, P04-S01-T003-AC-004 | T005/T008 use the same frozen original input; existing seedDemo interface/full dataset and any normal public input consumer remain their owning later scope. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/check/context/result/limits and synchronized records | Applicable local AC/VERIFY rows | Only during authorized implementation, no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S01-T002](#p04-s01-t002) | Before consuming the declared earned output | Implement exact inventory schemas, arithmetic and persistence mappings | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| T008 first complete opening and T009 real qualification | Downstream earned integration, not this task's entry | This task's declared readiness/contract code integrated into the first complete safe accepted path | NOT RUN; positive acceptance owned by T008/T009 | No requirement for future opening/S02 PASS before building its own prerequisites | Pass this task's actual scoped checks; T010 onward consumes opening fixture only after T009 |
| S02 and normal P05-P13 consumers | Downstream, not a current positive-fixture shortcut | Same code extended for generic kernels/public lookup/markers and actual normal source/full sample/host assertions | Actual atomic receiving association UNBOUND | Keep exact remaining branch owned/open; no duplicate engine or global AS/V PASS | Follow actual central dependencies before first public K dispatch |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/inventory/ accepted-intent/canonicalization and frozen opening descriptor helpers | PLANNED inventory owner | Exact D31 V1 bytes/digest, key domains and source/input identities | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| Existing strict HTTP JSON parser and internal opening input schema; server-only tests/fixtures descriptor builder | PLANNED/reuse actual P01/P03 ingress | Duplicate escaped-member detection and closed internal positive manifest; no public opening route | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| backend/tests/unit/canonicalIntent.test.ts, openingManifest.test.ts; actual strict parser integration checks | PLANNED | Independent literal golden bytes/digest/ordered-field/revision/input shape oracle | Canonical owner; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement workspace/action/key identity exactly; source belongs in semantic intent, not uniqueness partition. Keys are canonical lowercase UUIDv4 and never authority/URLs/log fields.
2. Strictly validate frozen closed internal opening reason/1..100 lines with unique stable line IDs/distinct product-bin tuples, canonical reviewed product/warehouse/bin IDs/revisions and positive quantity strings.
3. Allocate prospective self operation/source and generated effect IDs before first body attempt; keep exact input/key/source/IDs stable across definite abort/retry.
4. Canonicalize normalized complete V1 object using D31 Unicode code-point object-key ordering, ECMAScript string escaping, UTF-8 without BOM/newline and preserved array order/null/quantity strings.
5. Exclude operation key/transport/session/CSRF/requestId/actor/acceptance time/generated IDs/current plan/live master joins from digest; include every meaningful reviewed input.
6. Detect duplicate JSON member names after escape decoding at existing ingress: malformed syntax 400 versus duplicate/closed-shape 422 with safe context; test through current actual routes, not a new test/opening endpoint.
7. Manifest-level zero setup omits contributions and makes no opening call; explicit zero/empty internal opening input rejects. Frozen rerun cannot rebuild old values from current revisions or choose a replacement key.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S01-T003-AC-001 | Canonical literal normalized | Independent exact bytes/digest and legal object-order equivalence; meaningful array/source/revision/input change differs | V31-15; D31 section 5.2 | P04-S01-T003-VERIFY-001 |
| P04-S01-T003-AC-002 | Opening descriptor frozen | Exact bounded positive closed input and attempt-stable key/self-source/line/effect IDs; no live-data reconstruction | D31 sections 5/13; D32 section 4 | P04-S01-T003-VERIFY-002 |
| P04-S01-T003-AC-003 | Strict raw ingress fails safely | Decoded duplicate members/invalid Unicode/unknown values rejected whole without payload echo or accidental command | NFR-004/014; D30/D31 | P04-S01-T003-VERIFY-003 |
| P04-S01-T003-AC-004 | Scope and persistence classified | Source/action/key domains distinct; no raw payload/digest/key in normal result/log or extra seed schema | BR-023; D29/D30 | P04-S01-T003-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S05-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t003). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P04-S01-T004

**Complete the bounded Core transaction runner needed before opening**

- [x] P04-S01-T004 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p04-inventory-core; isolated p04-inventory-core/ERP checkout; backend slice 52577a0 and completion slice |
| Execution/evidence | 2026-12-10: implementation complete. Workspace typecheck, production build and changed-source lint PASS; final runner classification API typecheck/build/lint PASS. No database apply, opening/stock execution, suite, browser or evidence run; qualification remains with the linked P14 owner. |
| Blocking condition | No implementation blocker. Deferred qualification and source-workflow integration remain with P14 and P05–P09 respectively. |
| Qualification owner | [P14-S05-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t004) |

#### 1. Objective and scope

Reuse and complete one explicit same-business-client Core runner with exact retry/deadline/commit-state and late cleanup rules before any physical fixture is dispatched.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Reuse and complete one explicit same-business-client Core runner with exact retry/deadline/commit-state and late cleanup rules before any physical fixture is dispatched. | BR-021/022/023; NFR-005/008; V31-01/V31-06/V31-17; P04-EXIT-009/016 |
| Exact consumed contracts | D31 sections 4/6/15; D35 sections 6-9/11; D34 sections 4/9; actual P01/P03 runner | D17/D29/D30/D31 retain authority |
| Remaining boundary | T005-T009 consume this same exact runner; S02 later broadens qualification/instrumentation and generic action recovery, never retrofits an unsafe opening. | P04 sections 3.2/6/12; central schedule |
| Current authoring | Definition only; no application/control/evidence action | Only requested Markdown authorized |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-021/022/023; NFR-005/008; V31-01/V31-06/V31-17; P04-EXIT-009/016 | D31 sections 4/6/15; D35 sections 6-9/11; D34 sections 4/9; actual P01/P03 runner | Independent scoped assertions below | P04-S01-T004-AC-001, P04-S01-T004-AC-002, P04-S01-T004-AC-003, P04-S01-T004-AC-004 | T005-T009 consume this same exact runner; S02 later broadens qualification/instrumentation and generic action recovery, never retrofits an unsafe opening. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/check/context/result/limits and synchronized records | Applicable local AC/VERIFY rows | Only during authorized implementation, no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S01-T001](#p04-s01-t001) | Before consuming the declared earned output | Verify actual product/location, runner and owned fixture prerequisites | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T002](#p04-s01-t002) | Before consuming the declared earned output | Implement exact inventory schemas, arithmetic and persistence mappings | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T003](#p04-s01-t003) | Before consuming the declared earned output | Implement strict canonical intent and frozen opening descriptors | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| T008 first complete opening and T009 real qualification | Downstream earned integration, not this task's entry | This task's declared readiness/contract code integrated into the first complete safe accepted path | NOT RUN; positive acceptance owned by T008/T009 | No requirement for future opening/S02 PASS before building its own prerequisites | Pass this task's actual scoped checks; T010 onward consumes opening fixture only after T009 |
| S02 and normal P05-P13 consumers | Downstream, not a current positive-fixture shortcut | Same code extended for generic kernels/public lookup/markers and actual normal source/full sample/host assertions | Actual atomic receiving association UNBOUND | Keep exact remaining branch owned/open; no duplicate engine or global AS/V PASS | Follow actual central dependencies before first public K dispatch |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual backend/src/infrastructure/database/ runner/session/deadline/cleanup owner and repositories' transaction context | PLANNED/reuse real P01 runner | Core API/options, bounded body versus commit-only loops and tracked command lifecycle | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| Existing error classification/redacted diagnostic and injected test clock/fault support | PLANNED | Typed definite-current-attempt versus unknown, no unsafe nested retry/test production capability | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| backend/tests/unit/transactionRunner.test.ts; backend/tests/integration/transactionRunner.test.ts | PLANNED | Independent scheduler/state/order and real benign no-op/abort/commit/client-resource proof | Canonical owner; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect real driver/session/business connection and actual P01/P03 runner; complete exact D31 gaps there rather than create second opening runner.
2. Use explicit Core start/commit/abort/endSession with primary/snapshot/majority+journal/maxCommitTimeMS2000; no withTransaction wrapper, foreign connect-mongo session or parallel operations in a transaction.
3. Enforce one monotonic admission budget: at most 3 bodies/shared 8s; at most 3 commit calls/transaction, each scheduled only with>=2.5s left in 15s response budget and max 2s commit execution; exact D31 delays/jitter consume same budget.
4. Preserve original input/IDs/review across definite-body retries, reacquire fresh snapshot/controls; domain/validation/stale or permanent failures do not automatically change owner decision.
5. Track commit-not-sent/may-be-sent/acknowledged state. After ambiguous dispatch, same-session commit-only retry/evidence or unknown; no new body on absent evidence/generic NoSuchTransaction/timeout.
6. Stop application scheduling at deadline but retain ownership of existing command/session/cursor until measured settlement; Promise.race/endSession/abort/process death cannot prove rollback. No detached new posting queue.
8. T008/T009 provide first real opening/accepted-record commit/ambiguity integration on this runner; do not require that future positive opening to start or finish the preceding declared readiness work.
9. Inspect actual transport/pool/selection limits and unsupported timeoutMS handling under selected D35; failure to meet required current bounds remains open before claiming safe fixture handoff.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S01-T004-AC-001 | Runner/context configured | Actual same-client session/options/sequential ownership and no hidden wrapper/nested commit verified | D31 section 4; V31-01 | P04-S01-T004-VERIFY-001 |
| P04-S01-T004-AC-002 | Budget/state decision exercised | Exact shared attempts/deadlines/delays/commit-only precedence and original intent preserved | V31-06/17; D31 section 15 | P04-S01-T004-VERIFY-002 |
| P04-S01-T004-AC-003 | Late work observed | No new application scheduling after deadline, existing command tracked until bounded cleanup/settlement | D31 section 4.2; D35 | P04-S01-T004-VERIFY-003 |
| P04-S01-T004-AC-004 | First-opening readiness bounded | Safe code/current prerequisite checks complete; actual accepted opening commit/evidence proof explicitly T008/T009 | SG-04; P04-GATE-003 | P04-S01-T004-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S05-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t004). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P04-S01-T005

**Implement accepted evidence, replay ordering and coordinator readiness**

- [x] P04-S01-T005 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p04-inventory-core; isolated p04-inventory-core/ERP checkout; backend slice 52577a0 and completion slice |
| Execution/evidence | 2026-12-10: implementation complete. Workspace typecheck, production build and changed-source lint PASS; final runner classification API typecheck/build/lint PASS. No database apply, opening/stock execution, suite, browser or evidence run; qualification remains with the linked P14 owner. |
| Blocking condition | No implementation blocker. Deferred qualification and source-workflow integration remain with P14 and P05–P09 respectively. |
| Qualification owner | [P14-S05-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t005) |

#### 1. Objective and scope

Implement one accepted-only coordinator/evidence surface with frozen identity, preflight and mandatory gated recheck/fresh-majority replay reconfirmation before typed opening uses it.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Implement one accepted-only coordinator/evidence surface with frozen identity, preflight and mandatory gated recheck/fresh-majority replay reconfirmation before typed opening uses it. | BR-021/023/025; AS-005 mechanism support; V31-01/V31-05/V31-06; SG-04 |
| Exact consumed contracts | D29 section 13/15; D30 section 13; D31 sections 5-7/15-16 | D17/D29/D30/D31 retain authority |
| Remaining boundary | T008 is the first legitimate positive opening consumer; T009 closes its real accepted/replay/ambiguity assertions. S02 extends the same coordinator for remaining generic/public mechanism scope. | P04 sections 3.2/6/12; central schedule |
| Current authoring | Definition only; no application/control/evidence action | Only requested Markdown authorized |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-021/023/025; AS-005 mechanism support; V31-01/V31-05/V31-06; SG-04 | D29 section 13/15; D30 section 13; D31 sections 5-7/15-16 | Independent scoped assertions below | P04-S01-T005-AC-001, P04-S01-T005-AC-002, P04-S01-T005-AC-003, P04-S01-T005-AC-004 | T008 is the first legitimate positive opening consumer; T009 closes its real accepted/replay/ambiguity assertions. S02 extends the same coordinator for remaining generic/public mechanism scope. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/check/context/result/limits and synchronized records | Applicable local AC/VERIFY rows | Only during authorized implementation, no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S01-T002](#p04-s01-t002) | Before consuming the declared earned output | Implement exact inventory schemas, arithmetic and persistence mappings | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T003](#p04-s01-t003) | Before consuming the declared earned output | Implement strict canonical intent and frozen opening descriptors | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T004](#p04-s01-t004) | Before consuming the declared earned output | Complete the bounded Core transaction runner needed before opening | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| T008 first complete opening and T009 real qualification | Downstream earned integration, not this task's entry | This task's declared readiness/contract code integrated into the first complete safe accepted path | NOT RUN; positive acceptance owned by T008/T009 | No requirement for future opening/S02 PASS before building its own prerequisites | Pass this task's actual scoped checks; T010 onward consumes opening fixture only after T009 |
| S02 and normal P05-P13 consumers | Downstream, not a current positive-fixture shortcut | Same code extended for generic kernels/public lookup/markers and actual normal source/full sample/host assertions | Actual atomic receiving association UNBOUND | Keep exact remaining branch owned/open; no duplicate engine or global AS/V PASS | Follow actual central dependencies before first public K dispatch |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/inventory/ accepted coordinator and postingOperation repository/public evidence helpers | PLANNED inventory owner | Exact action/key/source/version/digest and atomic accepted result pipeline | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| backend/tests/unit/acceptedCoordinator.test.ts; backend/tests/integration/acceptedEvidenceReadiness.test.ts | PLANNED | Independent query/ordering/abort-only/typed DTO and readiness proof, no persisted fake accepted public operation | Canonical owner; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement current-authorized primary-majority evidence preflight by exact workspace/action/key, checking source/version/digest before any accepted result disclosure.
2. Within each fresh body acquire genuine current context/workspace boundary then mandatory same-session accepted recheck before new-admission gates.
3. If found, abort provisional control writes, then fresh current-authorized primary-majority reconfirm before returning replay; missing/unavailable evidence remains unresolved, no replay control commit.
4. Provide closed action-specific coordinator adapter for trusted opening prospective self-source and typed result; do not require not-yet-created opening source record to exist.
5. Keep required source/effect/use/lock/audit/result and accepted-only insert in one transaction, accepted record last; prevalidate all BSON/result/response bounds before commit.
6. Map named uniqueness/zero-match failures only after whole abort/fresh authorized reconciliation; no catch-duplicate-and-continue, pending claim, current revision rebase or raw request store.
7. Known majority commit returns recorded historical accepted data; encoding/delivery/optional diagnostic or refresh failure cannot turn it into rollback/new posting.
8. Before first opening, verify exact typed branch/query/control ordering with independent pure fixtures and aborted real transactions; T008/T009 supply legitimate positive opening/replay/fault data.
9. Do not insert fake accepted purchase/count/ship records or require T008's future positive result as an entry to this readiness task; public K source adapters and full normal effects remain later.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S01-T005-AC-001 | Evidence/identity query built | Exact trusted source/version/digest/key scope and bounded safe accepted result; no stored raw payload/pending/TTL | D29/D31 sections 5/7 | P04-S01-T005-VERIFY-001 |
| P04-S01-T005-AC-002 | Replay recheck pipeline ordered | Mandatory in-transaction recheck then abort provisional fences/fresh majority reconfirm; no snapshot-only replay | V31-05/06; D31 section 7 | P04-S01-T005-VERIFY-002 |
| P04-S01-T005-AC-003 | Atomic adapter ready | Opening prospective source/type/effect/result/accepted insertion shares caller runner/session; no independent commit | BR-021; SG-04 | P04-S01-T005-VERIFY-003 |
| P04-S01-T005-AC-004 | Outcome/readiness scope honest | Original intent preserved and accepted/definite/unknown separated; no fake accepted fixture or first-opening self-cycle | AS-005 supporting; P04 section 3.2 | P04-S01-T005-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S05-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t005). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P04-S01-T006

**Implement current opening master, unit, currency and virginity guards**

- [x] P04-S01-T006 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p04-inventory-core; isolated p04-inventory-core/ERP checkout; backend slice 52577a0 and completion slice |
| Execution/evidence | 2026-12-10: implementation complete. Workspace typecheck, production build and changed-source lint PASS; final runner classification API typecheck/build/lint PASS. No database apply, opening/stock execution, suite, browser or evidence run; qualification remains with the linked P14 owner. |
| Blocking condition | No implementation blocker. Deferred qualification and source-workflow integration remain with P14 and P05–P09 respectively. |
| Qualification owner | [P14-S05-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t006) |

#### 1. Objective and scope

Resolve trusted current opening context and every product/bin/parent/virgin history predicate after genuine controls, preserving reviewed snapshots and monotonic use/lock semantics.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Resolve trusted current opening context and every product/bin/parent/virgin history predicate after genuine controls, preserving reviewed snapshots and monotonic use/lock semantics. | FR-INV-004; BR-005/024; AS-009-C06/AS-015-C02/C03 supporting; V31-09/V31-11/V31-12 |
| Exact consumed contracts | D14 sections 5-8; D16 sections 6-9; D17 section 7; D29 section 4; D31 sections 6/13/14.1-14.2 | D17/D29/D30/D31 retain authority |
| Remaining boundary | T007/T008 use these exact guards in one complete command; no public opening, generic history patch or standalone product-use setter is exposed. | P04 sections 3.2/6/12; central schedule |
| Current authoring | Definition only; no application/control/evidence action | Only requested Markdown authorized |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-004; BR-005/024; AS-009-C06/AS-015-C02/C03 supporting; V31-09/V31-11/V31-12 | D14 sections 5-8; D16 sections 6-9; D17 section 7; D29 section 4; D31 sections 6/13/14.1-14.2 | Independent scoped assertions below | P04-S01-T006-AC-001, P04-S01-T006-AC-002, P04-S01-T006-AC-003, P04-S01-T006-AC-004 | T007/T008 use these exact guards in one complete command; no public opening, generic history patch or standalone product-use setter is exposed. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/check/context/result/limits and synchronized records | Applicable local AC/VERIFY rows | Only during authorized implementation, no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S01-T002](#p04-s01-t002) | Before consuming the declared earned output | Implement exact inventory schemas, arithmetic and persistence mappings | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T003](#p04-s01-t003) | Before consuming the declared earned output | Implement strict canonical intent and frozen opening descriptors | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T004](#p04-s01-t004) | Before consuming the declared earned output | Complete the bounded Core transaction runner needed before opening | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T005](#p04-s01-t005) | Before consuming the declared earned output | Implement accepted evidence, replay ordering and coordinator readiness | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| T008 first complete opening and T009 real qualification | Downstream earned integration, not this task's entry | This task's declared readiness/contract code integrated into the first complete safe accepted path | NOT RUN; positive acceptance owned by T008/T009 | No requirement for future opening/S02 PASS before building its own prerequisites | Pass this task's actual scoped checks; T010 onward consumes opening fixture only after T009 |
| S02 and normal P05-P13 consumers | Downstream, not a current positive-fixture shortcut | Same code extended for generic kernels/public lookup/markers and actual normal source/full sample/host assertions | Actual atomic receiving association UNBOUND | Keep exact remaining branch owned/open; no duplicate engine or global AS/V PASS | Follow actual central dependencies before first public K dispatch |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Inventory-owned opening eligibility/dependency composition and actual products/warehouses/workspaces public collaborators | PLANNED/reuse P02/P03 owners | Same-session current target/active parent/product use/currency and real canonical history predicates | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| Canonical inventory/source read repositories for first-use/open-count/allocation/history checks | PLANNED narrow support | Actual bounded complete scoped reads, no temporary source writer or sibling internal imports | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| backend/tests/unit/openingEligibility.test.ts; backend/tests/integration/openingGuardReadiness.test.ts | PLANNED | Independent virgin/use/unit/relationship/control/zero/history policy and actual available guard proof | Canonical owner; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate independent authorized target/trusted operator or seed context; no fake owner session/login role or HTTP header/body granting operator authority.
2. Acquire workspace eligibility/currency controls and sorted distinct product/warehouse/bin eligibility using actual D31 trusted caller session/deadline; ordinary private callers use real current-user protocol where applicable.
3. Reload active same-workspace product/correct bin parent and original reviewed product/warehouse/bin revisions after controls; failed required query/relationship/constraint remains safe failure.
4. Check each new opening tuple H=R=0, firstUse null, no accepted physical/commitment/completed-count history or open conflicting count/allocation/dependency; no zero-by-current-number shortcut.
5. Reuse actual canonical history/source query owners and exact D31 lifecycle rules. Cancelled never-used zero capture alone differs from prior physical/complete-count use; independent vectors now, real count workflow later.
6. Group repeated product references across different bins so first material unitLocked change/public revision occurs once while every source/movement keeps its originally reviewed descriptive version.
7. Set product use/per-balance firstUse/first currencyLock only with complete accepted action in T008; no committed standalone use fact, currency relabel, lock reset or premature write.
8. Existing product defaults already carry currency even at zero. Test legal settings/control ordering; do not invent effective-currency-change-wins fixture with a currency-free product.
9. Before opening, run exact policy/query/guard/aborted transaction readiness checks; T008/T009 prove real opening/current master contention, actual post-use return-to-zero/count/other source cases remain normal producers.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S01-T006-AC-001 | Current target/review guarded | Exact active same-scope product/bin/parent/original revisions checked after genuine controls, no operator spoof or stale substitution | BR-024; V31-11 | P04-S01-T006-VERIFY-001 |
| P04-S01-T006-AC-002 | Complete virgin predicate implemented | All required use/history/open dependency conditions, no numeric-zero or failed-read clearance | D17 section 7; D31 section 13 | P04-S01-T006-VERIFY-002 |
| P04-S01-T006-AC-003 | Grouped use/snapshot preserved | Repeated product references preserve reviewed version and one monotonic product use revision; no free-floating use commit | D31 section 6; D32 section 4 | P04-S01-T006-VERIFY-003 |
| P04-S01-T006-AC-004 | Currency/provenance boundary correct | Actual current currency control/first-lock rules, no value reinterpretation or impossible editable-currency product | AS-015-C02/C03 supporting; D12/D31 | P04-S01-T006-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S05-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t006). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P04-S01-T007

**Implement guarded first-row, positive intake and immutable opening effects**

- [x] P04-S01-T007 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p04-inventory-core; isolated p04-inventory-core/ERP checkout; backend slice 52577a0 and completion slice |
| Execution/evidence | 2026-12-10: implementation complete. Workspace typecheck, production build and changed-source lint PASS; final runner classification API typecheck/build/lint PASS. No database apply, opening/stock execution, suite, browser or evidence run; qualification remains with the linked P14 owner. |
| Blocking condition | No implementation blocker. Deferred qualification and source-workflow integration remain with P14 and P05–P09 respectively. |
| Qualification owner | [P14-S05-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t007) |

#### 1. Objective and scope

Implement canonical tuple materialization, checked positive intake and typed opening source/contribution builders under the caller's transaction, with no standalone committed stock fixture.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Implement canonical tuple materialization, checked positive intake and typed opening source/contribution builders under the caller's transaction, with no standalone committed stock fixture. | FR-INV-003/004; BR-001/003/018/021/025; V31-01/V31-09/V31-15 |
| Exact consumed contracts | D17 sections 3/5-7; D29 sections 7/12-13/15; D31 sections 6/8/13 | D17/D29/D30/D31 retain authority |
| Remaining boundary | T008 composes these guards/builders with accepted coordinator/lock/source in one real posting; S02 extends the same canonical primitive implementation. | P04 sections 3.2/6/12; central schedule |
| Current authoring | Definition only; no application/control/evidence action | Only requested Markdown authorized |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-003/004; BR-001/003/018/021/025; V31-01/V31-09/V31-15 | D17 sections 3/5-7; D29 sections 7/12-13/15; D31 sections 6/8/13 | Independent scoped assertions below | P04-S01-T007-AC-001, P04-S01-T007-AC-002, P04-S01-T007-AC-003, P04-S01-T007-AC-004 | T008 composes these guards/builders with accepted coordinator/lock/source in one real posting; S02 extends the same canonical primitive implementation. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/check/context/result/limits and synchronized records | Applicable local AC/VERIFY rows | Only during authorized implementation, no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S01-T002](#p04-s01-t002) | Before consuming the declared earned output | Implement exact inventory schemas, arithmetic and persistence mappings | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T004](#p04-s01-t004) | Before consuming the declared earned output | Complete the bounded Core transaction runner needed before opening | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T006](#p04-s01-t006) | Before consuming the declared earned output | Implement current opening master, unit, currency and virginity guards | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| T008 first complete opening and T009 real qualification | Downstream earned integration, not this task's entry | This task's declared readiness/contract code integrated into the first complete safe accepted path | NOT RUN; positive acceptance owned by T008/T009 | No requirement for future opening/S02 PASS before building its own prerequisites | Pass this task's actual scoped checks; T010 onward consumes opening fixture only after T009 |
| S02 and normal P05-P13 consumers | Downstream, not a current positive-fixture shortcut | Same code extended for generic kernels/public lookup/markers and actual normal source/full sample/host assertions | Actual atomic receiving association UNBOUND | Keep exact remaining branch owned/open; no duplicate engine or global AS/V PASS | Follow actual central dependencies before first public K dispatch |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/inventory/repositories/stockBalance.repository.ts, stockMovement.repository.ts and owned checked primitive/services | PLANNED canonical inventory owner | Guarded find-then-insert/full-baseline CAS, exact Long targets/revisions/firstUse | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| Owned OpeningSource/movement/result builders and inventory.public.ts trusted mutation surface | PLANNED | Stable source/line/contribution/leg/snapshots/provenance and bounded arrays | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| backend/tests/unit/stockIntake.test.ts, openingEffects.test.ts; backend/tests/integration/stockPrimitiveReadiness.test.ts | PLANNED | Independent arithmetic/identity/CAS/BSON/aborted-transaction observations | Canonical owner; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Find exact trusted workspace/product/bin tuple after controls and validated parent; if absent insert complete Mutable 0/0/revision 1/control 1/firstUse null using uq_balances_tuple, never broad upsert.
2. On duplicate insert abort whole attempt and fresh bounded reconciliation; do not continue in failed transaction or reset winning zero identity/revisions/use.
3. Read/fence complete existing H/R/revision/control/tuple and active matching commitment sums; opening has no admitted reservation allowance and all required sums/relationships must be coherent.
4. Compute exact q>0 and H<=MAX-q with bigint, apply full baseline CAS/Long constants and genuine one combined control/freshness change; exactly one matched and modified row required.
5. Build typed opening lines with real balance ID/recorded reviewed product/location, OP self-reference and sourceLineId=contributionId=opening line; one positive nonzero opening movement per line.
6. Set allowed accepted firstUse only within T008 final complete posting; preserve prior use and no count-capture/review field substitution. No caller receives authority from a displayKey.
7. Keep result IDs in stable input order/no duplicates and exact bounds; winning actor/time consistent, no raw input/historical after-balances or external side effect.
9. Other reserve/release/ship/dispatch/count kernel and normal business-source acceptance remain S02/P05-P09 assignments; do not add ad hoc mutation routes to exercise them.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S01-T007-AC-001 | Absent/existing tuple handled | One exact identity with correct zero intermediate/checked intake, no reset/upsert/GET materialization | BR-025; V31-09 | P04-S01-T007-VERIFY-001 |
| P04-S01-T007-AC-002 | Numeric/CAS guards fail correctly | Exact target/control/freshness/matching commitment checks or whole tentative abort, no unsafe coercion/overflow/zero-match fallback | BR-001/003/021; V31-15 | P04-S01-T007-VERIFY-002 |
| P04-S01-T007-AC-003 | Effect/source/result built | Exact typed self-source/line/contribution/positive leg/reason/recorded snapshots and bounded ordered result IDs | FR-INV-003; D29 section 12/13 | P04-S01-T007-VERIFY-003 |
| P04-S01-T007-AC-004 | Readiness proof scoped | No standalone committed stock/use/history fixture; real source/effect atomicity explicitly belongs complete T008/T009 | SG-04; P04 section 3.2 | P04-S01-T007-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S05-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t007). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P04-S01-T008

**Post the first fully safe trusted positive opening through the shared coordinator**

- [x] P04-S01-T008 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p04-inventory-core; isolated p04-inventory-core/ERP checkout; backend slice 52577a0 and completion slice |
| Execution/evidence | 2026-12-10: implementation complete. Workspace typecheck, production build and changed-source lint PASS; final runner classification API typecheck/build/lint PASS. No database apply, opening/stock execution, suite, browser or evidence run; qualification remains with the linked P14 owner. |
| Blocking condition | No implementation blocker. Deferred qualification and source-workflow integration remain with P14 and P05–P09 respectively. |
| Qualification owner | [P14-S05-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t008) |

#### 1. Objective and scope

Integrate the complete typed opening service and perform its first legitimate accepted positive transaction only after every safe coordinator/control/effect capability exists.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Integrate the complete typed opening service and perform its first legitimate accepted positive transaction only after every safe coordinator/control/effect capability exists. | FR-INV-004; BR-005/018/021/023/024/025; AS-016-C01 opening support; V31-01/V31-09/V34-07; SG-04 |
| Exact consumed contracts | P04-GATE-003/007; D17 section 7; D29 section 13.2; D31 sections 5-8/13-15; D32/D35 trusted caller | D17/D29/D30/D31 retain authority |
| Remaining boundary | T009 qualifies this exact committed mechanism; no later stock/read fixture uses an untracked or unverified temporary opening. | P04 sections 3.2/6/12; central schedule |
| Current authoring | Definition only; no application/control/evidence action | Only requested Markdown authorized |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-004; BR-005/018/021/023/024/025; AS-016-C01 opening support; V31-01/V31-09/V34-07; SG-04 | P04-GATE-003/007; D17 section 7; D29 section 13.2; D31 sections 5-8/13-15; D32/D35 trusted caller | Independent scoped assertions below | P04-S01-T008-AC-001, P04-S01-T008-AC-002, P04-S01-T008-AC-003, P04-S01-T008-AC-004, P04-S01-T008-AC-005 | T009 qualifies this exact committed mechanism; no later stock/read fixture uses an untracked or unverified temporary opening. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/check/context/result/limits and synchronized records | Applicable local AC/VERIFY rows | Only during authorized implementation, no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S01-T003](#p04-s01-t003) | Before consuming the declared earned output | Implement strict canonical intent and frozen opening descriptors | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T004](#p04-s01-t004) | Before consuming the declared earned output | Complete the bounded Core transaction runner needed before opening | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T005](#p04-s01-t005) | Before consuming the declared earned output | Implement accepted evidence, replay ordering and coordinator readiness | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T006](#p04-s01-t006) | Before consuming the declared earned output | Implement current opening master, unit, currency and virginity guards | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T007](#p04-s01-t007) | Before consuming the declared earned output | Implement guarded first-row, positive intake and immutable opening effects | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| S02 and normal P05-P13 consumers | Downstream, not a current positive-fixture shortcut | Same code extended for generic kernels/public lookup/markers and actual normal source/full sample/host assertions | Actual atomic receiving association UNBOUND | Keep exact remaining branch owned/open; no duplicate engine or global AS/V PASS | Follow actual central dependencies before first public K dispatch |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/inventory/services/postOpeningStock.ts and owned coordinator/guard/balance/movement/operation collaborators | PLANNED/reuse preceding code | One complete trusted positive opening path, no parallel engine/public create | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| Explicit server-only owned test fixture/manifest caller under existing tests/support and future approved seed boundary | PLANNED | Independent target proof and original frozen input/key/self-source/line IDs; no new production CLI or fake session | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| backend/tests/integration/openingPost.test.ts | PLANNED | First real accepted positive and invalid/multiline atomic source/effect/lock/result proof | Canonical owner; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Review readiness from T003-T007 and actual target/authority/constraints before first dispatch: full exact safe code must exist, but this procedure's own future successful opening is not entry proof.
2. Expose trusted internal postOpeningStock capability only; no HTTP opening, owner form, arbitrary source/actor/header authority or invented standalone command.
3. Freeze validated workspace/key/prospective self-source/reason/positive distinct tuple-line input and attempt-stable generated IDs; all-zero setup emits no opening call/operation/movement/lock.
4. Use T005 preflight and mandatory in-transaction accepted recheck, then current workspace/currency/master/virgin predicates in same T004 bounded session.
5. Apply checked first rows/intake and monotonic grouped product use, per-balance opening firstUse, original reviewed snapshots, OP self-source/required reason and one immutable positive contribution per line.
6. Persist complete bounded OpeningSource/result and required first currencyLock/control facts, insert accepted operation last and majority commit once; no interim source/pending claim/quantity externally published.
7. Keep accepted sourceRevision/sourceStatus null for opening, result IDs in stable input order, winning actor/time consistent and no raw request/after-balance result store.
8. Return classified known acceptance/definite current-attempt rejection/unknown to trusted caller; current-authorized original identity lookup is available for recovery, never speculative replacement key.
10. Before other tasks consume opening as a fixture producer, T009 must pass required real replay/rollback/race/uncertainty qualification. S02 is not allowed to retroactively protect this first effect.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S01-T008-AC-001 | First positive opening accepted | One coherent typed self-source/positive line effects/balances/use/lock/accepted result in same majority transaction | FR-INV-004; V31-09/V34-07 | P04-S01-T008-VERIFY-001 |
| P04-S01-T008-AC-002 | Multi-bin/repeated product posted | Exact distinct tuples and stable line/effect IDs; product locks once preserving reviewed version, every balance firstUse correct | D31 sections 6/8/13; D32 section 4 | P04-S01-T008-VERIFY-002 |
| P04-S01-T008-AC-003 | Zero/invalid/fault input submitted | Zero setup no dispatch; invalid closed positive input or later-line/write failure leaves no partial material/control/evidence/lock | BR-021; V31-01; D17 section 7 | P04-S01-T008-VERIFY-003 |
| P04-S01-T008-AC-004 | Caller/result boundary inspected | No HTTP/owner opening/production test endpoint or fake actor; safe accepted/null source status/result/provenance only | D29/D30/D35; NFR-014 | P04-S01-T008-VERIFY-004 |
| P04-S01-T008-AC-005 | First effect staged honestly | Complete code existed before effect, actual acceptance now proven and fixture handoff waits T009 current safety corpus | SG-04; P04 section 3.2 | P04-S01-T008-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S05-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t008). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P04-S01-T009

**Qualify real opening rollback, replay, contention and uncertain outcomes — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S05-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t009) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P04-S01-T010

**Implement safe own-opening history and independent read-only reconciliation**

- [x] P04-S01-T010 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p04-inventory-core; isolated p04-inventory-core/ERP checkout; backend slice 52577a0 and completion slice |
| Execution/evidence | 2026-12-10: implementation complete. Workspace typecheck, production build and changed-source lint PASS; final runner classification API typecheck/build/lint PASS. No database apply, opening/stock execution, suite, browser or evidence run; qualification remains with the linked P14 owner. |
| Blocking condition | No implementation blocker. Deferred qualification and source-workflow integration remain with P14 and P05–P09 respectively. |
| Qualification owner | [P14-S05-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t010) |

#### 1. Objective and scope

Expose exact authorized own accepted-operation/opening history and internal original-identity evidence, with independent coherent read-only opening reconciliation and no public opening lookup action or repair endpoint.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Expose exact authorized own accepted-operation/opening history and internal original-identity evidence, with independent coherent read-only opening reconciliation and no public opening lookup action or repair endpoint. | FR-INV-003/004; BR-018/023/024; NFR-003/014; AS-009-C02 supporting; AS-010-C01/C06 scoped; V31-13/V34-13 |
| Exact consumed contracts | D17 sections 6/9-11; D29 section 13; D30 sections 3/13; D31 sections 16-17; D36 section 11 | D17/D29/D30/D31 retain authority |
| Remaining boundary | T012 movement detail may inspect own opening evidence through existing components; S02 implements full protected public lookup/shared marker composition, normal public accepted integration later. | P04 sections 3.2/6/12; central schedule |
| Current authoring | Definition only; no application/control/evidence action | Only requested Markdown authorized |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-003/004; BR-018/023/024; NFR-003/014; AS-009-C02 supporting; AS-010-C01/C06 scoped; V31-13/V34-13 | D17 sections 6/9-11; D29 section 13; D30 sections 3/13; D31 sections 16-17; D36 section 11 | Independent scoped assertions below | P04-S01-T010-AC-001, P04-S01-T010-AC-002, P04-S01-T010-AC-003, P04-S01-T010-AC-004 | T012 movement detail may inspect own opening evidence through existing components; S02 implements full protected public lookup/shared marker composition, normal public accepted integration later. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/check/context/result/limits and synchronized records | Applicable local AC/VERIFY rows | Only during authorized implementation, no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S01-T005](#p04-s01-t005) | Before consuming the declared earned output | Implement accepted evidence, replay ordering and coordinator readiness | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T008](#p04-s01-t008) | Before consuming the declared earned output | Post the first fully safe trusted positive opening through the shared coordinator | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T009](#p04-s01-t009) | Before consuming the declared earned output | Qualify real opening rollback, replay, contention and uncertain outcomes | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| T008 complete real opening and T009 required safety qualification | Before consuming opening as auditable fixture | Actual current accepted/rollback/replay/race/driver uncertainty proof with independent oracle | NOT RUN; fixture capability not yet earned | Required current safety gaps block this handoff; no postponed S02 protection | Consume only verified same implementation with source/target/evidence context |
| S02 and normal P05-P13 consumers | Downstream, not a current positive-fixture shortcut | Same code extended for generic kernels/public lookup/markers and actual normal source/full sample/host assertions | Actual atomic receiving association UNBOUND | Keep exact remaining branch owned/open; no duplicate engine or global AS/V PASS | Follow actual central dependencies before first public K dispatch |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Inventory-owned operation-history reader/repository/controller and exact GET /api/v1/operations/:operationId route composition | PLANNED | Safe OperationHistory/AcceptedOperation/OpeningHistory and current private source/workspace scope | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| Inventory-owned read-only invariant/evidence helpers reused by existing future D36 operator boundary | PLANNED | Coherent full opening/balance/movement/result/use/lock comparison, no write/repair route or extra store | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| backend/tests/integration/openingHistory.test.ts, openingReconciliation.test.ts; actual API scope/method/privacy tests | PLANNED | Real accepted opening history and independent full matching/raw-state/no-effect oracle | Canonical owner; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement exact current-authorized GET operation history with D30 safe recorded accepted summary and typed own opening lines/reason/reference; no key/digest/raw input/after-balances in DTO.
2. Validate workspace and linked source/product/location/actor fields; foreign/missing ID uses exact safe RESULT_NOT_FOUND/current auth policy and is never proof original noncommit.
3. Use bounded primary majority evidence and coherent observation for composite history/internal original-identity read; no stale cache/secondary or guessed first operation.
4. Keep original historical accepted data separate from current metadata/stock reads; renamed current labels cannot rewrite opening movement/source facts.
5. Provide internal trusted frozen-opening identity reconciliation for operator/caller, reusing T005; public POST lookup/PublicAction/marker integration is S02, opening.post remains excluded.
6. Implement independent read-only coherent opening baseline checks: complete movement sum by tuple equals H, active matching reservations equal R, source/line/operation/result/firstUse/unit/currency lock relations and orphan/zero distinctions.
7. Do not insert movement-history scan into every mutation or create public reconcile/repair/no-effect endpoint; actual D36 complete source/restore scripts and normal commitment populations remain later.
9. Preserve inconclusive original outcome and scan findings; corruption diagnosis never overwrites balances/effects or clears accepted identities/markers.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S01-T010-AC-001 | Own accepted history read | Exact safe recorded OperationHistory/OpeningHistory and historical IDs/time/source/null status, no key/digest/private internals | D30 section 13; BR-018 | P04-S01-T010-VERIFY-001 |
| P04-S01-T010-AC-002 | Missing/foreign/method varies | Current protected safe denial/headers/methods and no effect, missing history not original no-effect | AS-010-C01/C06 scoped; V31-13 | P04-S01-T010-VERIFY-002 |
| P04-S01-T010-AC-003 | Independent scan executes | Coherent complete opening H/R/source/effect/result/use/lock invariant result with no repairs or writes | D17 section 10; D36 section 11 supporting | P04-S01-T010-VERIFY-003 |
| P04-S01-T010-AC-004 | Internal/public recovery boundary | Original trusted opening evidence usable; no public opening action/marker/new browser or repair route, full public lookup owner explicit | BR-023; P04 section 3.2 | P04-S01-T010-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S05-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t010). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P04-S01-T011

**Complete real inventory and movement read contracts over auditable stock**

- [x] P04-S01-T011 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p04-inventory-core; isolated p04-inventory-core/ERP checkout; backend slice 52577a0 and completion slice |
| Execution/evidence | 2026-12-10: implementation complete. Workspace typecheck, production build and changed-source lint PASS; final runner classification API typecheck/build/lint PASS. No database apply, opening/stock execution, suite, browser or evidence run; qualification remains with the linked P14 owner. |
| Blocking condition | No implementation blocker. Deferred qualification and source-workflow integration remain with P14 and P05–P09 respectively. |
| Qualification owner | [P14-S05-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t011) |

#### 1. Objective and scope

Complete actual canonical inventory/movement APIs over real opening fixtures, authoritative known zeros and full scoped metadata without page sums, duplicate models or future-source stubs.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Complete actual canonical inventory/movement APIs over real opening fixtures, authoritative known zeros and full scoped metadata without page sums, duplicate models or future-source stubs. | FR-INV-001/002/003; BR-001/002; NFR-003/007; AS-013-C01/C07 and AS-017-C06 supporting; V31-14/V34-13 |
| Exact consumed contracts | D17 sections 3-4/8; D14 section 7; D23; D29 read models; D30 sections 5/12; D31 section 16.1 | D17/D29/D30/D31 retain authority |
| Remaining boundary | T012 uses real read APIs; full normal receipt/reservation/transit/count populations, dashboard/report/CSV/workload qualification remain later on the same implementation. | P04 sections 3.2/6/12; central schedule |
| Current authoring | Definition only; no application/control/evidence action | Only requested Markdown authorized |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-001/002/003; BR-001/002; NFR-003/007; AS-013-C01/C07 and AS-017-C06 supporting; V31-14/V34-13 | D17 sections 3-4/8; D14 section 7; D23; D29 read models; D30 sections 5/12; D31 section 16.1 | Independent scoped assertions below | P04-S01-T011-AC-001, P04-S01-T011-AC-002, P04-S01-T011-AC-003, P04-S01-T011-AC-004 | T012 uses real read APIs; full normal receipt/reservation/transit/count populations, dashboard/report/CSV/workload qualification remain later on the same implementation. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/check/context/result/limits and synchronized records | Applicable local AC/VERIFY rows | Only during authorized implementation, no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S01-T002](#p04-s01-t002) | Before consuming the declared earned output | Implement exact inventory schemas, arithmetic and persistence mappings | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T003](#p04-s01-t003) | Before consuming the declared earned output | Implement strict canonical intent and frozen opening descriptors | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T008](#p04-s01-t008) | Before consuming the declared earned output | Post the first fully safe trusted positive opening through the shared coordinator | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T009](#p04-s01-t009) | Before consuming the declared earned output | Qualify real opening rollback, replay, contention and uncertain outcomes | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| T008 complete real opening and T009 required safety qualification | Before consuming opening as auditable fixture | Actual current accepted/rollback/replay/race/driver uncertainty proof with independent oracle | NOT RUN; fixture capability not yet earned | Required current safety gaps block this handoff; no postponed S02 protection | Consume only verified same implementation with source/target/evidence context |
| S02 and normal P05-P13 consumers | Downstream, not a current positive-fixture shortcut | Same code extended for generic kernels/public lookup/markers and actual normal source/full sample/host assertions | Actual atomic receiving association UNBOUND | Keep exact remaining branch owned/open; no duplicate engine or global AS/V PASS | Follow actual central dependencies before first public K dispatch |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/inventory/inventory.public.ts, inventory.routes.ts, inventory.controller.ts, inventory.mapper.ts, owned read repositories/services/listInventory.ts, listMovements.ts, getMovement.ts | PLANNED/reuse actual P03 narrow reads | Exact complete finite InventoryQuery/MovementQuery/rows/summary/meta/error/method contract | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| Canonical product/location and purchasing/transfers read collaborators as needed | PLANNED/reuse owners | Full real required context queries, no business writers or hardcoded no-incoming/transit success | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| backend/tests/integration/inventoryReads.test.ts, movementReads.test.ts; independent query/date/group/projection tests | PLANNED | Real opening-populated and known-zero/filter/page/count/primary observation oracle | Canonical owner; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect/reuse actual P03 read code; complete exact GET /inventory,/movements and /movements/:id in one canonical owner, no parallel read model or unbounded detail arrays.
2. Validate trusted workspace/product/warehouse/bin and parent relationships, finite q/state/lowStock/allowlisted sorts/pagination and exact movement type/date query semantics; never silently broaden invalid context.
3. Emit real balance rows including durable zeros and active warehouseZero/binZero only after all required queries succeed; exact real/null IDs/revisions/displayKey and no simultaneous redundant warehouse summary/persisted rows for same pair.
4. Default active and explicit archived/all meanings follow D30; no derived archived zeros, unexpected archived nonzero H/R DATA_INTEGRITY; setup/no products/no matches/unknown failure distinct.
5. Observe rows, all matching counts, visible-group full-match totals and separate warehouseContext at one bounded primary snapshot/majority read,5s budget; later page/refetch is new observation.
6. Use exact group product/unit key and bounded output; no unlike-unit headline/page-derived quantity or count. Full active product/warehouse available<=threshold before display bin narrowing.
7. Incoming is eligible open purchase quantity and transit is separate accepted transfer context, unavailable at destination. Query actual canonical owners even when empty; failure not zero/per-bin repeated expectation.
8. Movements use affected warehouse/bin and immutable recorded product/location/source/leg/reason/actor/time; sort/date/range in workspace timezone, no reservation/picking/closure pseudo-contribution.
9. Build independent exact26 matching movement fixture through qualified bounded openings with required older/other-warehouse/foreign exclusions under controlled trusted test clock; no inserted fake movements or production clock override.
11. Revalidate API no-store/HEAD/OPTIONS/error/metadata constraints and raw Long/BigInt serialization; no report/dashboard/CSV implementation implied.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S01-T011-AC-001 | Actual inventory data returned | Exact scoped real opening/known-zero/setup rows, H/R/A/null IDs and no read-side materialization or failure-as-zero | FR-INV-001; AS-017-C06 supporting | P04-S01-T011-VERIFY-001 |
| P04-S01-T011-AC-002 | Full metadata/threshold/context | Correct all matching count/visible-group totals/low-stock before bins and separate actual queried incoming/transit | FR-INV-002; AS-013-C01 supporting | P04-S01-T011-VERIFY-002 |
| P04-S01-T011-AC-003 | Movement/date/filter history | Exact affected-location immutable opening rows/source labels/query ordering/time bounds and 26 matching full count | FR-INV-003; AS-013-C07 supporting | P04-S01-T011-VERIFY-003 |
| P04-S01-T011-AC-004 | Coherent read/security/error | One bounded primary observation, finite validated method/query/scope/errors, archived anomaly not hidden or inaccessible count leak | V31-14/V31-13; D30/D31 | P04-S01-T011-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S05-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t011). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P04-S01-T012

**Build actual inventory, movement list and movement-detail screens**

- [x] P04-S01-T012 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p04-inventory-core; isolated p04-inventory-core/ERP checkout; backend slice 52577a0 and completion slice |
| Execution/evidence | 2026-12-10: implementation complete. Workspace typecheck, production build and changed-source lint PASS; final runner classification API typecheck/build/lint PASS. No database apply, opening/stock execution, suite, browser or evidence run; qualification remains with the linked P14 owner. |
| Blocking condition | No implementation blocker. Deferred qualification and source-workflow integration remain with P14 and P05–P09 respectively. |
| Qualification owner | [P14-S05-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t012) |

#### 1. Objective and scope

Deliver the three actual private read routes with authoritative quantities/context, immutable source detail, exact URL/query behavior and honest zero/error/refresh states.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Deliver the three actual private read routes with authoritative quantities/context, immutable source detail, exact URL/query behavior and honest zero/error/refresh states. | FR-INV-001/002/003; FR-APP-001/002; NFR-006/007/008; AS-017-C06/C07/C08/C09 |
| Exact consumed contracts | D17 section 11; D07; D26/D27; D28 sections 6/9/13; D30 read/history DTOs | D17/D29/D30/D31 retain authority |
| Remaining boundary | T013 qualifies required current UI/browser/AT and API lanes; no full public posting/recovery consumer or new opening owner UI is claimed. | P04 sections 3.2/6/12; central schedule |
| Current authoring | Definition only; no application/control/evidence action | Only requested Markdown authorized |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-001/002/003; FR-APP-001/002; NFR-006/007/008; AS-017-C06/C07/C08/C09 | D17 section 11; D07; D26/D27; D28 sections 6/9/13; D30 read/history DTOs | Independent scoped assertions below | P04-S01-T012-AC-001, P04-S01-T012-AC-002, P04-S01-T012-AC-003, P04-S01-T012-AC-004 | T013 qualifies required current UI/browser/AT and API lanes; no full public posting/recovery consumer or new opening owner UI is claimed. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/check/context/result/limits and synchronized records | Applicable local AC/VERIFY rows | Only during authorized implementation, no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S01-T010](#p04-s01-t010) | Before consuming the declared earned output | Implement safe own-opening history and independent read-only reconciliation | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T011](#p04-s01-t011) | Before consuming the declared earned output | Complete real inventory and movement read contracts over auditable stock | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| T008 complete real opening and T009 required safety qualification | Before consuming opening as auditable fixture | Actual current accepted/rollback/replay/race/driver uncertainty proof with independent oracle | NOT RUN; fixture capability not yet earned | Required current safety gaps block this handoff; no postponed S02 protection | Consume only verified same implementation with source/target/evidence context |
| S02 and normal P05-P13 consumers | Downstream, not a current positive-fixture shortcut | Same code extended for generic kernels/public lookup/markers and actual normal source/full sample/host assertions | Actual atomic receiving association UNBOUND | Keep exact remaining branch owned/open; no duplicate engine or global AS/V PASS | Follow actual central dependencies before first public K dispatch |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/inventory/api.ts, queryKeys.ts, queries.ts and inventory table/filter/context components | PLANNED | Real finite stock-query/row/group/known-zero/current scope consumers | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| frontend/src/features/movements/api.ts, queryKeys.ts, queries.ts and list/detail/source components; frontend/src/pages/inventory/InventoryPage.tsx, pages/movements/MovementsPage.tsx, MovementDetailPage.tsx | PLANNED | Exact /app/inventory,/app/movements,/:movementId thin routes and existing protected source/history readers | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| frontend/tests/inventory/InventoryViews.test.tsx; tests/e2e/inventoryAndMovements.spec.ts | PLANNED | Actual backend/DB/URL/units/source/empty/error/keyboard/access lifecycle assertions | Canonical owner; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Wire exact three D28 routes under Inventory to actual P02 access/query/transport/semantic table/filter/feedback primitives and T010/T011 reads.
2. Use validated URL q/product/warehouse/bin/state/low-stock/sort/page and movement type/date mappings, default 25/max 100, 300 ms IME-safe search/reset/back-forward; incompatible bin/parent context never hidden/fallback.
3. Display physical H/reserved/available with product unit and separate nonadditive warehouse incoming/transit; visible-group full-match total caption/meta and no unlike-unit/page-sum headline.
4. Distinguish persisted zero from derived known zero, no warehouse/no product/no matches/loading/offline/error/stale/refetch failure. Failed or disabled query cannot become zero stock.
5. Movement detail shows immutable signed quantity/unit/affected and counterpart context/source/recorded labels/reason/time/actor; current master labels separately labeled.
6. For opening source, inspect exact own OperationHistory through an existing safe detail component/API read; do not invent /app/opening or /app/operations route, posting form or public opening lookup.
7. Keep query scope/private-demo/epochs and source-link destination IDs correct; no optimistic stock, editable quantity cell, persistent private payload or second client inventory engine.
8. Accepted operation history remains accepted when a current read refresh fails; late private/other-filter replies/toasts/navigation cannot repopulate retired context.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S01-T012-AC-001 | Three routes navigated | Actual authorized inventory/list/detail and direct/reload/history/URL/back-forward behavior, no GET stock effect | AS-017-C06/C07; D28 | P04-S01-T012-VERIFY-001 |
| P04-S01-T012-AC-002 | Quantities/context/states rendered | Exact authoritative H/R/A/unit/group caption/known-zero and separate incoming/transit, failed read not zero | FR-INV-001/002; NFR-007 | P04-S01-T012-VERIFY-002 |
| P04-S01-T012-AC-003 | Immutable movement/source inspected | Recorded signs/source/reason/provenance/current labels and safe own opening-history read without new route/mutation | FR-INV-003; BR-018 | P04-S01-T012-VERIFY-003 |
| P04-S01-T012-AC-004 | Scope/refresh/keyboard lifetimes | Correct query/epoch/keyboard/focus/error/stale states, accepted history not reversed by refresh failure | AS-017-C07/C08/C09; AS-010-C05 | P04-S01-T012-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S05-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t012). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P04-S01-T013

**Qualify complete current sprint contracts, APIs, UI and safe fixture evidence — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S05-T013](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t013) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P04-S01-T014

**Reconcile S01 evidence and hand the safe mechanism to S02 — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S05-T014](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t014) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.


## 8. Sprint implementation completion

All active implementation tasks must be DONE with their scoped consumers and buildability intact. Migrated routing entries are excluded. Pending P14 checks do not block this sprint. Briefly record source changes, real implementation blockers and the exact next action; regenerate progress.

## Legacy section anchors

<a id="p04-s01---balances-movements-and-opening-stock"></a>
<a id="1-sprint-objective-outcomes-and-scope"></a>
<a id="2-authority-and-exact-contract-reading"></a>
<a id="3-requirement-and-acceptance-contribution"></a>
<a id="31-first-action-readiness-and-earned-proof"></a>
<a id="32-exact-contract-and-operatorread-checklist"></a>
<a id="33-current-proof-limits-and-receiving-owner"></a>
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

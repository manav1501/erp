# P04-S02 - Atomic posting, idempotency and concurrency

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
| [P04-S02-T001](#p04-s02-t001) | Verify the actual S01 mechanism, source context and safe execution handoff | DONE | [P14-S05-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t016) |
| [P04-S02-T002](#p04-s02-t002) | Complete exact action, intent, result and source-adapter contracts | DONE | [P14-S05-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t017) |
| [P04-S02-T003](#p04-s02-t003) | Complete guarded inventory quantity, freshness and control primitives | DONE | [P14-S05-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t018) |
| [P04-S02-T004](#p04-s02-t004) | Complete exact own-reservation and source commitment collaborators | DONE | [P14-S05-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t019) |
| [P04-S02-T005](#p04-s02-t005) | Complete generic accepted coordinator, source CAS and constraint translation | DONE | [P14-S05-T020](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t020) |
| [P04-S02-T006](#p04-s02-t006) | Qualify bounded body/commit retry, outcome state and late-command ownership | MIGRATED | [P14-S05-T021](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t021) |
| [P04-S02-T007](#p04-s02-t007) | Qualify current real atomicity, key/effect contention and primitive proof layers | MIGRATED | [P14-S05-T022](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t022) |
| [P04-S02-T008](#p04-s02-t008) | Implement protected source-bound operation lookup and safe history | DONE | [P14-S05-T023](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t023) |
| [P04-S02-T009](#p04-s02-t009) | Implement exact bounded minimal marker storage and scope retirement | DONE | [P14-S05-T024](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t024) |
| [P04-S02-T010](#p04-s02-t010) | Implement frozen command dispatch and route-lived outcome coordination | DONE | [P14-S05-T025](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t025) |
| [P04-S02-T011](#p04-s02-t011) | Implement bounded read-only recovery, explicit replay and payload-loss behavior | DONE | [P14-S05-T026](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t026) |
| [P04-S02-T012](#p04-s02-t012) | Integrate accessible shared outcomes and existing private read consumers | DONE | [P14-S05-T027](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t027) |
| [P04-S02-T013](#p04-s02-t013) | Qualify current mechanism, API, recovery, browser and privacy matrix | MIGRATED | [P14-S05-T028](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t028) |
| [P04-S02-T014](#p04-s02-t014) | Reconcile S02 evidence, P04 exits and exact normal-source handoff | MIGRATED | [P14-S05-T029](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t029) |

## 6. Atomic tasks

### P04-S02-T001

**Verify the actual S01 mechanism, source context and safe execution handoff**

- [x] P04-S02-T001 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p04-inventory-core; isolated p04-inventory-core/ERP checkout; backend slice 52577a0 and completion slice |
| Execution/evidence | 2026-12-10: implementation complete. Workspace typecheck, production build and changed-source lint PASS; final runner classification API typecheck/build/lint PASS. No database apply, opening/stock execution, suite, browser or evidence run; qualification remains with the linked P14 owner. |
| Blocking condition | No implementation blocker. Deferred qualification and source-workflow integration remain with P14 and P05–P09 respectively. |
| Qualification owner | [P14-S05-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t016) |

#### 1. Objective and scope

Verify the actual safe opening/coordinator/runner/read/evidence capabilities and independent owned target before extending the same mechanism; authored S01 tasks are not implementation evidence.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Verify the actual S01 mechanism, source context and safe execution handoff | Verify the actual safe opening/coordinator/runner/read/evidence capabilities and independent owned target before extending the same mechanism; authored S01 tasks are not implementation evidence. | BR-021/023/024; NFR-005/012/018; AS-018-C01/C07; SG-04 |
| Later or excluded boundary | T002 onward consume verified S01 capability. No S02 task is started and no source/global/host acceptance is earned by authoring. | Parent phase section 3.2; SG-04; D29/D30/D31 exact contracts |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-021/023/024; NFR-005/012/018; AS-018-C01/C07; SG-04 | P04 sections 3.2/4-9/12; S01 T004-T014 and exits; master/schedule/protocol; D29-D31/D34-D36 | Verify the actual safe opening/coordinator/runner/read/evidence capabilities and independent owned target before extending the same mechanism; authored S01 tasks are not implementation evidence. | P04-S02-T001-AC-001, P04-S02-T001-AC-002, P04-S02-T001-AC-003, P04-S02-T001-AC-004 | T002 onward consume verified S01 capability. No S02 task is started and no source/global/host acceptance is earned by authoring. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| S01 authored T004/T005/T007/T009/T010/T013/T014; actual P01/P02/P03 producer capabilities | Entry | Safe same-client opening/runner/evidence/constraints/authority and independently owned current target | NOT RUN; NONE RECORDED | Read [S01](P04-S01_Balances_Movements_and_Opening_Stock.md) and actual source/evidence | Assess precise readiness; no runtime action while authoring |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual S01 source/contracts/runner/harness/opening/history/read/UI/evidence and producer records | Inspect current equivalents | Same-client session, installed constraints, real accepted opening/fault/replay oracle and current authority | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| This task and existing phase/control/traceability context | Existing docs; no runtime evidence | Future implementation readiness only; no sibling update by authoring | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual instructions/worktree/Git/status and current task authority; preserve unrelated changes and one active task per agent.
2. Read actual S01 task/exit results and source, especially P04-S01-T004/T005/T007/T009/T010/T013/T014. Verify full safe accepted path existed before first opening and qualified fixture before consumption.
3. Verify real P01/P02 current session/user/workspace/CSRF/control/QueryClient/public contract/harness interfaces, actual client/session ownership and installed D29 indexes/validators.
4. Establish independent owned run/app/database/replica/worker/ports/bindings/constraint and cleanup capability before mutable tests; no private/deployed/ordinary-dev/demo fallback.
5. Inspect actual current code and valid unchanged evidence to identify precise remaining S02 work; extend existing owners, not a second posting engine or retroactive protection.
6. Confirm exact available source read interfaces for protected lookup, current coherent nonstock witness capability and real opening history; no blanket future-source success or contacts prerequisite.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S02-T001-AC-001 | Actual S01 handoff inspected | Safe implemented producer/interfaces/required opening evidence verified or precise missing handoff remains open | P04-ENTRY-003/004; SG-04 | [P04-S02-T001-VERIFY-001](#p04-s02-t001) |
| P04-S02-T001-AC-002 | Independent context established | Exact owned app/DB/run/worker/constraint capability before fixture action or cleanup | D34 section 4; D35 | [P04-S02-T001-VERIFY-002](#p04-s02-t001) |
| P04-S02-T001-AC-003 | Remaining mechanism scope identified | Same source/code and valid evidence reused; no duplicate engine or fictitious public action | P04 section 3.2; master | [P04-S02-T001-VERIFY-003](#p04-s02-t001) |
| P04-S02-T001-AC-004 | Readiness recorded | Current task/context/missing owner and concrete next ready action, without invented run/evidence | AS-018-C07 | [P04-S02-T001-VERIFY-004](#p04-s02-t001) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S05-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t016). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P04-S02-T002

**Complete exact action, intent, result and source-adapter contracts**

- [x] P04-S02-T002 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p04-inventory-core; isolated p04-inventory-core/ERP checkout; backend slice 52577a0 and completion slice |
| Execution/evidence | 2026-12-10: implementation complete. Workspace typecheck, production build and changed-source lint PASS; final runner classification API typecheck/build/lint PASS. No database apply, opening/stock execution, suite, browser or evidence run; qualification remains with the linked P14 owner. |
| Blocking condition | No implementation blocker. Deferred qualification and source-workflow integration remain with P14 and P05–P09 respectively. |
| Qualification owner | [P14-S05-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t017) |

#### 1. Objective and scope

Complete closed generic action/input/source/result and trusted adapter interfaces over S01's exact canonical V1 without implementing later business lifecycles or inventing a generic command endpoint.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Complete exact action, intent, result and source-adapter contracts | Complete closed generic action/input/source/result and trusted adapter interfaces over S01's exact canonical V1 without implementing later business lifecycles or inventing a generic command endpoint. | BR-021/023/025; NFR-004/014; AS-005-C03/C04 supporting; V31-15 |
| Later or excluded boundary | T003-T012 use these exact contracts; actual normal purchase/sales/fulfillment/transfer/count handlers and accepted public HTTP integration remain P05-P09. | Parent phase section 3.2; SG-04; D29/D30/D31 exact contracts |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-021/023/025; NFR-004/014; AS-005-C03/C04 supporting; V31-15 | D29 sections 13/15; D30 sections 2-6/9-14; D31 sections 5-7; D04 | Complete closed generic action/input/source/result and trusted adapter interfaces over S01's exact canonical V1 without implementing later business lifecycles or inventing a generic command endpoint. | P04-S02-T002-AC-001, P04-S02-T002-AC-002, P04-S02-T002-AC-003, P04-S02-T002-AC-004 | T003-T012 use these exact contracts; actual normal purchase/sales/fulfillment/transfer/count handlers and accepted public HTTP integration remain P05-P09. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S02-T001](#p04-s02-t001) | Entry | Verify the actual safe opening/coordinator/runner/read/evidence capabilities and independent owned target before extending the same mechanism; authored S01 tasks are not implementation evidence. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/inventory/index.ts and existing exact action/input/operation public export owners | PLANNED/reuse S01 contracts | Action13/PublicAction12, AcceptedOperation/LookupResult/OperationHistory/problem/marker types and exact input schemas | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| Inventory-owned canonical-intent/action adapter types and existing strict JSON ingress | PLANNED/reuse S01 | Frozen reviewed input and bounded source/effect/result callback contracts; no new model/DSL/action route | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| backend/tests/unit/actionContracts.test.ts, canonicalIntent.test.ts and actual strict-ingress/import checks | PLANNED | Independent action/input/identity/canonical byte and safe DTO oracle | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual S01 contract/parser/canonicalization implementation and installed accepted-operation schema; preserve version1 support, exact bytes/digest and existing callers.
2. Enumerate D29's 13 durable actions and D30 PublicAction excluding opening.post. Keep Draft/master/count create-entry-review-recount-cancel/settings/plan/reads/CSV non-K; no accidental ledger or marker.
3. Map each exact D30 body and source family to server route/action, including ordered allocations/placements/acknowledgements/review generation/reason/tracking/nulls; no arbitrary action/source schema or public generic execute route.
4. Freeze normalized input/source/key and attempt-stable generated IDs; source belongs in digest while key uniqueness remains workspace/action/key. Never rebuild old intent from current masters/source/revisions.
5. Verify decoded duplicate JSON members/Unicode/unknowns and exact independent 157-byte golden vector plus meaningful field/array/source/order differences; static purchase vector is not an executed purchase service.
6. Define nonoptional trusted actor/workspace/session/deadline and typed source read/admission/final-CAS/effect/audit/result hooks, preserving D31 sequence and source ownership.
7. Preserve bounded recorded historical result fields/IDs/nulls and safe DTOs; sourceStatus/revision are recorded, not current source, keys/digests/raw input excluded.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S02-T002-AC-001 | Finite action/body parsed | Exact 13/12 action split/input/source contracts and ordinary non-K exclusions, no invented command family | D29/D30; V31-15 | [P04-S02-T002-VERIFY-001](#p04-s02-t002) |
| P04-S02-T002-AC-002 | Canonical identity preserved | Exact V1 bytes/digest, meaningful field/source/review/order binding and no live-data/transport reconstruction | BR-023; D31 section 5 | [P04-S02-T002-VERIFY-002](#p04-s02-t002) |
| P04-S02-T002-AC-003 | Adapter/result boundary typed | Trusted same-session callbacks, finite bounded recorded result/source mapping and safe public projection | D04/D29/D31 | [P04-S02-T002-VERIFY-003](#p04-s02-t002) |
| P04-S02-T002-AC-004 | Consumer scope honest | No fake normal source service/accepted public record or generic POST/action endpoint; exact later adapter owners retained | P04 section 3.2; NFR-018 | [P04-S02-T002-VERIFY-004](#p04-s02-t002) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S05-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t017). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P04-S02-T003

**Complete guarded inventory quantity, freshness and control primitives**

- [x] P04-S02-T003 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p04-inventory-core; isolated p04-inventory-core/ERP checkout; backend slice 52577a0 and completion slice |
| Execution/evidence | 2026-12-10: implementation complete. Workspace typecheck, production build and changed-source lint PASS; final runner classification API typecheck/build/lint PASS. No database apply, opening/stock execution, suite, browser or evidence run; qualification remains with the linked P14 owner. |
| Blocking condition | No implementation blocker. Deferred qualification and source-workflow integration remain with P14 and P05–P09 respectively. |
| Qualification owner | [P14-S05-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t018) |

#### 1. Objective and scope

Complete exact shared intake/reserve/release/ship/dispatch/count/control arithmetic and full-baseline conditional balance operations without publishing source-less stock effects.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Complete guarded inventory quantity, freshness and control primitives | Complete exact shared intake/reserve/release/ship/dispatch/count/control arithmetic and full-baseline conditional balance operations without publishing source-less stock effects. | BR-001/003/021/022/024/025; AS-004/AS-008 supporting; V31-09/V31-15 |
| Later or excluded boundary | T004/T005 compose these primitives; full normal source/allocation/count generation semantics and accepted business races remain P05-P09/P12. | Parent phase section 3.2; SG-04; D29/D30/D31 exact contracts |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-001/003/021/022/024/025; AS-004/AS-008 supporting; V31-09/V31-15 | D17 sections 3/5; D29 sections 2-4/7; D31 sections 6/8; P04 section 3.2 | Complete exact shared intake/reserve/release/ship/dispatch/count/control arithmetic and full-baseline conditional balance operations without publishing source-less stock effects. | P04-S02-T003-AC-001, P04-S02-T003-AC-002, P04-S02-T003-AC-003, P04-S02-T003-AC-004, P04-S02-T003-AC-005 | T004/T005 compose these primitives; full normal source/allocation/count generation semantics and accepted business races remain P05-P09/P12. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S02-T002](#p04-s02-t002) | Entry | Complete closed generic action/input/source/result and trusted adapter interfaces over S01's exact canonical V1 without implementing later business lifecycles or inventing a generic command endpoint. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/inventory/ existing stockBalance repository, checked primitives and inventory.public.ts | PLANNED/reuse S01 owners | Exact trusted tuple/session/H/R/revision/control/inequality and firstUse helpers | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| backend/src/domain/quantity.ts and existing exact Long/bigint helpers | PLANNED/reuse canonical helper | Supported bounds and safe aggregate/revision conversions | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| backend/tests/unit/inventoryPrimitives.test.ts; backend/tests/integration/inventoryKernel.test.ts | PLANNED | Independent target/CAS/BSON/control and real explicitly aborted transaction observations | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect/reuse S01 guarded tuple insertion/intake and extend one canonical interface for D31's finite primitive set; no broad upsert, reset/recreated zero, independent available field or GET materialization.
2. Require current trusted workspace/product/validated parent/bin and caller's nonoptional session/deadline; read all affected active commitment facts in same context, fail DATA_INTEGRITY on inconsistent tuples/sums.
3. Precompute targets with bigint. Conditional update includes exact id/workspace/product/warehouse/bin, observed H/R/revision/control and operation inequality; Long constants and exactly one matched+modified result.
4. Intake requires positive q/no overflow; reserve and dispatch require H-R>=q; own release/ship require exact matching reservation set and adequate R/H; count target requires exact snapshot/floor/range.
5. Advance freshness for H/R changes and every accepted count post including c=H; control-only use leaves H/R/freshness unchanged. Combine per-row scope/effect to one genuine control increment per command.
6. Preserve durable IDs/firstUse and set it only for allowed accepted action when null; capture/review/cancel never sets firstUse. Product use and source snapshot rules remain owning collaborators.
7. On conditional zero match abort whole caller transaction; only permitted fresh retry diagnoses current state without changing original source review. No catch-and-continue or partial line commit.
8. Verify independent boundaries/own-versus-other-order/floor/zero count/control-only/missing row/exhaustion/CAS vectors and real abort-only checkpoints over coherent S01 opening baseline.
9. No committed synthetic reserve/ship/count/dispatch or fake operation/movement to prove a kernel. Actual first-row capture, last-unit SO, zero-count/floor/away-back and source histories remain normal producers.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S02-T003-AC-001 | Arithmetic/inequality varied | Exact finite H/R targets/bounds and Long predicates for each primitive; no unsafe cast/clamp/available invention | BR-001/003; D31 section 8.2 | [P04-S02-T003-VERIFY-001](#p04-s02-t003) |
| P04-S02-T003-AC-002 | Freshness/control differed | One combined control increment, H/R/accepted-count freshness and scope-only distinction, preserved IDs/use facts | D29 section 4/7; AS-008 supporting | [P04-S02-T003-VERIFY-002](#p04-s02-t003) |
| P04-S02-T003-AC-003 | CAS/tuple/read fails | Full scoped baseline and current commitment consistency checked; zero-match/read failure aborts all without fallback | BR-021/024/025 | [P04-S02-T003-VERIFY-003](#p04-s02-t003) |
| P04-S02-T003-AC-004 | Missing/zero row handled | Allowed caller only materializes exact initial zero, no broad upsert/delete/reset/GET write or fake allocatable absence | V31-09; D31 section 8.1 | [P04-S02-T003-VERIFY-004](#p04-s02-t003) |
| P04-S02-T003-AC-005 | Proof layer bounded | Actual current kernel evidence labeled; no orphan committed H/R or normal-source acceptance claimed | P04 section 3.2; NFR-018 | [P04-S02-T003-VERIFY-005](#p04-s02-t003) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S05-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t018). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P04-S02-T004

**Complete exact own-reservation and source commitment collaborators**

- [x] P04-S02-T004 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p04-inventory-core; isolated p04-inventory-core/ERP checkout; backend slice 52577a0 and completion slice |
| Execution/evidence | 2026-12-10: implementation complete. Workspace typecheck, production build and changed-source lint PASS; final runner classification API typecheck/build/lint PASS. No database apply, opening/stock execution, suite, browser or evidence run; qualification remains with the linked P14 owner. |
| Blocking condition | No implementation blocker. Deferred qualification and source-workflow integration remain with P14 and P05–P09 respectively. |
| Qualification owner | [P14-S05-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t019) |

#### 1. Objective and scope

Provide strict canonical reservation identity/sum/create/consume/release interfaces for source coordinators, protecting other orders and avoiding numeric-total-only mutation.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Complete exact own-reservation and source commitment collaborators | Provide strict canonical reservation identity/sum/create/consume/release interfaces for source coordinators, protecting other orders and avoiding numeric-total-only mutation. | BR-001/009/010/011/012/021/024/025; AS-003/AS-004/AS-006 supporting; V31-07 |
| Later or excluded boundary | P06/P07 source coordinators consume exact same primitives and prove full own-source/event/stock/replay/ship-cancel races; current tests do not establish those accepted scenarios. | Parent phase section 3.2; SG-04; D29/D30/D31 exact contracts |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-001/009/010/011/012/021/024/025; AS-003/AS-004/AS-006 supporting; V31-07 | D17 sections 3/5; D19/D20 source allocations; D29 sections 7/9/15; D31 sections 6/8/10 | Provide strict canonical reservation identity/sum/create/consume/release interfaces for source coordinators, protecting other orders and avoiding numeric-total-only mutation. | P04-S02-T004-AC-001, P04-S02-T004-AC-002, P04-S02-T004-AC-003, P04-S02-T004-AC-004 | P06/P07 source coordinators consume exact same primitives and prove full own-source/event/stock/replay/ship-cancel races; current tests do not establish those accepted scenarios. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S02-T002](#p04-s02-t002) | Entry | Complete closed generic action/input/source/result and trusted adapter interfaces over S01's exact canonical V1 without implementing later business lifecycles or inventing a generic command endpoint. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T003](#p04-s02-t003) | Entry | Complete exact shared intake/reserve/release/ship/dispatch/count/control arithmetic and full-baseline conditional balance operations without publishing source-less stock effects. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/inventory/ reservation repository/commitment services/inventory.public.ts | PLANNED canonical owner | Exact order/line/allocation/product/location/balance/quantity/confirmation operation/status/revision guards | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| Actual sales.public.ts narrow scoped source-read contract where needed | PLANNED/reuse canonical sales owner | Source-owned allocation/event rules consumed through public typed context, no inventory source lifecycle writer | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| backend/tests/unit/reservationContracts.test.ts; backend/tests/integration/reservationKernel.test.ts | PLANNED | Independent matching set/uniqueness/sum/failure and explicitly aborted coherent caller witnesses | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement D29 immutable reservation identity and active/consumed/released/null or terminal ActionStamp shape; one complete reservation per accepted SO allocation, no partial remaining counter.
2. Validate exact trusted workspace/order/line/allocation/product/warehouse/bin/balance/quantity/confirmation evidence and current reservation revision/status for every transition.
3. Read complete active matching sums and source allocation relations before balance/reservation effects; other-order stock is not released/consumed merely because total R fits.
4. Coordinate T003 balance change and reservation insert/transition in same caller session in D31 stable order; exactly checked transition, no nested commit or arbitrary decrements.
5. Honor installed allocation and order-line-bin uniqueness; duplicate effect or zero-match aborts complete command and routes to fresh accepted/source reconciliation, never skip existing row.
6. Keep source full-order/lifecycle/pick-return acknowledgment/events/final CAS with sales owner; shared primitive does not implement partial shipping, returns or reallocation policy.
8. Do not commit fake confirmation/shipment/cancellation/accepted operation or orphan R for proof. Normal SO confirmation/pick/ship/cancel/full event and race evidence remains P06/P07.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S02-T004-AC-001 | Identity/source set matched | Only exact own immutable allocation/quantity/balance/source identities eligible, other orders/family/parent denied | BR-024; D29 section 7.2 | [P04-S02-T004-VERIFY-001](#p04-s02-t004) |
| P04-S02-T004-AC-002 | Sum/status transition checked | Full active sums/relations and exact active-to-terminal stamp/revision, no partial quantity or arbitrary decrement | BR-001/009/011/012; D31 section 8 | [P04-S02-T004-VERIFY-002](#p04-s02-t004) |
| P04-S02-T004-AC-003 | Atomic balance/reservation scope | Same caller session/order and conditional results, duplicate/zero-match/fault cannot leave partial change | BR-021/025; V31-07 supporting | [P04-S02-T004-VERIFY-003](#p04-s02-t004) |
| P04-S02-T004-AC-004 | Normal source boundary preserved | Full SO lifecycle/checklist/events/accepted effect proof remains real sales/fulfillment task, not kernel PASS | AS-003/004/006 supporting; P04 section 3.2 | [P04-S02-T004-VERIFY-004](#p04-s02-t004) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S05-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t019). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P04-S02-T005

**Complete generic accepted coordinator, source CAS and constraint translation**

- [x] P04-S02-T005 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p04-inventory-core; isolated p04-inventory-core/ERP checkout; backend slice 52577a0 and completion slice |
| Execution/evidence | 2026-12-10: implementation complete. Workspace typecheck, production build and changed-source lint PASS; final runner classification API typecheck/build/lint PASS. No database apply, opening/stock execution, suite, browser or evidence run; qualification remains with the linked P14 owner. |
| Blocking condition | No implementation blocker. Deferred qualification and source-workflow integration remain with P14 and P05–P09 respectively. |
| Qualification owner | [P14-S05-T020](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t020) |

#### 1. Objective and scope

Extend S01's safe coordinator for exact finite source/action adapters, all-or-nothing evidence and named uniqueness handling while preserving replay-before-new-admission ordering.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Complete generic accepted coordinator, source CAS and constraint translation | Extend S01's safe coordinator for exact finite source/action adapters, all-or-nothing evidence and named uniqueness handling while preserving replay-before-new-admission ordering. | BR-018/019/021/022/023/025; AS-005-C01/C03/C04 supporting; V31-01/V31-05 |
| Later or excluded boundary | T006-T008/T010 reuse same code; all normal source-action final state/effect/key/race/accepted HTTP assertions remain P05-P09/P12. | Parent phase section 3.2; SG-04; D29/D30/D31 exact contracts |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-018/019/021/022/023/025; AS-005-C01/C03/C04 supporting; V31-01/V31-05 | D29 sections 9/12-13/15; D30 sections 13-14; D31 sections 5-7/15 | Extend S01's safe coordinator for exact finite source/action adapters, all-or-nothing evidence and named uniqueness handling while preserving replay-before-new-admission ordering. | P04-S02-T005-AC-001, P04-S02-T005-AC-002, P04-S02-T005-AC-003, P04-S02-T005-AC-004, P04-S02-T005-AC-005 | T006-T008/T010 reuse same code; all normal source-action final state/effect/key/race/accepted HTTP assertions remain P05-P09/P12. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S02-T002](#p04-s02-t002) | Entry | Complete closed generic action/input/source/result and trusted adapter interfaces over S01's exact canonical V1 without implementing later business lifecycles or inventing a generic command endpoint. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T003](#p04-s02-t003) | Entry | Complete exact shared intake/reserve/release/ship/dispatch/count/control arithmetic and full-baseline conditional balance operations without publishing source-less stock effects. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T004](#p04-s02-t004) | Entry | Provide strict canonical reservation identity/sum/create/consume/release interfaces for source coordinators, protecting other orders and avoiding numeric-total-only mutation. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Inventory-owned existing accepted coordinator/operation repository/evidence public helpers and source-adapter types | PLANNED/reuse S01 | One generic pipeline and exact source/effect/result/constraint checks | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| Actual source-owner public adapter interfaces and error mapping/serializer owners | PLANNED typed integration contracts only | Source lifecycle/final whole CAS/event/receipt/shipment responsibilities stay canonical owners | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| backend/tests/unit/postingCoordinator.test.ts; backend/tests/integration/acceptedCoordinator.test.ts | PLANNED | Independent branch/constraint/original review and real opening plus declared caller-composition proof | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Reuse S01 majority preflight/mandatory gated recheck and trusted same-context boundary; no duplicate runner/ledger/new pending state.
2. Reconfirm matching in-transaction evidence after aborting provisional fences via fresh current-authorized primary majority read; no replay control write or success solely from aborted snapshot.
3. After no accepted identity, acquire applicable current plan/currency/sorted master/balance controls, then validate source state and original expectedRevision/review generation under exact D31 order.
4. Keep source whole CAS with all required fields/status/revision/stamps together, not a preliminary invalid revision write; no original-review rebase after retry.
5. Complete sequential reservations/source/typed receipt-shipment/movement/required finite sales event/currency-lock and accepted operation insert-last orchestration through source-owned callbacks.
6. Prevalidate exact BSON/result/array bounds and winning actor/time before majority commit; no raw body/after-balances/untyped audit collection/external callback side effects.
7. Translate uq_operations_action_key via fresh source/version/digest evidence; single-source partial index gives ALREADY_POSTED for fresh-key repeated protected action, never aliases a new key.
8. Keep purchase.receive multiplicity and opening self-source exception exact; movement/source-effect/reservation/receipt/shipment/event duplicate without coherent accepted evidence is integrity/unknown investigation, not skip-and-commit.
10. Own source handlers/events/full effects are implemented and qualified in P05-P09, using these exact hooks rather than a runtime stub or generic HTTP execute endpoint.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S02-T005-AC-001 | Replayed/current source separated | Matching original identity returns immutable accepted summary before new-state/revision/plan/master gates under current authority | AS-005-C01/C04 supporting; V31-05 | [P04-S02-T005-VERIFY-001](#p04-s02-t005) |
| P04-S02-T005-AC-002 | Gated majority recheck correct | Mandatory in-transaction recheck aborts provisional controls then fresh evidence; inconclusive stays unresolved | V31-05/06; D31 section 7 | [P04-S02-T005-VERIFY-002](#p04-s02-t005) |
| P04-S02-T005-AC-003 | Source/effect/evidence atomic contract | Original whole CAS, finite required source/event/effect/result/accepted-last and complete failure semantics preserved | BR-021; V31-01 | [P04-S02-T005-VERIFY-003](#p04-s02-t005) |
| P04-S02-T005-AC-004 | Named uniqueness translated | Correct source/key conflict versus ALREADY_POSTED/allowed receipt/new opening and integrity investigation, no catch-skip/alias | D29 section 15; D31 section 15.2 | [P04-S02-T005-VERIFY-004](#p04-s02-t005) |
| P04-S02-T005-AC-005 | Historical result/ownership safe | Recorded summary not current source/after-balance, source owner responsibilities intact and no new action/ledger/controller store | BR-018/019/023; D04/D30 | [P04-S02-T005-VERIFY-005](#p04-s02-t005) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S05-T020](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t020). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P04-S02-T006

**Qualify bounded body/commit retry, outcome state and late-command ownership — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S05-T021](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t021) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P04-S02-T007

**Qualify current real atomicity, key/effect contention and primitive proof layers — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S05-T022](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t022) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P04-S02-T008

**Implement protected source-bound operation lookup and safe history**

- [x] P04-S02-T008 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p04-inventory-core; isolated p04-inventory-core/ERP checkout; backend slice 52577a0 and completion slice |
| Execution/evidence | 2026-12-10: implementation complete. Workspace typecheck, production build and changed-source lint PASS; final runner classification API typecheck/build/lint PASS. No database apply, opening/stock execution, suite, browser or evidence run; qualification remains with the linked P14 owner. |
| Blocking condition | No implementation blocker. Deferred qualification and source-workflow integration remain with P14 and P05–P09 respectively. |
| Qualification owner | [P14-S05-T023](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t023) |

#### 1. Objective and scope

Complete the exact private read-only lookup/history APIs with current source binding and majority evidence, returning accepted or unresolved without a no-effect oracle or opening public action.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement protected source-bound operation lookup and safe history | Complete the exact private read-only lookup/history APIs with current source binding and majority evidence, returning accepted or unresolved without a no-effect oracle or opening public action. | BR-023/024; NFR-001/002/003/014; AS-005-C03/C04/C07 and AS-010-C01/C06 scoped; V31-13/V31-16 |
| Later or excluded boundary | T011 reads this exact API. Before first real public K form, its normal source task proves accepted lookup/replay/history across actual source/plan progress on this same code. | Parent phase section 3.2; SG-04; D29/D30/D31 exact contracts |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-023/024; NFR-001/002/003/014; AS-005-C03/C04/C07 and AS-010-C01/C06 scoped; V31-13/V31-16 | D30 sections 3/13-14; D31 section 16; D13; S01 T010; P04 section 3.2 | Complete the exact private read-only lookup/history APIs with current source binding and majority evidence, returning accepted or unresolved without a no-effect oracle or opening public action. | P04-S02-T008-AC-001, P04-S02-T008-AC-002, P04-S02-T008-AC-003, P04-S02-T008-AC-004, P04-S02-T008-AC-005 | T011 reads this exact API. Before first real public K form, its normal source task proves accepted lookup/replay/history across actual source/plan progress on this same code. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S02-T002](#p04-s02-t002) | Entry | Complete closed generic action/input/source/result and trusted adapter interfaces over S01's exact canonical V1 without implementing later business lifecycles or inventing a generic command endpoint. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T005](#p04-s02-t005) | Entry | Extend S01's safe coordinator for exact finite source/action adapters, all-or-nothing evidence and named uniqueness handling while preserving replay-before-new-admission ordering. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T006](#p04-s02-t006) | Entry | Complete actual shared-runner instrumentation/qualification for retry labels, finite deadlines and late settlement without relaxing S01 safety or claiming cleanup cancels a possible commit. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Inventory-owned operations routes/controller/service/evidence repository and existing history reader | PLANNED/reuse S01 owner | POST /api/v1/operations/lookup and GET /api/v1/operations/:operationId exact DTO/method/header/security | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| Canonical purchasing/sales/transfers/counts public source-read interfaces and application read composition | PLANNED/reuse narrow existing readers | Actual authorized source family/identity lookup, no raw collection selection or fake business writer | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| backend/tests/integration/operationLookup.test.ts, operationHistory.test.ts; independent lookup query/DTO tests | PLANNED | Real validation/unresolved/current history and accepted branch at honest evidence layer | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement exact protected POST lookup body {action:PublicAction, operationKey, sourceId}, no Idempotency-Key; current private session/origin/CSRF required on both plans, never Pro/new-state admission.
2. Resolve actual current-authorized source family/workspace/identity before evidence disclosure; action/key/marker is no access capability. Do not require source still in pre-action state/original revision.
3. Read exact workspace/action/key through bounded primary-majority evidence; composed authority/source/evidence reads share coherent bounded observation, lookup 2s under D30/D31.
4. Matching source returns safe recorded AcceptedOperation; same key bound another source KEY_REUSE/null private context, missing visible acceptance returns unresolved with checkedAt/terminal:false, not404/never-posted.
5. Preserve S01 exact GET OperationHistory, ordinary method/headers/no-store/scoped RESULT_NOT_FOUND; historical accepted status/revision separate from current source.
6. Reject opening.post in public lookup and PublicAction/marker. Authorized own opening history remains valid GET; no public opening create, demo lookup proxy or new browser route.
7. Implement actual source queries, not hardcoded unresolved/empty success. For real valid-source unresolved tests use only explicitly trusted fully coherent nonstock schema/control caller witness, not fake accepted public operation.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S02-T008-AC-001 | Exact lookup/method/security | Actual current source-bound protected POST and existing GET enforce finite body/action/method/header/auth/scope on both plans | AS-010-C01/C06 scoped; D30 section 13 | [P04-S02-T008-VERIFY-001](#p04-s02-t008) |
| P04-S02-T008-AC-002 | Accepted versus unresolved shape | Exact source/key accepted or terminal:false unresolved, KEY_REUSE safe, absence/missing GET/outage never no-effect | AS-005-C03/C07 supporting; D31 section 16 | [P04-S02-T008-VERIFY-002](#p04-s02-t008) |
| P04-S02-T008-AC-003 | Read authority/majority preserved | Correct primary majority/bounded observation and source binding, no stale cache/current new-command gate or writes | V31-13/16; BR-024 | [P04-S02-T008-VERIFY-003](#p04-s02-t008) |
| P04-S02-T008-AC-004 | Opening/demo/public projection safe | PublicAction rejects opening, own opening history safe, no private result/payload/key/digest demo leak | NFR-003/014; D13/D30 | [P04-S02-T008-VERIFY-004](#p04-s02-t008) |
| P04-S02-T008-AC-005 | Proof/current consumer staged | Real current branches implemented/tested honestly; no fake accepted public row or deferred first normal accepted lookup integration | P04-EXIT-017/020; SG-04 | [P04-S02-T008-VERIFY-005](#p04-s02-t008) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S05-T023](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t023). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P04-S02-T009

**Implement exact bounded minimal marker storage and scope retirement**

- [x] P04-S02-T009 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p04-inventory-core; isolated p04-inventory-core/ERP checkout; backend slice 52577a0 and completion slice |
| Execution/evidence | 2026-12-10: implementation complete. Workspace typecheck, production build and changed-source lint PASS; final runner classification API typecheck/build/lint PASS. No database apply, opening/stock execution, suite, browser or evidence run; qualification remains with the linked P14 owner. |
| Blocking condition | No implementation blocker. Deferred qualification and source-workflow integration remain with P14 and P05–P09 respectively. |
| Qualification owner | [P14-S05-T024](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t024) |

#### 1. Objective and scope

Provide one validated tab-scoped minimal marker adapter that blocks unsafe new dispatch, preserves hidden unresolved identities and never persists business payload or acts as authorization.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement exact bounded minimal marker storage and scope retirement | Provide one validated tab-scoped minimal marker adapter that blocks unsafe new dispatch, preserves hidden unresolved identities and never persists business payload or acts as authorization. | BR-023; NFR-003/008/014; AS-005-C06/C08 and AS-010-C05/C06; V31-16/V34-19 |
| Later or excluded boundary | T010/T011 consume one adapter. Actual normal form must prove marker-before-network and exact source/API/result binding before first public K dispatch. | Parent phase section 3.2; SG-04; D29/D30/D31 exact contracts |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-023; NFR-003/008/014; AS-005-C06/C08 and AS-010-C05/C06; V31-16/V34-19 | D07 sections 3/10/12; D13 marker/privacy; D30 section 13; D31 section 16.3 | Provide one validated tab-scoped minimal marker adapter that blocks unsafe new dispatch, preserves hidden unresolved identities and never persists business payload or acts as authorization. | P04-S02-T009-AC-001, P04-S02-T009-AC-002, P04-S02-T009-AC-003, P04-S02-T009-AC-004, P04-S02-T009-AC-005 | T010/T011 consume one adapter. Actual normal form must prove marker-before-network and exact source/API/result binding before first public K dispatch. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S02-T002](#p04-s02-t002) | Entry | Complete closed generic action/input/source/result and trusted adapter interfaces over S01's exact canonical V1 without implementing later business lifecycles or inventing a generic command endpoint. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/lib/api/ existing operation marker adapter and exact shared marker schema/export owner | PLANNED/reuse existing P02/S01 lifecycle | stockroom.operations.v1 exact validated fields/bounds and trusted current scope input | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| Actual access/provider retirement boundary and component storage feedback integration | PLANNED/reuse canonical providers | Matching current principal/workspace only, minimal original marker retention and safe update/removal | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| frontend/tests/operations/operationMarkers.test.ts; actual isolated browser storage tests | PLANNED | Independent raw bytes/key/value/scope/quota/version/corruption/no-payload oracle | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement exact version1 marker fields principalId/workspaceId/PublicAction/sourceId/operationKey/submittedAt/nullable operationId in sessionStorage key stockroom.operations.v1; no new business/seed ledger.
2. Validate untrusted parsed container/entries/closed fields/IDs/UUID/action/time/version/UTF-8 size under owning contract. Maximum 20 unresolved per tab and 2 KiB per marker; no silent oldest/other-scope eviction.
3. Resolve current server access before showing/reconciling matching markers; demo never enumerates or operates private markers. Stored principal/key is not proof of authority.
4. Persist/validate minimal marker before required new K dispatch. Quota/full/unavailable/corrupt/unsupported storage failure blocks new required dispatch with useful reachable feedback, never memory-only fallback/automatic queue.
5. Storage trouble must not block safe existing-result/source/history inspection. Preserve separate original in-memory intent only in active authorized lifetime; never persist quantities/reasons/addresses/prices/DTOs/session/CSRF/digest.
6. On logout/demo/principal/workspace/epoch retirement clear ordinary forms/query/token state and hide original unresolved markers, not globally erase or expose them to new context.
7. Update/retire only exact matching marker on known acceptance or actual supported resolution; no age/timer/absent lookup/later failed attempt clearing original unknown. Late old reply may settle only its matching minimal identity without new-scope DTO/toast.
9. No cross-tab lock/cross-device payload recovery guarantee, backup store, auth hints or browser mutation persistence is added.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S02-T009-AC-001 | Exact stored shape/bounds | Only closed minimal PublicAction record, exact key and 20/2 KiB UTF-8 boundaries, no raw data/token/digest | AS-005-C06; D30 section 13 | [P04-S02-T009-VERIFY-001](#p04-s02-t009) |
| P04-S02-T009-AC-002 | Storage fails/new dispatch blocked | Full/corrupt/unavailable/version failure prevents required new dispatch, does not prevent safe read inspection | V31-16; D07 section 10 | [P04-S02-T009-VERIFY-002](#p04-s02-t009) |
| P04-S02-T009-AC-003 | Current access scoped | Only resolved matching principal/workspace sees/reconciles; demo/foreign/forged marker cannot authorize/read/mutate | AS-010-C06; NFR-003 | [P04-S02-T009-VERIFY-003](#p04-s02-t009) |
| P04-S02-T009-AC-004 | Retirement/resolution exact | Hidden unresolved original marker retained across retirement; only matching known outcome settles, no timer/absence/later-error eviction | AS-010-C05; AS-005-C07 | [P04-S02-T009-VERIFY-004](#p04-s02-t009) |
| P04-S02-T009-AC-005 | Persistence/claims bounded | No payload/QueryClient/offline queue/extra ledger/cross-tab lock or opening marker | NFR-008/014; D07/D13 | [P04-S02-T009-VERIFY-005](#p04-s02-t009) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S05-T024](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t024). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P04-S02-T010

**Implement frozen command dispatch and route-lived outcome coordination**

- [x] P04-S02-T010 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p04-inventory-core; isolated p04-inventory-core/ERP checkout; backend slice 52577a0 and completion slice |
| Execution/evidence | 2026-12-10: implementation complete. Workspace typecheck, production build and changed-source lint PASS; final runner classification API typecheck/build/lint PASS. No database apply, opening/stock execution, suite, browser or evidence run; qualification remains with the linked P14 owner. |
| Blocking condition | No implementation blocker. Deferred qualification and source-workflow integration remain with P14 and P05–P09 respectively. |
| Qualification owner | [P14-S05-T025](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t025) |

#### 1. Objective and scope

Provide the shared public K submission boundary with original frozen intent, pre-dispatch marker, no mutation queue and outcome ownership above route/dialog lifetimes.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement frozen command dispatch and route-lived outcome coordination | Provide the shared public K submission boundary with original frozen intent, pre-dispatch marker, no mutation queue and outcome ownership above route/dialog lifetimes. | BR-023; NFR-007/008/014; AS-005-C02/C05/C07/C08; AS-017-C07/C08; V31-16 |
| Later or excluded boundary | T011/T012 use this same owner. P05+ real source hooks must wire closed route/body/marker/result/query callbacks and qualify actual public action before dispatch. | Parent phase section 3.2; SG-04; D29/D30/D31 exact contracts |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-023; NFR-007/008/014; AS-005-C02/C05/C07/C08; AS-017-C07/C08; V31-16 | D07 sections 5/7-10/12; D27 section 10; D28 section 13; D30/D31 recovery | Provide the shared public K submission boundary with original frozen intent, pre-dispatch marker, no mutation queue and outcome ownership above route/dialog lifetimes. | P04-S02-T010-AC-001, P04-S02-T010-AC-002, P04-S02-T010-AC-003, P04-S02-T010-AC-004, P04-S02-T010-AC-005 | T011/T012 use this same owner. P05+ real source hooks must wire closed route/body/marker/result/query callbacks and qualify actual public action before dispatch. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S02-T005](#p04-s02-t005) | Entry | Extend S01's safe coordinator for exact finite source/action adapters, all-or-nothing evidence and named uniqueness handling while preserving replay-before-new-admission ordering. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T006](#p04-s02-t006) | Entry | Complete actual shared-runner instrumentation/qualification for retry labels, finite deadlines and late settlement without relaxing S01 safety or claiming cleanup cancels a possible commit. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T009](#p04-s02-t009) | Entry | Provide one validated tab-scoped minimal marker adapter that blocks unsafe new dispatch, preserves hidden unresolved identities and never persists business payload or acts as authorization. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/lib/api/ existing operation coordinator/transport hooks and app/providers/ owner | PLANNED/reuse actual P02 provider/transport | Explicit frozen input/key/source/scope/epoch, per-target duplicate guard and outcome reducer | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| Actual feature API adapter interface/query invalidation composition and shared outcome binding | PLANNED typed callbacks | Closed public routes/inputs, domain hooks own source/query responsibilities; no generic arbitrary URL or action execution | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| frontend/tests/operations/operationDispatch.test.ts, operationOutcomes.test.ts | PLANNED | Independent request/payload/state/storage/network/lifetime oracle and controlled transport composition | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement exact closed PublicAction dispatch adapter; source feature supplies validated complete reviewed input and current source context through typed existing transport, no raw arbitrary route/actor/workspace authority.
2. Freeze deep immutable meaningful body/key/source/current captured principal/workspace/epoch before dispatch; original payload remains in memory only, mutable forms/refetch cannot alter it.
3. Require T009 marker persistence/validation before Fetch; locally known offline before Fetch is not-sent, but navigator.onLine/error/abort after possible dispatch never proves rollback.
4. Configure TanStack mutation retry:false/networkMode:always with pre-dispatch connectivity guard, no persistence/resume/offline reconnect or serialization scope queue. Per-target/action guard rejects second local intent instead of retaining it.
5. Track editing/reviewing/submitting/accepted/rejected/unknown/reconciling independently from source lifecycle and read refresh; route/dialog close or abort does not cancel possible server commit.
6. Validate complete exact successful accepted response and matching scope/action/source/result, record acceptance before invalidation/refetch and retire matching unresolved identity safely.
7. A partial action summary never overwrites complete/newer current source DTO with historical status/revision; refresh current source separately using captured scope and actual implemented feature key factories.
8. Decode exact attemptOutcome versus original intent state. Definite current failure may reject that new attempt only where causally valid; later401/403/422/stale/rolledBack cannot clear an earlier unknown.
9. Timeout/transport/response decode/generic post-dispatch error preserves frozen identity/marker and blocks fresh duplicate; optional diagnostic/refetch failure cannot undo known acceptance.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S02-T010-AC-001 | Freeze/marker/send ordered | Exact original body/key/source scope immutable, valid minimal marker before actual controlled network call, no dispatch on required storage failure | AS-005-C06/C08; SG-04 | [P04-S02-T010-VERIFY-001](#p04-s02-t010) |
| P04-S02-T010-AC-002 | Duplicate/offline queue absent | One local target/action in flight, second rejected/no queued/resumed/reconnect mutation; known local not-sent differs unknown dispatch | NFR-008; D07 section 5 | [P04-S02-T010-VERIFY-002](#p04-s02-t010) |
| P04-S02-T010-AC-003 | Outcome/refresh separated | Valid known acceptance recorded before refresh; failed refresh separate, historical summary not current full DTO | AS-005-C05; D07 section 9 | [P04-S02-T010-VERIFY-003](#p04-s02-t010) |
| P04-S02-T010-AC-004 | Attempt versus original unknown | Later security/schema/stale/rollback response or decode/abort cannot falsely settle original intent; no new key/rebuilt body | AS-005-C02/C07; D30 section 14 | [P04-S02-T010-VERIFY-004](#p04-s02-t010) |
| P04-S02-T010-AC-005 | Route/access owner survives safely | Close view/unmount does not lose outcome or allow old callback to repopulate newer scope; no persistent payload | AS-010-C05; AS-017-C08; NFR-014 | [P04-S02-T010-VERIFY-005](#p04-s02-t010) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S05-T025](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t025). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P04-S02-T011

**Implement bounded read-only recovery, explicit replay and payload-loss behavior**

- [x] P04-S02-T011 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p04-inventory-core; isolated p04-inventory-core/ERP checkout; backend slice 52577a0 and completion slice |
| Execution/evidence | 2026-12-10: implementation complete. Workspace typecheck, production build and changed-source lint PASS; final runner classification API typecheck/build/lint PASS. No database apply, opening/stock execution, suite, browser or evidence run; qualification remains with the linked P14 owner. |
| Blocking condition | No implementation blocker. Deferred qualification and source-workflow integration remain with P14 and P05–P09 respectively. |
| Qualification owner | [P14-S05-T026](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t026) |

#### 1. Objective and scope

Reconcile original submitted identity through exact authorized read-only lookup and safe explicit replay, preserving unresolved status when evidence/payload/access is insufficient.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement bounded read-only recovery, explicit replay and payload-loss behavior | Reconcile original submitted identity through exact authorized read-only lookup and safe explicit replay, preserving unresolved status when evidence/payload/access is insufficient. | BR-023; NFR-003/007/008; AS-005-C02/C04/C05/C06/C07/C08; AS-010-C05/C06; V31-16/V34-19 |
| Later or excluded boundary | T012 exposes truthful shared recovery UX. First normal public K consumer must prove actual accepted lookup/replay after real source progress on this same pipeline. | Parent phase section 3.2; SG-04; D29/D30/D31 exact contracts |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-023; NFR-003/007/008; AS-005-C02/C04/C05/C06/C07/C08; AS-010-C05/C06; V31-16/V34-19 | D07 section 10; D13; D30 sections 13-14; D31 section 16; D36 R36-02 | Reconcile original submitted identity through exact authorized read-only lookup and safe explicit replay, preserving unresolved status when evidence/payload/access is insufficient. | P04-S02-T011-AC-001, P04-S02-T011-AC-002, P04-S02-T011-AC-003, P04-S02-T011-AC-004, P04-S02-T011-AC-005 | T012 exposes truthful shared recovery UX. First normal public K consumer must prove actual accepted lookup/replay after real source progress on this same pipeline. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S02-T008](#p04-s02-t008) | Entry | Complete the exact private read-only lookup/history APIs with current source binding and majority evidence, returning accepted or unresolved without a no-effect oracle or opening public action. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T009](#p04-s02-t009) | Entry | Provide one validated tab-scoped minimal marker adapter that blocks unsafe new dispatch, preserves hidden unresolved identities and never persists business payload or acts as authorization. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T010](#p04-s02-t010) | Entry | Provide the shared public K submission boundary with original frozen intent, pre-dispatch marker, no mutation queue and outcome ownership above route/dialog lifetimes. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Existing frontend operation coordinator recovery scheduler/lookup client and feature result/source adapter | PLANNED same owner as T010 | Exact bounded inspections/Retry-After/original identity/current source separation | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| Existing access/query/outcome provider and safe operator/source-history guidance | PLANNED | Reload/relogin/demo/payload loss/late replies and explicit permitted replay callbacks | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| frontend/tests/operations/operationRecovery.test.ts; tests/e2e/operationRecoveryComposition.spec.ts | PLANNED | Actual lookup security/unresolved plus labeled controlled accepted transport/browser composition | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use exact T008 protected lookup body from validated matching marker/current authorized scope; keys never in URL or ordinary logs and marker grants no access.
2. Schedule at most 4 automatic read-only inspections after 1/2/4/8 seconds, respect Retry-After, stop on accepted/current access denial/unavailability; exhaustion remains unresolved and deliberate recheck is a new bounded read sequence.
3. Do not multiply lookup attempts through generic Query retries or reconnect handlers; declared recovery inspection bound controls actual requests, no automatic POST mutation/replay.
4. Matching accepted result settles original identity once, safely retires exact marker and preserves recorded accepted status separately from fresh current source/history.
5. KEY_REUSE/read404/absence/stale/auth/CSRF/rate/unavailable or generic failure never proves original no-effect. Later current-attempt denial cannot clear original unknown or cause new-key intent.
6. Explicit same-key replay only while exact original complete in-memory frozen body/key/source survives and action allows it, with current security revalidation; no current-form/source reconstruction or expectedRevision rebase.
7. After reload/payload loss only minimal marker/current authorized result/source/history/operator investigation remains; replay disabled with reachable explanation, not regenerated payload.
8. Retire/hide private data/forms/tokens and guard every delayed lookup/accepted/cache/toast/navigation against originating epoch; original-scope minimal resolution can occur without leaking old DTO into new scope.
9. Persistent uncertainty exposes safe source/history/read refresh guidance under D36, never force-unlock/time-based no-effect/repair/another physical handling cycle.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S02-T011-AC-001 | Bounded inspection scheduled | Exact maximum 4 read-only lookup sequence/delays/Retry-After/stop/recheck, no hidden Query retry multiplier or mutation | D30 section 13; V31-16 | [P04-S02-T011-VERIFY-001](#p04-s02-t011) |
| P04-S02-T011-AC-002 | Accepted/current results separate | Matching original accepted identity retires only its marker once, historical result never rolls newer source back; refresh failure stays separate | AS-005-C04/C05 | [P04-S02-T011-VERIFY-002](#p04-s02-t011) |
| P04-S02-T011-AC-003 | Inconclusive/later failure retained | No result/error/exhaustion/later attempt establishes original no-effect or permits new-key duplicate | AS-005-C02/C07; D31 section 16.2 | [P04-S02-T011-VERIFY-003](#p04-s02-t011) |
| P04-S02-T011-AC-004 | Replay/payload-loss boundary | Only explicit original in-memory same-key replay, current security; reload missing body permits reads only | AS-005-C06/C08; BR-023 | [P04-S02-T011-VERIFY-004](#p04-s02-t011) |
| P04-S02-T011-AC-005 | Access/lifetime/privacy safe | No retired private result/toast/nav/marker enumeration, uncertainty guidance no physical repeat/force unlock | AS-010-C05/C06; D36 | [P04-S02-T011-VERIFY-005](#p04-s02-t011) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S05-T026](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t026). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P04-S02-T012

**Integrate accessible shared outcomes and existing private read consumers**

- [x] P04-S02-T012 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p04-inventory-core; isolated p04-inventory-core/ERP checkout; backend slice 52577a0 and completion slice |
| Execution/evidence | 2026-12-10: implementation complete. Workspace typecheck, production build and changed-source lint PASS; final runner classification API typecheck/build/lint PASS. No database apply, opening/stock execution, suite, browser or evidence run; qualification remains with the linked P14 owner. |
| Blocking condition | No implementation blocker. Deferred qualification and source-workflow integration remain with P14 and P05–P09 respectively. |
| Qualification owner | [P14-S05-T027](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t027) |

#### 1. Objective and scope

Connect typed outcome/recovery presentation to shared providers and actual existing safe history/read views without inventing a public business action or operations page.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Integrate accessible shared outcomes and existing private read consumers | Connect typed outcome/recovery presentation to shared providers and actual existing safe history/read views without inventing a public business action or operations page. | NFR-006/007/008/014; AS-005-C05/C06; AS-017-C07/C08/C09/C10; V31-16/V34-19 |
| Later or excluded boundary | T013 qualifies shared accessibility/lifetime/privacy; normal P05+ forms reuse this panel with real complete source/API/marker integration before first dispatch. | Parent phase section 3.2; SG-04; D29/D30/D31 exact contracts |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-006/007/008/014; AS-005-C05/C06; AS-017-C07/C08/C09/C10; V31-16/V34-19 | D07/D13; D26/D27 section 10; D28 sections 9/13; P04 section 3.2 | Connect typed outcome/recovery presentation to shared providers and actual existing safe history/read views without inventing a public business action or operations page. | P04-S02-T012-AC-001, P04-S02-T012-AC-002, P04-S02-T012-AC-003, P04-S02-T012-AC-004 | T013 qualifies shared accessibility/lifetime/privacy; normal P05+ forms reuse this panel with real complete source/API/marker integration before first dispatch. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S02-T010](#p04-s02-t010) | Entry | Provide the shared public K submission boundary with original frozen intent, pre-dispatch marker, no mutation queue and outcome ownership above route/dialog lifetimes. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |
| [P04-S02-T011](#p04-s02-t011) | Entry | Reconcile original submitted identity through exact authorized read-only lookup and safe explicit replay, preserving unresolved status when evidence/payload/access is insufficient. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface and required producer checks; document existence is insufficient | Inspect actual producer result; start only when required capability is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/components/feedback/OperationOutcomePanel.tsx and existing typed dialog/notice/error/status primitives | PLANNED/reuse P02/S01 component | Accessible editing/submitting/accepted/rejected/unknown/reconciling plus independent refresh and safe callbacks | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| Existing operation provider/hook bindings and real inventory/movement/source-history components | PLANNED | Actual safe own-history/read acceptance/refresh use, no new opening or generic recovery route | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |
| frontend/tests/operations/OperationOutcomePanel.test.tsx; test-only OperationRecoveryHarness.tsx and isolated browser/AT procedure | PLANNED under tests only | Controlled PublicAction fixture layer and actual current private read UI evidence distinguished | Reuse canonical ownership and affected current consumers; actual equivalents must be inspected before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Reuse semantic tokens/primitives and typed callbacks, not component-owned fetch/storage/business logic; operation owner remains above route/dialog.
2. Render explicit submitting/accepted/rejected/unknown/reconciling and separate read refresh warning with safe source/result links and persistent guidance, not toast-only feedback.
3. Keep reachable Close view/Escape request/back paths explaining commit may continue, no infinite focus/network prison; distinguish close from business cancel.
4. Require exact replay availability/lookup/payload-loss/current access states from coordinator; no arbitrary action URL/key/payload in DOM/links or hidden enabled replay.
5. Preserve focus/labels/live-region/error summaries and announce state once; polling must not repeatedly steal focus or duplicate toast/panel announcements.
6. Wire actual own opening/history/current read consumers without invoking opening PublicAction lookup/marker, no /app/operations,/app/opening or production test endpoint.
7. Use test-only controlled component composition to exercise pending/unknown/replay/lost-payload states with validated PublicAction transport seams. Label it shared UX proof, not normal source/API posting.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S02-T012-AC-001 | Outcome/refresh rendered | Typed persistent statuses/callbacks and separate accepted-refresh warning, safe recorded/current links, no toast-only loss | AS-005-C05; AS-017-C07 | [P04-S02-T012-VERIFY-001](#p04-s02-t012) |
| P04-S02-T012-AC-002 | Close/focus/announcement usable | Reachable Close view/Escape and correct focus/live status/error/reflow behavior during pending/unknown | AS-017-C08/C09/C10; D27 | [P04-S02-T012-VERIFY-002](#p04-s02-t012) |
| P04-S02-T012-AC-003 | Forbidden action/payload absent | No opening public lookup/marker/new route/test action or raw key/private payload; replay only allowed exact memory context | NFR-014; P04 section 3.2 | [P04-S02-T012-VERIFY-003](#p04-s02-t012) |
| P04-S02-T012-AC-004 | Composition/business boundary honest | Actual current history/read placement works, future source-specific K hook/form integration still required before dispatch | SG-04; P04-EXIT-018/020 | [P04-S02-T012-VERIFY-004](#p04-s02-t012) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S05-T027](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t027). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P04-S02-T013

**Qualify current mechanism, API, recovery, browser and privacy matrix — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S05-T028](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t028) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P04-S02-T014

**Reconcile S02 evidence, P04 exits and exact normal-source handoff — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S05-T029](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md#p14-s05-t029) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.


## 8. Sprint implementation completion

All active implementation tasks must be DONE with their scoped consumers and buildability intact. Migrated routing entries are excluded. Pending P14 checks do not block this sprint. Briefly record source changes, real implementation blockers and the exact next action; regenerate progress.

## Legacy section anchors

<a id="p04-s02---atomic-posting-idempotency-and-concurrency"></a>
<a id="1-sprint-objective-outcomes-and-scope"></a>
<a id="2-authority-and-exact-contract-reading"></a>
<a id="3-requirement-and-acceptance-contribution"></a>
<a id="31-exact-action-and-source-consumer-map"></a>
<a id="32-shared-consistency-and-proof-boundaries"></a>
<a id="33-exact-lookup-marker-and-client-consumption-boundary"></a>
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

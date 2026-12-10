# P00-S02 - Domain states, data and API contracts

> Implementation status: DONE
> Work mode: IMPLEMENTATION; qualification belongs to P14-S01
> Updated: 2026-12-10 (Asia/Calcutta)

## 1. Sprint objective, outcomes and scope

Deliver the implementation outcomes in the active task index below. Inspect real prerequisite code and owning specifications before use. P00 establishes the requirements/contracts baseline; it does not claim application behavior. P12 addresses known implementation gaps; P13 prepares deployment tooling and drafts. Actual deployment/publication is separately authorized.

P00–P13 DONE means implementation complete and buildable. Test authoring/execution, evidence, browser/AT qualification and formal reconciliation are owned by [P14](../Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md). Continue dependency-ready development without requesting a qualification-mode decision.

## 2. Authority and exact contract reading

Read [AGENTS](../../../AGENTS.md), [protocol](../AGENT_PROTOCOL.md), [phase](00_Phase_Plan.md), [master](../00_Master_Implementation_Plan.md) and each task's exact contracts. Product behavior, storage/wire rules, transaction safety, accessibility implementation and runtime recovery remain required.

## 5. Task index and intended execution order

| Task | Implementation outcome | Status / kind | P14 qualification owner |
| --- | --- | --- | --- |
| [P00-S02-T001](#p00-s02-t001) | Qualify the actual S01 contract-review prerequisite and audit boundary | DONE | [P14-S01-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S01_P00_Qualification.md#p14-s01-t008) |
| [P00-S02-T002](#p00-s02-t002) | Reconcile persisted types, identities, constraints and exact representations | DONE | [P14-S01-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S01_P00_Qualification.md#p14-s01-t009) |
| [P00-S02-T003](#p00-s02-t003) | Reconcile domain lifecycle, snapshots and inventory invariants | DONE | [P14-S01-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S01_P00_Qualification.md#p14-s01-t010) |
| [P00-S02-T004](#p00-s02-t004) | Reconcile exact API, access, projection and client interaction contracts | DONE | [P14-S01-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S01_P00_Qualification.md#p14-s01-t011) |
| [P00-S02-T005](#p00-s02-t005) | Reconcile every mutation, accepted action, conflict and uncertain-outcome rule | DONE | [P14-S01-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S01_P00_Qualification.md#p14-s01-t012) |
| [P00-S02-T006](#p00-s02-t006) | Reconcile exact seed/test/report oracles and correct the known D23 illustration | DONE | [P14-S01-T013](../Phase_14_Verification_Testing_and_Reconciliation/P14-S01_P00_Qualification.md#p14-s01-t013) |
| [P00-S02-T007](#p00-s02-t007) | Reconcile environment, operator, security and recovery contract handoffs | DONE | [P14-S01-T014](../Phase_14_Verification_Testing_and_Reconciliation/P14-S01_P00_Qualification.md#p14-s01-t014) |
| [P00-S02-T008](#p00-s02-t008) | Verify the integrated contract baseline and scoped P01/phase handoff | DONE | [P14-S01-T015](../Phase_14_Verification_Testing_and_Reconciliation/P14-S01_P00_Qualification.md#p14-s01-t015) |

## 6. Atomic tasks

### P00-S02-T001

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Qualify the actual S01 contract-review prerequisite and audit boundary**

- [x] P00-S02-T001 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Cursor agent; claimed/completed 2026-12-07 (Asia/Calcutta) |
| Branch/worktree/change context | master; S02 execution after S01 DONE |
| Execution/evidence | Documents/Implementation/Evidence/P00/P00-S02-T001/20261207T053500Z-r01/README.md |
| Blocking condition | None; producers verified |
| Qualification owner | [P14-S01-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S01_P00_Qualification.md#p14-s01-t008) |

#### 1. Objective and scope

Establish that the consumed S01 scope/owner/criterion/decision/control baseline is actually verified and usable, and select the precise S02 contract audit boundary without treating authored tasks as completed producers.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C07 planning contribution; P00-GATE-002/003; P00-EXIT-005/006/012; V33-01/V33-08 scoped content; SG-01; DEC-018; BLK-001/007 | S01 canonical tasks/exits/handoff; P00 phase sections 3/5-6/8-12; protocol sections 4-5/10/14; current source/control inventory | Exact declared contract-reconciliation/independent content scope | P00-S02-T001-AC-001, P00-S02-T001-AC-002, P00-S02-T001-AC-003, P00-S02-T001-AC-004 | Actual domain/API/UI/native/host/restore implementation and full AS/V/REL qualification remain later |
| NFR-018; AS-018-C07; V33-01/V33-08 scoped planning | D37 section 14; protocol sections 9-11/14; Evidence guide | Real planning associations, correction evidence and truthful remaining scope, not a whole-family/runtime pass | P00-S02-T001-AC-001, P00-S02-T001-AC-002, P00-S02-T001-AC-003, P00-S02-T001-AC-004 | Full application/evidence/release reconciliation remains independently required |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P00-S01-T001](P00-S01_Requirements_Scope_and_Open_Decisions.md#p00-s01-t001) | Entry before consuming S01 scope | Actual verified S01 planning outcome/independent assertions/source context; not mere authored definition | NOT RUN; S01 task currently NOT STARTED, evidence NONE RECORDED | Required consumed producer proof missing at authoring; no task assigned BLOCKED | Complete/verify actual S01 scope within authority before dependent execution |
| [P00-S01-T002](P00-S01_Requirements_Scope_and_Open_Decisions.md#p00-s01-t002) | Entry before consuming S01 scope | Actual verified S01 planning outcome/independent assertions/source context; not mere authored definition | NOT RUN; S01 task currently NOT STARTED, evidence NONE RECORDED | Required consumed producer proof missing at authoring; no task assigned BLOCKED | Complete/verify actual S01 scope within authority before dependent execution |
| [P00-S01-T003](P00-S01_Requirements_Scope_and_Open_Decisions.md#p00-s01-t003) | Entry before consuming S01 scope | Actual verified S01 planning outcome/independent assertions/source context; not mere authored definition | NOT RUN; S01 task currently NOT STARTED, evidence NONE RECORDED | Required consumed producer proof missing at authoring; no task assigned BLOCKED | Complete/verify actual S01 scope within authority before dependent execution |
| [P00-S01-T004](P00-S01_Requirements_Scope_and_Open_Decisions.md#p00-s01-t004) | Entry before consuming S01 scope | Actual verified S01 planning outcome/independent assertions/source context; not mere authored definition | NOT RUN; S01 task currently NOT STARTED, evidence NONE RECORDED | Required consumed producer proof missing at authoring; no task assigned BLOCKED | Complete/verify actual S01 scope within authority before dependent execution |
| [P00-S01-T005](P00-S01_Requirements_Scope_and_Open_Decisions.md#p00-s01-t005) | Entry before consuming S01 scope | Actual verified S01 planning outcome/independent assertions/source context; not mere authored definition | NOT RUN; S01 task currently NOT STARTED, evidence NONE RECORDED | Required consumed producer proof missing at authoring; no task assigned BLOCKED | Complete/verify actual S01 scope within authority before dependent execution |
| [P00-S01-T006](P00-S01_Requirements_Scope_and_Open_Decisions.md#p00-s01-t006) | Entry before consuming S01 scope | Actual verified S01 planning outcome/independent assertions/source context; not mere authored definition | NOT RUN; S01 task currently NOT STARTED, evidence NONE RECORDED | Required consumed producer proof missing at authoring; no task assigned BLOCKED | Complete/verify actual S01 scope within authority before dependent execution |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| P00-S01_Requirements_Scope_and_Open_Decisions.md; 00_Phase_Plan.md | Both exist; S01's six tasks are NOT STARTED at this authoring | Read actual producer assertions/evidence, source change impact and claimed scope; update phase consumed-scope context only during authorized execution | No automatic S01 completion or index-based readiness |
| This sprint; Documents/37_Requirements_Traceability_Matrix.md | This file defines planned S02 tasks; D37 actual cross-file bindings absent | Record actual selected source/capability boundary and supporting planning associations | Relevant data/wire/consistency owners remain authoritative |
| PROGRESS.md; HANDOFF.md; affected DEC/BLK; authorized task evidence | Existing controls; no evidence artifact yet | Record actual prerequisite verdict/context, unmet producer and next action within execution scope | No fake Git revision, target, proof or source correction |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect current instructions/user scope, repository/branch/worktree/status/HEAD, current files and no conflicting active writer. Preserve unrelated untracked changes and historical availability snapshots.
2. Read the actual S01 task blocks T001-T006, their required assertions/checks/evidence and sprint exits. Verify the consumed producer capabilities/source context, not a filename or a checkbox alone.
3. If a required S01 output is missing, stale or unverified, identify the exact producer/criterion/context in existing records and keep dependent S02 reconciliation unstarted. A passing diagnostic that says not ready does not complete this task's required usable-baseline outcome.
4. Inventory current D12-D36 contract owners and identify the exact source sections relevant to data, states, API, transactions, fixtures and operator/host/recovery. Use S01's scope/AS/V routes, preserve original IDs and inherited DEF boundaries.
5. Record the audit/hand-off scope, current known C32-01 and unqualified input/target facts; no application build/DB/browser/provider capability is required to inspect documents.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P00-S02-T001-AC-001 | Actual S01 source/evidence exists | Every consumed S01 outcome is supported by actual valid scoped proof, or its exact missing producer is retained without claiming readiness; task DONE still requires the usable baseline | S01 dependency/P00-GATE-002 | P00-S02-T001-VERIFY-001 |
| P00-S02-T001-AC-002 | Current repository/instructions/control context is inspected | Real source/branch/status/no-HEAD facts and audit boundaries are recorded without modifying unrelated files or treating old zero-task snapshots as current task availability | Protocol readiness / NFR-018 planning | P00-S02-T001-VERIFY-002 |
| P00-S02-T001-AC-003 | D12-D36 owners and known issues are inventoried | Every contract audit category has an exact owner and consuming task; current C32-01/private/target facts remain truthful, not guessed or globally resolved | P00-EXIT-009/011 route | P00-S02-T001-VERIFY-003 |
| P00-S02-T001-AC-004 | Actual downstream work is about to begin | No S02 task starts from authored-but-unexecuted S01, a negative readiness diagnostic, invented external task or unqualified runtime fact | SG-01 / AS-018-C07 contribution | P00-S02-T001-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S01-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S01_P00_Qualification.md#p14-s01-t008). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P00-S02-T002

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Reconcile persisted types, identities, constraints and exact representations**

- [x] P00-S02-T002 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Cursor agent; claimed/completed 2026-12-07 (Asia/Calcutta) |
| Branch/worktree/change context | master; S02 execution after S01 DONE |
| Execution/evidence | Documents/Implementation/Evidence/P00/P00-S02-T002/20261207T053500Z-r01/README.md |
| Blocking condition | None; producers verified |
| Qualification owner | [P14-S01-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S01_P00_Qualification.md#p14-s01-t009) |

#### 1. Objective and scope

Verify and reconcile the exact persisted model/primitive/control/index contract against domain and wire representations, leaving one implementable D29 source of storage truth for foundation work.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-003..BR-006/BR-018/BR-020/BR-023; NFR-004/009/011/018; Q-004/Q-006/Q-008; AS-009/AS-015 supporting contract branches; P00-EXIT-009 | D05; D12-D25 relevant fields; D29 sections 1-18; D30 sections 2/4/6; D31 primitive/control/source requirements | Exact declared contract-reconciliation/independent content scope | P00-S02-T002-AC-001, P00-S02-T002-AC-002, P00-S02-T002-AC-003, P00-S02-T002-AC-004 | Actual domain/API/UI/native/host/restore implementation and full AS/V/REL qualification remain later |
| NFR-018; AS-018-C07; V33-01/V33-08 scoped planning | D37 section 14; protocol sections 9-11/14; Evidence guide | Real planning associations, correction evidence and truthful remaining scope, not a whole-family/runtime pass | P00-S02-T002-AC-001, P00-S02-T002-AC-002, P00-S02-T002-AC-003, P00-S02-T002-AC-004 | Full application/evidence/release reconciliation remains independently required |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P00-S02-T001 | Entry before this dependent task | Actual usable scoped producer outcome: Establish that the consumed S01 scope/owner/criterion/decision/control baseline is actually verified and usable, and select the precise S02 contract audit boundary without treating authored tasks as completed producers. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Documents/29_Data_Model_Spec.md; Documents/05_Database_Design.md | Existing storage source and architectural explanation | Read all exact model/field/type/nullability/enum/normalization/bounds/reference/index/adapter definitions; fix only actual owning-contract inconsistency within scope | No new schema implementation, migration or copied competing data model |
| Documents/12_Authentication_Workspace_and_Profile_Spec.md; Documents/14_Product_Catalog_Spec.md; Documents/17_Inventory_Balances_Movements_and_Audit_Spec.md; Documents/30_API_Contract_Spec.md; Documents/31_Inventory_Transactions_Concurrency_and_Idempotency.md | Existing primitive/projection/money/currency/identity consumers | Compare exact representation/control/identity promises and reconcile only affected owning sections when needed | T003 states and T004 wire audit consume consistent primitives |
| This sprint; D37; affected DEC/BLK/phase/PROGRESS/HANDOFF; actual evidence | Existing records; no execution proof | Bind actual contract comparisons/source changes and unresolved consuming scope | No runtime validator/index/BSON acceptance credited |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume T001's actual verified audit baseline. Inventory every D29 canonical collection/schema family and owner, including adapter-owned sessions and accepted operations/opening source; no extra balance/counter/membership/payment collection is invented.
2. Compare exact persisted field names/BSON types/required-null-array rules, ObjectId/embedded identity, dates/day/timezone normalization, whole-unit/money/revision bounds and Long/BigInt conversions with D05/domain/D30/D31.
3. Verify balance identity/durable zero/first-use provenance, active reservation/source/contribution/leg identities, public versus internal revisions and eligibility controls, immutable snapshots/history and seed provenance uniqueness.
4. Review every exact unique/read/partial index and enforcement layer, human reference construction, adapter session expiry and absence of business/accepted-operation TTL. Distinguish local validators from cross-record service invariants.
5. Resolve a discovered storage/representation contradiction in its actual owning source/affected consumers within authority, record rationale/change context in DEC/BLK and D37, or keep the precise consumed scope blocked. Healthy source sections remain unchanged.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P00-S02-T002-AC-001 | All D29 model/primitive inventory is independently compared | Each field/type/null/array/identity/normalization/bound has one owner and compatible domain/wire usage; no phantom collection or duplicate schema is introduced | D29 sections 1-6/16-17 | P00-S02-T002-VERIFY-001 |
| P00-S02-T002-AC-002 | Money/quantity/revision inputs and outputs are traced | Canonical input strings, checked output quantities/money and revision strings, BSON Long/native bigint and supported ranges remain exact with no float/wrap/clip loophole | BR-003..006; D29/D30/D31 | P00-S02-T002-VERIFY-002 |
| P00-S02-T002-AC-003 | Identity/control/history/index/TTL source promises are compared | Workspace/bin/source/line/contribution identities, durable zero, snapshots/control increments and exact index/retention rules agree with consumers | D29 sections 4/7-15; AS-009/015 contract contribution | P00-S02-T002-VERIFY-003 |
| P00-S02-T002-AC-004 | Actual reconciliation verdict is recorded | Every contradiction affecting claimed foundation scope is settled in owning sources with actual context or explicitly blocks that scope; no runtime database/schema PASS inferred | P00-EXIT-004/009; D37 planning association | P00-S02-T002-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S01-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S01_P00_Qualification.md#p14-s01-t009). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P00-S02-T003

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Reconcile domain lifecycle, snapshots and inventory invariants**

- [x] P00-S02-T003 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Cursor agent; claimed/completed 2026-12-07 (Asia/Calcutta) |
| Branch/worktree/change context | master; S02 execution after S01 DONE |
| Execution/evidence | Documents/Implementation/Evidence/P00/P00-S02-T003/20261207T053500Z-r01/README.md |
| Blocking condition | None; producers verified |
| Qualification owner | [P14-S01-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S01_P00_Qualification.md#p14-s01-t010) |

#### 1. Objective and scope

Establish a coherent domain-state/source/effect contract across masters, purchase, sales, fulfillment, transfer and count behavior without inventing enums, partial workflows or another stock truth.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-001/002/BR-005..BR-020/BR-026/027; FR-PUR-001..006; FR-SAL-001..004; FR-FUL-001..004; FR-TRF-001..004; FR-CNT-001..004; AS-001..AS-009/AS-011/012/015 contract routes; P00-EXIT-009 | D12/D14-D25 domain authority; D17 physical/commitment/transit; D29 sections 5-13; D30 sections 7-12; D31 sections 8-14 | Exact declared contract-reconciliation/independent content scope | P00-S02-T003-AC-001, P00-S02-T003-AC-002, P00-S02-T003-AC-003, P00-S02-T003-AC-004 | Actual domain/API/UI/native/host/restore implementation and full AS/V/REL qualification remain later |
| NFR-018; AS-018-C07; V33-01/V33-08 scoped planning | D37 section 14; protocol sections 9-11/14; Evidence guide | Real planning associations, correction evidence and truthful remaining scope, not a whole-family/runtime pass | P00-S02-T003-AC-001, P00-S02-T003-AC-002, P00-S02-T003-AC-003, P00-S02-T003-AC-004 | Full application/evidence/release reconciliation remains independently required |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P00-S02-T002 | Entry before this dependent task | Actual usable scoped producer outcome: Verify and reconcile the exact persisted model/primitive/control/index contract against domain and wire representations, leaving one implementable D29 source of storage truth for foundation work. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Documents/14_Product_Catalog_Spec.md; Documents/15_Suppliers_and_Customers_Spec.md; Documents/16_Warehouses_and_Bins_Spec.md; Documents/17_Inventory_Balances_Movements_and_Audit_Spec.md | Existing master/archive/stock/history behavior | Compare and reconcile actual state/use/snapshot/physical-versus-commitment contradictions in owning sections only | Later archive/admission writers must participate; no API/UI code now |
| Documents/18_Purchase_Orders_and_Partial_Receiving_Spec.md; Documents/19_Sales_Orders_and_Reservations_Spec.md; Documents/20_Picking_and_Shipment_Confirmation_Spec.md; Documents/21_Inter_Warehouse_Transfers_Spec.md; Documents/22_Stock_Counts_and_Adjustments_Spec.md; Documents/24_Subscription_Plans_and_Simulated_Billing_Spec.md | Existing exact domain lifecycles | Reconcile full transition/precondition/source/effect/history and terminal/cancel/closure/plan predicates | Do not add partial sales/transfer receipt, shipped returns or unspecified reversal |
| Documents/29_Data_Model_Spec.md; Documents/30_API_Contract_Spec.md; Documents/31_Inventory_Transactions_Concurrency_and_Idempotency.md; D37/control/evidence owners | Existing persisted/wire/consistency consumers | Align only actual affected enum/reference/progress/snapshot/effect promises and planning associations | Exact runtime state-transition/race/conservation assertions remain unrun |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume T002's exact data contract. Enumerate each actual domain state and transition from its owner with source/precondition/actor/plan/archive/reference/snapshot/terminal rules; compare D29/D30/D31 without introducing another enum.
2. Check stock distinctions H/R/A, expected purchases, unavailable transit, durable zero, immutable physical contribution versus sales events, opening provenance and preserved historical parties/addresses/costs/prices.
3. Review complete purchasing Draft/issue/eligible cancellation, partial/final receiving placements/bounds and full remainder closure. Eligible Issued/Partially Received sources have no partial closed remainder; keep ordered/received/closed history.
4. Review deterministic full single-warehouse allocation/preview, all-or-nothing shortages, matching reservations, no-deduction pick, exact own-commitment full shipment and both pre-shipment cancellation/return branches; no deferred returns/partial/split fallback.
5. Review full available-stock transfer dispatch/transit/full destination receipt/Draft-only cancel; count scope/generation/snapshot/review/recount/floor/reason/nonzero versus genuine zero completion; master use/archive and currency/plan/downgrade predicates.
6. Reconcile actual behavior/storage/wire/source-effect contradictions within owning sources and record exact impact. Route C32-01's report illustration to T006 instead of relaxing the receivable lifecycle.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P00-S02-T003-AC-001 | Actual domain state inventories and transition matrices are compared | Each legal/illegal/terminal/cancel/closure transition has compatible owner/state/source/effect/history and no invented enum/workflow | Domain owners with D29/D30/D31 | P00-S02-T003-VERIFY-001 |
| P00-S02-T003-AC-002 | Physical, committed, expected/transit and historical facts are traced | No reservation/pick/release/issue/closure/zero-count pseudo-movement or availability inflation; snapshots and source/line identities preserved | BR-001/002/006/018/019; AS-001/009 contribution | P00-S02-T003-VERIFY-002 |
| P00-S02-T003-AC-003 | Purchasing/sales/transfer/count boundaries are compared independently | Partial supplier receipts/full remainder closure, whole-order reserve/ship, full two-leg transfer and stale/floor/zero count rules remain exact with required denial/cancel branches | BR-007..017; AS-002..008 contract routes | P00-S02-T003-VERIFY-003 |
| P00-S02-T003-AC-004 | Archive/currency/plan and source contradictions are reviewed | Participating-writer predicates and full downgrade/archive/history requirements agree, C32-01 is not patched by changing domain rules, and no runtime pass is inferred | BR-005/020/026/027; DEC-005..012/019 | P00-S02-T003-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S01-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S01_P00_Qualification.md#p14-s01-t010). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P00-S02-T004

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Reconcile exact API, access, projection and client interaction contracts**

- [x] P00-S02-T004 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Cursor agent; claimed/completed 2026-12-07 (Asia/Calcutta) |
| Branch/worktree/change context | master; S02 execution after S01 DONE |
| Execution/evidence | Documents/Implementation/Evidence/P00/P00-S02-T004/20261207T053500Z-r01/README.md |
| Blocking condition | None; producers verified |
| Qualification owner | [P14-S01-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S01_P00_Qualification.md#p14-s01-t011) |

#### 1. Objective and scope

Make every D30 endpoint/DTO/query/error/access/recovery projection and its domain/storage/client consumer agree, including fixed demo denial and safe form/query/outcome boundaries.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-ACC-001..004; FR-APP-001..003; NFR-001..004/006..010/014/018; AS-010/013/014/015/017 contract routes; Q-003/Q-006/Q-007/Q-012; P00-EXIT-009 | D06/D07/D08/D12/D13/D23-D28; D29 projections; D30 sections 2-17; D31 current-authorized read/recovery | Exact declared contract-reconciliation/independent content scope | P00-S02-T004-AC-001, P00-S02-T004-AC-002, P00-S02-T004-AC-003, P00-S02-T004-AC-004 | Actual domain/API/UI/native/host/restore implementation and full AS/V/REL qualification remain later |
| NFR-018; AS-018-C07; V33-01/V33-08 scoped planning | D37 section 14; protocol sections 9-11/14; Evidence guide | Real planning associations, correction evidence and truthful remaining scope, not a whole-family/runtime pass | P00-S02-T004-AC-001, P00-S02-T004-AC-002, P00-S02-T004-AC-003, P00-S02-T004-AC-004 | Full application/evidence/release reconciliation remains independently required |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P00-S02-T002 | Entry before this dependent task | Actual usable scoped producer outcome: Verify and reconcile the exact persisted model/primitive/control/index contract against domain and wire representations, leaving one implementable D29 source of storage truth for foundation work. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |
| P00-S02-T003 | Entry before this dependent task | Actual usable scoped producer outcome: Establish a coherent domain-state/source/effect contract across masters, purchase, sales, fulfillment, transfer and count behavior without inventing enums, partial workflows or another stock truth. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Documents/30_API_Contract_Spec.md; Documents/06_API_Design.md | Existing exact wire source and REST conventions | Enumerate exact transport/scalars/envelopes/status/codes/context/DTO/query/action schemas and reconcile actual mismatches | No server routes/controllers/validators/client fetch code generated |
| Documents/07_State_Management_Architecture.md; Documents/12_Authentication_Workspace_and_Profile_Spec.md; Documents/13_Security_Privacy_and_Workspace_Isolation.md; Documents/23_Dashboard_Reports_and_CSV_Export_Spec.md; Documents/24_Subscription_Plans_and_Simulated_Billing_Spec.md; Documents/25_Public_Landing_Page_and_Read_Only_Demo_Spec.md | Existing access/cache/settings/reports/plans/public consumers | Align session/CSRF/current-workspace/fixed-demo rules, query/download/projection and outcome consumers | No private values, public export exception, new auth mode or hidden client authority |
| Documents/26_Design_Tokens.md; Documents/27_Shared_Component_Spec.md; Documents/28_Web_Routes_Screens_and_Form_Behavior.md; D29/D31; D37/control/evidence owners | Existing semantic/component/route/form and storage/consistency sources | Verify concrete screen/form/query/review/dirty/unknown/error contracts consume exact D30 results and safe scope | No visual/browser/native qualification from contract review |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume T002/T003 actual primitive/state baselines. Inventory the entire D30 endpoint/DTO/query/error/demo surface with one exact owner; compare architecture conventions without creating a second endpoint catalog as another truth.
2. Trace body/query/path selection/replace/embedded identities, required null/array values, canonical scalar conversions, date/timezone filters, stable sort/page/observation and bounded response/export/transport rules against D29/domain sources.
3. Verify owner/session/CSRF/credential/current-workspace/linked-resource/archive/entitlement and fixed sample authorization at direct API boundaries; keep contacts nonusers, no signup/portal, no public demo writes or CSV.
4. Compare exact accepted response/lookup/key/conflict/shortage/stale/blocker/error contexts and safe redaction with D31 and D07. No transport timeout implies rollback, and nonkeyed saves gain no invented accepted-operation identity.
5. Trace actual route/form/component/query/access-epoch consumers: validation, baselines/review, dirty navigation, read freshness/invalidation, download feedback and loading/empty/error/accepted/rejected/unknown handling; backend remains authoritative.
6. Reconcile only actual owning wire/consumer-source contradictions with exact change context/DEC/D37 updates, preserving stable approved scope and required native/visual assertions. Do not choose a new status/enum/security value or broad CORS workaround.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P00-S02-T004-AC-001 | All endpoint/DTO/query/action/error source inventories are compared | Exact existing wire behavior and serialization agree with storage/domain/conventions; no duplicate endpoint/schema or fabricated status/code/query default | D30 sections 2-17; D29/D06 | P00-S02-T004-VERIFY-001 |
| P00-S02-T004-AC-002 | Private/public/direct-resource access contracts are traced | Current session/workspace/linked-resource/CSRF/plan/archive gates and fixed sample projections are compatible; demo writes/CSV remain denied | AS-010/014 contract routes; Q-007/Q-012 | P00-S02-T004-VERIFY-002 |
| P00-S02-T004-AC-003 | Client forms/query/download/recovery consumers are compared | Server authority, access lifetimes/cache isolation, review/dirty/error/uncertain states and exact response/error branches agree without fictitious accepted UI | D07/D27/D28/D30/D31; AS-017 | P00-S02-T004-VERIFY-003 |
| P00-S02-T004-AC-004 | Actual wire/consumer source reconciliation is recorded | Relevant contradiction is corrected in owning specs or precisely blocks its consumer; no API/browser/visual/session runtime assertion is credited | NFR-004/008/010/018 planning contribution | P00-S02-T004-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S01-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S01_P00_Qualification.md#p14-s01-t011). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P00-S02-T005

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Reconcile every mutation, accepted action, conflict and uncertain-outcome rule**

- [x] P00-S02-T005 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Cursor agent; claimed/completed 2026-12-07 (Asia/Calcutta) |
| Branch/worktree/change context | master; S02 execution after S01 DONE |
| Execution/evidence | Documents/Implementation/Evidence/P00/P00-S02-T005/20261207T053500Z-r01/README.md |
| Blocking condition | None; producers verified |
| Qualification owner | [P14-S01-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S01_P00_Qualification.md#p14-s01-t012) |

#### 1. Objective and scope

Establish a complete coherent D31 consistency contract across all thirteen accepted actions, nonkeyed writers, first provisioning, genuine conflicts and bounded recovery without implementing an unsafe temporary coordinator.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-001..005/BR-007..023/BR-026/027; NFR-001..005/008/009/018; AS-002/004/005/006/007/008/009/011/012/015 supporting contracts; V31-01..17 procedure routes; P00-EXIT-009/010 | D29 controls/operations; D30 accepted responses/lookups/errors; D31 sections 3-18; D07 mutation/recovery; relevant domain/plan/access writers | Exact declared contract-reconciliation/independent content scope | P00-S02-T005-AC-001, P00-S02-T005-AC-002, P00-S02-T005-AC-003, P00-S02-T005-AC-004 | Actual domain/API/UI/native/host/restore implementation and full AS/V/REL qualification remain later |
| NFR-018; AS-018-C07; V33-01/V33-08 scoped planning | D37 section 14; protocol sections 9-11/14; Evidence guide | Real planning associations, correction evidence and truthful remaining scope, not a whole-family/runtime pass | P00-S02-T005-AC-001, P00-S02-T005-AC-002, P00-S02-T005-AC-003, P00-S02-T005-AC-004 | Full application/evidence/release reconciliation remains independently required |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P00-S02-T003 | Entry before this dependent task | Actual usable scoped producer outcome: Establish a coherent domain-state/source/effect contract across masters, purchase, sales, fulfillment, transfer and count behavior without inventing enums, partial workflows or another stock truth. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |
| P00-S02-T004 | Entry before this dependent task | Actual usable scoped producer outcome: Make every D30 endpoint/DTO/query/error/access/recovery projection and its domain/storage/client consumer agree, including fixed demo denial and safe form/query/outcome boundaries. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Documents/31_Inventory_Transactions_Concurrency_and_Idempotency.md | Existing owning atomicity/conflict/key/retry/recovery source | Compare complete action/nonkeyed/control/transaction/body/commit/read/cleanup/uncertainty semantics and fix only actual owning conflicts | No runner, stock patch, pending claim/TTL, nested retry or runtime DB access |
| Documents/29_Data_Model_Spec.md; Documents/30_API_Contract_Spec.md; Documents/07_State_Management_Architecture.md | Existing persisted accepted identities/controls, exact wire and client lifetimes | Reconcile canonical intent/result/lookup/source-identity and accepted/rejected/unknown/nonkeyed behavior across all boundaries | Original private payload/key/digest never appears in planning/evidence |
| D12-D25 exact domain owners via source key; D34/D35/D36; D37/control/evidence owners | Existing producer/consumer/fault/operator contracts | Verify every writer participates and future proof/guard/rollback/restore uses the same accepted history contract | No passing helper/component promise for unimplemented consumers |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume T003/T004 actual state/wire baselines and verify all thirteen exact accepted action values in section 3.1 against D31, including nonphysical issue/cancel/close/pick actions and zero-count acceptance.
2. Separately inventory every existing-workspace nonkeyed master/Draft/settings/archive/plan/count/operator writer, protected user/workspace ordering and separate coherent first owner provisioning. No writer escapes because it is not a physical stock posting.
3. Trace each action's mutable predicates, canonical full-scope conflict/control increments/order, source/balance/reservation/movement/required-audit/accepted-result atomic unit and conditional numeric/revision bounds; inspect first-row/opening/count/currency/archive/plan/access races.
4. Compare exact workspace/action/key identity, canonical version/payload/frozen intent, source uniqueness and retained accepted result read/replay rules with D29/D30/D07. No accepted-operation TTL or pretransaction pending/failed lease is invented.
5. Verify same-session sequential transaction work and finite body/commit/selection/cleanup bounds, classified known abort versus possible commit, current-authorized lookup/exact frozen replay, browser marker/access lifetimes and nonkeyed canonical-state reconciliation.
6. Cross-check real independent overlap/both-order/fault/ambiguity proof requirements and early producer timing: P02 controls before consumers; safe runner before first P04-S01 opening; P04-S02 expands same implementation; no retroactive safety.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P00-S02-T005-AC-001 | Accepted-action and nonkeyed mutation inventories are independently compared | All thirteen action values and every affected nonkeyed/current-owner/first-provisioning boundary have one compatible atomic/control/source/effect contract | D31 sections 3-14; section 3.1 | P00-S02-T005-VERIFY-001 |
| P00-S02-T005-AC-002 | Mutable predicate/conflict/atomic units are traced | Whole-source status/balance/reservation/movement/required audit/result and genuine conflict writes agree, with checked bounds and no unsafe temporary opening/direct patch | BR-021/022/023 and exact D31 owners | P00-S02-T005-VERIFY-002 |
| P00-S02-T005-AC-003 | Key/body/commit/read/replay/client/restore semantics are compared | Exact canonical identity/retained accepted evidence/current-authorized lookup/frozen retry and bounded sequential coordinator agree; unknown intent is never guessed rolled back or reconstructed | AS-005 contract route; D07/D29/D30/D31/D36 | P00-S02-T005-VERIFY-003 |
| P00-S02-T005-AC-004 | Proof methods/early producer and correction context are reviewed | Every required real race/fault/rollback/unknown branch and consumer remains owned, with actual source reconciliation or precise block; no runtime or global V31 PASS inferred | V31 routes; P00-EXIT-009/010 | P00-S02-T005-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S01-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S01_P00_Qualification.md#p14-s01-t012). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P00-S02-T006

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Reconcile exact seed/test/report oracles and correct the known D23 illustration**

- [x] P00-S02-T006 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Cursor agent; claimed/completed 2026-12-07 (Asia/Calcutta) |
| Branch/worktree/change context | master; S02 execution after S01 DONE |
| Execution/evidence | Documents/Implementation/Evidence/P00/P00-S02-T006/20261207T053500Z-r01/README.md |
| Blocking condition | None; producers verified |
| Qualification owner | [P14-S01-T013](../Phase_14_Verification_Testing_and_Reconciliation/P14-S01_P00_Qualification.md#p14-s01-t013) |

#### 1. Objective and scope

Make the selected fixture/seed/report/verification contracts legally reproducible and independent, including the specific owning D23 C32-01 correction during authorized task execution while preserving unrun actual report/seed/client/host checks.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-002; FR-DSH-001/002; FR-REP-001..003; FR-SED-001/002; NFR-010/012/015/017/018; AS-013/016/017/018 contract routes; C32-01/G37-03/SG-05/DEC-019/BLK-002; P00-EXIT-009/011 | D23 sections 3-12; D29 receivable progress; D32 sections 3-17, especially 16.1; D34 sections 4-17/F34-09; D10/D37; D35/D36 actual proof boundaries | Exact declared contract-reconciliation/independent content scope | P00-S02-T006-AC-001, P00-S02-T006-AC-002, P00-S02-T006-AC-003, P00-S02-T006-AC-004 | Actual domain/API/UI/native/host/restore implementation and full AS/V/REL qualification remain later |
| NFR-018; AS-018-C07; V33-01/V33-08 scoped planning | D37 section 14; protocol sections 9-11/14; Evidence guide | Real planning associations, correction evidence and truthful remaining scope, not a whole-family/runtime pass | P00-S02-T006-AC-001, P00-S02-T006-AC-002, P00-S02-T006-AC-003, P00-S02-T006-AC-004 | Full application/evidence/release reconciliation remains independently required |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P00-S02-T003 | Entry before this dependent task | Actual usable scoped producer outcome: Establish a coherent domain-state/source/effect contract across masters, purchase, sales, fulfillment, transfer and count behavior without inventing enums, partial workflows or another stock truth. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |
| P00-S02-T004 | Entry before this dependent task | Actual usable scoped producer outcome: Make every D30 endpoint/DTO/query/error/access/recovery projection and its domain/storage/client consumer agree, including fixed demo denial and safe form/query/outcome boundaries. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |
| P00-S02-T005 | Entry before this dependent task | Actual usable scoped producer outcome: Establish a complete coherent D31 consistency contract across all thirteen accepted actions, nonkeyed writers, first provisioning, genuine conflicts and bounded recovery without implementing an unsafe temporary coordinator. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Documents/23_Dashboard_Reports_and_CSV_Export_Spec.md | Known illegal example currently present in section 12 | When task execution is authorized, correct BOTH eligible PO inputs to 10/3/0 plus 2/0/0, preserving incoming9/two receivable PO IDs and zero-excluded examples; no metric-policy change | This file request does not make that correction; no partial-close feature |
| Documents/32_Seed_Data_and_Demo_Dataset_Spec.md; Documents/34_Testing_Strategy_and_Test_Data.md; Documents/10_User_Journeys_and_Acceptance_Criteria.md | Existing exact manifests/fixtures/oracles/check layers | Compare legal baseline/history/reproducible descriptors/rerun/independent oracles/branches/budgets; change only actual owning inconsistency | No synthetic fixture/seed/test implementation or runtime data write |
| Documents/29_Data_Model_Spec.md; Documents/30_API_Contract_Spec.md; Documents/31_Inventory_Transactions_Concurrency_and_Idempotency.md; Documents/25_Public_Landing_Page_and_Read_Only_Demo_Spec.md | Existing state/wire/stock/public consumers | Keep exact receivable/report/export/publication/capture and accepted-source semantics aligned | Do not repair runtime data or claim rendered/host/seed evidence |
| DECISIONS_LOG.md; BLOCKERS_AND_OPEN_QUESTIONS.md; D37; this sprint/phase/PROGRESS/HANDOFF; actual evidence | Existing correction and qualification records | Record actual source correction/context and bounded remaining conditions without prematurely closing full issue/report acceptance | DEC source reconciliation may be proven while any required future P10 task/runtime association stays UNBOUND/open |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume T003-T005 verified source rules. Compare exact D32 public manifest/IDs/descriptors/operation registry/history and legal F34/W34 fixture construction with D29/D30/D31 domain and arithmetic constraints.
2. Verify idempotent fresh/rerun/prefix/frozen-intent/edit-drift/version/guarded reset/private separation and unpublished verify-before-public/capture requirements; seed state must use normal auditable services, not direct stock/plan patches.
3. Compare report low-stock/SKU-pair-document/incoming/transit/date-DST/observation/sort/page/CSV matching-row/byte/safe-text oracles with D23/D30/D32/D34. Keep local serialization versus actual edge bytes and browser download proof separate.
4. During authorized execution, correct D23's eligible example from 10/3/closed2 plus ordered4 to ordered10/received3/closed0 open7 plus ordered2/received0/closed0 open2. Preserve incoming9, two separate eligible PO IDs, genuine receipt/history and Draft100/Closed8/3/5 zero contribution. Do not change formulas, low-stock inputs or lifecycle to preserve an illegal source.
5. Inspect all directly dependent example wording/expected counts for coherence. Update DEC-019 source reconciliation with actual diff/evidence only after owning D23 agrees; retain any BLK-002/G37-03 remaining P10 task/assertion/runtime condition rather than claiming a nonexistent report task is bound.
6. Verify D34 target/cleanup ownership, independent fixtures, real overlap/fault/rollback/native/browser/AT/workload/edge/restore methods and safe evidence format. Selected profiles/budgets are not measured capacity; unmet native/host/config facts remain unqualified.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P00-S02-T006-AC-001 | Exact D32/D34 fixture and verification source contracts are compared | Public sample/run-owned fixtures remain legal/auditable/idempotent/preservation-safe with independent expected state and required layers, without implementing or seeding them | AS-016 and D32/D34 contract scope | P00-S02-T006-VERIFY-001 |
| P00-S02-T006-AC-002 | Authorized D23 source correction is performed and inspected | Both eligible PO inputs are corrected to legal open7+open2=9 with two receivable IDs; Draft100/Closed8/3/5 contribute zero, no partial-close or formula change, and actual source context proves correction | AS-013-C01 supporting correction; DEC-019/BLK-002 | P00-S02-T006-VERIFY-002 |
| P00-S02-T006-AC-003 | Report/CSV/browser/workload/publication/restore proof boundaries are traced | Exact filters/observations/matching bytes/limits/capture ordering and real required layers remain owned; no mock/local/page/dump substitute or measured guarantee inferred | D23/D30/D32/D34/D35/D36 | P00-S02-T006-VERIFY-003 |
| P00-S02-T006-AC-004 | Correction and remaining issue/coverage states are reconciled | Only actually proven source reconciliation is claimed; future P10 atomic/test/runtime fields remain unbound/unrun/open where required, and incomplete report-only scope is not mislabeled DONE or a global foundation halt | P00-EXIT-011; D37/DEC/BLK scope | P00-S02-T006-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S01-T013](../Phase_14_Verification_Testing_and_Reconciliation/P14-S01_P00_Qualification.md#p14-s01-t013). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P00-S02-T007

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Reconcile environment, operator, security and recovery contract handoffs**

- [x] P00-S02-T007 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Cursor agent; claimed/completed 2026-12-07 (Asia/Calcutta) |
| Branch/worktree/change context | master; S02 execution after S01 DONE |
| Execution/evidence | Documents/Implementation/Evidence/P00/P00-S02-T007/20261207T053500Z-r01/README.md |
| Blocking condition | None; producers verified |
| Qualification owner | [P14-S01-T014](../Phase_14_Verification_Testing_and_Reconciliation/P14-S01_P00_Qualification.md#p14-s01-t014) |

#### 1. Objective and scope

Make selected build/environment/operator/host/observability/recovery interfaces compatible with exact data/API/consistency contracts and staged consumer readiness, without provisioning targets, choosing paid services or claiming qualification.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-001/002/005/011..018; AS-014/015/016/AS-018-C01..C06 contract routes; Q-004/Q-010..012; V35-01..18/V36-01..16 future proof; SG-02/03/06/07/08; DEC-002/003/004/013/016/017 | D03/D04/D12/D13; D29/D30/D31; D32 operator/publication; D34 test/measurement; D35 sections 2-15; D36 sections 2-15; master/schedule staged gates | Exact declared contract-reconciliation/independent content scope | P00-S02-T007-AC-001, P00-S02-T007-AC-002, P00-S02-T007-AC-003, P00-S02-T007-AC-004 | Actual domain/API/UI/native/host/restore implementation and full AS/V/REL qualification remain later |
| NFR-018; AS-018-C07; V33-01/V33-08 scoped planning | D37 section 14; protocol sections 9-11/14; Evidence guide | Real planning associations, correction evidence and truthful remaining scope, not a whole-family/runtime pass | P00-S02-T007-AC-001, P00-S02-T007-AC-002, P00-S02-T007-AC-003, P00-S02-T007-AC-004 | Full application/evidence/release reconciliation remains independently required |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P00-S02-T002 | Entry before this dependent task | Actual usable scoped producer outcome: Verify and reconcile the exact persisted model/primitive/control/index contract against domain and wire representations, leaving one implementable D29 source of storage truth for foundation work. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |
| P00-S02-T004 | Entry before this dependent task | Actual usable scoped producer outcome: Make every D30 endpoint/DTO/query/error/access/recovery projection and its domain/storage/client consumer agree, including fixed demo denial and safe form/query/outcome boundaries. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |
| P00-S02-T005 | Entry before this dependent task | Actual usable scoped producer outcome: Establish a complete coherent D31 consistency contract across all thirteen accepted actions, nonkeyed writers, first provisioning, genuine conflicts and bounded recovery without implementing an unsafe temporary coordinator. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Documents/35_Deployment_and_Environment_Standards.md; Documents/36_Monitoring_Backup_and_Recovery.md | Existing reference/config/operator/tool/procedure sources; actual targets/tools/custody unqualified | Reconcile exact interface/startup/maintenance/security/backup/restore/accepted-tail contracts and actual missing-fact classification | No environment file, cloud resource, credential, backup, restore, incident message or job created |
| Documents/03_Tech_Stack.md; Documents/04_Project_Structure.md; Documents/12_Authentication_Workspace_and_Profile_Spec.md; Documents/13_Security_Privacy_and_Workspace_Isolation.md | Existing selected graph/layout/provision/session source | Trace compile/import/native/fail-closed config/private-owner/session/proxy/security/operator ownership | No automatic dependency refresh, new provider/tier or real private inputs selected |
| D29/D30/D31/D32/D34; master/schedule; DEC/BLK/D37/phase/PROGRESS/HANDOFF; actual evidence | Existing data/wire/consistency/test/ordering and record sources | Preserve one-open-instance/uncertainty/target safety and staged readiness versus earned proof; record scoped reconciliation | T007 does not depend on report-only T006 output, but a foundation consumer still needs every relevant verified test/fixture clause |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume T002/T004/T005 actual data/wire/consistency baselines. Trace selected D03/D04 build/package/runtime/import/explicit setup interfaces into D35 without choosing new versions or claiming install/native success.
2. Compare finite environment/secret/target/proxy/HTTPS/session/cookie/rate/transport/pool/health/static/CSV constraints with D12/D13/D29/D30/D31. Actual accounts/origins/regions/currencies/keys/cost/quotas are facts to establish securely at their stage, not default guesses.
3. Verify explicit idempotent schema setup, owner provisioning/recovery and sample plan/apply/verify/reset/publication interfaces remain separate from import/install/startup/request side effects, preserve existing private credentials/records and use correct ownership/authorizations.
4. Review one-open-instance maintenance/drain/compatible rollback/incompatible-schema refusal and restart/lost-response behavior. Process-local permits/limits do not authorize overlapping admitting instances or fake rollback.
5. Trace D36 safe logs/health/attended cadence/retention, supported native target/file/tool guards, quiesced consistent capture, protected two-copy/key custody, clean restore/raw metadata/I36 reconciliation, session/security preparation, accepted physical-tail and timed promotion requirements.
6. Classify SG-07/08 readiness before each procedure versus actual earned host/restore/security/tail results before acceptance. Successful restore is not a prerequisite to starting its own rehearsal; selected 24h RPO/4h RTO are objectives, not measured guarantees or lost-tail permission.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P00-S02-T007-AC-001 | Build/config/access/transport/operator source interfaces are compared | Selected source graph, finite validation/protected inputs and exact explicit setup/provision/seed/recovery contracts agree without startup side effects or guessed target/private values | D03/D04/D12/D13/D35/D29-D32 | P00-S02-T007-VERIFY-001 |
| P00-S02-T007-AC-002 | Maintenance/rollback/host admission/recovery contracts are traced | One open admitting instance, bounded transport/cleanup and truthful uncertain intent survive the documented rollout; no permissive paid/provider/security workaround | D31/D35; DEC-016 | P00-S02-T007-VERIFY-002 |
| P00-S02-T007-AC-003 | D36 capture/custody/restore/security/tail/time/retention requirements are compared | Supported guarded tools/two copies/clean restore/I36/security/accepted-tail and full timing are coherent with data/accepted history; dump/old-prefix/health does not qualify reopening | DEC-017; D35/D36; AS-018 contract contribution | P00-S02-T007-VERIFY-003 |
| P00-S02-T007-AC-004 | Staged readiness and actual source verdict are recorded | Missing input/target facts remain precise/unqualified, earned success is not its own procedure entry condition, and no host/native/backup/restore/runtime PASS is claimed | SG-07/08; BLK-003..006 | P00-S02-T007-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S01-T014](../Phase_14_Verification_Testing_and_Reconciliation/P14-S01_P00_Qualification.md#p14-s01-t014). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P00-S02-T008

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Verify the integrated contract baseline and scoped P01/phase handoff**

- [x] P00-S02-T008 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Cursor agent; claimed/completed 2026-12-07 (Asia/Calcutta) |
| Branch/worktree/change context | master; S02 execution after S01 DONE |
| Execution/evidence | Documents/Implementation/Evidence/P00/P00-S02-T008/20261207T053500Z-r01/README.md |
| Blocking condition | None; producers verified |
| Qualification owner | [P14-S01-T015](../Phase_14_Verification_Testing_and_Reconciliation/P14-S01_P00_Qualification.md#p14-s01-t015) |

#### 1. Objective and scope

Independently reconcile earned S02 source/contract/fixture/operator outcomes, actual evidence and P00 records, distinguishing full sprint/phase completion from a narrower verified foundation handoff.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018/AS-018-C07 planning contribution; V33-01/V33-08 scoped evidence; P00-EXIT-001..012; P00-S02-EXIT-001..010; REL-001/031/032 later release scope; protocol completion | Actual S01/S02 task evidence/changes; parent P00 phase; D37 section 14; DEC/BLK/progress/handoff/Evidence/REL owners; master/schedule consumed-scope rule | Exact declared contract-reconciliation/independent content scope | P00-S02-T008-AC-001, P00-S02-T008-AC-002, P00-S02-T008-AC-003, P00-S02-T008-AC-004 | Actual domain/API/UI/native/host/restore implementation and full AS/V/REL qualification remain later |
| NFR-018; AS-018-C07; V33-01/V33-08 scoped planning | D37 section 14; protocol sections 9-11/14; Evidence guide | Real planning associations, correction evidence and truthful remaining scope, not a whole-family/runtime pass | P00-S02-T008-AC-001, P00-S02-T008-AC-002, P00-S02-T008-AC-003, P00-S02-T008-AC-004 | Full application/evidence/release reconciliation remains independently required |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P00-S02-T001 | Entry before this dependent task | Actual usable scoped producer outcome: Establish that the consumed S01 scope/owner/criterion/decision/control baseline is actually verified and usable, and select the precise S02 contract audit boundary without treating authored tasks as completed producers. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |
| P00-S02-T002 | Entry before this dependent task | Actual usable scoped producer outcome: Verify and reconcile the exact persisted model/primitive/control/index contract against domain and wire representations, leaving one implementable D29 source of storage truth for foundation work. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |
| P00-S02-T003 | Entry before this dependent task | Actual usable scoped producer outcome: Establish a coherent domain-state/source/effect contract across masters, purchase, sales, fulfillment, transfer and count behavior without inventing enums, partial workflows or another stock truth. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |
| P00-S02-T004 | Entry before this dependent task | Actual usable scoped producer outcome: Make every D30 endpoint/DTO/query/error/access/recovery projection and its domain/storage/client consumer agree, including fixed demo denial and safe form/query/outcome boundaries. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |
| P00-S02-T005 | Entry before this dependent task | Actual usable scoped producer outcome: Establish a complete coherent D31 consistency contract across all thirteen accepted actions, nonkeyed writers, first provisioning, genuine conflicts and bounded recovery without implementing an unsafe temporary coordinator. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |
| P00-S02-T006 | Entry before this dependent task | Actual usable scoped producer outcome: Make the selected fixture/seed/report/verification contracts legally reproducible and independent, including the specific owning D23 C32-01 correction during authorized task execution while preserving unrun actual report/seed/client/host checks. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |
| P00-S02-T007 | Entry before this dependent task | Actual usable scoped producer outcome: Make selected build/environment/operator/host/observability/recovery interfaces compatible with exact data/API/consistency contracts and staged consumer readiness, without provisioning targets, choosing paid services or claiming qualification. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| This sprint; P00-S01_Requirements_Scope_and_Open_Decisions.md; 00_Phase_Plan.md | Canonical planning tasks/exits; all initially NOT STARTED | Review actual producer evidence, exact P00 exits and own assertions; finalize task/sprint/phase only after required scope passes | No prerequisite that T008/sprint/phase already be DONE before the review |
| Documents/37_Requirements_Traceability_Matrix.md; affected D12-D36 owning sources | Existing exact contracts/association source | Verify source changes and actual supporting task/criterion/branch/evidence links; preserve later actual test/runtime fields UNBOUND/NOT RUN | No whole application/criterion/V/G11/REL completion from contract review |
| PROGRESS.md; HANDOFF.md; DECISIONS_LOG.md; BLOCKERS_AND_OPEN_QUESTIONS.md; actual task evidence | Existing controls and no run artifacts until execution | Reconcile real inventory/state/revision/context/source corrections/remaining holds and exact next consumer readiness | No automatic P01 phase/sprint/scaffold/branch/target creation |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume actual S01 and T001-T007 required outcomes/evidence, including source diffs and remaining stage-specific limitations, not mere checkboxes or authored text. Independently review full domain/data/wire/consistency/fixture/operator coverage.
2. Verify all required S02 local assertions/integration checks and every P00 exit applicable to full completion. Missing/failed required in-sprint source correction or proof keeps full S02/T008/P00 completion open; do not lower scope to call DONE.
3. Separately evaluate a specifically requested foundation consumer's exact verified contract needs. A report-only C32-01 hold need not stop unrelated tooling, but every data/wire/mutation/config/test-harness clause actually consumed must be proven usable. Record qualified source/producer evidence and remaining scope explicitly; do not mark unfinished producer tasks or the phase DONE.
4. For the default full completion path, reconcile actual D23 source-correction context and all other required contract changes/DEC/BLK dispositions; preserve future P10 task/runtime and host/restore assertions if still absent. No invented task/artifact/family PASS fills a gap.
5. Update D37 real supporting planning associations, sprint/phase/progress summaries and HANDOFF actual branch/worktree/revision or precise uncommitted context, completed/pending checks, exact blocker and next action. No automatic P01-S01-T001 or other uncreated external task is assigned.
7. Report only the earned scoped baseline or actual full P00 planning completion with limitations. Application/native/browser/host/restore and full AS/V/release remain unverified; continue other work only within actual user authority.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P00-S02-T008-AC-001 | Actual S01 and required T001-T007 source outcomes are reviewed | Every required contract/source/fixture/operator correction and independent content assertion for full S02 scope is proven or remains precisely open; no task/family ratio hides missing proof | S02/P00 full-scope exits | P00-S02-T008-VERIFY-001 |
| P00-S02-T008-AC-002 | Actual source/DEC/BLK/D37/phase/progress/handoff evidence is reconciled | Recorded source changes, scope, task state/checkbox/index and actual associations agree; no future runtime/test/report/host task or full application acceptance is invented | Protocol/D37/Evidence; NFR-018 planning | P00-S02-T008-VERIFY-002 |
| P00-S02-T008-AC-003 | A specific P01 consumer is considered | Full completion or a clearly bounded verified foundation handoff is distinguished from unresolved report-only scope; every truly consumed contract and actual next task readiness is checked | P00-GATE-003 / EXIT-012; master scoped dependency | P00-S02-T008-VERIFY-003 |
| P00-S02-T008-AC-004 | The final review itself is executed | Own checks/updates earn T008 then derived sprint/phase verdict without self-completion prerequisites, hidden required follow-up or automatic P01 creation/action | P00 exits; S02 exits; authorization boundary | P00-S02-T008-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S01-T015](../Phase_14_Verification_Testing_and_Reconciliation/P14-S01_P00_Qualification.md#p14-s01-t015). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.


## 8. Sprint implementation completion

All active implementation tasks must be DONE with their scoped consumers and buildability intact. Migrated routing entries are excluded. Pending P14 checks do not block this sprint. Briefly record source changes, real implementation blockers and the exact next action; regenerate progress.

## Legacy section anchors

<a id="p00-s02---domain-states-data-and-api-contracts"></a>
<a id="1-sprint-objective-outcomes-and-scope"></a>
<a id="2-authority-and-exact-contract-reading"></a>
<a id="3-requirement-and-acceptance-contribution"></a>
<a id="31-exact-accepted-action-review-inventory"></a>
<a id="32-other-writer-and-operator-boundaries"></a>
<a id="33-full-completion-versus-scoped-foundation-consumption"></a>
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
<a id="7-sprint-integration-and-verification"></a>
<a id="8-sprint-exit-acceptance"></a>
<a id="9-deliverables-and-downstream-handoff"></a>
<a id="10-risks-decisions-blockers-and-records"></a>

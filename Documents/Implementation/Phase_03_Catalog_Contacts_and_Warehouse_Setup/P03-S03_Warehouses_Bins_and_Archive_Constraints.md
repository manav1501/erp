# P03-S03 - Warehouses, bins and archive constraints

> Implementation status: IN PROGRESS
> Work mode: IMPLEMENTATION; qualification belongs to P14-S04
> Updated: 2026-12-10 (Asia/Calcutta)

## 1. Sprint objective, outcomes and scope

Deliver the implementation outcomes in the active task index below. Inspect real prerequisite code and owning specifications before use. P00 establishes the requirements/contracts baseline; it does not claim application behavior. P12 addresses known implementation gaps; P13 prepares deployment tooling and drafts. Actual deployment/publication is separately authorized.

P00–P13 DONE means implementation complete and buildable. Test authoring/execution, evidence, browser/AT qualification and formal reconciliation are owned by [P14](../Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md). Continue dependency-ready development without requesting a qualification-mode decision.

## 2. Authority and exact contract reading

Read [AGENTS](../../../AGENTS.md), [protocol](../AGENT_PROTOCOL.md), [phase](00_Phase_Plan.md), [master](../00_Master_Implementation_Plan.md) and each task's exact contracts. Product behavior, storage/wire rules, transaction safety, accessibility implementation and runtime recovery remain required.

## 5. Task index and intended execution order

| Task | Implementation outcome | Status / kind | P14 qualification owner |
| --- | --- | --- | --- |
| [P03-S03-T001](#p03-s03-t001) | Verify actual location, plan-service and safe test prerequisites | DONE | [P14-S04-T029](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t029) |
| [P03-S03-T002](#p03-s03-t002) | Implement exact location contracts, canonical models and retained uniqueness | DONE | [P14-S04-T030](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t030) |
| [P03-S03-T003](#p03-s03-t003) | Implement scoped warehouse/bin reads and canonical usage summaries | DONE | [P14-S04-T031](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t031) |
| [P03-S03-T004](#p03-s03-t004) | Implement atomic warehouse creation and server-enforced active capacity | DONE | [P14-S04-T032](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t032) |
| [P03-S03-T005](#p03-s03-t005) | Implement nested bin creation with genuine active-parent admission | DONE | [P14-S04-T033](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t033) |
| [P03-S03-T006](#p03-s03-t006) | Implement atomic warehouse/bin metadata edits and snapshot preservation | DONE | [P14-S04-T034](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t034) |
| [P03-S03-T007](#p03-s03-t007) | Implement canonical location select/retain and dependency controls | DONE | [P14-S04-T035](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t035) |
| [P03-S03-T008](#p03-s03-t008) | Implement distinct complete bin/warehouse predicates and read-only previews | DONE | [P14-S04-T036](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t036) |
| [P03-S03-T009](#p03-s03-t009) | Implement atomic bin archive and retained parent-scoped history | DONE | [P14-S04-T037](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t037) |
| [P03-S03-T010](#p03-s03-t010) | Implement atomic warehouse archive with plan/usage coordination | DONE | [P14-S04-T038](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t038) |
| [P03-S03-T011](#p03-s03-t011) | Implement canonical warehouse/bin stock and movement read composition | IN PROGRESS | [P14-S04-T039](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t039) |
| [P03-S03-T012](#p03-s03-t012) | Build real warehouse/bin routes, forms, usage and stock context | DONE | [P14-S04-T040](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t040) |
| [P03-S03-T013](#p03-s03-t013) | Build distinct archive dialogs and honest location outcome recovery | DONE | [P14-S04-T041](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t041) |
| [P03-S03-T014](#p03-s03-t014) | Qualify real capacity, hierarchy, archive, read and accessible UI invariants | MIGRATED | [P14-S04-T042](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t042) |
| [P03-S03-T015](#p03-s03-t015) | Reconcile location sprint evidence, phase scope and stock/transfer handoff | MIGRATED | [P14-S04-T043](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t043) |

## 6. Atomic tasks

### P03-S03-T001

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Verify actual location, plan-service and safe test prerequisites**

- [x] P03-S03-T001 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T029](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t029) |

#### 1. Objective and scope

Establish real consumed P01/P02 contracts, authority, bounded runner, guarded plan service, UI and owned test context without inventing a product/contact/future-posting prerequisite.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Establish real consumed P01/P02 contracts, authority, bounded runner, guarded plan service, UI and owned test context without inventing a product/contact/future-posting prerequisite. | FR-WHS-001/002; BR-026; NFR-003/018; AS-018-C01/C07; SG-03 |
| Exact consumed contracts | P03 sections 3.3/4-7; master/schedule/protocol; D04/D12/D13/D16/D24/D29-D31/D34/D35 | D16/D24/D29/D30/D31 retain authority |
| Later boundary | T002 onward consume actual verified P01/P02 capability; S01/S02 remain separate masters, and full normal stock/source/host proof stays later. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-001/002; BR-026; NFR-003/018; AS-018-C01/C07; SG-03 | P03 sections 3.3/4-7; master/schedule/protocol; D04/D12/D13/D16/D24/D29-D31/D34/D35 | Independent required branches below | P03-S03-T001-AC-001, P03-S03-T001-AC-002, P03-S03-T001-AC-003, P03-S03-T001-AC-004 | T002 onward consume actual verified P01/P02 capability; S01/S02 remain separate masters, and full normal stock/source/host proof stays later. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual P01/P02 manifests, schema/runner/harness, auth/workspaces public entries, planPolicy.ts and shared UI/transport | Inspect actual equivalents | Required safe producer capabilities and evidence | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| This task and existing control records | Existing docs; no runtime evidence | Future execution readiness only; no sibling changes now | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual instructions/worktree/status/source and prerequisite tasks/evidence; preserve unrelated work and claim one active task only during authorized execution.
2. Verify current owner/session/origin/CSRF/workspace and genuine user/workspace controls, compiled contracts, installed constraints, real replica/runner and shared form/query/table/dialog/outcome capabilities.
3. Verify real P02 guarded simulated plan service and canonical usage query contract before Pro fixtures or capacity integration; never raw-patch plan or duplicate billing logic.
4. Establish independent owned run/app/worker/database/ports/origin/currency/timezone/session/constraint and cleanup capability before mutable tests; no private/deployed/ordinary-dev/demo fallback.
5. Read exact separate warehouse/bin identities, active-parent and distinct archive predicates; D31 owns canonical counts without persisted usage counters, and no activation/restoration is included.
6. Inspect current public inventory/source dependency reads; necessary missing narrow reads are implemented in canonical owners here, not hardcoded empty.
7. Separate consumed current interfaces from normal later stock/order/transfer/count qualification; central P03-S03 entry is actual P02-S02, not successful future posting.
8. Record actual capability, exact missing owner/context and next dependency-ready action; authoring this file executes none of these application tasks.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T001-AC-001 | Actual producer inspected | Consumed security/control/runner/schema/plan/UI capability verified or exact missing scope left open | AS-018-C01; P03-ENTRY-003 | P03-S03-T001-VERIFY-001 |
| P03-S03-T001-AC-002 | Guarded Pro fixture prepared | Real plan change/canonical usage used; no raw plan patch or cached entitlement | SG-03; D24/D31 | P03-S03-T001-VERIFY-002 |
| P03-S03-T001-AC-003 | Independent target established | Exact isolated resource/app/DB/worker capability verified before action/cleanup | D34 section 4; D35 section 6 | P03-S03-T001-VERIFY-003 |
| P03-S03-T001-AC-004 | Readiness boundary recorded | No reversed future-posting dependency or fake read result; precise actual next step and missing context | AS-018-C07; P03-GATE-009/011 | P03-S03-T001-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T029](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t029). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S03-T002

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement exact location contracts, canonical models and retained uniqueness**

- [x] P03-S03-T002 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T030](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t030) |

#### 1. Objective and scope

Provide exact browser-safe warehouse/bin schemas and canonical warehouse-owned persistence with immutable scoped codes/parentage, checked revisions and safe DTOs.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Provide exact browser-safe warehouse/bin schemas and canonical warehouse-owned persistence with immutable scoped codes/parentage, checked revisions and safe DTOs. | FR-WHS-001; BR-024/025; NFR-004/011; AS-017-C04; V34-06 |
| Exact consumed contracts | D16 sections 3/10-13; D29 sections 2-4/6.3/15-17; D30 sections 2-6/8/14-15; D04 | D16/D24/D29/D30/D31 retain authority |
| Later boundary | All later task consumers use these exact canonical models/contracts; source selection/stock read fields are not independent balance or plan stores. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-001; BR-024/025; NFR-004/011; AS-017-C04; V34-06 | D16 sections 3/10-13; D29 sections 2-4/6.3/15-17; D30 sections 2-6/8/14-15; D04 | Independent required branches below | P03-S03-T002-AC-001, P03-S03-T002-AC-002, P03-S03-T002-AC-003, P03-S03-T002-AC-004 | All later task consumers use these exact canonical models/contracts; source selection/stock read fields are not independent balance or plan stores. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S03-T001](#p03-s03-t001) | Before consuming earned capability | Verify actual location, plan-service and safe test prerequisites | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/warehouses/index.ts and owned schemas/types/tests | PLANNED compiled public contracts | Warehouse/Bin/Create/Patch/Query/Select/Retain/Expected/ArchivePreview exact shapes | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/src/modules/warehouses/warehouses.validation.ts, warehouses.mapper.ts, models/warehouse.model.ts, models/bin.model.ts, repositories/warehouse.repository.ts, repositories/bin.repository.ts | PLANNED on real P01 schema | One canonical warehouse owner, exact types/null/search/revision and parent scope | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/unit/locationContracts.test.ts; actual schema/index mapping integration checks | PLANNED | Independent normalization/constraint/BSON/DTO oracle | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Reuse actual P01 models/schema/export owners; inspect installed uq_warehouses_workspace_code and uq_bins_workspace_warehouse_code including archives, not only declarations.
2. Implement trim/ASCII-uppercase code grammar and 1-64 length; trimmed NFC name/description bounds and nullable bin name/description under D16/D29/D30. Duplicate names remain legal.
3. Implement exact WarehouseCreate and BinCreate; parent derives from path, no client ownership/plan/status/stock or default-bin fields.
4. PATCH requires original expectedRevision and at least one permitted name/description field; no code/parent/status changes, omitted unchanged/null clears only nullable fields/non-null blank invalid.
5. Use explicit safe Core/revision/archive/parent DTO mapping, server-derived search keys and exact numeric bounds; no raw controls/BSON/driver error.
6. Expose exact WarehouseSelect/Retain and BinSelect/Retain types; keep HTTP request DTOs distinct from trusted caller context and persisted snapshots.
7. Keep bins inside warehouses module and separate canonical collections; no embedded bin/stock arrays, standalone top-level bin store or new persisted usage counter.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T002-AC-001 | Exact boundary parsed | Canonical code/text/null/allowed field and opaque revision shapes match authoritative contracts | AS-017-C04; D30 section 8 | P03-S03-T002-VERIFY-001 |
| P03-S03-T002-AC-002 | Installed identity inspected | Actual workspace warehouse and workspace/parent bin unique indexes retain archived codes; duplicate names valid | BR-025; D29 section 15 | P03-S03-T002-VERIFY-002 |
| P03-S03-T002-AC-003 | Ownership/DTO consumed | One warehouse module owns both models; safe browser public exports/DTOs expose no internal fields | D04/D29/D30; AS-018-C01 | P03-S03-T002-VERIFY-003 |
| P03-S03-T002-AC-004 | No competing architecture introduced | No activation/reparent/code edit/default bin/stock array/usage counter or source snapshot rewrite | D16 decisions 01-09; D31 section 6 | P03-S03-T002-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T030](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t030). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S03-T003

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement scoped warehouse/bin reads and canonical usage summaries**

- [x] P03-S03-T003 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T031](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t031) |

#### 1. Objective and scope

Deliver actual bounded warehouse and nested-bin list/detail reads, active selectors and authoritative current usage without confusing list filters, parent scope or read failures.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Deliver actual bounded warehouse and nested-bin list/detail reads, active selectors and authoritative current usage without confusing list filters, parent scope or read failures. | FR-WHS-001/002; BR-024/026; NFR-003/007; AS-017-C04; AS-010-C01; V31-13 |
| Exact consumed contracts | D16 sections 4/6/10-12; D24 section 4; D30 sections 3-5/8; D31 section 16.1 | D16/D24/D29/D30/D31 retain authority |
| Later boundary | T004-T013 consume exact scope/query/DTOs; actual stock/movement composition is T011, never a widened unbounded warehouse DTO. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-001/002; BR-024/026; NFR-003/007; AS-017-C04; AS-010-C01; V31-13 | D16 sections 4/6/10-12; D24 section 4; D30 sections 3-5/8; D31 section 16.1 | Independent required branches below | P03-S03-T003-AC-001, P03-S03-T003-AC-002, P03-S03-T003-AC-003, P03-S03-T003-AC-004 | T004-T013 consume exact scope/query/DTOs; actual stock/movement composition is T011, never a widened unbounded warehouse DTO. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S03-T002](#p03-s03-t002) | Before consuming earned capability | Implement exact location contracts, canonical models and retained uniqueness | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/warehouses/warehouses.routes.ts, warehouses.controller.ts, warehouses.public.ts, canonical read repositories/services/listWarehouses.ts, getWarehouse.ts, listBins.ts, getBin.ts | PLANNED | Exact warehouse and nested-bin HTTP/public queries | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| Actual workspaces/plan public usage read collaborator and canonical warehouse count | PLANNED/reuse P02 | List summary and current plan from one bounded primary observation; no page-derived usage | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/integration/locationReads.test.ts; backend/tests/unit/locationQueries.test.ts | PLANNED | Independent parent/filter/search/page/count/usage/method/no-effect assertions | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement exact /api/v1/warehouses collection/detail and /warehouses/:warehouseId/bins collection/detail; every lookup includes trusted workspace and correct fixed parent.
2. Apply finite WarehouseQuery/BinQuery q/state/common L: default active/code asc/page 1/25/max100, name allowed, stable code/ID ties; no arbitrary global bin code lookup.
3. Literal trim/NFC <=100 search on code/name, case-insensitive accent-sensitive and escaped operators; reject unsupported/repeated filters/query values instead of broadening.
4. Return exact DTOs/meta/full matching counts; warehouse list summary counts all canonical active warehouses and current cap, regardless of search/state/page, from the same bounded observation.
5. Allow authorized archived-parent/child historical browsing under owning contracts; new operational selectors require active correct parent/child, never history status as new-action permission.
6. Use actual billing/current plan reads where detail needs context; separate response observations honestly. Unknown/unavailable usage never becomes a zero/free slot.
7. Implement exact GET/HEAD/OPTIONS/Allow/no-store/404 and required-read errors without control/session/balance materialization.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T003-AC-001 | Authorized hierarchy read | Only scoped fixed-parent rows/detail/counts; same bin code across parents distinguishable, foreign/wrong parent safe | AS-010-C01; BR-024 | P03-S03-T003-VERIFY-001 |
| P03-S03-T003-AC-002 | Search/page/state varied | Exact literal matching/ties/applied query/beyond-range empty and full matching counts | D16 section 10; D30 section 5 | P03-S03-T003-VERIFY-002 |
| P03-S03-T003-AC-003 | Usage list filtered | All active/binless canonical workspace usage and accepted cap unaffected by list filter/page; failure not zero | BR-026; D24 section 4 | P03-S03-T003-VERIFY-003 |
| P03-S03-T003-AC-004 | Read versus admission classified | Archived history readable, active selector distinct, exact method/security/error/no-effect behavior | AS-017-C04; V31-13 | P03-S03-T003-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T031](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t031). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S03-T004

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement atomic warehouse creation and server-enforced active capacity**

- [x] P03-S03-T004 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T032](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t032) |

#### 1. Objective and scope

Create one active warehouse only when current canonical usage is below Starter 1/Pro 3 under the real plan conflict boundary, preserving identity and all no-stock/no-partial-effect guarantees.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Create one active warehouse only when current canonical usage is below Starter 1/Pro 3 under the real plan conflict boundary, preserving identity and all no-stock/no-partial-effect guarantees. | FR-WHS-001; BR-022/025/026; AS-011-C02/C03/C04/C05; AS-017-C04; V31-12/V34-06 |
| Exact consumed contracts | D16 sections 3-5/9; D24 sections 4-7; D29 section 6.3; D30 sections 7-8; D31 sections 6/14.3/15 | D16/D24/D29/D30/D31 retain authority |
| Later boundary | T005 may create bins without consuming a warehouse slot; T010/T014 use the same real plan/usage boundary and existing plan service. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-001; BR-022/025/026; AS-011-C02/C03/C04/C05; AS-017-C04; V31-12/V34-06 | D16 sections 3-5/9; D24 sections 4-7; D29 section 6.3; D30 sections 7-8; D31 sections 6/14.3/15 | Independent required branches below | P03-S03-T004-AC-001, P03-S03-T004-AC-002, P03-S03-T004-AC-003, P03-S03-T004-AC-004, P03-S03-T004-AC-005 | T005 may create bins without consuming a warehouse slot; T010/T014 use the same real plan/usage boundary and existing plan service. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S03-T002](#p03-s03-t002) | Before consuming earned capability | Implement exact location contracts, canonical models and retained uniqueness | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T003](#p03-s03-t003) | Before consuming earned capability | Implement scoped warehouse/bin reads and canonical usage summaries | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/warehouses/services/createWarehouse.ts and canonical route/controller/repository/mapper | PLANNED | Actual capacity/unique insert in same bounded transaction | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| Existing workspaces plan control/public context and backend/src/policies/planPolicy.ts | Reuse actual P02 owners | Genuine workspace planControlRevision before canonical count; no competing billing coordinator | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/integration/warehouseCreate.test.ts, warehouseCapacityConcurrency.test.ts | PLANNED | Actual plan service and independent capacity/constraint/rollback oracle | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate exact WarehouseCreate/current private security and reject unexpected Idempotency-Key/privileged stock/plan/usage fields.
2. In actual runner acquire genuine current-user/workspace eligibility plus planControlRevision, then read authoritative plan and all canonical active warehouses in same session.
3. Check accepted cap 1/3 including empty/binless records, excluding bins/archives/other workspace/sample; do not use cached page/count or persisted usage counter.
4. Insert one canonical active identity with exact initial revision/provenance under installed uniqueness; no default bin, stock, reservation, movement or currency lock/blocker.
5. Return committed safe Warehouse 201/Location/meta only after acceptance; at cap exact 403 PLAN_LIMIT with no partial warehouse/control change.
6. Use actual guarded P02 upgrade for Pro fixtures. Test Starter 0 final-slot and Pro 2 final-slot different-code races; at most one accepted.
9. After uncertain create inspect canonical code/current identity/usage before a deliberate action; existence alone not request ownership, no replacement-code clone or automatic retry.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T004-AC-001 | Valid in-capacity create | One correct active warehouse/201/Location, no default bin/stock/currency or plan-provenance side effect | FR-WHS-001; AS-017-C04 | P03-S03-T004-VERIFY-001 |
| P03-S03-T004-AC-002 | Cap reached/extra fields | 403 PLAN_LIMIT or exact validation/security rejection with no partial row/control/usage effect | AS-011-C02/C03; D30 section 8 | P03-S03-T004-VERIFY-002 |
| P03-S03-T004-AC-003 | Final-slot contenders | Starter 0/Pro 2 distinct-code requests admit at most one and reconcile canonical usage | AS-011-C04; V31-12 | P03-S03-T004-VERIFY-003 |
| P03-S03-T004-AC-004 | Unique/archived/foreign/fault | Actual scope-specific uniqueness or whole definite rollback; no code reuse or foreign disclosure | BR-025; NFR-005 | P03-S03-T004-VERIFY-004 |
| P03-S03-T004-AC-005 | Plan race/uncertainty | One legal current plan/usage ordering; no stale plan bypass or automatic duplicate after response loss | AS-011-C05; NFR-008 | P03-S03-T004-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T032](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t032). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S03-T005

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement nested bin creation with genuine active-parent admission**

- [x] P03-S03-T005 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T033](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t033) |

#### 1. Objective and scope

Create a canonical active bin only under its correct active parent with parent-scoped uniqueness and real parent-archive exclusion, without consuming another warehouse slot.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Create a canonical active bin only under its correct active parent with parent-scoped uniqueness and real parent-archive exclusion, without consuming another warehouse slot. | FR-WHS-001; BR-024/025; AS-009-C06; AS-017-C04; V31-11/V34-06 |
| Exact consumed contracts | D16 sections 3/5.2/9; D29 section 6.3; D30 section 8; D31 sections 6/14.1 | D16/D24/D29/D30/D31 retain authority |
| Later boundary | All later bin management/reference actions use this immutable parent and genuine parent eligibility; no standalone top-level bin module. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-001; BR-024/025; AS-009-C06; AS-017-C04; V31-11/V34-06 | D16 sections 3/5.2/9; D29 section 6.3; D30 section 8; D31 sections 6/14.1 | Independent required branches below | P03-S03-T005-AC-001, P03-S03-T005-AC-002, P03-S03-T005-AC-003, P03-S03-T005-AC-004 | All later bin management/reference actions use this immutable parent and genuine parent eligibility; no standalone top-level bin module. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S03-T002](#p03-s03-t002) | Before consuming earned capability | Implement exact location contracts, canonical models and retained uniqueness | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T003](#p03-s03-t003) | Before consuming earned capability | Implement scoped warehouse/bin reads and canonical usage summaries | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T004](#p03-s03-t004) | Before consuming earned capability | Implement atomic warehouse creation and server-enforced active capacity | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/warehouses/services/createBin.ts, canonical nested routes/controller and bin/warehouse repositories | PLANNED | Real parent gate and immutable workspace/warehouse relationship | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/integration/binCreate.test.ts, locationParentConcurrency.test.ts | PLANNED | Actual constrained hierarchy/duplicate/parent archive/rollback oracles | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Resolve trusted workspace/parent path and exact BinCreate; no body parent/workspace/status/stock, hidden default location or plan-gated bin count.
2. Acquire current user/workspace and genuine warehouse eligibility before parent-active and canonical bin-code checks in the same bounded transaction.
3. Create one active bin with immutable parent/code under uq_bins_workspace_warehouse_code; parent may be binless beforehand and workspace may be at its warehouse cap.
4. Return committed safe Bin 201 and exact nested Location; do not alter warehouse active usage/public plan revision or stock/currency facts.
5. Allow same code in two legitimate warehouses and duplicate names; same-parent active/archived code remains reserved.
8. Keep canonical response-loss code lookup scoped to parent; no clone under a new parent or alternate code.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T005-AC-001 | Valid same-parent bin | One correct active nested identity/Location at warehouse cap, no usage/default-stock/currency side effect | AS-017-C04; D16 section 5.2 | P03-S03-T005-VERIFY-001 |
| P03-S03-T005-AC-002 | Duplicate/retained/different parent | Installed same-parent uniqueness, archived code retained and same code in distinct legitimate warehouses valid | BR-025; V34-06 | P03-S03-T005-VERIFY-002 |
| P03-S03-T005-AC-003 | Parent archive competes | Only one valid accepted ordering, no active child beneath archived parent or partial controls | AS-009-C06; V31-11 | P03-S03-T005-VERIFY-003 |
| P03-S03-T005-AC-004 | Invalid/foreign/fault/unknown | Safe rejection/full definite rollback; uncertain accepted bin never automatically cloned | BR-024; NFR-005/008 | P03-S03-T005-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T033](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t033). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S03-T006

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement atomic warehouse/bin metadata edits and snapshot preservation**

- [x] P03-S03-T006 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T034](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t034) |

#### 1. Objective and scope

Edit only permitted metadata under original target revision and current hierarchy, preserving codes/parentage, source location facts, durable balance/count identity and usage.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Edit only permitted metadata under original target revision and current hierarchy, preserving codes/parentage, source location facts, durable balance/count identity and usage. | FR-WHS-001; BR-006/024; NFR-004/005; AS-017-C04; AS-009-C06 supporting |
| Exact consumed contracts | D16 sections 3/5.3/9; D29 section 4/6.3; D30 sections 6/8; D31 sections 6/14.1 | D16/D24/D29/D30/D31 retain authority |
| Later boundary | T007 selectors preserve reviewed recorded facts; T009/T010 share the same eligibility/revision rules and no-op distinction. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-001; BR-006/024; NFR-004/005; AS-017-C04; AS-009-C06 supporting | D16 sections 3/5.3/9; D29 section 4/6.3; D30 sections 6/8; D31 sections 6/14.1 | Independent required branches below | P03-S03-T006-AC-001, P03-S03-T006-AC-002, P03-S03-T006-AC-003, P03-S03-T006-AC-004 | T007 selectors preserve reviewed recorded facts; T009/T010 share the same eligibility/revision rules and no-op distinction. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S03-T002](#p03-s03-t002) | Before consuming earned capability | Implement exact location contracts, canonical models and retained uniqueness | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T003](#p03-s03-t003) | Before consuming earned capability | Implement scoped warehouse/bin reads and canonical usage summaries | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T004](#p03-s03-t004) | Before consuming earned capability | Implement atomic warehouse creation and server-enforced active capacity | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T005](#p03-s03-t005) | Before consuming earned capability | Implement nested bin creation with genuine active-parent admission | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/warehouses/services/updateWarehouse.ts, updateBin.ts and owned routes/repositories/mappers | PLANNED | Current user/workspace/warehouse/bin control ordering and exact permitted PATCH | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/integration/locationEdit.test.ts; backend/tests/unit/locationSnapshots.test.ts | PLANNED | Independent material/no-op/stale/parent/fault/write-set oracle | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate exact WarehousePatch/BinPatch: original expectedRevision and at least one name/description field, nullable only where declared, no code/status/parent/stock/usage mutation.
2. Revalidate current authority and active target; bin management requires correct active parent, under genuine user/workspace then sorted warehouse/bin controls in one caller session.
3. Apply whole valid candidate atomically. Effective metadata change advances proper public revision/time; fresh semantic no-op preserves material fields/revision/time, stale same-value still conflicts.
4. Do not advance plan intent/settings provenance merely because metadata/control changes; use only applicable controls, not fabricated usage counters.
5. Preserve immutable codes/workspace/parent and saved location snapshots, durable zero balance IDs/revisions/count generations and source/movement records; no stock writer or history re-label cascade.
7. Inject after-write failure/control or public revision exhaustion and compare complete relevant state before/after; no cleanup to simulate rollback.
8. Hand exact accepted/no-op/stale response and non-keyed current-state inspection to UI; dirty baselines cannot silently rebase.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T006-AC-001 | Permitted material/no-op save | Whole correct metadata save/public revision or fresh unchanged material result, no usage/plan intent churn | AS-017-C04; D30 section 6 | P03-S03-T006-VERIFY-001 |
| P03-S03-T006-AC-002 | Immutable/null/archived/parent cases | Invalid/forbidden/foreign/wrong-parent/archived edits safely reject whole payload; active bin parent rechecked | BR-024; NFR-004 | P03-S03-T006-VERIFY-002 |
| P03-S03-T006-AC-003 | Concurrent/faulted edit | Original review and genuine controls allow legal ordering or complete definite rollback | AS-009-C06 supporting; NFR-005 | P03-S03-T006-VERIFY-003 |
| P03-S03-T006-AC-004 | Historical/freshness facts inspected | No source snapshot/stock/zero-identity/count freshness rewrite or automatic replay | BR-006; D16 section 9; D29/D31 | P03-S03-T006-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T034](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t034). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S03-T007

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement canonical location select/retain and dependency controls**

- [x] P03-S03-T007 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T035](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t035) |

#### 1. Objective and scope

Expose trusted same-session warehouse/bin selection and retained-source collaborators with exact active parent/review semantics and no automatic relocation or snapshot refresh.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Expose trusted same-session warehouse/bin selection and retained-source collaborators with exact active parent/review semantics and no automatic relocation or snapshot refresh. | BR-006/024; NFR-005; AS-009-C06 supporting; P03-EXIT-015; V31-11 |
| Exact consumed contracts | D16 sections 6/9/13; D29 section 3.2; D30 section 6; D31 sections 6/14.1 | D16/D24/D29/D30/D31 retain authority |
| Later boundary | P04-P09 coordinators must consume these exact controls with full required business source/effect/recovery transactions; primitive proof is not full normal-source acceptance. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-006/024; NFR-005; AS-009-C06 supporting; P03-EXIT-015; V31-11 | D16 sections 6/9/13; D29 section 3.2; D30 section 6; D31 sections 6/14.1 | Independent required branches below | P03-S03-T007-AC-001, P03-S03-T007-AC-002, P03-S03-T007-AC-003, P03-S03-T007-AC-004 | P04-P09 coordinators must consume these exact controls with full required business source/effect/recovery transactions; primitive proof is not full normal-source acceptance. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S03-T003](#p03-s03-t003) | Before consuming earned capability | Implement scoped warehouse/bin reads and canonical usage summaries | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T004](#p03-s03-t004) | Before consuming earned capability | Implement atomic warehouse creation and server-enforced active capacity | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T005](#p03-s03-t005) | Before consuming earned capability | Implement nested bin creation with genuine active-parent admission | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T006](#p03-s03-t006) | Before consuming earned capability | Implement atomic warehouse/bin metadata edits and snapshot preservation | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/warehouses/warehouses.public.ts, services/resolveWarehouseSelection.ts, resolveBinSelection.ts and canonical repositories | PLANNED | Nonoptional trusted workspace/actor/session/deadline and genuine ordered parent/bin guards | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/unit/locationSelection.test.ts; backend/tests/integration/locationEligibility.test.ts | PLANNED | Independent select/retain/parent/version/snapshot and real controlled caller proof | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement exact WarehouseSelect/Retain and BinSelect/Retain with canonical IDs; require trusted current context/session/deadline and no nested commit or sessionless fallback.
2. Acquire genuine master eligibility after current user/workspace, in D31 collection/ID order; new bin admission requires correct active parent plus active bin.
3. New select checks original reviewed public revision; winning metadata edit yields MASTER_CHANGED rather than silently selecting newest label or same-code other parent.
4. Retain only exact existing source dependency/snapshot, rechecking owning current lifecycle/parent eligibility; valid permitted dependency removal also touches old masters under owning source rules.
5. Project required immutable location label/snapshot fields only; no raw client snapshot, reparent, redirected placement, balance materialization or stock effect.
6. Changing warehouse in a new intent invalidates incompatible bins; retain mode cannot hide a different/new parent or authorize archived new work.
9. Assign normal receipt/reservation/transfer/count/materialization/cleanup/removal/archive races and real frozen locations to P04-P09/P12 on the same interface.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T007-AC-001 | Current new location selected | Correct scoped active reviewed warehouse/bin parent accepted, stale/foreign/wrong-parent denied | BR-024; D30 section 6 | P03-S03-T007-VERIFY-001 |
| P03-S03-T007-AC-002 | Saved dependency retained | Only same-source saved labels/relationships retained under current owning rules; no live rename/parent substitution | BR-006; D31 section 14.1 | P03-S03-T007-VERIFY-002 |
| P03-S03-T007-AC-003 | Caller/control overlap | Genuine sorted same-session controls preserve original review and legal ordering/full rollback | AS-009-C06 supporting; V31-11 | P03-S03-T007-VERIFY-003 |
| P03-S03-T007-AC-004 | No source/stock shortcut | No raw snapshot/stock/default location writer or new archived admission; later normal source checks owned explicitly | P03-GATE-010/011; D04 | P03-S03-T007-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T035](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t035). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S03-T008

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement distinct complete bin/warehouse predicates and read-only previews**

- [x] P03-S03-T008 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T036](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t036) |

#### 1. Objective and scope

Implement all canonical location archive checks with different direct-bin versus whole-warehouse scope, truthful full blocker counts and read-only previews that never grant eligibility.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Implement all canonical location archive checks with different direct-bin versus whole-warehouse scope, truthful full blocker counts and read-only previews that never grant eligibility. | FR-WHS-002; BR-020/024; AS-009-C03/C06 scoped; V31-11/V34-06 |
| Exact consumed contracts | D16 sections 7-10; D17-D22 source/read rules; D29 source/balance/reservation models; D30 section 8; D31 sections 14.1/16.1 | D16/D24/D29/D30/D31 retain authority |
| Later boundary | T009/T010 must repeat these current distinct predicates after genuine controls; full actual stock/source/transit history qualification stays with normal producers. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-002; BR-020/024; AS-009-C03/C06 scoped; V31-11/V34-06 | D16 sections 7-10; D17-D22 source/read rules; D29 source/balance/reservation models; D30 section 8; D31 sections 14.1/16.1 | Independent required branches below | P03-S03-T008-AC-001, P03-S03-T008-AC-002, P03-S03-T008-AC-003, P03-S03-T008-AC-004, P03-S03-T008-AC-005 | T009/T010 must repeat these current distinct predicates after genuine controls; full actual stock/source/transit history qualification stays with normal producers. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S03-T003](#p03-s03-t003) | Before consuming earned capability | Implement scoped warehouse/bin reads and canonical usage summaries | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T007](#p03-s03-t007) | Before consuming earned capability | Implement canonical location select/retain and dependency controls | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/warehouses/services/checkBinArchiveEligibility.ts, checkWarehouseArchiveEligibility.ts, getBinArchivePreview.ts, getWarehouseArchivePreview.ts | PLANNED | Full distinct predicates and exact ArchivePreview | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| Canonical inventory/purchasing/sales/transfers/counts public dependency/read queries | PLANNED early read support if absent | Actual scoped quantity/commitment/nonterminal/child counts in owning modules | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/unit/locationArchivePolicy.test.ts; backend/tests/integration/locationArchivePreview.test.ts | PLANNED | Independent all-category/state/direct-versus-parent/scope/failure/count/no-effect oracle | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. For a bin, query all products' physical H/R and active unmatched reservations plus actual direct saved bin allocations/references/counts under exact canonical source states.
2. Do not treat unallocated warehouse-only PO or destination transfer as referencing every bin; do not invent pending receipt records. Future placements must still select active eligible bins.
3. For warehouse, query all child bins for active status and every product/bin stock/commitment including inconsistent archived-child data; all children must already be legitimately archived.
4. Include receiving PO draft/issued/partiallyReceived/positive incoming, SO draft/confirmed/picked/active commitments, source OR destination transfer draft/inTransit and count draft/reviewed anywhere in parent scope.
5. Zero available with H/R nonzero, hidden product/page, source-zero unresolved transit and mismatched commitment/relationship cannot clear archive. Required query/integrity failure denies safely.
6. Terminal history/posted zero-variance counts/durable zero identities alone do not block or get deleted; no auto-cancel/close/transfer/count cleanup.
7. Implement actual narrow canonical public queries with trusted read/session/deadline context; avoid sibling model imports, cached UI scans, static empty success and unbounded dependency dumps.
8. Expose exact warehouse/nested-bin GET archive-preview under one bounded primary observation, no user/workspace/master/session/balance write or reservation/lease.
9. Return all applicable exact categories/counts, safe TargetRef examples/truncation within maximum 10 groups/25 examples total. Product/location filters and visible pages cannot narrow final eligibility.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T008-AC-001 | Direct bin evaluated | Every actual bin H/R/commitment/direct-reference/count blocks, warehouse-only unassigned work does not blanket-block unused bins | AS-009-C03; D16 section 7 | P03-S03-T008-VERIFY-001 |
| P03-S03-T008-AC-002 | Whole warehouse evaluated | Active children and all broader stock/nonterminal/incoming/both-leg transfer/count predicates checked across full scope | AS-009-C03; D16 section 8 | P03-S03-T008-VERIFY-002 |
| P03-S03-T008-AC-003 | Zero/terminal/inconsistent state differs | Zero A not clearance; terminal/zero history alone allowed; required read/relationship/reservation failure never eligible | BR-020/024; NFR-007 | P03-S03-T008-VERIFY-003 |
| P03-S03-T008-AC-004 | Preview/count bounds observed | Exact read-only DTO retains every true category/count, global example bound/truncation and safe links | D30 ArchivePreview; D31 section 16.1 | P03-S03-T008-VERIFY-004 |
| P03-S03-T008-AC-005 | Canonical dependency boundary reviewed | Actual scoped source queries, no stub/duplicate model/preview lease, later normal producers share controls | P03-GATE-008/009/010; D04 | P03-S03-T008-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T036](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t036). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S03-T009

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement atomic bin archive and retained parent-scoped history**

- [x] P03-S03-T009 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T037](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t037) |

#### 1. Objective and scope

Archive an eligible bin atomically under correct parent/revision and direct dependency checks, preserving code/zero/history facts without freeing a warehouse slot or moving goods.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Archive an eligible bin atomically under correct parent/revision and direct dependency checks, preserving code/zero/history facts without freeing a warehouse slot or moving goods. | FR-WHS-002; BR-020/022/024/025; AS-009-C03/C06 scoped; V31-11 |
| Exact consumed contracts | D16 sections 7/9/11; D29 archive/zero identity; D30 sections 6/8; D31 sections 4/6/14.1/15 | D16/D24/D29/D30/D31 retain authority |
| Later boundary | T010 may archive parent only after all children legitimately archived plus every broader blocker cleared; T013 displays real retained bin outcomes. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-002; BR-020/022/024/025; AS-009-C03/C06 scoped; V31-11 | D16 sections 7/9/11; D29 archive/zero identity; D30 sections 6/8; D31 sections 4/6/14.1/15 | Independent required branches below | P03-S03-T009-AC-001, P03-S03-T009-AC-002, P03-S03-T009-AC-003, P03-S03-T009-AC-004 | T010 may archive parent only after all children legitimately archived plus every broader blocker cleared; T013 displays real retained bin outcomes. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S03-T005](#p03-s03-t005) | Before consuming earned capability | Implement nested bin creation with genuine active-parent admission | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T006](#p03-s03-t006) | Before consuming earned capability | Implement atomic warehouse/bin metadata edits and snapshot preservation | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T007](#p03-s03-t007) | Before consuming earned capability | Implement canonical location select/retain and dependency controls | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T008](#p03-s03-t008) | Before consuming earned capability | Implement distinct complete bin/warehouse predicates and read-only previews | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/warehouses/services/archiveBin.ts, nested routes/controller and canonical parent/bin repositories/public guard | PLANNED | Exact Expected non-keyed current-authority/fence/predicate/status action | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/integration/binArchive.test.ts, locationArchiveConcurrency.test.ts | PLANNED | Real current writer/preview-stale/fault/repeat/retention assertions | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate exact Expected/current security/nested parent and non-keyed contract; no mandatory reason, force/delete/restore or arbitrary status/stock patch.
2. Within bounded runner acquire current user/workspace then required sorted parent/bin genuine eligibility controls, preserve original reviewed revision and exact current lifecycle/parent classification.
3. For a new active-bin archive require active correct parent and re-evaluate T008 full direct-bin predicates in the same session after controls; discard preview/preloaded/filtered authority.
4. Commit only required bin archive/material revision/provenance and controls; retain code/parent/IDs/source/history/durable zero facts. Bin archive frees no warehouse capacity.
5. Apply D30 fresh already-archived changed:false versus stale conflict without material time/revision/archive-provenance churn; correct parent scope remains mandatory and no history read becomes new admission.
6. Definite blocker/fault/zero-match aborts all tentative material/control work. Never relocate stock, release reservations, delete balance/history or post adjustment to satisfy predicate.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T009-AC-001 | Clear bin archived | Atomic correct-parent archived identity/provenance and unchanged warehouse usage/stock/history facts | AS-009-C03; D16 section 7 | P03-S03-T009-VERIFY-001 |
| P03-S03-T009-AC-002 | Preview/direct reference changes | Final same-session full predicate/current revision rejects or orders with genuine current writer | AS-009-C06 scoped; V31-11 | P03-S03-T009-VERIFY-002 |
| P03-S03-T009-AC-003 | Repeated/stale/foreign/forbidden | Exact current changed:false or stale/scope/security denial; code reserved, no reason/restore/delete/parent bypass | D30 section 8; BR-024/025 | P03-S03-T009-VERIFY-003 |
| P03-S03-T009-AC-004 | Fault/unknown outcome | Definite after-write abort complete; uncertain delivery remains inspected current identity, no clone or prior-no-effect inference | NFR-005/008; D31 | P03-S03-T009-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T037](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t037). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S03-T010

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement atomic warehouse archive with plan/usage coordination**

- [x] P03-S03-T010 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T038](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t038) |

#### 1. Objective and scope

Archive only a wholly clear warehouse with already archived children, atomically release its active slot and preserve all identity/history under the same real plan-change control boundary.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Archive only a wholly clear warehouse with already archived children, atomically release its active slot and preserve all identity/history under the same real plan-change control boundary. | FR-WHS-002; BR-020/022/024/026/027; AS-009-C03/C06; AS-011-C05; AS-012 scoped; V31-11/V31-12 |
| Exact consumed contracts | D16 sections 4/8-9/11; D24 sections 4-8; D29 section 6.3; D30 section 8; D31 sections 6/14.1/14.3/15 | D16/D24/D29/D30/D31 retain authority |
| Later boundary | Real location capacity/plan service integration earned here feeds P04/P08; full transfer/CSV/billing/public/host acceptance remains explicitly later. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-002; BR-020/022/024/026/027; AS-009-C03/C06; AS-011-C05; AS-012 scoped; V31-11/V31-12 | D16 sections 4/8-9/11; D24 sections 4-8; D29 section 6.3; D30 section 8; D31 sections 6/14.1/14.3/15 | Independent required branches below | P03-S03-T010-AC-001, P03-S03-T010-AC-002, P03-S03-T010-AC-003, P03-S03-T010-AC-004, P03-S03-T010-AC-005 | Real location capacity/plan service integration earned here feeds P04/P08; full transfer/CSV/billing/public/host acceptance remains explicitly later. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S03-T004](#p03-s03-t004) | Before consuming earned capability | Implement atomic warehouse creation and server-enforced active capacity | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T006](#p03-s03-t006) | Before consuming earned capability | Implement atomic warehouse/bin metadata edits and snapshot preservation | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T007](#p03-s03-t007) | Before consuming earned capability | Implement canonical location select/retain and dependency controls | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T008](#p03-s03-t008) | Before consuming earned capability | Implement distinct complete bin/warehouse predicates and read-only previews | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T009](#p03-s03-t009) | Before consuming earned capability | Implement atomic bin archive and retained parent-scoped history | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/warehouses/services/archiveWarehouse.ts, canonical routes/controller/repositories and current workspace plan public collaborator | PLANNED | Genuine workspace planControlRevision plus warehouse/applicable master controls and complete current predicates | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/integration/warehouseArchive.test.ts, warehousePlanConcurrency.test.ts, locationParentConcurrency.test.ts | PLANNED | Actual child/create/plan/archive/current revision/fault/usage/retention oracle | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate exact Expected/current protected context and non-keyed policy; do not create force/cascade/activation/cleanup/reason endpoints.
2. Acquire genuine current-user/workspace eligibility and planControlRevision before authoritative plan/usage and predicates, then required sorted master controls in same bounded caller session.
3. Recheck original warehouse revision and T008 entire parent/child/products/commitments/PO/SO/source-destination transfer/count scope; active children or read/integrity failure block even if UI is empty.
4. Persist eligible warehouse archive/material revision/actor/time and controls atomically; canonical active count changes from status, no persisted counter or plan/public settings revision/provenance fabrication.
5. Allow legitimately clear last warehouse to archive to zero setup on either plan; that is not an effective Pro-to-Starter downgrade, which separately requires exactly one/no unfinished transfers.
6. Preserve all child/bin/code/balance/source/movement/count identities/history; never bulk-archive children, erase source-zero transit, shift goods or reset freshness.
7. Apply fresh already-archived material no-op/stale rules exactly; no slot released twice, no material provenance churn, no new stock effect.
9. Use reachable clean metadata/normal services; unfinished-transfer-only anomaly is a labeled policy test, never illegal warehouse archive. Actual transfer completion/history/result lookup races stay P08/P11/P12.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T010-AC-001 | Whole clear warehouse archived | Atomic retained identity and canonical slot release only after all children/broader blockers clear | AS-009-C03; D16 section 8 | P03-S03-T010-VERIFY-001 |
| P03-S03-T010-AC-002 | Child/current source wins | Parent final recheck sees blocker or child/new admission denied after parent win, no active orphan/cascade | AS-009-C06; V31-11 | P03-S03-T010-VERIFY-002 |
| P03-S03-T010-AC-003 | Plan/usage ordering varies | Genuine shared plan controls yield legal canonical usage/plan, exact-one downgrade and zero setup distinction | AS-011-C05; AS-012 scoped; V31-12 | P03-S03-T010-VERIFY-003 |
| P03-S03-T010-AC-004 | Fresh repeat/stale/fault | Exact changed:false/current material no-op or typed conflict; failure leaves archive/usage/control whole and history intact | D30 section 8; NFR-005 | P03-S03-T010-VERIFY-004 |
| P03-S03-T010-AC-005 | Retained/downgraded/unknown read | Archived hierarchy remains readable after legal plan change; uncertain archive uses current reads, no automatic cleanup/replay | BR-027; NFR-008 | P03-S03-T010-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T038](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t038). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S03-T011

Implementation update (2026-12-10): Shared populated inventory/movement contract corrections are assigned to P04-S01-T002/T011; master CRUD is implemented.

**Implement canonical warehouse/bin stock and movement read composition**

- [ ] P03-S03-T011 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations`; canonical read implementation `f5f95a2` (defect fixes `0ab1c69`, tests/UI `5a8ed6f`); merged to `main` at `fca208d` |
| Execution/evidence | Implementation commit `f5f95a2`; aggregate automated run `Evidence/P03/P03-EXIT/20261209T072000Z-r01` (not bound to these VERIFY rows) |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T039](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t039) |

#### 1. Objective and scope

Provide actual finite canonical inventory/movement queries for location detail with correct parent scope, per-product units, known-zero/empty/error distinction and full matching counts.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Provide actual finite canonical inventory/movement queries for location detail with correct parent scope, per-product units, known-zero/empty/error distinction and full matching counts. | FR-WHS-002; BR-001/002; NFR-003/007; AS-017-C04/C06 supporting; V31-13 |
| Exact consumed contracts | D16 sections 6/10; D14 section 7; D17/D23; D29 balances/movements; D30 sections 5/12; D31 section 16.1 | D16/D24/D29/D30/D31 retain authority |
| Later boundary | T012 uses real location detail reads; P04-P10/P12 own actual populated balance/commitment/transit/movement/report integration, not duplicated read implementations. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-002; BR-001/002; NFR-003/007; AS-017-C04/C06 supporting; V31-13 | D16 sections 6/10; D14 section 7; D17/D23; D29 balances/movements; D30 sections 5/12; D31 section 16.1 | Independent required branches below | P03-S03-T011-AC-001, P03-S03-T011-AC-002, P03-S03-T011-AC-003, P03-S03-T011-AC-004 | T012 uses real location detail reads; P04-P10/P12 own actual populated balance/commitment/transit/movement/report integration, not duplicated read implementations. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S03-T002](#p03-s03-t002) | Before consuming earned capability | Implement exact location contracts, canonical models and retained uniqueness | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T003](#p03-s03-t003) | Before consuming earned capability | Implement scoped warehouse/bin reads and canonical usage summaries | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/inventory/inventory.public.ts, inventory.routes.ts/controller/mapper and actual canonical read repositories/services/listInventory.ts, listMovements.ts, getMovement.ts | PLANNED/reuse actual S01 read support if present | Exact exposed D30 inventory/movement contracts without duplicate model | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| Warehouse/bin detail composition and narrow product/location/source public read dependencies | PLANNED | Trusted stable IDs/parent/context filters, no unbounded stock arrays on location DTO | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/integration/locationStockContext.test.ts; independent inventory-query/projection/policy tests | PLANNED | Actual empty/known-zero/metadata/scope/error oracle; populated normal stock/history later | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Reuse actual S01/current inventory read implementation when available; implement missing necessary actual queries in inventory owner with full exact finite D30 DTO/query/method/error contract if exposed.
2. Require authorized product/location/parent relationships; correct warehouse/bin filter cannot silently fall back to All. No top-level arbitrary bin API or second location balance store.
3. Successful active missing rows derive exact warehouseZero/binZero null balance identities/revisions/display keys only after all required queries succeed; no default bin/GET balance insertion.
4. Zero warehouses/zero bins/no products/no matches and failed stock/history/usage are distinct setup/read states; archived history has no derived archive zeros and unexpected archived nonzero H/R is DATA_INTEGRITY.
5. Return H/R/A per product/unit and full matching visible-group totals/counts before pagination in one bounded primary observation; no mixed-unit grand sum or page-derived eligibility.
6. Compute lowStock on full active product/warehouse available<=threshold before bin narrowing; keep warehouse-wide incoming/inbound/outbound transit separate, no per-bin unallocated expectation or double addition.
7. Map exact movement/history/recorded source/location labels and safe filtered links, workspace-local posting-date query; no generated movement for metadata/reservation/picking/zero-count completion.
9. Where actual product facts are consumed, verify that exact public interface/fixture capability at that point; do not add blanket product CRUD or successful future posting entry dependency.
10. Hand populated nonzero/reserved/incoming/transit/posted movement/frozen locations to normal P04-P10/P12 services, reusing these same read owners.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T011-AC-001 | Actual location read succeeds | Correct finite scoped rows/known-zero/setup and real/null identity, no materialization or fake balance | FR-WHS-002; D30 section 12 | P03-S03-T011-VERIFY-001 |
| P03-S03-T011-AC-002 | Filter/count/unit/threshold applied | Full matching visible-group totals and counts, per-product units, warehouse threshold and separate incoming/transit before bin narrowing | AS-017-C06 supporting; D14/D30 | P03-S03-T011-VERIFY-002 |
| P03-S03-T011-AC-003 | Archived/foreign/failed query | Scope/parent/integrity/unavailable not empty/zero/clearance; archived nonzero not hidden | NFR-003/007; D30/D31 | P03-S03-T011-VERIFY-003 |
| P03-S03-T011-AC-004 | Movement/source context used | Actual bounded canonical reads and recorded-versus-current labels/links without extra endpoint or synthesized stock effect | D16 section 6; D17/D30 | P03-S03-T011-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T039](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t039). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S03-T012

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Build real warehouse/bin routes, forms, usage and stock context**

- [x] P03-S03-T012 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T040](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t040) |

#### 1. Objective and scope

Deliver actual seven protected location screens, parent-scoped bin list/detail, exact metadata forms and truthful capacity/stock/setup states using shared P02 components.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Deliver actual seven protected location screens, parent-scoped bin list/detail, exact metadata forms and truthful capacity/stock/setup states using shared P02 components. | FR-WHS-001/002; FR-APP-001/002; NFR-006/007/008; AS-017-C04/C07/C08/C09 |
| Exact consumed contracts | D16 section 12; D07; D26/D27; D28 sections 5-6/8.3; D30 locations/inventory | D16/D24/D29/D30/D31 retain authority |
| Later boundary | T013 supplies deliberate archive/blocker and uncertain outcome consumers; full inventory/movement/report pages remain their owning phases. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-001/002; FR-APP-001/002; NFR-006/007/008; AS-017-C04/C07/C08/C09 | D16 section 12; D07; D26/D27; D28 sections 5-6/8.3; D30 locations/inventory | Independent required branches below | P03-S03-T012-AC-001, P03-S03-T012-AC-002, P03-S03-T012-AC-003, P03-S03-T012-AC-004 | T013 supplies deliberate archive/blocker and uncertain outcome consumers; full inventory/movement/report pages remain their owning phases. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S03-T003](#p03-s03-t003) | Before consuming earned capability | Implement scoped warehouse/bin reads and canonical usage summaries | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T004](#p03-s03-t004) | Before consuming earned capability | Implement atomic warehouse creation and server-enforced active capacity | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T005](#p03-s03-t005) | Before consuming earned capability | Implement nested bin creation with genuine active-parent admission | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T006](#p03-s03-t006) | Before consuming earned capability | Implement atomic warehouse/bin metadata edits and snapshot preservation | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T007](#p03-s03-t007) | Before consuming earned capability | Implement canonical location select/retain and dependency controls | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T011](#p03-s03-t011) | Before consuming earned capability | Implement canonical warehouse/bin stock and movement read composition | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/warehouses/api.ts, queryKeys.ts, queries.ts, forms/WarehouseForm.tsx, BinForm.tsx, components/WarehousesTable.tsx, BinsTable.tsx, WarehouseDetail.tsx, BinDetail.tsx | PLANNED | Typed exact API/query/form/read consumers in one location feature | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| frontend/src/pages/warehouses/WarehousesPage.tsx, WarehouseCreatePage.tsx, WarehouseDetailPage.tsx, WarehouseEditPage.tsx, BinCreatePage.tsx, BinDetailPage.tsx, BinEditPage.tsx; actual router | PLANNED | Thin D28 route wrappers, no standalone bins administration | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| frontend/tests/warehouses/LocationForms.test.tsx; tests/e2e/locations.spec.ts | PLANNED | Actual backend/identity/URL/usage/dirty/parent/setup/error/stock-read assertions | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Wire exact D28 /app/warehouses list/new/:warehouseId/edit and nested bins new/:binId/edit routes under Inventory, reusing real auth/query/transport/tokens/table/form primitives.
2. List warehouse code/name/state and actual active usage/cap, detail parent/bin code context and bounded bin list; q/state/page/sort URL/reset/back-forward and 300 ms IME-safe search use exact scopes.
3. New warehouse reviews canonical immutable code/name/nullable description/current capacity; new bin fixes parent by path and reviews canonical code/optional name/description. No default bin/opening stock/activation/parent selector.
4. Edit displays immutable code/parent and submits only permitted metadata/original revision; blank optional deliberate null, required warehouse name cannot clear; dirty refetch never changes baseline.
5. Render actual T011 H/R/A/unit/context/filtered history and independent list/stock read states; setup zero warehouses/binless/no products and read failure never imply free capacity or archive eligibility.
6. At cap show current authoritative usage/plan/billing explanation; bins still allowed under active parent, Starter not logged out or denied ordinary reads. Failed usage remains unavailable.
7. Prevent duplicate local submission and automatic mutation retry; known acceptance resets exact DTO/current-scope invalidation for lists/details/selectors/current implemented inventory/product/usage/billing views.
8. Do not mutate saved source snapshots/dirty forms or optimistically stock/status-clear. Changing a parent context visibly retires incompatible bins, queries and late callbacks; no same-code substitution.
9. Actual accepted save survives refresh failure; T013 completes non-keyed unknown and archive dialogs. Run real API/browser/request/DB cases; no mock backend as completed flow.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T012-AC-001 | All routes/context navigated | Actual seven protected screens, fixed parent/unambiguous bin labels and correct scoped URL/history/read links | AS-017-C04/C07; D28 | P03-S03-T012-VERIFY-001 |
| P03-S03-T012-AC-002 | Create/edit payload accepted/rejected | Exact canonical/nullable/immutable/revision behavior, no stock/activation/default-bin input or invalid partial save | FR-WHS-001; AS-017-C04 | P03-S03-T012-VERIFY-002 |
| P03-S03-T012-AC-003 | Usage/setup/read states vary | Real plan cap/active usage and binless/zero/no matches/H/R/A/error distinguished; bins not warehouse slots | AS-011 scoped; NFR-007 | P03-S03-T012-VERIFY-003 |
| P03-S03-T012-AC-004 | Dirty/accepted/scope lifecycle | Original review preserved; accepted-refresh warning distinct and old parent/private callbacks cannot overwrite new context | AS-017-C07/C08; AS-010-C05 | P03-S03-T012-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T040](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t040). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S03-T013

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Build distinct archive dialogs and honest location outcome recovery**

- [x] P03-S03-T013 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T041](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t041) |

#### 1. Objective and scope

Connect actual bin/warehouse preview/final archive and non-keyed create/edit/archive outcomes, preserving current blockers, retained history and identity/usage uncertainty.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Connect actual bin/warehouse preview/final archive and non-keyed create/edit/archive outcomes, preserving current blockers, retained history and identity/usage uncertainty. | FR-WHS-002; NFR-006/008/014; AS-009-C03; AS-017-C04/C07/C08/C09 |
| Exact consumed contracts | D16 sections 7-8/11-12; D07/D13; D27 dialogs/outcomes; D28 locations; D30 section 8 | D16/D24/D29/D30/D31 retain authority |
| Later boundary | Current nonphysical location outcome only; no automatic transfer/count/balance repair, stock ledger/journal or replacement-code intent. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-002; NFR-006/008/014; AS-009-C03; AS-017-C04/C07/C08/C09 | D16 sections 7-8/11-12; D07/D13; D27 dialogs/outcomes; D28 locations; D30 section 8 | Independent required branches below | P03-S03-T013-AC-001, P03-S03-T013-AC-002, P03-S03-T013-AC-003, P03-S03-T013-AC-004 | Current nonphysical location outcome only; no automatic transfer/count/balance repair, stock ledger/journal or replacement-code intent. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S03-T008](#p03-s03-t008) | Before consuming earned capability | Implement distinct complete bin/warehouse predicates and read-only previews | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T009](#p03-s03-t009) | Before consuming earned capability | Implement atomic bin archive and retained parent-scoped history | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T010](#p03-s03-t010) | Before consuming earned capability | Implement atomic warehouse archive with plan/usage coordination | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| [P03-S03-T012](#p03-s03-t012) | Before consuming earned capability | Build real warehouse/bin routes, forms, usage and stock context | NONE RECORDED; NOT RUN | Inspect actual producer source/required assertions, not checkbox | Consume only when actual needed capability passes |
| Normal P04-P09 source/stock/transfer/count services and P10-P13 integration/public/host work | Downstream, not reversed entry | Same canonical parent/bin/control/read implementation and full normal accepted-service proof | UNBOUND receiving atomic associations; NOT RUN | Keep precise normal source/history/race/public/host assertions open | No fake accepted physical history, duplicate engine or missing current required check |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/warehouses/components/ArchiveBinDialog.tsx, ArchiveWarehouseDialog.tsx and actual shared outcome hooks/list/detail consumers | PLANNED | Correct target/parent/revision, all safe blocker groups/counts and actual result | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| frontend/tests/warehouses/LocationArchiveDialog.test.tsx; tests/e2e/locationArchive.spec.ts, locationOutcomes.spec.ts | PLANNED | Real backend preview/final/response-loss/accepted-refresh/access/focus checks | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Show controlled confirmation identifying warehouse/bin parent/code and retained-history effect; query actual read-only preview and all applicable category/count/example/truncation links.
2. Warehouse dialog includes active-child and broad warehouse blockers; bin dialog describes only direct applicable blockers. No generic zero A/empty-page clearance, force/archive-all/cleanup/reason command.
3. Failed/pending/stale/blocked/current-eligible/already-archived states stay distinct; final actual Expected uses original reviewed target revision and current security, not preview token or silent rebase.
4. Apply authoritative archived/current no-op response without optimistic stock/history removal; warehouse archive refreshes actual usage, bin archive must not claim a freed slot.
5. Use route-lived nonphysical outcome owner and accessible reachable Close view while pending/unknown; navigation/abort does not undo an admitted transaction.
6. After uncertain create inspect canonical code under exact workspace/parent and current record/usage/provenance; existence alone not proof original request, no automatic retry/alternate-code clone/other-parent create.
7. After uncertain edit/archive read current target/revision/status/usage/blockers before deliberate next intent; later plan/auth/stale error cannot settle prior unknown.
8. Keep known accepted action accepted when refetch fails, retry reads only; retire old private/demo/parent epochs/callbacks/toasts/navigation and persist no stock/form/private payload.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T013-AC-001 | Distinct target preview/dialog | Correct parent/code/effect/full safe blockers and no error/page/zero A-as-eligible or force/cleanup/reason loophole | AS-009-C03; D30 section 8 | P03-S03-T013-VERIFY-001 |
| P03-S03-T013-AC-002 | Final/repeat/current state | Original review rechecked server-side; archived/no-op/conflict and actual warehouse-versus-bin usage effect correct | AS-017-C04/C08; D31 section 14.1 | P03-S03-T013-VERIFY-002 |
| P03-S03-T013-AC-003 | Uncertain non-keyed command | Current scoped identity/state inspected; no clone/key/retry/cleanup or later-error previous-no-effect claim | NFR-008; D16 section 11 | P03-S03-T013-VERIFY-003 |
| P03-S03-T013-AC-004 | Accepted/close/retirement | Accepted-refresh warning separate, route-lived reachable outcome/focus and no retired private/storage leak | AS-017-C07/C08/C09; AS-010-C05 | P03-S03-T013-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T041](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t041). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S03-T014

**Qualify real capacity, hierarchy, archive, read and accessible UI invariants — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S04-T042](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t042) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P03-S03-T015

**Reconcile location sprint evidence, phase scope and stock/transfer handoff — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S04-T043](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t043) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.


## 8. Sprint implementation completion

All active implementation tasks must be DONE with their scoped consumers and buildability intact. Migrated routing entries are excluded. Pending P14 checks do not block this sprint. Briefly record source changes, real implementation blockers and the exact next action; regenerate progress.

## Legacy section anchors

<a id="p03-s03---warehouses-bins-and-archive-constraints"></a>
<a id="1-sprint-objective-outcomes-and-scope"></a>
<a id="2-authority-and-exact-contract-reading"></a>
<a id="3-requirement-and-acceptance-contribution"></a>
<a id="31-exact-contract-and-scope-checklist"></a>
<a id="32-required-current-proof-and-later-normal-service-integration"></a>
<a id="33-planned-route-and-file-map"></a>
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

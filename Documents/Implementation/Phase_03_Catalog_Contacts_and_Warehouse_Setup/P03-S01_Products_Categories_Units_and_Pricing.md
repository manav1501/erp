# P03-S01 - Products, categories, units and pricing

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
| [P03-S01-T001](#p03-s01-t001) | Verify the actual P02/P01 product execution handoff | DONE | [P14-S04-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t001) |
| [P03-S01-T002](#p03-s01-t002) | Implement exact product contracts, normalization and canonical persistence mapping | DONE | [P14-S04-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t002) |
| [P03-S01-T003](#p03-s01-t003) | Implement scoped product lists, details and active selection reads | DONE | [P14-S04-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t003) |
| [P03-S01-T004](#p03-s01-t004) | Implement transactional product creation and current-currency admission | DONE | [P14-S04-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t004) |
| [P03-S01-T005](#p03-s01-t005) | Implement canonical product selection, unit-use and snapshot collaborators | DONE | [P14-S04-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t005) |
| [P03-S01-T006](#p03-s01-t006) | Implement atomic product edits with unit, currency and revision guards | DONE | [P14-S04-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t006) |
| [P03-S01-T007](#p03-s01-t007) | Implement full canonical archive predicates and read-only preview | DONE | [P14-S04-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t007) |
| [P03-S01-T008](#p03-s01-t008) | Implement transactional archive, repeated archive and retained identity | DONE | [P14-S04-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t008) |
| [P03-S01-T009](#p03-s01-t009) | Implement canonical product stock and movement read composition | IN PROGRESS | [P14-S04-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t009) |
| [P03-S01-T010](#p03-s01-t010) | Implement real product list, detail and create/edit screens | DONE | [P14-S04-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t010) |
| [P03-S01-T011](#p03-s01-t011) | Implement archive confirmation, blocker resolution and honest CRUD outcomes | DONE | [P14-S04-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t011) |
| [P03-S01-T012](#p03-s01-t012) | Qualify real product currency, unit, archive, read and UI invariants | MIGRATED | [P14-S04-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t012) |
| [P03-S01-T013](#p03-s01-t013) | Reconcile product sprint evidence and exact master/stock consumer handoff | MIGRATED | [P14-S04-T013](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t013) |

## 6. Atomic tasks

### P03-S01-T001

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Verify the actual P02/P01 product execution handoff**

- [x] P03-S01-T001 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t001) |

#### 1. Objective and scope

Verify real current-owner/CSRF/control/currency/UI/query/product-contract prerequisites and exact safe synthetic context. Neither future contact/location CRUD nor successful future stock posting is an entry condition for building product masters.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-001..003; NFR-005/011/012/018; AS-018-C01/C07; SG-03 | P03 phase sections 2-6; P02-S01/S02 actual tasks/handoffs; P01 schema/Core/harness; master/schedule/protocol | Verify real current-owner/CSRF/control/currency/UI/query/product-contract prerequisites and exact safe synthetic context. Neither future contact/location CRUD nor successful future stock posting is an entry condition for building product masters. | P03-S01-T001-AC-001, P03-S01-T001-AC-002, P03-S01-T001-AC-003, P03-S01-T001-AC-004 | T002-T009 consume actual verified interfaces; P03-S02/S03 and full stock/history producers remain independent planned work. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P02-S01 owner/session/workspace controls and P02-S02 UI/settings handoffs; P01 real schema/runner/harness | Entry/action gate before consuming each interface | See parent phase P03-ENTRY-003 and P03-GATE-001; verify actual authored predecessor tasks and required safe target | NOT RUN; existing planned tasks unexecuted | Inspect actual producer task/source/evidence; record exact missing capability | Verify consumed prerequisites; do not invent or implement a duplicate owner/control/runner |
| This task's readiness inspection | Earned output, not entry prerequisite | Actual readiness/safe context/source and next task identified | No earned output | Do not demand this task's own successful inspection before starting that inspection | Run only authorized read/qualification work; do not start dependent action prematurely |
| Later normal P04-P09 source/stock services and P10-P13 integration/public/host qualification | Downstream; not reversed entry | Use same canonical product/currency/eligibility/read interfaces; full source/snapshot/stock races/history through actual normal services | UNBOUND actual receiving atomic associations; NOT RUN | Keep precise later branches open; no fake accepted fixture or orphan stock | Do not claim current primitive/API/UI checks verify later normal source, public, host or release scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual P02/P01 source/config/contracts/schema/runner/UI/harness and evidence | No application artifacts at authoring | Inspect current access, same-session controls/currency/plan, compiled web/contracts and owned real target | Reuse canonical owners; no fake producer or duplicate infrastructure |
| This sprint and existing phase/D37/PROGRESS/HANDOFF/DEC/BLK | Existing documentation | Actual task/worktree/source/input/readiness during execution | Only requested Markdown now |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual instructions/Git/worktree/status and real needed P02/P01 source/API/DB/UI/check proof; preserve unrelated edits and one-active-task ownership.
2. Read exact D14/D12/D13/D29-D31 and P03 archive/read/fixture boundaries, then actual manifests/lockfile/scripts before commands. Categories/units remain text, not new modules.
3. Establish explicit synthetic owner/workspace/currency/timezone/origin/security inputs and independent exact replica/run/worker/app capability with installed constraints.
4. Require actual P02 guarded plan service for any Pro fixture; product CRUD works on both plans. Do not directly patch plan or infer real private settings.
5. Verify needed canonical read/eligibility ports stage by stage. Zero-warehouse setup and later supplier/location/stock service availability are not reversed entry dependencies; current required product/read functionality still needs real code.
6. Record exact source/context/missing producer/next action, retaining C32-01 report-only correction and every actually consumed contract; current authoring runs no implementation task.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S01-T001-AC-001 | Needed producer inspected | Actual current authority/security/currency/control/shared UI/real harness capability matches source; missing consumed scope stays open | P03-ENTRY-003; AS-018-C01 | P03-S01-T001-VERIFY-001 |
| P03-S01-T001-AC-002 | Safe synthetic target established | Explicit fixed inputs and independent run/app/DB descriptor/capability/constraints before action | D34 section 4; D35 | P03-S01-T001-VERIFY-002 |
| P03-S01-T001-AC-003 | Future service absent | No false entry cycle or fake stock/history/read/owner/plan success; exact needed current implementation owner identified | P03-GATE-009/011; SG-04 | P03-S01-T001-VERIFY-003 |
| P03-S01-T001-AC-004 | Readiness/handoff recorded | Actual task/worktree/source/evidence/limits and concrete next ready step, no runtime result invented | AS-018-C07; D37/protocol | P03-S01-T001-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t001). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S01-T002

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement exact product contracts, normalization and canonical persistence mapping**

- [x] P03-S01-T002 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t002) |

#### 1. Objective and scope

Implement meaningful product input/output/query/scalar mapping and canonical model/repository interfaces using actual installed P01 schemas/indexes. Do not duplicate the product model or create category/unit collections.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-001/002; BR-003/004/025; NFR-004/011; AS-017-C02; AS-015-C04 supporting | D14 sections 3-5/9-10; D29 sections 2-4/6.1/15-16; D30 sections 2/4-6/8/14; D04 module/exports | Implement meaningful product input/output/query/scalar mapping and canonical model/repository interfaces using actual installed P01 schemas/indexes. Do not duplicate the product model or create category/unit collections. | P03-S01-T002-AC-001, P03-S01-T002-AC-002, P03-S01-T002-AC-003, P03-S01-T002-AC-004, P03-S01-T002-AC-005 | T003-T011 consume the same exact product schemas/model/public ports; no category/unit API, stock field, automatic index repair or duplicate validation. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S01-T001](#p03-s01-t001) | Before consuming that earned output | Verify the actual P02/P01 product execution handoff; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| Later normal P04-P09 source/stock services and P10-P13 integration/public/host qualification | Downstream; not reversed entry | Use same canonical product/currency/eligibility/read interfaces; full source/snapshot/stock races/history through actual normal services | UNBOUND actual receiving atomic associations; NOT RUN | Keep precise later branches open; no fake accepted fixture or orphan stock | Do not claim current primitive/API/UI checks verify later normal source, public, host or release scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/ product/query/selection/preview public schemas and tests | PLANNED; reuse actual compiled package | Exact D30 ProductCreate/Patch/Product/ProductQuery/Expected/ArchivePreview boundaries and normalization | No copied feature Zod DTOs, server imports or invented wire fields/enums |
| backend/src/modules/products/ validation/mapper/model/repository/public owners | PLANNED on actual P01 product model/constraints | Exact scoped identity/Long/BigInt/nullable/text/currency/revision/search mapping | No request-time index setup, duplicate product store or mass assignment |
| contracts tests; backend unit/integration mapping/constraint checks | PLANNED | Independent canonical/boundary/BSON/null/precision/index oracle | Metadata/model intention alone not actual API/constraint proof |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual P01 products model/validator/uq_products_workspace_sku and public package exports; reuse them and correct consumed producer gaps in their owning source before claiming readiness.
2. Implement exact SKU outer-trim/ASCII uppercase/finite 64-character code, NFC/name/category/unit bounds, required whole threshold/default amounts and optional category null contract.
3. Keep required numeric blank invalid versus explicit 0 valid; exact source bounds/minor-unit Currency pair, no exponent/fraction/unsafe coercion, price>cost rule or universal two-decimal assumption.
4. Implement ProductCreate reviewed currency; ProductPatch forbids SKU/status/stock/ownership, requires currency iff either default amount supplied and forbids it otherwise. Require at least one editable field/original expectedRevision.
5. Provide explicit safe Product/public revision/status/unit-use/archived DTO and normalized query/error mappings without exposing raw Mongoose/controls/bigint/secret fields.
6. Use canonical model-scoped repository/public types with nonoptional trusted workspace/session/deadline for mutations, no sibling internals/sessionless fallback.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S01-T002-AC-001 | Product scalar/field parsed | Exact canonical/text/null/blank versus explicit zero/money/Currency representations and independent min-max-adjacent vectors, no arbitrary normalization | AS-017-C02; AS-015-C04 supporting | P03-S01-T002-VERIFY-001 |
| P03-S01-T002-AC-002 | Create/Patch shape differs | Exact currency-if-money/no-currency-otherwise, immutable/privileged fields rejected and original revision preserved | D30 section 8; NFR-004 | P03-S01-T002-VERIFY-002 |
| P03-S01-T002-AC-003 | Canonical storage/unique identity inspected | Actual same-workspace active+archived SKU index/types/search keys and safe mapper agree with D29 | BR-025; D29/D34 | P03-S01-T002-VERIFY-003 |
| P03-S01-T002-AC-004 | Runtime/owner boundary consumed | Public exports resolve in web/API; one canonical model and browser-safe schemas, no category/unit administration | AS-018-C01; D04/D14 | P03-S01-T002-VERIFY-004 |
| P03-S01-T002-AC-005 | Error/DTO mapping used | Finite exact safe codes/context/headers/meta and no raw controls/secret/foreign record leakage | NFR-003/014; D30 | P03-S01-T002-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t002). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S01-T003

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement scoped product lists, details and active selection reads**

- [x] P03-S01-T003 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t003) |

#### 1. Objective and scope

Implement actual GET products/list/detail and narrow active-read interfaces with exact literal search/pagination/observation behavior. Stock/context composition is separately T009, not embedded unbounded history or fabricated catalog totals.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-002; NFR-003/004/007; AS-017-C02; AS-010-C01; V34-05/V31-13 | D14 sections 9-10; D30 sections 3-5/8/14-15; D31 section 16.1; D13 scoped queries | Implement actual GET products/list/detail and narrow active-read interfaces with exact literal search/pagination/observation behavior. Stock/context composition is separately T009, not embedded unbounded history or fabricated catalog totals. | P03-S01-T003-AC-001, P03-S01-T003-AC-002, P03-S01-T003-AC-003, P03-S01-T003-AC-004 | T004-T008 use exact safe current data; T010 UI uses real list/detail. T009 adds canonical stock/movement support without changing Product DTO. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S01-T002](#p03-s01-t002) | Before consuming that earned output | Implement exact product contracts, normalization and canonical persistence mapping; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| Later normal P04-P09 source/stock services and P10-P13 integration/public/host qualification | Downstream; not reversed entry | Use same canonical product/currency/eligibility/read interfaces; full source/snapshot/stock races/history through actual normal services | UNBOUND actual receiving atomic associations; NOT RUN | Keep precise later branches open; no fake accepted fixture or orphan stock | Do not claim current primitive/API/UI checks verify later normal source, public, host or release scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/products/ query/repository/service/controller/routes/public mapper | PLANNED | GET /api/v1/products and /:id, active selection read and finite query/meta/headers | No invented selector endpoint, client workspace/pipeline/sort expression or mutable read |
| backend/tests/unit/ query normalization and integration/ actual scoped reads | PLANNED | Independent canonical IDs/search/accent/filter/tie-break/page/count/security/no-effect oracle | No fake static empty success or undocumented query fallback |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement exact D30 ProductQuery list/default active/archive/all, literal SKU-or-name substring and deterministic allowlisted SKU/name sorting with stable tie-breakers.
2. Apply outer trim/NFC/max100 search and consistent case-insensitive/accent-sensitive normalization; escape regex/operator syntax and reject unknown/malformed/duplicate query values rather than broaden.
3. Scope rows/detail/counts/duplicate-related context to trusted current workspace and same bounded response observation. Return exact success arrays/meta/full matching counts and valid beyond-range empty.
4. Expose only needed active product public read/selection ports for future callers; archived/all browser filters never authorize archived new operational selection.
5. Implement actual GET/HEAD/OPTIONS/Allow/no-store/404 behavior with S01 security/classification; no session/stock/control/balance materialization from ordinary read.
7. Hand safe Product DTO/query contract to UI; detailed inventory/movement/warehouse group semantics remain T009 exact canonical read owner.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S01-T003-AC-001 | Authorized list/detail read | Real matching scoped records/metadata and private 404 behavior, no foreign count/record/error leakage | FR-CAT-002; AS-010-C01 | P03-S01-T003-VERIFY-001 |
| P03-S01-T003-AC-002 | Search/status/sort/page varied | Exact literal case/accent/trim/NFC/status/tie-break/query/page25/max100 and out-of-range behavior, no raw operator or unfiltered fallback | D14 section 9; D30 | P03-S01-T003-VERIFY-002 |
| P03-S01-T003-AC-003 | New operational selection requested | Only active correct scoped identity; archived read remains available as history context, not new admission authority | BR-024; D14 sections 8-9 | P03-S01-T003-VERIFY-003 |
| P03-S01-T003-AC-004 | Read/method/query fails | Exact error/method/header/no-store semantics, no false empty/zero and no data/control/session mutation | NFR-004/007; D30/D31 | P03-S01-T003-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t003). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S01-T004

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement transactional product creation and current-currency admission**

- [x] P03-S01-T004 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t004) |

#### 1. Objective and scope

Implement POST products through real current authority/currency/unique constraints in one bounded transaction. Product defaults are currency-bearing even at zero, and catalog creation never opens stock or establishes permanent posting lock.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-001; BR-004/005/022/025; AS-017-C02; AS-015-C03/C06 supporting; V31-12 | D14 sections 3-4; D12 section 10; D29 section 6.1; D30 sections 6/8; D31 sections 4/6/14.2/15 | Implement POST products through real current authority/currency/unique constraints in one bounded transaction. Product defaults are currency-bearing even at zero, and catalog creation never opens stock or establishes permanent posting lock. | P03-S01-T004-AC-001, P03-S01-T004-AC-002, P03-S01-T004-AC-003, P03-S01-T004-AC-004, P03-S01-T004-AC-005 | T005/T006 use real product creation; P02 settings now observes actual currency-bearing product. No inventory opening or whole-AS currency/posting proof is earned. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S01-T002](#p03-s01-t002) | Before consuming that earned output | Implement exact product contracts, normalization and canonical persistence mapping; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T003](#p03-s01-t003) | Before consuming that earned output | Implement scoped product lists, details and active selection reads; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| Later normal P04-P09 source/stock services and P10-P13 integration/public/host qualification | Downstream; not reversed entry | Use same canonical product/currency/eligibility/read interfaces; full source/snapshot/stock races/history through actual normal services | UNBOUND actual receiving atomic associations; NOT RUN | Keep precise later branches open; no fake accepted fixture or orphan stock | Do not claim current primitive/API/UI checks verify later normal source, public, host or release scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/products/ create service/route/controller and canonical workspaces currency/public collaborators | PLANNED | Current user/workspace/currency control and reviewed Currency, actual unique insert/201 Location | No direct workspace settings/plan patch, nested transaction or stock initializer |
| backend/tests/integration/ create/duplicate/currency-race/rollback cases; unit exact amount validation | PLANNED | Actual real API/replica and independent identity/currency/control/no-effect oracle | Both-plan eligibility; Pro fixtures through real plan service only |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate exact ProductCreate and current private session/CSRF/origin, rejecting client owner/plan/status/stock fields and unexpected Idempotency-Key under D30.
2. In actual P01 runner recheck current session, acquire genuine user/workspace/currency controls before authoritative Currency and data predicates, preserve frozen reviewed input and exact numeric bounds.
3. Insert one active canonical product with unitLocked=false/defaults/threshold/nullable category and exact BSON/revision/provenance under installed workspace SKU uniqueness; no physical balance/reservation/movement/default location.
4. Return committed safe Product, 201+Location/meta only after known acceptance; translate actual named unique conflict safely to same-workspace duplicate context without exposing foreign product.
5. Ensure zero defaults still block later effective different workspace currency; product create does not itself set currencyLock. Real race versus P02 settings yields accepted currency or typed stale/blocker, never relabel entered numbers.
7. Treat lost response as non-keyed current canonical SKU/state/revision inspection, not automatic retry/new SKU/ledger; existence alone not proof of which request created it.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S01-T004-AC-001 | Valid product created | One correct active canonical product/201+Location; exact values and no stock/reservation/movement/first-posting lock side effect | FR-CAT-001; AS-017-C02 | P03-S01-T004-VERIFY-001 |
| P03-S01-T004-AC-002 | Duplicate/archived/foreign SKU | Same-workspace canonical duplicate rejected by installed constraint, archived code retained; foreign identical SKU independent/non-disclosing | BR-025; V34-05 | P03-S01-T004-VERIFY-002 |
| P03-S01-T004-AC-003 | Currency admission races settings | One legal ordering with original exact Currency/money and zero-default guard; no partial product/settings or relabel | BR-005/022; AS-015-C03/C06 product branch | P03-S01-T004-VERIFY-003 |
| P03-S01-T004-AC-004 | Invalid/security/after-write failure | Exact safe validation/auth/method/key/integrity failure and full abort including controls, no partial stock/material write | NFR-004/005; D30/D31 | P03-S01-T004-VERIFY-004 |
| P03-S01-T004-AC-005 | Create delivery uncertain | No automatic duplicate/clone/key, current authorized canonical lookup used with honest provenance limits | NFR-008; D14 section 10 | P03-S01-T004-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t004). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S01-T005

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement canonical product selection, unit-use and snapshot collaborators**

- [x] P03-S01-T005 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t005) |

#### 1. Objective and scope

Provide the one real product public interface for new reviewed selection, retained source snapshot and monotonic first unit use within the caller's complete transaction. Qualify the bounded collaborator without pretending later PO/SO/count/stock services already exist.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-006/024; NFR-004/005; AS-009-C01/C06 supporting; AS-015-C05 supporting; P03-EXIT-008/015 | D14 sections 5-6/12; D29 sections 3-4/6.1; D30 section 6; D31 sections 6/14.1; D04 public module boundaries | Provide the one real product public interface for new reviewed selection, retained source snapshot and monotonic first unit use within the caller's complete transaction. Qualify the bounded collaborator without pretending later PO/SO/count/stock services already exist. | P03-S01-T005-AC-001, P03-S01-T005-AC-002, P03-S01-T005-AC-003, P03-S01-T005-AC-004, P03-S01-T005-AC-005 | T006/T008 share canonical product guard; P04-P09 must use this interface for every relevant admitted/retained/removed dependency and qualify real source/stock history. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S01-T002](#p03-s01-t002) | Before consuming that earned output | Implement exact product contracts, normalization and canonical persistence mapping; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T003](#p03-s01-t003) | Before consuming that earned output | Implement scoped product lists, details and active selection reads; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T004](#p03-s01-t004) | Before consuming that earned output | Implement transactional product creation and current-currency admission; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| Later normal P04-P09 source/stock services and P10-P13 integration/public/host qualification | Downstream; not reversed entry | Use same canonical product/currency/eligibility/read interfaces; full source/snapshot/stock races/history through actual normal services | UNBOUND actual receiving atomic associations; NOT RUN | Keep precise later branches open; no fake accepted fixture or orphan stock | Do not claim current primitive/API/UI checks verify later normal source, public, host or release scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/products/ public eligibility/read/snapshot/unit-use services and scoped repository | PLANNED | Nonoptional current workspace/actor/session/deadline, genuine product control and exact select/retain behavior | No nested commit, standalone unit-lock endpoint, client snapshot acceptance or competing product model |
| backend/tests/unit/ snapshot policy and integration/ real collaborator/control cases | PLANNED | Independent reviewed version/unit/default/snapshot/control and bounded source-witness/abort/race vectors | Coherent nonstock test composition only, no fake physical history or production temporary source writer |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement exact ProductSelect/ProductRetain contract under actual user/workspace/currency context and genuine sorted product eligibility increment in caller's P01 business session.
2. New select validates in-scope active product/current reviewed public revision/unit/currency and copies only source-owned required fields. Retain is allowed only for same already-saved source identity, preserves saved descriptive/default/currency facts and rechecks owning lifecycle/unit rules.
3. Implement monotonic unitLocked=false->true on first actual persisted operational use with proper public material revision advancement once; repeated use touches only required controls. Preserve the originally reviewed descriptive ProductSnapshot version through this own lock advancement.
4. Never clear use fact due to zero/cancellation/archive or mutate stock/source/accepted history from a master collaborator. An impossible retained unit mismatch fails as exact integrity contract, not conversion or silent snapshot rewrite.
6. For real positive use/race proof, use only an explicitly labeled trusted isolated caller-contract test with coherent nonstock metadata/source witness, full required controls and installed schemas, or abort-only transaction observations where appropriate. Do not commit a free-floating use claim or fabricate an accepted receipt/count/movement.
7. Keep actual normal PO/SO/count/materialized-balance first-reference/freeze/end-to-end races assigned to P04-P09 consumers on this same implementation. A primitive witness is not normal service acceptance.
8. Record exact public interface/frozen values/revision/session assertions and later consumer obligations; T006/T008 use same product fence.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S01-T005-AC-001 | New reviewed product selected | Current active same-workspace reviewed product/unit/currency passes and exact source-required snapshot copied; foreign/stale/archived rejected | BR-024; D30 section 6/D31 section 14.1 | P03-S01-T005-VERIFY-001 |
| P03-S01-T005-AC-002 | Retained source selected | Only exact saved same source/product retains frozen values despite permitted current metadata/default change, required eligibility/unit still checked | BR-006; AS-009-C01 supporting | P03-S01-T005-VERIFY-002 |
| P03-S01-T005-AC-003 | First/repeated unit use | Monotonic true fact/proper one visible revision advance and genuine eligibility increments; own lock change does not stale/rewrite reviewed snapshot | D29 section 4/D31 section 6; P03-EXIT-008 | P03-S01-T005-VERIFY-003 |
| P03-S01-T005-AC-004 | Unit/metadata/control conflict | Separate real attempts yield valid ordered result/original review and complete rollback, no no-op fence/sessionless fallback or nested commit | AS-009-C06 supporting; NFR-005 | P03-S01-T005-VERIFY-004 |
| P03-S01-T005-AC-005 | Interface/history/privacy reviewed | No public lock/unlock/raw snapshot/stock side effect; future producers must use same complete context and controls | AS-015-C05 supporting; D04/D14 | P03-S01-T005-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t005). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S01-T006

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement atomic product edits with unit, currency and revision guards**

- [x] P03-S01-T006 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t006) |

#### 1. Objective and scope

Implement PATCH product as one real non-keyed revision-protected atomic change with correct price-context and unit-use guards, no silent SKU/status/ownership update or historical cascade.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-001; BR-004/005/006/022/024; AS-017-C02; AS-015-C03/C06 scoped; V34-05/V31-12 | D14 sections 3/5-6; D12 section 10; D29 section 6.1; D30 sections 6/8; D31 sections 6/14.1-14.2/15 | Implement PATCH product as one real non-keyed revision-protected atomic change with correct price-context and unit-use guards, no silent SKU/status/ownership update or historical cascade. | P03-S01-T006-AC-001, P03-S01-T006-AC-002, P03-S01-T006-AC-003, P03-S01-T006-AC-004, P03-S01-T006-AC-005 | T007/T008 operate on current exact Product revision; T010/T011 render true dirty/unit/currency/stale/outcome behavior using this service. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S01-T002](#p03-s01-t002) | Before consuming that earned output | Implement exact product contracts, normalization and canonical persistence mapping; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T004](#p03-s01-t004) | Before consuming that earned output | Implement transactional product creation and current-currency admission; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T005](#p03-s01-t005) | Before consuming that earned output | Implement canonical product selection, unit-use and snapshot collaborators; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| Later normal P04-P09 source/stock services and P10-P13 integration/public/host qualification | Downstream; not reversed entry | Use same canonical product/currency/eligibility/read interfaces; full source/snapshot/stock races/history through actual normal services | UNBOUND actual receiving atomic associations; NOT RUN | Keep precise later branches open; no fake accepted fixture or orphan stock | Do not claim current primitive/API/UI checks verify later normal source, public, host or release scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/products/ edit service/route/repository/mapper plus workspaces currency public collaborator | PLANNED | Current access, genuine user/workspace/product controls, original revision and exact ProductPatch | No mass assignment, independent per-field partial save, optimistic stock or code/price history rewrite |
| backend/tests/unit/ edit policy; integration/ actual edit/currency/unit/stale/no-op/rollback | PLANNED | Independent full product/workspace/source/control before/after state and real mutable-order assertions | Source-witness tests labeled; actual later order/posting integration not fabricated |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate exact ProductPatch with expectedRevision and one or more eligible fields: SKU/status/stock/ownership always forbidden; currency required iff any default amount supplied and forbidden otherwise.
2. Revalidate current session/security per body and acquire genuine user/workspace/applicable currency/product controls before reading mutable predicates in same P01 runner context.
3. Check active state/original public revision, exact reviewed Currency pair when money context supplied, checked amounts/threshold/text/null rules and unitLocked=false for an effective unit change. An unchanged unit may accompany other valid fields.
4. Apply all allowed material fields/revision/provenance atomically; fresh same-value changed:false preserves material public revision/time while required internal controls remain truthful. Stale same-value still conflicts.
5. Preserve immutable SKU/workspace/status/use facts and all existing source line/price/name/unit/currency/history values; edit never initializes balance/reservation/movement or creates currencyLock.
7. Keep original review through bounded retries, safe typed denial and no fallback save; actual normal source currency/first-use/frozen 1250 histories remain assigned later.
8. Map known acceptance before encoding/refresh and non-keyed response loss to current revision/state inspection, not automatic retry or ledger. Hand exact response/error contracts to UI.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S01-T006-AC-001 | Permitted material edit/no-op | Whole correct allowed save or fresh unchanged result, proper public/internal revisions and no SKU/status/source/stock changes | FR-CAT-001; AS-017-C02 | P03-S01-T006-VERIFY-001 |
| P03-S01-T006-AC-002 | Price context absent/present/stale | Exact conditional currency fields/current pair; actual settings conflict cannot relabel defaults or partially apply name/category | BR-005/022; AS-015-C03/C06 product branch | P03-S01-T006-VERIFY-002 |
| P03-S01-T006-AC-003 | Unit locked/unlocked/unchanged | Effective change only before use, unchanged allowed; first-use/metadata race yields valid order without clearing lock or rejecting own snapshot change | BR-024; D14 section 6/D31 | P03-S01-T006-VERIFY-003 |
| P03-S01-T006-AC-004 | Invalid/archived/stale/foreign/fault | Safe exact 422/409/404/security/integrity mapping and complete material/control rollback, no silent field drop/rebase | NFR-004/005; D30/D31 | P03-S01-T006-VERIFY-004 |
| P03-S01-T006-AC-005 | History/outcome boundary checked | No existing snapshot/amount cascade, accepted edit distinct from refresh failure and later error does not settle earlier unknown | BR-006; NFR-008 | P03-S01-T006-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t006). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S01-T007

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement full canonical archive predicates and read-only preview**

- [x] P03-S01-T007 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t007) |

#### 1. Objective and scope

Implement complete product archive eligibility and GET archive-preview across canonical stock/commitment/open source scope, with exact bounded blockers and no read-side effects. Future source producer writes must consume the same controls and extend integration proof.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-003; BR-020/024; AS-009-C04/C06 supporting; V31-11; P03-EXIT-012 | D14 section 8; D17-D22 lifecycle/read owners; D29 source models; D30 sections 8/14; D31 sections 6/14.1/16.1 | Implement complete product archive eligibility and GET archive-preview across canonical stock/commitment/open source scope, with exact bounded blockers and no read-side effects. Future source producer writes must consume the same controls and extend integration proof. | P03-S01-T007-AC-001, P03-S01-T007-AC-002, P03-S01-T007-AC-003, P03-S01-T007-AC-004, P03-S01-T007-AC-005 | T008 reuses the complete predicate inside real mutation controls. T009 may share canonical read owners; later P04-P09 producers extend actual physical/history/race assertions. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S01-T003](#p03-s01-t003) | Before consuming that earned output | Implement scoped product lists, details and active selection reads; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T005](#p03-s01-t005) | Before consuming that earned output | Implement canonical product selection, unit-use and snapshot collaborators; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| Later normal P04-P09 source/stock services and P10-P13 integration/public/host qualification | Downstream; not reversed entry | Use same canonical product/currency/eligibility/read interfaces; full source/snapshot/stock races/history through actual normal services | UNBOUND actual receiving atomic associations; NOT RUN | Keep precise later branches open; no fake accepted fixture or orphan stock | Do not claim current primitive/API/UI checks verify later normal source, public, host or release scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/products/ archive policy/preview/read composition/public service | PLANNED | Whole authorized product scope, exact finite canonical dependencies and read-only ArchivePreview DTO | No visible-page/warehouse filter clearance, preview lease or duplicate stock/history store |
| inventory/purchasing/sales/transfers/counts/ canonical public dependency query collaborators | PLANNED early read support where absent | Actual scoped complete quantity/active commitment/nonterminal source queries using caller read/transaction context | No sibling-internal import, fake static empty result, temporary business writer or unbounded document dump |
| backend/tests/unit/ independent predicate matrix; integration/ actual preview/query/failure/no-effect cases | PLANNED | All source-state branches at honest actual query/policy/available-service layer with bounded examples/counts | No orphan positive stock/fake posted/transit history; normal physical/source cases later services |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement canonical product predicate: all bin H/R zero/no unmatched active reservation, no receivable PO/transit quantities and no nonterminal PO/SO/transfer/count including drafts, using exact D31 stored state families.
2. Read across entire authorized product workspace, every relevant bin/warehouse/source and full matching records, not caller UI filters/pages or sums of available alone.
3. Use narrow public queries in canonical inventory/purchasing/sales/transfers/counts owners under D29/D30, creating required actual read support there if absent. Keep source type/state/quantity validation and required reads fail-closed on integrity/unavailability.
4. Implement GET /products/:id/archive-preview with correct missing/foreign/current/alreadyArchived/eligible/blockers under one bounded read observation and no user/workspace/product control, session or balance writes.
5. Return every applicable exact D30 category/count and bounded safe TargetRef examples/truncation, maximum 10 groups/25 total examples; don't invent incoming/transit category enums or arbitrary hrefs.
6. Terminal history/zero rows/posted zero-count alone must not block, while zero A with nonzero H/R and source zero unresolved transit cannot clear. Catalog monetary data continues to block later currency change even after archive.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S01-T007-AC-001 | Eligible/blocking product evaluated | Complete exact stock/commitment/incoming/transit/nonterminal matrix covers full scope with correct terminal/zero-history distinction | FR-CAT-003; AS-009-C04; D31 section 14.1 | P03-S01-T007-VERIFY-001 |
| P03-S01-T007-AC-002 | Hidden bin/page/warehouse or required read fails | No incomplete-scope clearance or zero from failure; integrity/unavailable safe denial | BR-020/024; NFR-007 | P03-S01-T007-VERIFY-002 |
| P03-S01-T007-AC-003 | Preview called/method varied | Actual safe bounded read-only DTO/headers/status and no business/control/session/balance mutation | D30 section 8; D31 section 16.1 | P03-S01-T007-VERIFY-003 |
| P03-S01-T007-AC-004 | Blocker categories/count/examples exceed display | All categories/true full counts retained, exact source bounds/truncation/authorized links and no raw/foreign payload | D30 ArchivePreview/BlockerGroup | P03-S01-T007-VERIFY-004 |
| P03-S01-T007-AC-005 | Canonical collaborator boundary reviewed | Real source-owned queries/no stubs or duplicate storage; preview not a reservation and later producers must share eligibility controls | P03-GATE-008/009/010; D04 | P03-S01-T007-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t007). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S01-T008

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement transactional archive, repeated archive and retained identity**

- [x] P03-S01-T008 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t008) |

#### 1. Objective and scope

Implement final non-keyed product archive as a genuine controlled revision-protected transaction, preserving SKU/default currency/unit-use/history/zero identity with safe no-op/stale and no force/delete/restore.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-003; BR-020/022/024/025; AS-009-C04/C06 scoped; V31-11/V34-05 | D14 section 8; D29 archive/use/identity; D30 section 8; D31 sections 4/6/14.1/15 | Implement final non-keyed product archive as a genuine controlled revision-protected transaction, preserving SKU/default currency/unit-use/history/zero identity with safe no-op/stale and no force/delete/restore. | P03-S01-T008-AC-001, P03-S01-T008-AC-002, P03-S01-T008-AC-003, P03-S01-T008-AC-004, P03-S01-T008-AC-005 | T010/T011 wire actual archive effects and preview/blockers. Every future product dependency uses T005 guard and must qualify real source/stock admission races. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S01-T005](#p03-s01-t005) | Before consuming that earned output | Implement canonical product selection, unit-use and snapshot collaborators; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T006](#p03-s01-t006) | Before consuming that earned output | Implement atomic product edits with unit, currency and revision guards; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T007](#p03-s01-t007) | Before consuming that earned output | Implement full canonical archive predicates and read-only preview; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| Later normal P04-P09 source/stock services and P10-P13 integration/public/host qualification | Downstream; not reversed entry | Use same canonical product/currency/eligibility/read interfaces; full source/snapshot/stock races/history through actual normal services | UNBOUND actual receiving atomic associations; NOT RUN | Keep precise later branches open; no fake accepted fixture or orphan stock | Do not claim current primitive/API/UI checks verify later normal source, public, host or release scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/products/ archive service/route/controller/public guard | PLANNED | POST /products/:id/archive exact Expected, controls then complete current predicates and atomic Archive state/provenance | No mandatory reason, cleanup action, Idempotency-Key/ledger or SKU release |
| backend/tests/integration/ actual archive/preview-stale/edit/use/control race/fault/repeat cases | PLANNED | Real available writer/guard overlap and independent identity/material/control/source preservation | Physical/posting/history/race extension through normal later services, not fabricated fixtures |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate current security/exact Expected and non-keyed contract. In P01 bounded runner reacquire current session, genuine user/workspace/product eligibility, original expectedRevision and exact state before new-action predicate reads.
2. Re-evaluate T007 full canonical blockers within same actual session after fences; never accept a stale successful preview, preloaded candidate set, selected warehouse/page or no-op fence.
3. On eligible active record atomically persist only required product archive/material revision/actor/time plus controls, retaining SKU/currency/defaults/unitLocked and every source/stock/zero/history reference.
4. Fresh current already-archived response follows exact changed:false semantics without material revision/time/provenance churn; stale still 409. Required integrity/relationship failure remains safe, no implicit restore.
5. Blocked/fault/zero-match aborts whole tentative material/control work; no line catch-and-continue, nested commit, direct stock/price/reference cleanup or fallback save.
7. Return known committed detail, 200 with correct meta/headers; after loss inspect current record/revision/state/blocks before deliberate resubmit, no stock marker/replay claim.
8. Hand archived detail/read/selector/no-op/blocked/unknown contracts to UI and future active selection consumers.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S01-T008-AC-001 | Clear active product archived | Actual atomic archive/detail, 200 with identity/SKU/default currency/use/zero/source data retained and no stock/history cleanup | FR-CAT-003; AS-009-C04 | P03-S01-T008-VERIFY-001 |
| P03-S01-T008-AC-002 | Preview stale/blocker/current admission changed | Final same-session full recheck rejects after genuine fences; no retained preview grant or partial effect | BR-020/024; AS-009-C06 scoped | P03-S01-T008-VERIFY-002 |
| P03-S01-T008-AC-003 | Fresh repeated/stale/forbidden archive | Exact changed:false for current alreadyArchived, stale 409, no restore/delete/reason/key loophole or SKU reuse | D30 section 8; BR-025 | P03-S01-T008-VERIFY-003 |
| P03-S01-T008-AC-004 | Fault/competing writer/control fails | Whole material/provenance/control rollback or one valid ordered outcome; original revision kept, no no-op fence | NFR-005; D31 | P03-S01-T008-VERIFY-004 |
| P03-S01-T008-AC-005 | Archived reads/uncertain result consumed | Read-only/history-safe detail/new-select denial and honest current-authorized outcome inspection; no clone/key/delete workaround | NFR-008; D14 section 10 | P03-S01-T008-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t008). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S01-T009

Implementation update (2026-12-10): Shared populated inventory/movement contract corrections are assigned to P04-S01-T002/T011; master CRUD is implemented.

**Implement canonical product stock and movement read composition**

- [ ] P03-S01-T009 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations`; canonical read implementation `f5f95a2` (defect fixes `0ab1c69`, tests/UI `5a8ed6f`); merged to `main` at `fca208d` |
| Execution/evidence | Implementation commit `f5f95a2`; aggregate automated run `Evidence/P03/P03-EXIT/20261209T072000Z-r01` (not bound to these VERIFY rows) |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t009) |

#### 1. Objective and scope

Supply real canonical bounded stock/movement reads required by product detail, including successful known-zero/no-warehouse/error states. Reuse or complete existing exact read owners; do not add an undocumented product-stock API or depend on successful future posting to build a read interface.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-002; NFR-003/004/007; AS-017-C02/C06 supporting; P03-EXIT-014 | D14 section 7; D17/D23 bounded stock/history observations; D29 balances/movements/source models; D30 sections 5/12; D31 section 16.1 | Supply real canonical bounded stock/movement reads required by product detail, including successful known-zero/no-warehouse/error states. Reuse or complete existing exact read owners; do not add an undocumented product-stock API or depend on successful future posting to build a read interface. | P03-S01-T009-AC-001, P03-S01-T009-AC-002, P03-S01-T009-AC-003, P03-S01-T009-AC-004, P03-S01-T009-AC-005 | T010 consumes genuine product-scoped stock/movement reads. P04/P10 extend/qualify same owner with normal accepted nonzero/incoming/transit/history; no inventory write/whole report acceptance earned. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S01-T002](#p03-s01-t002) | Before consuming that earned output | Implement exact product contracts, normalization and canonical persistence mapping; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T003](#p03-s01-t003) | Before consuming that earned output | Implement scoped product lists, details and active selection reads; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| Later normal P04-P09 source/stock services and P10-P13 integration/public/host qualification | Downstream; not reversed entry | Use same canonical product/currency/eligibility/read interfaces; full source/snapshot/stock races/history through actual normal services | UNBOUND actual receiving atomic associations; NOT RUN | Keep precise later branches open; no fake accepted fixture or orphan stock | Do not claim current primitive/API/UI checks verify later normal source, public, host or release scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/inventory/ canonical public read/repository/mapper and exact existing D30 read routes as needed | PLANNED early supporting read code | Product-scoped calls to GET inventory/movements/detail contracts with genuine canonical rows/meta/known-zero identities | No duplicate read model, new product history endpoint, report/CSV/dashboard or stock writer |
| products/ detail read composition and frontend-compatible exact contracts | PLANNED | Explicit scoped bounded warehouse/bin/product filters and stable source/link identities | Product DTO not silently widened with unbounded stock/history arrays |
| backend/tests/integration/ current product/zero/foreign/read failure/observation and unit/query-expression oracles | PLANNED | Real coherent nonstock/zero metadata and exact independent DTO/group/page/count/query behavior | Full nonzero/accepted/incoming/transit/history integration later through real normal services |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect/reuse actual inventory public reads. Implement needed actual queries/projections under inventory owner and exact D17/D30 finite DTO/query/method/error contract if exposed now; no lax product-only substitute or ad hoc endpoint.
2. Query real canonical balances/movements plus authorized product/warehouse/bin identities. Successful missing eligible active rows project exact warehouseZero/binZero/null balanceId/revision/displayKey, never fake durable balance identities or GET materialization.
3. Handle zero active warehouses as explicit setup, active missing stock as authoritative known-zero only after all required reads succeed, and missing/foreign/archived/wrong-parent/data-integrity behavior exactly from source.
4. Maintain bounded primary observation for rows/full matching counts/full matching visible-group totals and separately warehouse-wide incoming/transit context before bin narrowing. No page-derived totals/cross-product-unit sum or failed query becomes 0.
5. Preserve warehouse available<=product threshold inclusive rule, not per-bin/global pooled threshold; incoming/transit do not inflate available. Do not add low-stock report/dashboard/export feature.
6. Implement exact scoped movement pagination/detail/link mapping and frozen-versus-current labels without synthesizing movements from reservation/use/catalog changes. Full posted DTO projection vectors labeled, no fake stored accepted history.
8. Hand real read contracts to T010 and actual P04/P10 extension owners; final full populated low-stock/incoming/transit/movement/source integration remains required later.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S01-T009-AC-001 | Real product stock query succeeds | Exact scoped finite DTO/groups/meta and real eligible known-zero/no-warehouse setup, no fake balance ID/revision or write | FR-CAT-002; D30 section 12 | P03-S01-T009-VERIFY-001 |
| P03-S01-T009-AC-002 | Warehouse/bin/page/low-stock filters apply | Correct product/unit/warehouse scope/full matching sums and inclusive active warehouse threshold before bin narrowing | AS-017-C06 supporting; D14 section 7 | P03-S01-T009-VERIFY-002 |
| P03-S01-T009-AC-003 | Read/linked state fails | Unavailable/integrity/not-found/foreign/wrong-parent errors not empty or zero; archived inconsistent nonzero not hidden | NFR-003/007; D30/D31 | P03-S01-T009-VERIFY-003 |
| P03-S01-T009-AC-004 | Movement/history read used | Exact bounded canonical reads/recorded labels/source links, no catalog/reservation-generated movement or new endpoint | FR-CAT-002; D17/D30 | P03-S01-T009-VERIFY-004 |
| P03-S01-T009-AC-005 | Canonical layer and consumer ready | Actual source-owned read code/no stubs/duplicate model, product/detail DTO finite and full exposed read contract upheld | P03-GATE-009; D04 | P03-S01-T009-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t009). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S01-T010

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement real product list, detail and create/edit screens**

- [x] P03-S01-T010 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t010) |

#### 1. Objective and scope

Wire real /app/products list/new/detail/edit and current stock/history context to actual APIs/shared P02 UI, with correct SKU/unit/currency controls and no fake stock or category/unit administration. Archive UI follows T011.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-001/002; FR-APP-001/002; NFR-004/006/007/008; AS-017-C02/C07/C08/C09 | D14 section 11; D07 query/forms/epoch/outcome; D26/D27; D28 sections 5-6/8.1; D30 exact product APIs | Wire real /app/products list/new/detail/edit and current stock/history context to actual APIs/shared P02 UI, with correct SKU/unit/currency controls and no fake stock or category/unit administration. Archive UI follows T011. | P03-S01-T010-AC-001, P03-S01-T010-AC-002, P03-S01-T010-AC-003, P03-S01-T010-AC-004, P03-S01-T010-AC-005 | T011 completes real archive/blocker/non-keyed recovery interaction. T012 qualifies complete product flows/browser/AT; later feature pages remain separate. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S01-T003](#p03-s01-t003) | Before consuming that earned output | Implement scoped product lists, details and active selection reads; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T004](#p03-s01-t004) | Before consuming that earned output | Implement transactional product creation and current-currency admission; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T005](#p03-s01-t005) | Before consuming that earned output | Implement canonical product selection, unit-use and snapshot collaborators; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T006](#p03-s01-t006) | Before consuming that earned output | Implement atomic product edits with unit, currency and revision guards; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T009](#p03-s01-t009) | Before consuming that earned output | Implement canonical product stock and movement read composition; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| Later normal P04-P09 source/stock services and P10-P13 integration/public/host qualification | Downstream; not reversed entry | Use same canonical product/currency/eligibility/read interfaces; full source/snapshot/stock races/history through actual normal services | UNBOUND actual receiving atomic associations; NOT RUN | Keep precise later branches open; no fake accepted fixture or orphan stock | Do not claim current primitive/API/UI checks verify later normal source, public, host or release scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/products/ api/queryKeys/queries/forms/components and pages/products/ thin route wrappers | PLANNED | Actual list/detail/create/edit and stock/movement reads/scoped links, exact URL/query/form baselines | No mutable global product clone, optimistic facts, stock input, category/unit registry or valuation view |
| frontend/tests/ and tests/e2e/ actual product CRUD/search/detail/error states | PLANNED | Independent API-backed results/dirty/refetch/invalid/duplicate/unit/currency/zero/setup/unknown cases | No mocked successful backend credited as full API/stock/history proof |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Wire exact D28 routes and P02 auth/query/transport/semantic form/table/selector/outcome primitives to real list/detail/create/edit contracts.
2. Implement literal SKU/name search and active/archived/all finite URL state, default stable sort/page 25/max 100, 300 ms IME-safe search/history/reset, truthful matching totals and no cross-query/scope placeholder.
3. Render canonical SKU/name/category/unit/status/current defaults/threshold and actual product-scoped warehouse/bin stock/context. Keep known-zero/no-warehouse/loading/empty/failure/stale distinct and source/filtered links scoped; future full inventory/movement pages not called complete.
4. Create form displays canonical immutable SKU/unit/current workspace currency, zero numeric valid/blank invalid and currency-data consequence. Do not add opening stock, per-product currency chooser, price>cost or irreversible posting review for ordinary catalog save.
5. Edit keeps SKU read-only and absent from PATCH, unit change only when eligible, exact conditional currency field when prices submitted, original public revision preserved through dirty refetch/stale 409.
6. Submit once via real create/edit services; reset only accepted values and invalidate current product/detail/list/selector/affected implemented reads and workspace currency eligibility inside original scope.
7. Preserve accepted result separately from refresh failure; no automatic retry/clone/new SKU or old response overwriting newer epoch/revision. T011 completes user-visible uncertain create/edit/archive and archive dialog.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S01-T010-AC-001 | Actual list/query/page navigated | Correct server results/scope/count/URL/default/reset/back-forward/IME and no false zero/old-filter rows | FR-CAT-002; AS-017-C02/C07 | P03-S01-T010-VERIFY-001 |
| P03-S01-T010-AC-002 | Create product submitted | Canonical SKU/value/currency consequence and exact payload, no stock/category/unit admin, real 201 success or useful safe feedback | FR-CAT-001; AS-017-C02 | P03-S01-T010-VERIFY-002 |
| P03-S01-T010-AC-003 | Edit dirty/stale/locked/current value | Original baseline retained, immutable SKU absent, effective unit/currency rules visible, rejection atomic/no silent rebase | AS-017-C02/C08; D14 section 5-6 | P03-S01-T010-VERIFY-003 |
| P03-S01-T010-AC-004 | Product detail stock/history consumed | Actual bounded read/setup/known-zero/error/recorded-vs-current labels and correct scoped links, no fake IDs/page totals | FR-CAT-002; NFR-007 | P03-S01-T010-VERIFY-004 |
| P03-S01-T010-AC-005 | Known acceptance and scope retire | Current correct DTO reset/invalidation; refresh warning separate, old callback/401/toast/nav cannot change newer context | AS-017-C07/C08; AS-010-C05 | P03-S01-T010-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t010). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S01-T011

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement archive confirmation, blocker resolution and honest CRUD outcomes**

- [x] P03-S01-T011 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t011) |

#### 1. Objective and scope

Complete actual product archive dialog and product create/edit/archive response-loss/review behavior using shared route-lived nonphysical outcome infrastructure. No blind duplicate create, force archive, mandatory reason or stock-key recovery promise.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-003; NFR-006/007/008/014; AS-009-C04; AS-017-C02/C07/C08/C09 | D14 sections 8/10-11; D07/D13 access/outcome; D27 dialogs/blockers; D28 products/archive routes; D30 section 8 | Complete actual product archive dialog and product create/edit/archive response-loss/review behavior using shared route-lived nonphysical outcome infrastructure. No blind duplicate create, force archive, mandatory reason or stock-key recovery promise. | P03-S01-T011-AC-001, P03-S01-T011-AC-002, P03-S01-T011-AC-003, P03-S01-T011-AC-004, P03-S01-T011-AC-005 | T012 verifies complete real product service/UI scope. P03-S02/S03 reuse shared UI/guard patterns only where contracts match; future source/stock histories remain separate. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S01-T007](#p03-s01-t007) | Before consuming that earned output | Implement full canonical archive predicates and read-only preview; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T008](#p03-s01-t008) | Before consuming that earned output | Implement transactional archive, repeated archive and retained identity; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| [P03-S01-T010](#p03-s01-t010) | Before consuming that earned output | Implement real product list, detail and create/edit screens; exact current interface/verification, not only its checkbox | NONE RECORDED; NOT RUN | Inspect actual producer code, constraints and required assertion before use | Proceed with this task only when its consumed prerequisites pass |
| Later normal P04-P09 source/stock services and P10-P13 integration/public/host qualification | Downstream; not reversed entry | Use same canonical product/currency/eligibility/read interfaces; full source/snapshot/stock races/history through actual normal services | UNBOUND actual receiving atomic associations; NOT RUN | Keep precise later branches open; no fake accepted fixture or orphan stock | Do not claim current primitive/API/UI checks verify later normal source, public, host or release scope |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/products/ archive dialog/hooks/outcome consumers and actual detail/list actions | PLANNED | Read-only preview/current-blocker display plus deliberate final revision-based submit and retained identity UI | No stale preview grant, cleanup/reset/restore/SKU rename or invented browser archive route |
| frontend/tests/ and tests/e2e/ actual archive/dirty/unknown/current-scope scenarios | PLANNED | Real backend preview/final/blocked/no-op/stale/commit-response-loss/refresh failure | Pure future-history blocker display fixtures labeled; no fake accepted stock result |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Open a controlled product archive dialog naming actual SKU/product, retained-history/code effect and read-only preview with all safe category/count/example/truncation information.
2. Keep pending/failed/stale/blocked/eligible/alreadyArchived distinct; a failed read never becomes eligible. Resolve links via allowed TargetRef/context, not arbitrary href; no force or automatic dependency cleanup.
3. Final submit uses original current reviewed product expectedRevision to actual T008 and independent current security; preview does not reserve eligibility or update frozen revision silently.
4. Render accepted archived detail/list state from authoritative response, preserve read-only history/SKU and remove from new operational selection; current repeated no-op/stale follows source.
5. Use shared route-lived nonphysical owner: known acceptance before refresh, allowed Close view while pending/unknown, old scope callbacks retired. No mandatory reason, Idempotency-Key/journal/queue or navigation-cancels-commit.
6. After uncertain create inspect canonical SKU/current record/provenance without claiming exact request ownership; after uncertain edit/archive inspect current authorized revision/state/blockers before deliberate resubmit. Never invent replacement SKU, automatic clone or new posting intent.
8. Record exact current master outcome versus later physical/order/history integration boundaries and source context.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S01-T011-AC-001 | Archive dialog opened/read fails/blocked | Correct identity/effect and all current safe blockers/counts/links, no eligible-from-error or hidden force/reset/reason requirement | FR-CAT-003; AS-009-C04 | P03-S01-T011-VERIFY-001 |
| P03-S01-T011-AC-002 | Final action changed after preview | Actual service recheck surfaced, original revision retained and atomic safe denial; no preview lease/automatic rebase | BR-020; AS-017-C08 | P03-S01-T011-VERIFY-002 |
| P03-S01-T011-AC-003 | Archive accepted/repeated/stale | Authoritative retained archived detail/selector/list behavior and exact no-op/conflict; no code reuse/delete/restore | AS-017-C02/C07; D30 | P03-S01-T011-VERIFY-003 |
| P03-S01-T011-AC-004 | Create/edit/archive response uncertain | Current identity/state/revision inspection before deliberate next intent, no automatic duplicate/clone/key or false prior-no-effect claim | NFR-008; D14 section 10 | P03-S01-T011-VERIFY-004 |
| P03-S01-T011-AC-005 | Close/refresh/scope changes | Route-lived known/unknown outcome and accessible focus/reachable close remain, accepted-refresh warning separate and no retired private callback | AS-017-C07/C08/C09; AS-010-C05 | P03-S01-T011-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t011). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S01-T012

**Qualify real product currency, unit, archive, read and UI invariants — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S04-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t012) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P03-S01-T013

**Reconcile product sprint evidence and exact master/stock consumer handoff — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S04-T013](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t013) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.


## 8. Sprint implementation completion

All active implementation tasks must be DONE with their scoped consumers and buildability intact. Migrated routing entries are excluded. Pending P14 checks do not block this sprint. Briefly record source changes, real implementation blockers and the exact next action; regenerate progress.

## Legacy section anchors

<a id="p03-s01---products-categories-units-and-pricing"></a>
<a id="1-sprint-objective-outcomes-and-scope"></a>
<a id="2-authority-and-exact-contract-reading"></a>
<a id="3-requirement-and-acceptance-contribution"></a>
<a id="31-contract-checklist-for-this-sprint"></a>
<a id="32-current-proof-and-later-normal-service-qualification"></a>
<a id="33-planned-file-ownership-map"></a>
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
<a id="7-sprint-integration-and-verification"></a>
<a id="8-sprint-exit-acceptance"></a>
<a id="9-deliverables-and-downstream-handoff"></a>
<a id="10-risks-decisions-blockers-and-records"></a>

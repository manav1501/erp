# P05-S02 - Partial receipts, bin placement and remainder closure

> Implementation status: DONE
> Work mode: IMPLEMENTATION; qualification belongs to P14-S06
> Updated: 2026-12-10 (Asia/Calcutta)

## 1. Sprint objective, outcomes and scope

Deliver the implementation outcomes in the active task index below. Inspect real prerequisite code and owning specifications before use. P00 establishes the requirements/contracts baseline; it does not claim application behavior. P12 addresses known implementation gaps; P13 prepares deployment tooling and drafts. Actual deployment/publication is separately authorized.

P00–P13 DONE means implementation complete and buildable. Test authoring/execution, evidence, browser/AT qualification and formal reconciliation are owned by [P14](../Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md). Continue dependency-ready development without requesting a qualification-mode decision.

## 2. Authority and exact contract reading

Read [AGENTS](../../../AGENTS.md), [protocol](../AGENT_PROTOCOL.md), [phase](00_Phase_Plan.md), [master](../00_Master_Implementation_Plan.md) and each task's exact contracts. Product behavior, storage/wire rules, transaction safety, accessibility implementation and runtime recovery remain required.

## 5. Task index and intended execution order

| Task | Implementation outcome | Status / kind | P14 qualification owner |
| --- | --- | --- | --- |
| [P05-S02-T001](#p05-s02-t001) | Verify the actual S01 issued-source and safe receiving context | DONE | [P14-S06-T014](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t014) |
| [P05-S02-T002](#p05-s02-t002) | Implement exact receipt, placement, closure and immutable result contracts | DONE | [P14-S06-T015](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t015) |
| [P05-S02-T003](#p05-s02-t003) | Implement exact receiving queue, receipt history and source-bound read interfaces | DONE | [P14-S06-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t016) |
| [P05-S02-T004](#p05-s02-t004) | Implement one complete atomic partial or final receipt with explicit bin placements | DONE | [P14-S06-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t017) |
| [P05-S02-T005](#p05-s02-t005) | Implement keyed whole remainder closure on a genuinely partially received PO | DONE | [P14-S06-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t018) |
| [P05-S02-T006](#p05-s02-t006) | Qualify real receipt and terminal races, atomic rollback and accepted identity | MIGRATED | [P14-S06-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t019) |
| [P05-S02-T007](#p05-s02-t007) | Integrate populated progress/history, immutable evidence and current read consumers | DONE | [P14-S06-T020](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t020) |
| [P05-S02-T008](#p05-s02-t008) | Deliver real receiving queue, receipt history and immutable detail UI | DONE | [P14-S06-T021](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t021) |
| [P05-S02-T009](#p05-s02-t009) | Deliver deliberate arriving-now placement form and receipt review | DONE | [P14-S06-T022](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t022) |
| [P05-S02-T010](#p05-s02-t010) | Deliver complete reasoned remainder-closure review | DONE | [P14-S06-T023](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t023) |
| [P05-S02-T011](#p05-s02-t011) | Qualify real receipt and closure recovery, storage and access-lifetime faults | MIGRATED | [P14-S06-T024](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t024) |
| [P05-S02-T012](#p05-s02-t012) | Qualify all current purchasing/receiving screens and accessibility states | MIGRATED | [P14-S06-T025](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t025) |
| [P05-S02-T013](#p05-s02-t013) | Run affected full P05 integration checks and audit actual receiving handoff | MIGRATED | [P14-S06-T026](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t026) |
| [P05-S02-T014](#p05-s02-t014) | Reconcile both P05 sprints, phase exits and downstream requirements handoff | MIGRATED | [P14-S06-T027](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t027) |

## 6. Atomic tasks

### P05-S02-T001

**Verify the actual S01 issued-source and safe receiving context**

- [x] P05-S02-T001 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p05-purchasing-receiving from main e36ec65; backend slice 2637a72 and purchasing UI completion slice |
| Execution/evidence | 2026-12-10: implementation complete and affected consumers integrated. Existing storage, master controls, posting runner/kernel/provider and shared UI reused. Workspace typecheck, production build and changed-source lint PASS; final frontend cache-consumer adjustments also built/linted. No unit/integration/Playwright, browser/AT, evidence or stock execution; qualification remains with the linked P14-S06 owner. |
| Blocking condition | No implementation blocker. P14-S06 owns deferred qualification; later source workflows remain in their phases. |
| Qualification owner | [P14-S06-T014](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t014) |

#### 1. Objective and scope

Verify actual prerequisite services, issued source, controls, stock/coordinator/read/client interfaces and owned verification context before implementing receiving; existing P00 content evidence is not receiving runtime proof.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Verify the actual S01 issued-source and safe receiving context | Verify actual prerequisite services, issued source, controls, stock/coordinator/read/client interfaces and owned verification context before implementing receiving; existing P00 content evidence is not receiving runtime proof. | FR-PUR-003/004/006; NFR-005/012/018; AS-018-C07; SG-04 |
| Consumer/global boundary | T002 onward consume real S01/P04 producer interfaces. No receiving task starts merely because this file exists. | P05 sections 3/6/8/9/12; D29/D30/D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-003/004/006; NFR-005/012/018; AS-018-C07; SG-04 | P05 sections 4/6/12; S01 T002–T012; master section 7.6; schedule P05-S02; D34 section 4; D35; protocol | Verify actual prerequisite services, issued source, controls, stock/coordinator/read/client interfaces and owned verification context before implementing receiving; existing P00 content evidence is not receiving runtime proof. | P05-S02-T001-AC-001, P05-S02-T001-AC-002, P05-S02-T001-AC-003 | T002 onward consume real S01/P04 producer interfaces. No receiving task starts merely because this file exists. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual [S01 T012](P05-S01_Purchase_Order_Drafts_Issue_and_Cancellation.md#p05-s01-t012) and consumed T002–T011/P04/P03/P02 producers | Entry | Real valid issued frozen source/current control/stock/coordinator/lookup/client handoff and owned context | NOT RUN; NONE RECORDED | Read actual source/checks/evidence and exact missing capability; P00 inspection is not receiving proof | Assess actual readiness; authoring starts no runtime action |
| Task-specific mutation/verification procedure | Before action | Actual inspected scripts/constraints and independently owned target/app/run/worker/cleanup capability; required independent oracle/layer | NOT RUN; NONE RECORDED | Establish resource before procedure; do not require its future PASS before it may start | Execute only authorized scoped work; retain uncertain outcomes and settle before cleanup |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual S01 source/contracts/tests/evidence and P04/P03/P02 producer owners | Inspect actual equivalents | Normal Draft/issue/cancel, frozen facts/current revision/currency, source readers and shared safe posting/recovery | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Existing task/phase/control/evidence and owned harness descriptors | Existing records; no P05 runtime evidence observed | Current authority/branch/status/target/run/worker/ports/constraint/cleanup readiness | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S02-T001-AC-001 | S01 capability usable | Real normal issued frozen source/current controls/read/stock/lookup/client producers verified or precise missing dependency remains open | P05-GATE-004; SG-04 | [P05-S02-T001-VERIFY-001](#p05-s02-t001) |
| P05-S02-T001-AC-002 | Owned target established | Independently expected target/app/run/worker/resources/cleanup capability before mutable procedure | D34 section 4; NFR-012 | [P05-S02-T001-VERIFY-002](#p05-s02-t001) |
| P05-S02-T001-AC-003 | Current authority/status preserved | Exact current scope/instructions/branch/claim and unrelated records preserved; no implied runtime/deploy/subagent work | AS-018-C07; protocol | [P05-S02-T001-VERIFY-003](#p05-s02-t001) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S06-T014](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t014). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P05-S02-T002

**Implement exact receipt, placement, closure and immutable result contracts**

- [x] P05-S02-T002 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p05-purchasing-receiving from main e36ec65; backend slice 2637a72 and purchasing UI completion slice |
| Execution/evidence | 2026-12-10: implementation complete and affected consumers integrated. Existing storage, master controls, posting runner/kernel/provider and shared UI reused. Workspace typecheck, production build and changed-source lint PASS; final frontend cache-consumer adjustments also built/linted. No unit/integration/Playwright, browser/AT, evidence or stock execution; qualification remains with the linked P14-S06 owner. |
| Blocking condition | No implementation blocker. P14-S06 owns deferred qualification; later source workflows remain in their phases. |
| Qualification owner | [P14-S06-T015](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t015) |

#### 1. Objective and scope

Extend canonical purchasing contracts/model/mappers for exact positive receipt placements and reasoned whole remainder closure, preserving immutable source/effect/result identity and installed uniqueness.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement exact receipt, placement, closure and immutable result contracts | Extend canonical purchasing contracts/model/mappers for exact positive receipt placements and reasoned whole remainder closure, preserving immutable source/effect/result identity and installed uniqueness. | FR-PUR-003/004/006; BR-003/004/006/018/023/024/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 |
| Consumer/global boundary | T003/T004/T005 consume these exact contracts; inventory still owns balances/movements/accepted evidence and purchasing owns PO/receipt lifecycle. | P05 sections 3/6/8/9/12; D29/D30/D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-003/004/006; BR-003/004/006/018/023/024/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 | D18 sections 6–8/11/13; D29 sections 2–4/8.2/12/13/15–18; D30 sections 2–6/9/13/14; D31 sections 5/9 | Extend canonical purchasing contracts/model/mappers for exact positive receipt placements and reasoned whole remainder closure, preserving immutable source/effect/result identity and installed uniqueness. | P05-S02-T002-AC-001, P05-S02-T002-AC-002, P05-S02-T002-AC-003 | T003/T004/T005 consume these exact contracts; inventory still owns balances/movements/accepted evidence and purchasing owns PO/receipt lifecycle. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S02-T001](#p05-s02-t001) | Entry | Verify actual prerequisite services, issued source, controls, stock/coordinator/read/client interfaces and owned verification context before implementing receiving; existing P00 content evidence is not receiving runtime proof. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| Task-specific mutation/verification procedure | Before action | Actual inspected scripts/constraints and independently owned target/app/run/worker/cleanup capability; required independent oracle/layer | NOT RUN; NONE RECORDED | Establish resource before procedure; do not require its future PASS before it may start | Execute only authorized scoped work; retain uncertain outcomes and settle before cleanup |
| Normal producer -> real populated acceptance | Downstream | T004/T005/T006/T007 earn actual accepted receipt/closure/source/effect/populated read proof on these contracts/interfaces | NOT RUN; NONE RECORDED | Current schema/query/read interface work uses honest model/codec/rejected-or-aborted/current issued/empty observations | No fabricated positive accepted record or reverse dependency requiring writer PASS to build its contract |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/purchasing/ existing request/query/DTO/export owners | PLANNED; reuse S01/shared scalars | ReceiptInput/Expected+reason/receivable-history query/exact Receipt/PostedRow/accepted and safe problem contracts | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| backend/src/modules/purchasing/models/receipt.model.ts; existing purchaseOrder model/mapper/validation | PLANNED per D04; extend existing source owner | Immutable receipt/line/placement and closed/received source validation; no receipt Draft/edit/delete | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Actual reviewed migration/constraint and owned schema/contract tests | PLANNED; reuse P01 owner | Exact receipt reference/operation/seed/read indexes, source/key/effect constraints and raw BSON validators | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Read exact S01 contracts/current model; implement ReceiptInput with original Expected and 1–100 distinct source lines, positive received-now, explicit BinSelect/positive placements, maximum 200 total placements and exact per-line sum.
2. Reject duplicate source lines/bin per source line, zero/negative/fractional/wrong-type/noncanonical quantities, unknown cost/product/source progress/warehouse overrides and invalid decoded duplicate JSON members under existing strict ingress.
3. Implement exact closed immutable receipt schema including operationId/PO source/reference/supplier/warehouse/currency/postedAt, stable receipt line/source-line/placement/bin/balance identities and snapshots.
4. Receipt reference derives from its own source _id under D29; source PO is not unique in receipts. Inspect uq_receipts_operation/reference/read/seed and existing uq_operations_action_key/source-action/movement-effect definitions.
5. Keep purchase.receive excluded from exact single-source-action partial index; purchase.close included. Never use equal quantities/PO identity as receipt deduplication.
6. Implement exact closure Expected+normalized required reason, full closed progress/stamp/null rules, and exact current safe DTO/problem/ReceiptContext/RevisionContext mapping.
7. Use D29 Long/bigint/minor/revision/record bounds and D30 wire string/output conversion; cost inherited from source, no float/clamp or receipt revaluation.
8. Add independent schema/type/raw BSON/embedded identity/bounds/index/projection/canonical intent vectors. Positive accepted fixtures use actual normal services once available; no fabricated accepted receipt/partial/closed rows. This contract/schema-layer task does not require its future writer's accepted receipt as an entry or completion dependency; real accepted linkage is qualified in T004/T006.
9. Expose no new public action classifier, generic stock writer/receipt draft/delete/return endpoint, sequence ledger or generic audit collection.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S02-T002-AC-001 | Finite strict inputs | Exact receipt/closure/scalar/null/line/placement/shape/reason bounds; no overrides or duplicate identity/coercion | D30 sections 2/6/9/14; V31-15 | [P05-S02-T002-VERIFY-001](#p05-s02-t002) |
| P05-S02-T002-AC-002 | Immutable schema/identity correct | Exact receipt/source/line/placement/stamps/provenance, no PO uniqueness/TTL/editable posted facts | D29 sections 8.2/15/16; BR-018/025 | [P05-S02-T002-VERIFY-002](#p05-s02-t002) |
| P05-S02-T002-AC-003 | Wire/results/canonical safe | Finite exact Receipt/PostedRow/accepted/problem mappings preserve original facts and source/input order, no internals/key/digest/raw payload | D30 sections 4/9/13/14; D31 section 5 | [P05-S02-T002-VERIFY-003](#p05-s02-t002) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S06-T015](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t015). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P05-S02-T003

**Implement exact receiving queue, receipt history and source-bound read interfaces**

- [x] P05-S02-T003 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p05-purchasing-receiving from main e36ec65; backend slice 2637a72 and purchasing UI completion slice |
| Execution/evidence | 2026-12-10: implementation complete and affected consumers integrated. Existing storage, master controls, posting runner/kernel/provider and shared UI reused. Workspace typecheck, production build and changed-source lint PASS; final frontend cache-consumer adjustments also built/linted. No unit/integration/Playwright, browser/AT, evidence or stock execution; qualification remains with the linked P14-S06 owner. |
| Blocking condition | No implementation blocker. P14-S06 owns deferred qualification; later source workflows remain in their phases. |
| Qualification owner | [P14-S06-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t016) |

#### 1. Objective and scope

Provide actual authorized receivable/history/detail queries and narrow canonical source/receipt readers, with current honest empty/unresolved proof before the normal receipt writer exists.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement exact receiving queue, receipt history and source-bound read interfaces | Provide actual authorized receivable/history/detail queries and narrow canonical source/receipt readers, with current honest empty/unresolved proof before the normal receipt writer exists. | FR-PUR-004; BR-002/006/019/024; NFR-003/004/017; AS-017-C05; V34-08/13 |
| Consumer/global boundary | T004/T005 consume typed readers; T007 completes real populated history/progress and existing consumers, T008 supplies actual read UI. | P05 sections 3/6/8/9/12; D29/D30/D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-004; BR-002/006/019/024; NFR-003/004/017; AS-017-C05; V34-08/13 | D18 sections 3/6.1/7.2/11; D29 sections 8/15.2/17; D30 sections 4/5/9/13; D04 sections 5/6 | Provide actual authorized receivable/history/detail queries and narrow canonical source/receipt readers, with current honest empty/unresolved proof before the normal receipt writer exists. | P05-S02-T003-AC-001, P05-S02-T003-AC-002, P05-S02-T003-AC-003 | T004/T005 consume typed readers; T007 completes real populated history/progress and existing consumers, T008 supplies actual read UI. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S02-T002](#p05-s02-t002) | Entry | Extend canonical purchasing contracts/model/mappers for exact positive receipt placements and reasoned whole remainder closure, preserving immutable source/effect/result identity and installed uniqueness. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| Task-specific mutation/verification procedure | Before action | Actual inspected scripts/constraints and independently owned target/app/run/worker/cleanup capability; required independent oracle/layer | NOT RUN; NONE RECORDED | Establish resource before procedure; do not require its future PASS before it may start | Execute only authorized scoped work; retain uncertain outcomes and settle before cleanup |
| Normal producer -> real populated acceptance | Downstream | T004/T005/T006/T007 earn actual accepted receipt/closure/source/effect/populated read proof on these contracts/interfaces | NOT RUN; NONE RECORDED | Current schema/query/read interface work uses honest model/codec/rejected-or-aborted/current issued/empty observations | No fabricated positive accepted record or reverse dependency requiring writer PASS to build its contract |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/purchasing/ receipt.repository.ts and existing PO/source read repository/public/mapper/controller/routes | PLANNED; reuse S01 read owner | GET receipts view union/detail, exact source/receipt relationships and bounded safe projection | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Actual inventory/contacts/operation source-reader composition | PLANNED/reuse current narrow interfaces | Same-context source binding, canonical eligible positive incoming and source/history consumers | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Actual purchasing HTTP/query/read/observation/plan tests | PLANNED | Current validation/real issued queue/empty history/foreign/failure proof; populated acceptance completed T007 | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement GET /api/v1/receipts default view=receivable and view=history plus GET /receipts/:id with D30 exact finite methods/no query on detail/no-store/metadata/DTO.
2. Receivable is positive-open Issued/Partially Received only, exact q/supplier/W/expected-date filters and allowed sorts; no status override/broadened terminal work.
3. History is exact q/sourcePO/warehouse/posted-day filter, posted-at descending with stable ID tie-break; reject incompatible view filters rather than silently dropping them.
4. Respect canonical page/default 25/maximum 100, literal trimmed NFC reference search, status-sensitive source progress/full counts and bounded coherent per-response observation.
5. Use calendar expected-date comparisons versus server workspace-timezone day-to-[start, next-day) posting UTC interval, not fixed24h or an invented timestamp query variant.
6. Keep receipt/source line/snapshots/results and actor projections scoped; query failures/invalid stored relationships fail safely, never return fake known-zero/empty success.
7. Provide actual narrow same-context PO/receipt/history/evidence relationships for public operation lookup/source links/archive/incoming/current inventory; no raw sibling model/controller import or duplicate stock ledger.
9. No dependency on future accepted receipt PASS is required to implement this read interface; no fabricated positive receipts or success stub to claim populated history.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S02-T003-AC-001 | Exact finite query/read surface | Correct queue/history/detail schemas/method/header/body/filter/date/sort/page/meta and scoped DTOs | D30 sections 4/5/9; NFR-004 | [P05-S02-T003-VERIFY-001](#p05-s02-t003) |
| P05-S02-T003-AC-002 | Authority/observation honest | Source-linked current scope/coherent reads, no mismatched family/parent, private canary/failed-read-as-zero/page-sum leak | BR-024; NFR-003/017 | [P05-S02-T003-VERIFY-002](#p05-s02-t003) |
| P05-S02-T003-AC-003 | Populated proof staged explicitly | Actual reader implementation exists, current proof labeled, no fake receipt/partial state; populated source integration assigned T007 | P05 sections 3.3/8; FR-PUR-004 | [P05-S02-T003-VERIFY-003](#p05-s02-t003) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S06-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t016). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P05-S02-T004

**Implement one complete atomic partial or final receipt with explicit bin placements**

- [x] P05-S02-T004 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p05-purchasing-receiving from main e36ec65; backend slice 2637a72 and purchasing UI completion slice |
| Execution/evidence | 2026-12-10: implementation complete and affected consumers integrated. Existing storage, master controls, posting runner/kernel/provider and shared UI reused. Workspace typecheck, production build and changed-source lint PASS; final frontend cache-consumer adjustments also built/linted. No unit/integration/Playwright, browser/AT, evidence or stock execution; qualification remains with the linked P14-S06 owner. |
| Blocking condition | No implementation blocker. P14-S06 owns deferred qualification; later source workflows remain in their phases. |
| Qualification owner | [P14-S06-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t017) |

#### 1. Objective and scope

Accept only positive reviewed arriving quantities into eligible fixed-warehouse bins, atomically advancing complete PO progress with canonical intake, immutable receipt/movements/use and accepted evidence on the same P04 mechanism.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement one complete atomic partial or final receipt with explicit bin placements | Accept only positive reviewed arriving quantities into eligible fixed-warehouse bins, atomically advancing complete PO progress with canonical intake, immutable receipt/movements/use and accepted evidence on the same P04 mechanism. | FR-PUR-003/004; BR-001/003/004/007/018/021/022/023/024/025; AS-001-C02; AS-002-C01/C02/C03/C05; V31-01/04/05/09/15 |
| Consumer/global boundary | T005 can close genuine partial source; T006 qualifies actual source races/faults, T007 proves populated reads/conservation, T009 integrates actual receiving form before dispatch. | P05 sections 3/6/8/9/12; D29/D30/D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-003/004; BR-001/003/004/007/018/021/022/023/024/025; AS-001-C02; AS-002-C01/C02/C03/C05; V31-01/04/05/09/15 | D18 sections 6/7/9/10; D29 sections 4/7/8/12/13/15; D30 sections 9/13/14; D31 sections 4–9/14–16 | Accept only positive reviewed arriving quantities into eligible fixed-warehouse bins, atomically advancing complete PO progress with canonical intake, immutable receipt/movements/use and accepted evidence on the same P04 mechanism. | P05-S02-T004-AC-001, P05-S02-T004-AC-002, P05-S02-T004-AC-003, P05-S02-T004-AC-004 | T005 can close genuine partial source; T006 qualifies actual source races/faults, T007 proves populated reads/conservation, T009 integrates actual receiving form before dispatch. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S02-T002](#p05-s02-t002) | Entry | Extend canonical purchasing contracts/model/mappers for exact positive receipt placements and reasoned whole remainder closure, preserving immutable source/effect/result identity and installed uniqueness. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T003](#p05-s02-t003) | Entry | Provide actual authorized receivable/history/detail queries and narrow canonical source/receipt readers, with current honest empty/unresolved proof before the normal receipt writer exists. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| Task-specific mutation/verification procedure | Before action | Actual inspected scripts/constraints and independently owned target/app/run/worker/cleanup capability; required independent oracle/layer | NOT RUN; NONE RECORDED | Establish resource before procedure; do not require its future PASS before it may start | Execute only authorized scoped work; retain uncertain outcomes and settle before cleanup |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/purchasing/services/receivePurchaseOrder.ts; source/receipt repositories and exact route/controller | PLANNED per D04; extend S01 owners | Single trusted receiving coordinator/source CAS/receipt/effect/result mapping | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Existing inventory.public.ts checked intake/tuple/movement/accepted core and master/workspace controls | PLANNED/reuse actual P04/P03/P02 interfaces | Nonoptional same business session/deadline, canonical sorted controls/checked effects | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Actual receiving atomicity/validation/idempotency API/replica tests | PLANNED | Independent complete source/receipt/balance/movement/use/accepted oracle | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Bind POST /api/v1/purchase-orders/:id/receipts to exact K(purchase.receive), strict ReceiptInput/current private auth/origin/CSRF on both plans; no generic receipt create or Pro restriction.
2. Resolve scoped PO/source and accepted intent before new state/master/revision gates. Freeze exact original normalized body/source/key and attempt-stable receipt/line/placement/operation identities.
3. Use same explicit Core runner; acquire genuine current user/workspace/currency controls and mandatory accepted recheck. A hit aborts provisional fences and fresh current-authorized primary-majority reconfirms before replay.
4. For new action require issued/partiallyReceived/original PO revision/locked currency and current active in-scope supplier/products/warehouse plus every selected BinSelect original revision/correct parent; no hidden refreshed selection.
5. Validate all source lines once, positive received-now<=ordered-received-closedRemainder and complete placement sums/overall bounds. Read canonical progress inside the transaction; no browser subtotal or page history as authority.
6. Preallocate IDs once, group canonical balances by product/bin, resolve/materialize only allowed real tuples through inventory, check numeric bounds/current invariants and apply positive intake with exact full-baseline CAS and proper firstUse/control/freshness.
7. Keep R unchanged; received stock does not implicitly reserve/ship/fulfill/resolve transfer transit. Record original issued product/cost/currency/supplier/warehouse facts in receipt, preserving active bin snapshot and exact placement balance IDs.
8. Update all included source received quantities and one complete PO revision/state CAS. Header received only if every source line is fully received, otherwise partiallyReceived; original commercial fields remain frozen.
9. Insert one immutable receipt and one positive movement per placement, movement source=receipt/sourceLineId=receiptLine/contributionId=placement/leg=receipt/type=purchaseReceipt/reason and counterpart null. Persist required typed source/use/stamps and accepted evidence last, all sequentially in same session.
10. Return 201 exact recorded AcceptedOperation with actual receipt Location/receiptId/movement IDs only after known majority commit; current PO/stock reads separate. Enforce record/result/response bounds before success rather than truncating.
11. Verify normal issue100->receive60/open40 and independent valid40/final and invalid41/no-effect branches plus subset/split/second same-bin-product/overflow/later-line rejection/definite faults through actual normal producers.
12. Preserve original-key accepted receipt replay before today's new source state/revision gates; a fresh reviewed/keyed later equal-quantity receipt remains legitimate while source bounds allow it. No catch-skip duplicate movement or PO-based deduplication.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S02-T004-AC-001 | Real partial/final intake bounded | Normal60 produces partial/open40/+60; invalid41 no accepted effect, valid40 finishes all lines; omitted lines receive nothing | AS-001-C02; AS-002-C01/C02; V34-08 | [P05-S02-T004-VERIFY-001](#p05-s02-t004) |
| P05-S02-T004-AC-002 | Placements/relations whole | Valid subset/split positive placement effects exact; duplicate/foreign/inactive/wrong-parent/stale/sum/bound failures reject whole intent | AS-002-C03/C05; BR-007/024 | [P05-S02-T004-VERIFY-002](#p05-s02-t004) |
| P05-S02-T004-AC-003 | Atomic identity/facts consistent | PO revision once, original snapshots/costs, correct immutable receipt/movement/source/use/evidence; R unchanged, no duplicate or partial failure | BR-018/021/025; V31-01/09 | [P05-S02-T004-VERIFY-003](#p05-s02-t004) |
| P05-S02-T004-AC-004 | Accepted retry versus new receipt distinct | Original body/key replays same receipt without changes after later progress; changed intent conflicts and legitimate new reviewed key is not deduplicated | BR-023; AS-005-C01/C03/C04 receipt contribution | [P05-S02-T004-VERIFY-004](#p05-s02-t004) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S06-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t017). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P05-S02-T005

**Implement keyed whole remainder closure on a genuinely partially received PO**

- [x] P05-S02-T005 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p05-purchasing-receiving from main e36ec65; backend slice 2637a72 and purchasing UI completion slice |
| Execution/evidence | 2026-12-10: implementation complete and affected consumers integrated. Existing storage, master controls, posting runner/kernel/provider and shared UI reused. Workspace typecheck, production build and changed-source lint PASS; final frontend cache-consumer adjustments also built/linted. No unit/integration/Playwright, browser/AT, evidence or stock execution; qualification remains with the linked P14-S06 owner. |
| Blocking condition | No implementation blocker. P14-S06 owns deferred qualification; later source workflows remain in their phases. |
| Qualification owner | [P14-S06-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t018) |

#### 1. Objective and scope

Close all outstanding quantities only from eligible real partiallyReceived source with required reason, retaining receipt/ordered/cost history and no physical intake, deduction or reversal.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement keyed whole remainder closure on a genuinely partially received PO | Close all outstanding quantities only from eligible real partiallyReceived source with required reason, retaining receipt/ordered/cost history and no physical intake, deduction or reversal. | FR-PUR-006; BR-002/006/008/019/020/021/023/024/025; AS-001-C05 purchasing contribution; AS-002-C06; AS-005-C03/C04 |
| Consumer/global boundary | T006 qualifies actual closure/receipt races and S01 replay after new source progress; T010 supplies complete reasoned closure review and actual client recovery integration. | P05 sections 3/6/8/9/12; D29/D30/D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-006; BR-002/006/008/019/020/021/023/024/025; AS-001-C05 purchasing contribution; AS-002-C06; AS-005-C03/C04 | D18 sections 3/8.2/8.3/9/10; D29 sections 8.1/13/15; D30 sections 9/13/14; D31 sections 6/7/9.1/14–16 | Close all outstanding quantities only from eligible real partiallyReceived source with required reason, retaining receipt/ordered/cost history and no physical intake, deduction or reversal. | P05-S02-T005-AC-001, P05-S02-T005-AC-002, P05-S02-T005-AC-003 | T006 qualifies actual closure/receipt races and S01 replay after new source progress; T010 supplies complete reasoned closure review and actual client recovery integration. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S02-T002](#p05-s02-t002) | Entry | Extend canonical purchasing contracts/model/mappers for exact positive receipt placements and reasoned whole remainder closure, preserving immutable source/effect/result identity and installed uniqueness. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T003](#p05-s02-t003) | Entry | Provide actual authorized receivable/history/detail queries and narrow canonical source/receipt readers, with current honest empty/unresolved proof before the normal receipt writer exists. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T004](#p05-s02-t004) | Entry | Accept only positive reviewed arriving quantities into eligible fixed-warehouse bins, atomically advancing complete PO progress with canonical intake, immutable receipt/movements/use and accepted evidence on the same P04 mechanism. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| Task-specific mutation/verification procedure | Before action | Actual inspected scripts/constraints and independently owned target/app/run/worker/cleanup capability; required independent oracle/layer | NOT RUN; NONE RECORDED | Establish resource before procedure; do not require its future PASS before it may start | Execute only authorized scoped work; retain uncertain outcomes and settle before cleanup |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/purchasing/services/closePurchaseRemainder.ts and source adapter/repository/routes | PLANNED per D04; reuse S01 source owner | Exact Expected+reason, full source state/progress CAS/closure stamp/accepted result | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Existing shared current authority/master dependency/evidence/lookup interfaces | PLANNED/reuse canonical producers | Genuine cleanup controls, safe archived-reference retention and source-bound accepted replay | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Actual closure/source-history/rollback/replay tests | PLANNED | Normal issue100/receive60/close40 and complete independent zero-physical oracle | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Bind POST /api/v1/purchase-orders/:id/close-remainder to K(purchase.close), strict Expected+normalized required reason and current private security; both plans included.
2. Use exact original accepted identity precedence/current authority/strict body/scoped source and mandatory gated recheck/abort/fresh-majority reconfirmation; new source gates cannot preempt original accepted replay.
3. For a new closure require original source revision, partiallyReceived, positive cumulative receipt and positive remaining quantity; verify canonical complete progress/receipt relationships, not a visible page.
4. Acquire D31 genuine source/master/workspace/dependency-removal controls in exact order; expressly allowed in-scope inactive-reference cleanup may end expectation but never silently substitute masters or hide inconsistent received history.
5. Set every line closedRemainder=ordered-received (including zero on already completed lines), preserve ordered/received/cost/currency/snapshots, set closed/closure reason/stamp and one source revision as one complete CAS.
6. Append accepted evidence last in same transaction. Create no receipt/movement/H/R/firstUse/revaluation/reset/return; preserve existing permanent lock/unit history.
7. Return historical exact AcceptedOperation sourceRevision/status; current source/incoming refresh separate. Matching original-key closure replay returns original result; fresh-key repeat protected source action rejected.
8. Verify normal no-opening100/receive60/close40 -> ordered100/received60/closed40/open0/H60/R0/A60 and no new movement; independent multi-line completed-line-zero closure and reason/terminal/stale/foreign/rollback cases.
9. Do not claim AS-001-C05 global H30 without the real later shipment. Unreceived source cancels, fully received source has nothing to close, and arbitrary partial closure/reopen remains unsupported.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S02-T005-AC-001 | Whole valid closure retained | Real partial100/60 closes all 40 with original facts/reason/provenance/open0 and unchanged H60/R0/A60 | FR-PUR-006; AS-002-C06; AS-001-C05 contribution | [P05-S02-T005-VERIFY-001](#p05-s02-t005) |
| P05-S02-T005-AC-002 | Eligibility/reason/cleanup exact | Invalid blank/oversize/control/Unicode reason, unreceived/received/terminal/stale/foreign new command safely denied; permitted cleanup follows current guards | BR-008/020/024; D18 section 8 | [P05-S02-T005-VERIFY-002](#p05-s02-t005) |
| P05-S02-T005-AC-003 | Atomic replay source unchanged | Definite failure leaves no partial closure/control/evidence; original accepted key replays, changed reason/revision/source conflicts, new-key duplicate denied | BR-021/023/025; V31-01/05 | [P05-S02-T005-VERIFY-003](#p05-s02-t005) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S06-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t018). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P05-S02-T006

**Qualify real receipt and terminal races, atomic rollback and accepted identity — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S06-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t019) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P05-S02-T007

**Integrate populated progress/history, immutable evidence and current read consumers**

- [x] P05-S02-T007 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p05-purchasing-receiving from main e36ec65; backend slice 2637a72 and purchasing UI completion slice |
| Execution/evidence | 2026-12-10: implementation complete and affected consumers integrated. Existing storage, master controls, posting runner/kernel/provider and shared UI reused. Workspace typecheck, production build and changed-source lint PASS; final frontend cache-consumer adjustments also built/linted. No unit/integration/Playwright, browser/AT, evidence or stock execution; qualification remains with the linked P14-S06 owner. |
| Blocking condition | No implementation blocker. P14-S06 owns deferred qualification; later source workflows remain in their phases. |
| Qualification owner | [P14-S06-T020](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t020) |

#### 1. Objective and scope

Complete actual populated PO/receipt/current inventory/movement/incoming/supplier/archive/operation source reads and independent no-repair reconciliation on genuine receiving and closure history.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Integrate populated progress/history, immutable evidence and current read consumers | Complete actual populated PO/receipt/current inventory/movement/incoming/supplier/archive/operation source reads and independent no-repair reconciliation on genuine receiving and closure history. | FR-PUR-004; BR-001/002/006/018/019/020/024; NFR-003/014/017; AS-009-C01/C02/C05; AS-017-C05; V34-08/13 |
| Consumer/global boundary | T008 uses actual populated reads; T009/T010 link accepted source/receipt/movement destinations; T014 hands canonical facts to P10/P11/P12 without duplicate ledger. | P05 sections 3/6/8/9/12; D29/D30/D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-004; BR-001/002/006/018/019/020/024; NFR-003/014/017; AS-009-C01/C02/C05; AS-017-C05; V34-08/13 | D18 sections 3/7.2/8/11; D17; D29 sections 8/12/13/17; D30 sections 4/5/9/12/13; D31 section 16.1; D36 read-only invariant boundary | Complete actual populated PO/receipt/current inventory/movement/incoming/supplier/archive/operation source reads and independent no-repair reconciliation on genuine receiving and closure history. | P05-S02-T007-AC-001, P05-S02-T007-AC-002, P05-S02-T007-AC-003, P05-S02-T007-AC-004 | T008 uses actual populated reads; T009/T010 link accepted source/receipt/movement destinations; T014 hands canonical facts to P10/P11/P12 without duplicate ledger. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S02-T003](#p05-s02-t003) | Entry | Provide actual authorized receivable/history/detail queries and narrow canonical source/receipt readers, with current honest empty/unresolved proof before the normal receipt writer exists. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T004](#p05-s02-t004) | Entry | Accept only positive reviewed arriving quantities into eligible fixed-warehouse bins, atomically advancing complete PO progress with canonical intake, immutable receipt/movements/use and accepted evidence on the same P04 mechanism. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T005](#p05-s02-t005) | Entry | Close all outstanding quantities only from eligible real partiallyReceived source with required reason, retaining receipt/ordered/cost history and no physical intake, deduction or reversal. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T006](#p05-s02-t006) | Entry | Prove receiving/closure and S01 cancellation interactions on genuine normal PO/receipt services with real separate-session overlap, complete fault/driver/evidence oracles and no partial or duplicate intake. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| Task-specific mutation/verification procedure | Before action | Actual inspected scripts/constraints and independently owned target/app/run/worker/cleanup capability; required independent oracle/layer | NOT RUN; NONE RECORDED | Establish resource before procedure; do not require its future PASS before it may start | Execute only authorized scoped work; retain uncertain outcomes and settle before cleanup |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual purchasing PO/receipt repositories/mappers/public read composition and current inventory/movement/supplier/archive consumers | PLANNED; reuse canonical owners | Populated progress/receipt pagination/source/effect/current incoming/dependency facts and safe historical links | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Existing protected operation source/receipt relationship readers and inventory no-repair diagnostic interface | PLANNED/reuse P04/S01 | Recorded versus current result and coherent full source/physical/commitment evidence | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Actual read/history/reconciliation/immutability tests | PLANNED | Independent coherent scope-wide oracle, not current page or production helper | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use actual T004/T005 normal histories to complete T003's populated queue/history/detail/PO-source read proof and remove any genuine mismatch, not fill fake DTO defaults.
2. Show complete source ordered/received/closed/open facts, immutable receipt source/line/placement/cost/location/actor/result context and distinct current versus recorded master labels.
3. Paginate accumulated receipts independently; construct more than one history page through normal small receipts/fresh source review, not raw repeated IDs or unlimited embedded source arrays.
4. Compare full source received quantities to all accepted immutable receipts, each receipt to positive movement contributions/accepted operation/balance identities and actual whole-scope H/R physical/commitment totals.
5. Treat read/relationship/invariant failure as bounded unavailable/DATA_INTEGRITY, retain evidence and gate affected admission per existing policy; never patch balances/history or create a generic repair/no-effect oracle.
6. Verify exact eligible purchase incoming changes100->40->0 and only physical receipt deltas, no placement-multiplied source totals, page sum, unrelated-unit header sum, failed-read-as-zero or receipt consumption of transit.
8. Integrate actual current inventory/movement/source/receipt/supplier and archive-dependency public read consumers with canonical scope/observation; full dashboard/report/CSV remains P10.
9. Wire real accepted receipt/closure and old S01 issue results into source-bound lookup/history with finite safe DTO; historical accepted source status/revision never replaces current source/progress.
10. Positive tests with actual reserved stock require a genuine later SO service; retain R-nonzero kernel proof at declared primitive layer now and assign normal receipt-into-reserved-bin integration to P06/P12, never fabricate orphan R/reservations.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S02-T007-AC-001 | Populated source/history correct | Actual queue/PO/history/detail/full matching metadata/links reflect complete received/closed facts and immutable recorded context | FR-PUR-004; AS-017-C05; V34-08/13 | [P05-S02-T007-VERIFY-001](#p05-s02-t007) |
| P05-S02-T007-AC-002 | Coherent conservation/no repair | Complete physical/receipt/source/operation/use identities and H/R invariants reconcile; discrepancies fail visibly without repair/zero fabrication | BR-001/018/019; V34-13 | [P05-S02-T007-VERIFY-002](#p05-s02-t007) |
| P05-S02-T007-AC-003 | History/current consumers faithful | 1250 saved cost/address/labels remain historical, current source/accepted result separate, archive and read consumers safe; no mutable receipt route | AS-009-C01/C02/C05; NFR-003/014/017 | [P05-S02-T007-VERIFY-003](#p05-s02-t007) |
| P05-S02-T007-AC-004 | Later reservation/report proof retained | No orphan commitment fixture/full global report/native/restore acceptance; exact later integration owner and current real R0 proof labeled | P05 section 12; NFR-018 | [P05-S02-T007-VERIFY-004](#p05-s02-t007) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S06-T020](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t020). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P05-S02-T008

**Deliver real receiving queue, receipt history and immutable detail UI**

- [x] P05-S02-T008 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p05-purchasing-receiving from main e36ec65; backend slice 2637a72 and purchasing UI completion slice |
| Execution/evidence | 2026-12-10: implementation complete and affected consumers integrated. Existing storage, master controls, posting runner/kernel/provider and shared UI reused. Workspace typecheck, production build and changed-source lint PASS; final frontend cache-consumer adjustments also built/linted. No unit/integration/Playwright, browser/AT, evidence or stock execution; qualification remains with the linked P14-S06 owner. |
| Blocking condition | No implementation blocker. P14-S06 owns deferred qualification; later source workflows remain in their phases. |
| Qualification owner | [P14-S06-T021](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t021) |

#### 1. Objective and scope

Provide actual authorized API-backed receiving work/history/detail and complete PO progress/receipt links with exact view/filter/date/state semantics before adding posting forms.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver real receiving queue, receipt history and immutable detail UI | Provide actual authorized API-backed receiving work/history/detail and complete PO progress/receipt links with exact view/filter/date/state semantics before adding posting forms. | FR-PUR-004; NFR-003/006/007/017; AS-017-C05/C07/C08; V34-08/18 |
| Consumer/global boundary | T009 adds deliberate receive form/review on these actual sources; T010 adds closure review; T012 qualifies full current screen/AT matrix. | P05 sections 3/6/8/9/12; D29/D30/D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-004; NFR-003/006/007/017; AS-017-C05/C07/C08; V34-08/18 | D07/D08/D26/D27; D18 sections 6/7.2/11/12; D28 sections 3–6/10; D30 sections 4/5/9 | Provide actual authorized API-backed receiving work/history/detail and complete PO progress/receipt links with exact view/filter/date/state semantics before adding posting forms. | P05-S02-T008-AC-001, P05-S02-T008-AC-002, P05-S02-T008-AC-003 | T009 adds deliberate receive form/review on these actual sources; T010 adds closure review; T012 qualifies full current screen/AT matrix. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S02-T003](#p05-s02-t003) | Entry | Provide actual authorized receivable/history/detail queries and narrow canonical source/receipt readers, with current honest empty/unresolved proof before the normal receipt writer exists. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T004](#p05-s02-t004) | Entry | Accept only positive reviewed arriving quantities into eligible fixed-warehouse bins, atomically advancing complete PO progress with canonical intake, immutable receipt/movements/use and accepted evidence on the same P04 mechanism. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T005](#p05-s02-t005) | Entry | Close all outstanding quantities only from eligible real partiallyReceived source with required reason, retaining receipt/ordered/cost history and no physical intake, deduction or reversal. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T007](#p05-s02-t007) | Entry | Complete actual populated PO/receipt/current inventory/movement/incoming/supplier/archive/operation source reads and independent no-repair reconciliation on genuine receiving and closure history. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| Task-specific mutation/verification procedure | Before action | Actual inspected scripts/constraints and independently owned target/app/run/worker/cleanup capability; required independent oracle/layer | NOT RUN; NONE RECORDED | Establish resource before procedure; do not require its future PASS before it may start | Execute only authorized scoped work; retain uncertain outcomes and settle before cleanup |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/purchasing/ receipt/queue/history/detail API/query-key/views and existing PO detail | PLANNED; reuse actual S01 feature owners | Exact view schemas/recorded progress/source/result/movement links and safe read state | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| frontend/src/pages/purchasing/ thin route wrappers/navigation and shared tables/read/error/date components | PLANNED per D04/D28 | /app/receipts,/app/receipts/:receiptId, existing source detail; no new receipt Draft route | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Actual purchasing component/API-backed browser read tests | PLANNED | Independent URL/query/state/link/read-DTO/current-scope oracle | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Wire exact /app/receipts default receivable/history views and /app/receipts/:receiptId, plus existing /app/purchase-orders/:purchaseOrderId source links, through actual feature/query/provider owners.
2. Translate D28 URL view/filter/date/page/sort/reset explicitly into D30 finite schemas; incompatible view filters are deliberately cleared by visible UI navigation rules, never silently dropped by API.
3. Render eligible positive-open source queue, full receipt history metadata/pagination and actual immutable receipt detail with source/line/placement/product/unit/cost/currency/bin/time/actor/result/movement context as owning DTOs permit.
4. Update PO detail complete ordered/received/closed/open per line and separately paginated actual receipt history, no unbounded DTO/history-page subtotal/unlike-unit header quantity.
5. Keep historical source snapshot and current labels/status distinct and only use authorized safe links to real routes; do not invent /app/operations,/app/opening or public repair/action URL.
6. Implement actual loading/paused/offline/no eligible receipts/no history/no matches/error-without-data/same-query refreshing/stale/not-found/invalid-filter states; failed read never means zero open/known-empty.
7. Guard access epoch/filter/query transitions and late responses with actual scoped key factories; no retired/other-view placeholder data, unauthorized cache fill or private demo link.
8. Use actual normal partial/final/closed receipt fixtures and 25+ matching rows where needed, verify links and keyboard/read layouts; posting controls remain gated until T009/T010 safety integration.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S02-T008-AC-001 | Exact views/queries/navigation | Real queue/history/detail/PO progress views match exact API predicates/filter/page/date/sort and working source/receipt/movement links | FR-PUR-004; AS-017-C05 | [P05-S02-T008-VERIFY-001](#p05-s02-t008) |
| P05-S02-T008-AC-002 | Read/history semantics truthful | Complete per-line progress and recorded cost/location context, no page sum/unlike-unit total/error-as-zero or current DTO overwrite | BR-006/019; NFR-017 | [P05-S02-T008-VERIFY-002](#p05-s02-t008) |
| P05-S02-T008-AC-003 | Access/read feedback usable | All current finite states/filter/scope/epoch transitions safe with accessible labels/keyboard and no retired/demo cache leakage | AS-017-C07/C08; AS-010-C05 | [P05-S02-T008-VERIFY-003](#p05-s02-t008) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S06-T021](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t021). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P05-S02-T009

**Deliver deliberate arriving-now placement form and receipt review**

- [x] P05-S02-T009 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p05-purchasing-receiving from main e36ec65; backend slice 2637a72 and purchasing UI completion slice |
| Execution/evidence | 2026-12-10: implementation complete and affected consumers integrated. Existing storage, master controls, posting runner/kernel/provider and shared UI reused. Workspace typecheck, production build and changed-source lint PASS; final frontend cache-consumer adjustments also built/linted. No unit/integration/Playwright, browser/AT, evidence or stock execution; qualification remains with the linked P14-S06 owner. |
| Blocking condition | No implementation blocker. P14-S06 owns deferred qualification; later source workflows remain in their phases. |
| Qualification owner | [P14-S06-T022](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t022) |

#### 1. Objective and scope

Implement the real fixed-source receive form and full placement review with exact original source/bin revisions and same P04 minimal-marker/outcome mechanism, qualifying its real API/lookup/replay/storage integration before dispatch.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver and qualify deliberate arriving-now placement form and receipt review | Implement the real fixed-source receive form and full placement review with exact original source/bin revisions and same P04 minimal-marker/outcome mechanism, qualifying its real API/lookup/replay/storage integration before dispatch. | FR-PUR-003; BR-007/023/024; NFR-006/007/008/014; AS-002-C01/C03; AS-005-C02–C08 receipt contribution; AS-017-C05/C07/C08; SG-04 |
| Consumer/global boundary | T011 broadens integrated real receipt/closure recovery fault/lifetime corpus; T012 qualifies full current UI/AT. No failing form safety assertion is deferred past enabling dispatch. | P05 sections 3/6/8/9/12; D29/D30/D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-003; BR-007/023/024; NFR-006/007/008/014; AS-002-C01/C03; AS-005-C02–C08 receipt contribution; AS-017-C05/C07/C08; SG-04 | P05-GATE-005; D18 sections 6/10/12; D07/D13/D27/D28 section 10; D30 sections 9/13/14; D31 section 16 | Implement the real fixed-source receive form and full placement review with exact original source/bin revisions and same P04 minimal-marker/outcome mechanism, qualifying its real API/lookup/replay/storage integration before dispatch. | P05-S02-T009-AC-001, P05-S02-T009-AC-002, P05-S02-T009-AC-003, P05-S02-T009-AC-004 | T011 broadens integrated real receipt/closure recovery fault/lifetime corpus; T012 qualifies full current UI/AT. No failing form safety assertion is deferred past enabling dispatch. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S02-T002](#p05-s02-t002) | Entry | Extend canonical purchasing contracts/model/mappers for exact positive receipt placements and reasoned whole remainder closure, preserving immutable source/effect/result identity and installed uniqueness. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T004](#p05-s02-t004) | Entry | Accept only positive reviewed arriving quantities into eligible fixed-warehouse bins, atomically advancing complete PO progress with canonical intake, immutable receipt/movements/use and accepted evidence on the same P04 mechanism. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T006](#p05-s02-t006) | Entry | Prove receiving/closure and S01 cancellation interactions on genuine normal PO/receipt services with real separate-session overlap, complete fault/driver/evidence oracles and no partial or duplicate intake. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T007](#p05-s02-t007) | Entry | Complete actual populated PO/receipt/current inventory/movement/incoming/supplier/archive/operation source reads and independent no-repair reconciliation on genuine receiving and closure history. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T008](#p05-s02-t008) | Entry | Provide actual authorized API-backed receiving work/history/detail and complete PO progress/receipt links with exact view/filter/date/state semantics before adding posting forms. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| Task-specific mutation/verification procedure | Before action | Actual inspected scripts/constraints and independently owned target/app/run/worker/cleanup capability; required independent oracle/layer | NOT RUN; NONE RECORDED | Establish resource before procedure; do not require its future PASS before it may start | Execute only authorized scoped work; retain uncertain outcomes and settle before cleanup |
| Actual normal K consumer safety | Before enabling form dispatch | This task must qualify real source/API/accepted lookup/replay/marker/frozen intent/outcome before enabling its action | NOT RUN; NONE RECORDED | Develop/test within owned composition first; do not expose unqualified mutation | Earn actual safety assertions, then enable only on pass |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/purchasing/ receiving form/review/typed receipt adapter and actual route wrapper | PLANNED; reuse S01/P04 feature/provider owners | /app/purchase-orders/:purchaseOrderId/receive, explicit included lines/placements and exact ReceiptInput | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Existing operation coordinator/marker/recovery/outcome/provider/query factories and shared fields/selectors/tables | PLANNED/reuse actual canonical components | Frozen source/input/key/epoch, pre-dispatch marker, no automatic mutation/queue and truthful result | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Actual API-backed receipt form/recovery tests under isolated purchasing browser owner | PLANNED | Independent DOM/raw input/bin revision/request/storage/accepted source/effect/lookup oracle | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Wire exact receive route from real queue/source. Load actual eligible PO/current original revision/progress; fixed supplier/products/warehouse/cost/currency are recorded context, not editable receipt fields.
2. Start no lines as already arrived/reviewed and no blank=receive-all; owner deliberately includes valid source lines, positive arriving quantities and positive active matching BinSelect placements.
3. Preserve field-array UI keys separately from source-line identity; stable receipt/line/placement IDs are server-owned after acceptance, not browser-supplied source overrides.
4. Validate exact sum/duplicate line/bin/quantity/100-source-line/200-total-placement bounds with raw text zero/blank distinctions; permit different products in one valid bin, never hidden auto-add/drop/trim.
5. Freeze original PO revision and explicit reviewed bin revisions; background source/selector/progress refresh never silently advances them or overwrites dirty values. Stale/remaining conflict preserves input and requires deliberate refresh/review.
6. Review complete original ordered/prior received/closed/open/arriving per line and every placement/product/unit/cost/currency/source/warehouse, not current visible table page.
7. Integrate exact K(purchase.receive) through same route-lived P04 owner: current scope/frozen complete body/key/epoch, exact minimal marker before Fetch, retry:false/networkMode:always/pre-dispatch guard and reject duplicate local target/action rather than queue.
8. Use exact real accepted receipt result/Location/receiptId/source/movement links. Record known acceptance before invalidation and separately refetch current PO/queue/history/inventory/movements/supplier/blockers/settings as affected using scoped keys.
10. Show definitive field/remaining/foreign-safe/revision errors with persistent summary and source line mapping, accepted-refresh failure separately and unknown without fresh-key/automatic replay.
11. Keep reachable Back to editing/Close view/Escape and outcome owner across navigation; close/abort Fetch never claims server rollback. Full matrix/regression T011/T012 cannot waive any current form safety requirement.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S02-T009-AC-001 | Deliberate exact form/review | Only reviewed positive arriving subset/placements with correct source/bin identities/revisions/sums/bounds; full visible review and fixed source facts | FR-PUR-003; AS-017-C05; D18 section 6 | [P05-S02-T009-VERIFY-001](#p05-s02-t009) |
| P05-S02-T009-AC-002 | Stale/dirty inputs preserved | Refetch/remaining/bin changes cannot rebase/trim/reprice; error context maps safely and deliberate re-review required | AS-002-C01/C03; AS-017-C07/C08 | [P05-S02-T009-VERIFY-002](#p05-s02-t009) |
| P05-S02-T009-AC-003 | Real K integration qualified | Actual receipt source/API/accepted lookup/replay/marker-before-Fetch/outcome/result links proven before dispatch enablement; no duplicate stock or stored payload | SG-04; AS-005-C02–C08 receipt contribution | [P05-S02-T009-VERIFY-003](#p05-s02-t009) |
| P05-S02-T009-AC-004 | Outcomes/lifetime truthful | Known accepted survives failed refresh, unknown persists without replacement key, navigation/access epochs protect old callbacks and safe close | AS-005-C05/C06/C07/C08; AS-010-C05 | [P05-S02-T009-VERIFY-004](#p05-s02-t009) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S06-T022](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t022). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P05-S02-T010

**Deliver complete reasoned remainder-closure review**

- [x] P05-S02-T010 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p05-purchasing-receiving from main e36ec65; backend slice 2637a72 and purchasing UI completion slice |
| Execution/evidence | 2026-12-10: implementation complete and affected consumers integrated. Existing storage, master controls, posting runner/kernel/provider and shared UI reused. Workspace typecheck, production build and changed-source lint PASS; final frontend cache-consumer adjustments also built/linted. No unit/integration/Playwright, browser/AT, evidence or stock execution; qualification remains with the linked P14-S06 owner. |
| Blocking condition | No implementation blocker. P14-S06 owns deferred qualification; later source workflows remain in their phases. |
| Qualification owner | [P14-S06-T023](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t023) |

#### 1. Objective and scope

Expose a deliberate full partial remainder review/reason action on the actual PO detail, reusing the same keyed marker/outcome recovery and preserving physical/source history semantics.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver and qualify complete reasoned remainder-closure review | Expose a deliberate full partial remainder review/reason action on the actual PO detail, reusing the same keyed marker/outcome recovery and preserving physical/source history semantics. | FR-PUR-006; BR-008/023; NFR-006/007/008/014; AS-002-C06; AS-005-C02–C08 closure support; AS-017-C07/C08; SG-04 |
| Consumer/global boundary | T011/T012 verify integrated recovery and current full closure states. Real receipt/close races remain T006; full AS-001 H30 requires actual later sales/shipment. | P05 sections 3/6/8/9/12; D29/D30/D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-006; BR-008/023; NFR-006/007/008/014; AS-002-C06; AS-005-C02–C08 closure support; AS-017-C07/C08; SG-04 | D18 sections 8.2/8.3/10/12; D27/D28 section 10; D30 sections 9/13/14; D31 sections 9.1/16 | Expose a deliberate full partial remainder review/reason action on the actual PO detail, reusing the same keyed marker/outcome recovery and preserving physical/source history semantics. | P05-S02-T010-AC-001, P05-S02-T010-AC-002, P05-S02-T010-AC-003 | T011/T012 verify integrated recovery and current full closure states. Real receipt/close races remain T006; full AS-001 H30 requires actual later sales/shipment. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S02-T002](#p05-s02-t002) | Entry | Extend canonical purchasing contracts/model/mappers for exact positive receipt placements and reasoned whole remainder closure, preserving immutable source/effect/result identity and installed uniqueness. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T005](#p05-s02-t005) | Entry | Close all outstanding quantities only from eligible real partiallyReceived source with required reason, retaining receipt/ordered/cost history and no physical intake, deduction or reversal. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T006](#p05-s02-t006) | Entry | Prove receiving/closure and S01 cancellation interactions on genuine normal PO/receipt services with real separate-session overlap, complete fault/driver/evidence oracles and no partial or duplicate intake. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T007](#p05-s02-t007) | Entry | Complete actual populated PO/receipt/current inventory/movement/incoming/supplier/archive/operation source reads and independent no-repair reconciliation on genuine receiving and closure history. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T008](#p05-s02-t008) | Entry | Provide actual authorized API-backed receiving work/history/detail and complete PO progress/receipt links with exact view/filter/date/state semantics before adding posting forms. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| Task-specific mutation/verification procedure | Before action | Actual inspected scripts/constraints and independently owned target/app/run/worker/cleanup capability; required independent oracle/layer | NOT RUN; NONE RECORDED | Establish resource before procedure; do not require its future PASS before it may start | Execute only authorized scoped work; retain uncertain outcomes and settle before cleanup |
| Actual normal K consumer safety | Before enabling form dispatch | This task must qualify real source/API/accepted lookup/replay/marker/frozen intent/outcome before enabling its action | NOT RUN; NONE RECORDED | Develop/test within owned composition first; do not expose unqualified mutation | Earn actual safety assertions, then enable only on pass |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/purchasing/ actual PO detail closure dialog/review and typed close adapter | PLANNED; reuse S01 component/query owner | Complete current reviewed remainder and exact Expected+reason, no new standalone closure route | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Existing P04 operation/marker/outcome/query/provider and shared labeled reason/review/error components | PLANNED/reuse canonical owners | Same pre-dispatch current scope/frozen intent/unknown/accepted-current separation | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Actual closure API-backed browser/recovery tests | PLANNED | Independent full-source/reason/raw request/storage/result/no-physical oracle | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Render closure only from genuine eligible partial source/current scope; no unreceived source closure, arbitrary line subset/amount selector or reopen.
2. Present all source lines with original ordered/cumulative received/remaining/to-close, including completed lines with zero closure, before explicit confirmation; label Closed distinct from Received.
3. Require exact normalized plain-text reason with owning Unicode/control/length rules; persist only in request/in-memory reviewed intent, never marker/log/storage payload.
4. Freeze original expectedRevision/full reviewed reason/source/key/epoch. If source progress changed preserve useful input and require deliberate refresh/review; no silent rebase/receive-as-closed.
5. Use same existing K(purchase.close) marker-before-Fetch, duplicate guard, no queue/automatic mutation and route-lived outcome owner as issue/cancel/receive.
7. Show preserved100/60/40/open0 with unchanged H60 in receipt-only fixture; no claim that closure shipped/removed stock or that all ordered units arrived.
8. Record accepted closure before current source/incoming/blocker refresh; keep refresh warning/current-versus-historical source/unknown/explicit same-memory replay/payload-loss semantics and safe Close view/Escape.
9. Verify source later metadata/state/current security/denied new action versus original accepted replay and safe current source/result links; receipt history remains untouched.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S02-T010-AC-001 | Full closure review/reason correct | Actual complete remaining line review and required normalized reason, no partial closure/unreceived/received eligibility mistake or private reason persistence | FR-PUR-006; AS-002-C06; D18 section 8.2 | [P05-S02-T010-VERIFY-001](#p05-s02-t010) |
| P05-S02-T010-AC-002 | Real closure consumer safe | Actual source/API/accepted lookup/replay/key conflicts/minimal marker/outcome/lifetimes qualified before enablement | SG-04; AS-005 closure support; V34-19 | [P05-S02-T010-VERIFY-002](#p05-s02-t010) |
| P05-S02-T010-AC-003 | Physical/result semantics honest | No movement/intake/deduction/history rewrite, Closed distinct from Received, accepted-refresh/unknown/navigation feedback remains truthful | BR-008; AS-005-C05/C07; AS-017-C07/C08 | [P05-S02-T010-VERIFY-003](#p05-s02-t010) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S06-T023](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t023). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P05-S02-T011

**Qualify real receipt and closure recovery, storage and access-lifetime faults — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S06-T024](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t024) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P05-S02-T012

**Qualify all current purchasing/receiving screens and accessibility states — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S06-T025](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t025) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P05-S02-T013

**Run affected full P05 integration checks and audit actual receiving handoff — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S06-T026](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t026) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P05-S02-T014

**Reconcile both P05 sprints, phase exits and downstream requirements handoff — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S06-T027](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t027) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.


## 8. Sprint implementation completion

All active implementation tasks must be DONE with their scoped consumers and buildability intact. Migrated routing entries are excluded. Pending P14 checks do not block this sprint. Briefly record source changes, real implementation blockers and the exact next action; regenerate progress.

## Legacy section anchors

<a id="p05-s02---partial-receipts-bin-placement-and-remainder-closure"></a>
<a id="1-sprint-objective-outcomes-and-scope"></a>
<a id="2-authority-and-exact-contract-reading"></a>
<a id="3-requirement-and-acceptance-contribution"></a>
<a id="31-exact-source-placement-and-accepted-effect-boundaries"></a>
<a id="32-safe-consistency-order-proof-stages-and-first-real-form-gate"></a>
<a id="33-independent-sourcequantity-oracles-and-client-behavior"></a>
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

# P06-S01 - Sales order Drafts and confirmation entry

> Implementation status: DONE
> Work mode: IMPLEMENTATION; qualification belongs to P14-S07
> Updated: 2026-12-10 (Asia/Calcutta)

## 1. Sprint objective, outcomes and scope

Deliver the implementation outcomes in the active task index below. Inspect real prerequisite code and owning specifications before use. P00 establishes the requirements/contracts baseline; it does not claim application behavior. P12 addresses known implementation gaps; P13 prepares deployment tooling and drafts. Actual deployment/publication is separately authorized.

P00–P13 DONE means implementation complete and buildable. Test authoring/execution, evidence, browser/AT qualification and formal reconciliation are owned by [P14](../Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md). Continue dependency-ready development without requesting a qualification-mode decision.

## 2. Authority and exact contract reading

Read [AGENTS](../../../AGENTS.md), [protocol](../AGENT_PROTOCOL.md), [phase](00_Phase_Plan.md), [master](../00_Master_Implementation_Plan.md) and each task's exact contracts. Product behavior, storage/wire rules, transaction safety, accessibility implementation and runtime recovery remain required.

## 5. Task index and intended execution order

| Task | Implementation outcome | Status / kind | P14 qualification owner |
| --- | --- | --- | --- |
| [P06-S01-T001](#p06-s01-t001) | Verify actual producer readiness and owned sales execution context | DONE | [P14-S07-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t001) |
| [P06-S01-T002](#p06-s01-t002) | Implement exact SO, Draft event and confirmation-entry contracts | DONE | [P14-S07-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t002) |
| [P06-S01-T003](#p06-s01-t003) | Implement atomic valid SO Draft creation with material source event | DONE | [P14-S07-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t003) |
| [P06-S01-T004](#p06-s01-t004) | Implement complete Draft replacement, retained snapshots and no-op events | DONE | [P14-S07-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t004) |
| [P06-S01-T005](#p06-s01-t005) | Implement scoped SO lists, recorded detail, finite timeline and public source readers | DONE | [P14-S07-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t005) |
| [P06-S01-T006](#p06-s01-t006) | Qualify actual ordinary Draft API, source-event atomicity and current control races | MIGRATED | [P14-S07-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t006) |
| [P06-S01-T007](#p06-s01-t007) | Deliver actual sales list, recorded detail and finite Draft timeline UI | DONE | [P14-S07-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t007) |
| [P06-S01-T008](#p06-s01-t008) | Deliver complete create/edit forms with deliberate customer and shipping snapshots | DONE | [P14-S07-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t008) |
| [P06-S01-T009](#p06-s01-t009) | Deliver saved-source confirmation entry and exact reviewed-plan integration contract | DONE | [P14-S07-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t009) |
| [P06-S01-T010](#p06-s01-t010) | Qualify current sales Draft/read/entry screens and accessibility lifetimes | MIGRATED | [P14-S07-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t010) |
| [P06-S01-T011](#p06-s01-t011) | Run affected Draft/entry integration checks and audit actual S02 readiness | MIGRATED | [P14-S07-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t011) |
| [P06-S01-T012](#p06-s01-t012) | Reconcile sprint records and exact S02 confirmation handoff | MIGRATED | [P14-S07-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t012) |

## 6. Atomic tasks

### P06-S01-T001

**Verify actual producer readiness and owned sales execution context**

- [x] P06-S01-T001 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p06-sales-reservations; isolated p06-sales-reservations/ERP worktree |
| Execution/evidence | Implemented through canonical sales source, read, allocation and posting services; workspace typecheck and backend production compile PASS. Runtime qualification/evidence remain P14-S07. |
| Blocking condition | No implementation blocker; qualification remains with P14-S07 |
| Qualification owner | [P14-S07-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t001) |

#### 1. Objective and scope

Establish usable actual customer/address/source/master/control/query/transaction/recovery contracts and safe owned context before implementing sales Drafts; P00 planning evidence does not establish sales runtime readiness.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Verify actual producer readiness and owned sales execution context | Establish usable actual customer/address/source/master/control/query/transaction/recovery contracts and safe owned context before implementing sales Drafts; P00 planning evidence does not establish sales runtime readiness. | FR-SAL-001; NFR-005/012/018; AS-018-C07; P06-GATE-001 |
| S02/fulfillment/global boundary | T002 onward consume verified actual producers. S01 defines no accepted confirmation, reservation, cancellation or physical stock effect. | P06 sections 3/6/8/9/12; D19/D29/D30/D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001; NFR-005/012/018; AS-018-C07; P06-GATE-001 | P06 sections 4/6/12; master section 7.7; schedule P06-S01; protocol; D34 section 4; D35 | Establish usable actual customer/address/source/master/control/query/transaction/recovery contracts and safe owned context before implementing sales Drafts; P00 planning evidence does not establish sales runtime readiness. | P06-S01-T001-AC-001, P06-S01-T001-AC-002, P06-S01-T001-AC-003 | T002 onward consume verified actual producers. S01 defines no accepted confirmation, reservation, cancellation or physical stock effect. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P04-S02/P03-S02 and consumed P02/catalog/location producers | Entry | Trusted source/address/master/currency/use/query/transaction and safe owned context for selected work | NOT RUN; NONE RECORDED | Read actual source/handoff/constraints/evidence; unrelated P00 content PASS not runtime proof | Assess precise missing capability; no runtime task started by authoring |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual P03-S02/P04-S02/P02 and consumed catalog/location source/contracts/tests/evidence | Inspect current equivalents | Real trusted current scope/select-retain/address/unit/currency/master/source/transaction/query/provider interfaces | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Existing owning task/phase/control/evidence and independent harness descriptors | Existing records; no P06 runtime evidence observed | Actual authorization/branch/worktree/target/run/worker/constraint/resources/cleanup readiness | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S01-T001-AC-001 | Actual producers inspected | Consumed normal source/control/address/query/transaction interfaces verified usable or exact missing capability remains open | P06-ENTRY-003/004; protocol | [P06-S01-T001-VERIFY-001](#p06-s01-t001) |
| P06-S01-T001-AC-002 | Owned context established | Independent target/app/run/worker/resources/cleanup capability matches actual context before writes | D34 section 4; NFR-012 | [P06-S01-T001-VERIFY-002](#p06-s01-t001) |
| P06-S01-T001-AC-003 | Scope and user work preserved | One actual active task and authorized current scope, no unrelated record/index/branch/runtime action or implied subagent | AS-018-C07; AGENTS | [P06-S01-T001-VERIFY-003](#p06-s01-t001) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S07-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t001). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P06-S01-T002

**Implement exact SO, Draft event and confirmation-entry contracts**

- [x] P06-S01-T002 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p06-sales-reservations; isolated p06-sales-reservations/ERP worktree |
| Execution/evidence | Implemented through canonical sales source, read, allocation and posting services; workspace typecheck and backend production compile PASS. Runtime qualification/evidence remain P14-S07. |
| Blocking condition | No implementation blocker; qualification remains with P14-S07 |
| Qualification owner | [P14-S07-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t002) |

#### 1. Objective and scope

Provide canonical SO/source-event storage and safe ordinary request/query/DTO plus exact future reviewed-entry types without implementing a second reservation engine or fabricating accepted confirmation.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement exact SO, Draft event and confirmation-entry contracts | Provide canonical SO/source-event storage and safe ordinary request/query/DTO plus exact future reviewed-entry types without implementing a second reservation engine or fabricating accepted confirmation. | FR-SAL-001/002/004 contribution; BR-003/004/006/019/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 |
| S02/fulfillment/global boundary | T003/T004 use same source/event contracts; T009 uses typed saved-order/review interfaces. S02 owns actual server candidate policy/preview/confirm/reservations/cancel/accepted source integration. | P06 sections 3/6/8/9/12; D19/D29/D30/D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001/002/004 contribution; BR-003/004/006/019/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 | D19 sections 3–5/10/12; D29 sections 2–4/9.1/9.3/13/15–18; D30 sections 2–6/10/13/14; D04 | Provide canonical SO/source-event storage and safe ordinary request/query/DTO plus exact future reviewed-entry types without implementing a second reservation engine or fabricating accepted confirmation. | P06-S01-T002-AC-001, P06-S01-T002-AC-002, P06-S01-T002-AC-003 | T003/T004 use same source/event contracts; T009 uses typed saved-order/review interfaces. S02 owns actual server candidate policy/preview/confirm/reservations/cancel/accepted source integration. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S01-T001](#p06-s01-t001) | Entry | Establish usable actual customer/address/source/master/control/query/transaction/recovery contracts and safe owned context before implementing sales Drafts; P00 planning evidence does not establish sales runtime readiness. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| Future S02 normal preview/confirm/cancel producer and consumer | Downstream before enabling action | Exact contract/entry output ready without fake accepted source; actual server stock policy/reserve/release/source API/accepted lookup/marker/frozen intent/epoch must be qualified by S02 | NOT RUN; NONE RECORDED; actual S02 atomic binding UNBOUND | No reverse prerequisite requiring future accepted confirmation to build its contract; no unqualified S01 K dispatch | Hand exact interface and independent remaining assertions to planned S02 |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/sales/ and actual scalar/source/operation/public export owners | PLANNED; reuse canonical contracts | SOCreate/SODraftReplace/SOQuery/SO/SourceRow/EventQuery/Event and exact ConfirmationPreview/ConfirmInput schema/types | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| backend/src/modules/sales/models/salesOrder.model.ts, salesOrderEvent.model.ts; sales.validation.ts; sales.mapper.ts | PLANNED; inspect existing equivalents | Exact SO/event raw fields/nulls/states/identity/scalars and safe projections | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual reviewed constraint owner/migration and contract/persistence tests | PLANNED; reuse P01 infrastructure | SO reference/read/seed and event/source revision/operation index options, no request/startup DDL | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement exact D29 SO common fields/five states/line snapshots/nullable destination/allocation/stamp/cancellation fields and finite event contracts, preserving literal enum spelling.
2. Implement strict D30 ordinary create/select/retain/NewOrExisting/complete replacement/Expected schemas and exact scalar/unknown/duplicate JSON member boundaries; no raw customer/address/product/warehouse/actor/state/stock authority input.
3. Use 1–100 unique product/line identities, positive whole quantity/nonnegative minor price, checked line multiplication/total and exact Long/bigint/wire conversions with no float/clamp.
4. Use HumanRef derived once from SO _id, not a sequence allocator. Inspect actual SO/event validators/indexes and exact uq_sales_events_revision/uq_sales_events_operation partial options and no business TTL.
5. Define material Draft event fields precisely: sourceRevision, draftCreated/draftUpdated, operationId=null, effect none, empty allocations/acknowledgements, shipmentId=null and trusted common provenance.
6. Map exact SO/SourceRow/Event/envelope/assignment DTOs without internal eligibility/search/seed/master revisions/raw BSON/private user ID/key/digest leak; current Draft allocations/stamps are empty/null as owned.
7. Define exact future ConfirmationPreview/PreviewAllocation/ConfirmInput/CancelSalesInput types and validators under D30, not an allocator/preview token/lease/generic HTTP execute/accepted stub.
8. Verify codec/model/index/strict input/query/export/projection and negative/rejected-or-explicitly-aborted schema probes independently. Actual accepted Confirmed/reservation/cancel/event proof belongs to S02; it is not a prerequisite to building these contracts.
9. Only mount current ordinary source/read/event endpoints when implemented by current tasks; do not mount success stubs for preview/confirm/cancel/pick/ship or commit positive fake future-state rows.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S01-T002-AC-001 | Exact current source/scalar model | Closed SO/Draft/event/null/identity/range/revision/price contracts and supported literal states, no privileged coercion/input leak | D29 sections 9.1/9.3/16; V31-15 | [P06-S01-T002-VERIFY-001](#p06-s01-t002) |
| P06-S01-T002-AC-002 | Actual constraints/DTO exports | Exact source/reference/event indexes/options and safe explicit DTO/meta mappings compile/serialize as owned | BR-019/025; D29 section 15; D30 sections 4/6/10 | [P06-S01-T002-VERIFY-002](#p06-s01-t002) |
| P06-S01-T002-AC-003 | Future entry contract honest | Exact reviewed input/preview/return types available without accepted source/allocator/endpoint/marker behavior claimed | P06-GATE-003; FR-SAL-002 contribution | [P06-S01-T002-VERIFY-003](#p06-s01-t002) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S07-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t002). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P06-S01-T003

**Implement atomic valid SO Draft creation with material source event**

- [x] P06-S01-T003 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p06-sales-reservations; isolated p06-sales-reservations/ERP worktree |
| Execution/evidence | Implemented through canonical sales source, read, allocation and posting services; workspace typecheck and backend production compile PASS. Runtime qualification/evidence remain P14-S07. |
| Blocking condition | No implementation blocker; qualification remains with P14-S07 |
| Qualification owner | [P14-S07-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t003) |

#### 1. Objective and scope

Create only a complete valid ordinary sales Draft through real customer/product/warehouse/currency/use controls and one immutable creation event, allowing deliberate null shipping and no stock commitment.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement atomic valid SO Draft creation with material source event | Create only a complete valid ordinary sales Draft through real customer/product/warehouse/currency/use controls and one immutable creation event, allowing deliberate null shipping and no stock commitment. | FR-SAL-001; BR-003/004/005/006/019/020/021/024; AS-009-C01/C05/C06; AS-015-C04/C05/C06; AS-017-C05 |
| S02/fulfillment/global boundary | T004 replaces these real Drafts; T005/T007/T008 consume actual source/events. S02 later confirms saved complete source with real allocator, not a create-side shortcut. | P06 sections 3/6/8/9/12; D19/D29/D30/D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001; BR-003/004/005/006/019/020/021/024; AS-009-C01/C05/C06; AS-015-C04/C05/C06; AS-017-C05 | D19 section 4; D29 sections 4/6/9.1/9.3; D30 sections 6/10; D31 sections 6/10.1/14 | Create only a complete valid ordinary sales Draft through real customer/product/warehouse/currency/use controls and one immutable creation event, allowing deliberate null shipping and no stock commitment. | P06-S01-T003-AC-001, P06-S01-T003-AC-002, P06-S01-T003-AC-003, P06-S01-T003-AC-004 | T004 replaces these real Drafts; T005/T007/T008 consume actual source/events. S02 later confirms saved complete source with real allocator, not a create-side shortcut. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S01-T002](#p06-s01-t002) | Entry | Provide canonical SO/source-event storage and safe ordinary request/query/DTO plus exact future reviewed-entry types without implementing a second reservation engine or fabricating accepted confirmation. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/services/createSalesOrder.ts; salesOrder.repository.ts; event repository/controller/routes | PLANNED per D04; inspect equivalents | One ordinary same-session source/use/control/event transaction and exact create response | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual customer/product/location/workspace/current user public collaborators | PLANNED/reuse P02/P03/P04 owners | Reviewed select/address/current scope/unit/currency/master eligibility and grouped use | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| backend/tests/integration/ actual sales Draft and event test owner | PLANNED; actual selectors inspected | Real valid create/source/event/identity/no-stock/rollback oracle | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Bind POST /api/v1/sales-orders to ordinary protected SOCreate/current private session/origin/CSRF on both plans; Idempotency-Key forbidden, no K marker or durable posting replay.
2. Require current active scoped customer family (never supplier/login), one warehouse, reviewed configured currency, required valid shipDate (past allowed) and 1–100 unique active product lines.
3. Accept only new row identities/select modes at create. Validate customer addressId same-contact/revision or deliberate null; never copy primary/default/old-customer address without reviewed selection.
4. Acquire D31 genuine current user->workspace/currency and sorted required master controls in same business-client transaction, then validate current relationships/reviewed master/unit context.
5. Generate source/line/reference identities once for the command, preserve exact reviewed snapshots/zero-or-positive prices and checked totals; establish grouped monotonic product unit use without self-staling source review.
6. Insert valid Draft with no allocation/confirmation/pick/shipment/cancellation, correct nullable saved shipping and one draftCreated event matching source revision/provenance; source and event/control/use writes sequential and atomic.
7. Record monetary-data guard even for zero price; Draft does not newly establish permanent posting currencyLock and never unlocks prior provenance.
8. Return exact 201 SO+Location/assignments/meta without accepted operation. No balance materialization/H/R/reservation/movement/source confirmation/stock hold from save.
9. Inject required first/later source/use/control/event failure and compare coherent independent baseline. Response-lost create is uncertain ordinary create, not deduplicated by customer/date/lines/clientKey or automatically retried.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S01-T003-AC-001 | Complete valid create | Only full valid source/core fields/line identity/money/select contract accepted; deliberate null shipping legal, foreign/wrong-family/inactive/malformed denied | FR-SAL-001; D30 section 10; AS-015-C04 | [P06-S01-T003-VERIFY-001](#p06-s01-t003) |
| P06-S01-T003-AC-002 | Source/event/use atomic | One material Draft source/creation event with correct null/empty fields/revision/provenance and genuine grouped control/unit/data guard or whole definite rollback | BR-019/021/024; AS-009-C06; AS-015-C06 | [P06-S01-T003-VERIFY-002](#p06-s01-t003) |
| P06-S01-T003-AC-003 | No stock/posting effect | No incoming/stock/reservation/movement/accepted operation/first posting lock from create; existing unrelated facts preserved | D31 section 10.1; NFR-008 | [P06-S01-T003-VERIFY-003](#p06-s01-t003) |
| P06-S01-T003-AC-004 | Create result/uncertainty truthful | Exact returned IDs/Location/assignments safe; clientKey/values do not become durable deduplication promise | D30 sections 3/6/10/13 | [P06-S01-T003-VERIFY-004](#p06-s01-t003) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S07-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t003). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P06-S01-T004

**Implement complete Draft replacement, retained snapshots and no-op events**

- [x] P06-S01-T004 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p06-sales-reservations; isolated p06-sales-reservations/ERP worktree |
| Execution/evidence | Implemented through canonical sales source, read, allocation and posting services; workspace typecheck and backend production compile PASS. Runtime qualification/evidence remain P14-S07. |
| Blocking condition | No implementation blocker; qualification remains with P14-S07 |
| Qualification owner | [P14-S07-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t004) |

#### 1. Objective and scope

Edit a real Draft atomically using original source revision and exact select/retain/row identities while preserving historical prices/shipping, old/new dependency controls and one event per material revision.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement complete Draft replacement, retained snapshots and no-op events | Edit a real Draft atomically using original source revision and exact select/retain/row identities while preserving historical prices/shipping, old/new dependency controls and one event per material revision. | FR-SAL-001; BR-005/006/019/020/021/024/025; AS-009-C01/C05/C06; AS-015-C05/C06; AS-017-C05/C07/C08 |
| S02/fulfillment/global boundary | T005 reads real updated source/timeline; T008 exposes deliberate exact edits. S02 must separately validate immutable confirmed source restrictions and full action races on its normal producer. | P06 sections 3/6/8/9/12; D19/D29/D30/D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001; BR-005/006/019/020/021/024/025; AS-009-C01/C05/C06; AS-015-C05/C06; AS-017-C05/C07/C08 | D19 section 4; D29 sections 4/9; D30 sections 6/10; D31 sections 6/10.1/14 | Edit a real Draft atomically using original source revision and exact select/retain/row identities while preserving historical prices/shipping, old/new dependency controls and one event per material revision. | P06-S01-T004-AC-001, P06-S01-T004-AC-002, P06-S01-T004-AC-003, P06-S01-T004-AC-004 | T005 reads real updated source/timeline; T008 exposes deliberate exact edits. S02 must separately validate immutable confirmed source restrictions and full action races on its normal producer. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S01-T002](#p06-s01-t002) | Entry | Provide canonical SO/source-event storage and safe ordinary request/query/DTO plus exact future reviewed-entry types without implementing a second reservation engine or fabricating accepted confirmation. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T003](#p06-s01-t003) | Entry | Create only a complete valid ordinary sales Draft through real customer/product/warehouse/currency/use controls and one immutable creation event, allowing deliberate null shipping and no stock commitment. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/ complete Draft replacement service/source/event repositories/validation/controller | PLANNED; reuse actual create/source owner | Original expectedRevision/Draft full CAS, exact same-product line identity/snapshot rules and material event | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual customer/product/warehouse/workspace public controls | PLANNED/reuse canonical owners | Union old/retained/removed/new dependency participation, explicit reviewed refresh and unit/currency facts | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual sales replacement/snapshot/no-op/race/fault tests | PLANNED | Independent saved source/event/ID/revision/address/price/control oracle | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Bind PATCH /api/v1/sales-orders/:id to complete SODraftReplace+Expected, current security and non-K no replay/key rule, no partial invalid autosave/state PATCH.
2. Resolve actual scoped source; require Draft and original expectedRevision, complete same-source line/header/shipping/price context. New/retained selection follows exact D30 unions.
3. Preserve existing line ID for same-product quantity/price edits/reorder; product replacement gets new identity, removed/foreign IDs cannot be recycled. Duplicate products/IDs reject whole request.
4. Retain only saved unchanged same-source customer/address/product/warehouse snapshots. Explicit select/refresh validates current reviewed revision/eligible address; customer change cannot retain hidden old destination.
5. Preserve saved 1250 price after default 1500/address removal/name/warehouse edits; no current-master replacement or requirement to refresh a deliberately retained saved snapshot merely for a label edit.
6. Acquire genuine user/workspace/currency and union of old/retained/removed/new master controls, grouped monotonic use and correct data guard; removing a reference participates in its old master's boundary.
7. One material complete source replacement advances public revision/time and inserts exactly one draftUpdated event in same transaction, with null operation/effect none/empty linkage. Source/control/use/event failure aborts all.
8. Fresh semantically unchanged save has changed=false/no material revision/time/event; stale still conflicts even if editable values match, while permitted internal eligibility/control changes remain distinct.
9. Verify correct source/event/counts/snapshots/line assignments and no H/R/reservation/movement/accepted/lock-reset effect under valid edits, no-op, stale and required faults.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S01-T004-AC-001 | Stable complete replacement | Original Draft/source revision/unique line relations enforced, same-product IDs retained and replacements/new assignments correct | FR-SAL-001; D30 section 6; AS-017-C05 | [P06-S01-T004-VERIFY-001](#p06-s01-t004) |
| P06-S01-T004-AC-002 | Snapshot/shipping deliberate | Saved price/address/customer/unit/location survives metadata/default/removal; explicit refresh/change valid and hidden incompatible context rejected | BR-006; AS-009-C01/C05; AS-015-C05 | [P06-S01-T004-VERIFY-002](#p06-s01-t004) |
| P06-S01-T004-AC-003 | Material/no-op event correct | One event per changed revision, no event/revision for fresh no-op, stale no-op rejected and complete source/event/control/use rollback | BR-019/021; D31 section 10.1 | [P06-S01-T004-VERIFY-003](#p06-s01-t004) |
| P06-S01-T004-AC-004 | Current guards/no stock effect | Old+new reference eligibility/unit/currency ordering genuine and no stock/commitment/accepted/first-lock change | AS-009-C06; AS-015-C06; BR-024 | [P06-S01-T004-VERIFY-004](#p06-s01-t004) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S07-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t004). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P06-S01-T005

**Implement scoped SO lists, recorded detail, finite timeline and public source readers**

- [x] P06-S01-T005 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p06-sales-reservations; isolated p06-sales-reservations/ERP worktree |
| Execution/evidence | Implemented through canonical sales source, read, allocation and posting services; workspace typecheck and backend production compile PASS. Runtime qualification/evidence remain P14-S07. |
| Blocking condition | No implementation blocker; qualification remains with P14-S07 |
| Qualification owner | [P14-S07-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t005) |

#### 1. Objective and scope

Expose actual current Draft source/history reads and narrow source/dependency interfaces with exact query/scope/observation/DTO behavior, without fake committed history or an allocator.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement scoped SO lists, recorded detail, finite timeline and public source readers | Expose actual current Draft source/history reads and narrow source/dependency interfaces with exact query/scope/observation/DTO behavior, without fake committed history or an allocator. | FR-SAL-004 contribution; FR-SAL-001; BR-006/019/020/024; NFR-003/004/014/017; AS-017-C05; V34-09/13 |
| S02/fulfillment/global boundary | T006 qualifies server source/guards; T007/T008/T009 use real current source/events. S02 adds actual preview/reservation/committed result and finite confirmation/cancellation events. | P06 sections 3/6/8/9/12; D19/D29/D30/D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-004 contribution; FR-SAL-001; BR-006/019/020/024; NFR-003/004/014/017; AS-017-C05; V34-09/13 | D19 sections 7/10/12; D29 sections 9/15.2/17; D30 sections 4/5/10; D04 sections 5/6; D31 section 16.1 | Expose actual current Draft source/history reads and narrow source/dependency interfaces with exact query/scope/observation/DTO behavior, without fake committed history or an allocator. | P06-S01-T005-AC-001, P06-S01-T005-AC-002, P06-S01-T005-AC-003 | T006 qualifies server source/guards; T007/T008/T009 use real current source/events. S02 adds actual preview/reservation/committed result and finite confirmation/cancellation events. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S01-T002](#p06-s01-t002) | Entry | Provide canonical SO/source-event storage and safe ordinary request/query/DTO plus exact future reviewed-entry types without implementing a second reservation engine or fabricating accepted confirmation. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T003](#p06-s01-t003) | Entry | Create only a complete valid ordinary sales Draft through real customer/product/warehouse/currency/use controls and one immutable creation event, allowing deliberate null shipping and no stock commitment. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T004](#p06-s01-t004) | Entry | Edit a real Draft atomically using original source revision and exact select/retain/row identities while preserving historical prices/shipping, old/new dependency controls and one event per material revision. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/ source/event repositories, sales.public.ts, mapper/controller/routes | PLANNED; reuse canonical source owner | GET source list/detail/events and narrow current source/nonterminal/dependency readers | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual customer/location/inventory source read composition and app query conventions | PLANNED/reuse narrow public producers | Current scope/recorded facts/source relationship/dependency context without stock writes | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual sales list/detail/events/query/index/observation tests | PLANNED | Independent current source/full matching metadata/paged material event/foreign/read-failure oracle | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Mount exact GET /api/v1/sales-orders,/sales-orders/:id and /sales-orders/:id/events with D30 finite methods/body/query/header/no-store/envelopes; no preview/confirm/cancel success stubs.
2. Implement SOQuery literal trimmed/NFC reference search/customer/W/status/shipDate filters, allowed sort/default ship-date ascending/stable source ID, 1-based page/default 25/maximum 100 and full matching SourceRow metadata.
3. Implement EventQuery L-only/created-at default ascending/allowed order and stable tie-break under D30, exact closed Event DTO, independent pagination/full matching counts and no unbounded embedded history.
4. Read complete recorded source/line/shipping/price/unit/location/current lifecycle and exact actual Draft events; no live join rewriting snapshots or invented stock/availability/confirmable field in SO DTO.
5. Scope every source/customer/warehouse/product/event/filter relationship to current authorized workspace/family, with safe foreign/no-data/error distinction and bounded coherent per-response observation.
6. Provide narrow same-session source/line/state/revision/saved snapshot/nonterminal dependency read interfaces for S02 current source/lookup/confirmation and existing archive/customer readers; no raw sibling model/controller import.
7. Use actual normal create/material-edits/no-op fixtures and >one event page through legitimate revisioned saves. No raw positive Confirmed/Picked/Shipped/reservation rows to populate history.
9. Keep complete committed allocation/active reservation/timeline/result/pick/shipment source branches explicitly with their actual S02/P07 producers.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S01-T005-AC-001 | Exact scoped finite reads | Real source/list/detail/EventQuery filters/sort/page/metadata/method/body/no-store/DTO and current Draft event history correct | D30 sections 4/5/10; NFR-003/004 | [P06-S01-T005-VERIFY-001](#p06-s01-t005) |
| P06-S01-T005-AC-002 | Recorded source/observation safe | Complete saved snapshots/material source/event IDs and coherent scope preserved; no current master rewrite/page sum/internal/foreign leak or GET business write | BR-006/019/024; NFR-014/017 | [P06-S01-T005-VERIFY-002](#p06-s01-t005) |
| P06-S01-T005-AC-003 | Narrow handoff honest | Actual current source/dependency interface usable; no fake accepted preview/commitment/terminal history/new DTO authority field | P06-GATE-003; FR-SAL-004 contribution | [P06-S01-T005-VERIFY-003](#p06-s01-t005) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S07-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t005). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P06-S01-T006

**Qualify actual ordinary Draft API, source-event atomicity and current control races — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S07-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t006) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P06-S01-T007

**Deliver actual sales list, recorded detail and finite Draft timeline UI**

- [x] P06-S01-T007 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p06-sales-reservations; isolated p06-sales-reservations/ERP worktree |
| Execution/evidence | Sales list/detail and finite paginated timeline implemented, with scoped filters and recorded facts. Workspace typecheck, production build and targeted lint PASS. Qualification/evidence remain P14-S07. |
| Blocking condition | No implementation blocker; qualification remains P14-S07 |
| Qualification owner | [P14-S07-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t007) |

#### 1. Objective and scope

Expose API-backed current sales/source/event views with exact URL/query/current-scope/read feedback and truthful saved facts, without fake reservation or fulfillment history.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver actual sales list, recorded detail and finite Draft timeline UI | Expose API-backed current sales/source/event views with exact URL/query/current-scope/read feedback and truthful saved facts, without fake reservation or fulfillment history. | FR-SAL-001/004 contribution; BR-006/019; NFR-003/006/007/017; AS-017-C05/C07/C08; AS-010-C05 |
| S02/fulfillment/global boundary | T008 adds complete ordinary create/edit forms; T009 supplies real saved-source confirmation entry with unbound S02 action safely gated. | P06 sections 3/6/8/9/12; D19/D29/D30/D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001/004 contribution; BR-006/019; NFR-003/006/007/017; AS-017-C05/C07/C08; AS-010-C05 | D07/D08/D26/D27; D19 sections 10/11; D28 sections 3–6/11; D30 sections 4/5/10 | Expose API-backed current sales/source/event views with exact URL/query/current-scope/read feedback and truthful saved facts, without fake reservation or fulfillment history. | P06-S01-T007-AC-001, P06-S01-T007-AC-002, P06-S01-T007-AC-003 | T008 adds complete ordinary create/edit forms; T009 supplies real saved-source confirmation entry with unbound S02 action safely gated. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S01-T002](#p06-s01-t002) | Entry | Provide canonical SO/source-event storage and safe ordinary request/query/DTO plus exact future reviewed-entry types without implementing a second reservation engine or fabricating accepted confirmation. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T005](#p06-s01-t005) | Entry | Expose actual current Draft source/history reads and narrow source/dependency interfaces with exact query/scope/observation/DTO behavior, without fake committed history or an allocator. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T006](#p06-s01-t006) | Entry | Prove current non-keyed source create/edit/read/event/selection/use/currency/security behavior on real owned replica-set transactions, preserving later confirm/reservation/fulfillment proof. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/sales/ source API/query-key/list/detail/events views and thin pages/sales/ wrappers | PLANNED per D04; reuse actual provider/query/shared UI | Exact /app/sales-orders and /app/sales-orders/:salesOrderId, finite source timeline/context | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual scoped navigation/table/date/currency/read/error/shared link components | PLANNED/reuse P02/P03 components | Applied filters/page/sort/history/back and faithful recorded source facts | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| frontend/tests/sales/ and actual browser read test owner | PLANNED | Independent URL/request/DTO/read-state/epoch/source/event oracle | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Wire exact source list/detail routes through canonical sales feature/API/query/provider and existing Sales navigation, preserving scope/access readiness.
2. Translate exact SOQuery URL reference/status/customer/warehouse/date/sort/page/reset/back behavior, no raw operators/unsupported fields or cross-query placeholder data.
3. Render recorded customer/destination/currency/shipDate/line quantity/price/unit and current source lifecycle, with no mixed-unit header quantity total or live master snapshot rewrite.
4. Render actual finite separately paginated Draft events under exact EventQuery/metadata, trusted actor/time/source revision and no unbounded embedded React/source history.
5. Show deliberate no saved shipping context where null; it does not make the saved Draft invalid or claim stock shortage/readiness. Use correct saved versus current label distinctions.
6. Provide real loading/paused/offline/no records/no matches/error-without-data/same-query-refresh/stale/not-found/invalid-filter feedback; read failure never means zero stock/no reservations/accepted confirmation.
7. Guard principal/workspace/filter/query/unmount/late response cache/toast/navigation using actual scoped factories/providers; no owner-cookie demo/private link leak.
8. Link actual new/edit/saved-confirmation-entry destinations only as implemented; no fake confirmed plan/pick-list/shipment/operation history, success stub or dispatchable future action.
9. Verify actual normal source/material event/no-op/multi-page/metadata/query/navigation/read state cases and basic keyboard layout; full current matrix T010.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S01-T007-AC-001 | Exact source/event routes and queries | Actual list/detail/timeline URL/filters/date/sort/page/meta/navigation match exact DTOs and current normal source events | FR-SAL-004 contribution; AS-017-C05 | [P06-S01-T007-VERIFY-001](#p06-s01-t007) |
| P06-S01-T007-AC-002 | Recorded read feedback honest | Nullable saved destination, retained source prices/labels/events and finite error/empty/stale states, no fake availability/reservation/history | BR-006/019; NFR-017 | [P06-S01-T007-VERIFY-002](#p06-s01-t007) |
| P06-S01-T007-AC-003 | Scope/lifetimes accessible | Current scope/filter/epoch and keyboard/read labels safe, no retired/foreign/demo cache/link/toast leakage | AS-017-C07/C08; AS-010-C05 | [P06-S01-T007-VERIFY-003](#p06-s01-t007) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S07-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t007). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P06-S01-T008

**Deliver complete create/edit forms with deliberate customer and shipping snapshots**

- [x] P06-S01-T008 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p06-sales-reservations; isolated p06-sales-reservations/ERP worktree |
| Execution/evidence | Draft create/edit reuses shared form/save lifetimes; preserves dirty values, reviewed revisions, line identities, exact money and deliberate shipping/master snapshots. Workspace typecheck, production build and targeted lint PASS. Qualification/evidence remain P14-S07. |
| Blocking condition | No implementation blocker; qualification remains P14-S07 |
| Qualification owner | [P14-S07-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t008) |

#### 1. Objective and scope

Implement real valid sales Draft creation/replacement forms with stable line assignment, exact raw quantities/prices, nullable or deliberately selected destination and truthful ordinary-save uncertainty.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver complete create/edit forms with deliberate customer and shipping snapshots | Implement real valid sales Draft creation/replacement forms with stable line assignment, exact raw quantities/prices, nullable or deliberately selected destination and truthful ordinary-save uncertainty. | FR-SAL-001; BR-003/004/006; NFR-006/007/008/014; AS-009-C01/C05; AS-015-C04/C05; AS-017-C05/C07/C08 |
| S02/fulfillment/global boundary | T009 uses actual saved Draft/nullable complete shipping source. T010/T011 qualify required current forms and cross-task checks; real stock review/confirm stays S02. | P06 sections 3/6/8/9/12; D19/D29/D30/D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001; BR-003/004/006; NFR-006/007/008/014; AS-009-C01/C05; AS-015-C04/C05; AS-017-C05/C07/C08 | D19 sections 4/11; D07/D08/D26/D27; D28 section 11.1; D30 sections 6/10/13 | Implement real valid sales Draft creation/replacement forms with stable line assignment, exact raw quantities/prices, nullable or deliberately selected destination and truthful ordinary-save uncertainty. | P06-S01-T008-AC-001, P06-S01-T008-AC-002, P06-S01-T008-AC-003, P06-S01-T008-AC-004 | T009 uses actual saved Draft/nullable complete shipping source. T010/T011 qualify required current forms and cross-task checks; real stock review/confirm stays S02. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S01-T002](#p06-s01-t002) | Entry | Provide canonical SO/source-event storage and safe ordinary request/query/DTO plus exact future reviewed-entry types without implementing a second reservation engine or fabricating accepted confirmation. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T003](#p06-s01-t003) | Entry | Create only a complete valid ordinary sales Draft through real customer/product/warehouse/currency/use controls and one immutable creation event, allowing deliberate null shipping and no stock commitment. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T004](#p06-s01-t004) | Entry | Edit a real Draft atomically using original source revision and exact select/retain/row identities while preserving historical prices/shipping, old/new dependency controls and one event per material revision. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T005](#p06-s01-t005) | Entry | Expose actual current Draft source/history reads and narrow source/dependency interfaces with exact query/scope/observation/DTO behavior, without fake committed history or an allocator. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T006](#p06-s01-t006) | Entry | Prove current non-keyed source create/edit/read/event/selection/use/currency/security behavior on real owned replica-set transactions, preserving later confirm/reservation/fulfillment proof. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T007](#p06-s01-t007) | Entry | Expose API-backed current sales/source/event views with exact URL/query/current-scope/read feedback and truthful saved facts, without fake reservation or fulfillment history. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/sales/ SO form/line/selection/shipping/raw scalar/submit/source API adapter owners; thin new/edit pages | PLANNED; reuse canonical RHF/Zod/scalar/query components | /app/sales-orders/new and /app/sales-orders/:salesOrderId/edit, exact SOCreate/SODraftReplace and assignments | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual customer/product/warehouse selectors and saved snapshot/source provider conventions | PLANNED/reuse P03/S01 query owners | Same-name customer IDs, same-contact address/new review/retain/default rules and current currency context | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual Draft component/API-backed browser form tests | PLANNED | Independent DOM/raw request/source revision/assignment/snapshot/no-stock/ordinary uncertainty oracle | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Wire exact new/edit routes from real list/detail to complete RHF/Zod form, exact active customer/one warehouse/shipDate/currency/1–100 distinct product lines.
2. Use raw numeric text, deliberate zero price versus blank invalid, positive whole quantity and exact minor conversion/totals, no floating rounding/clamping or hidden discount/tax/stock input.
3. Keep React field-array keys separate from D30 lineId/clientKey identities; apply meta.assignments only to originating successful source save, preserve same-product reorder/quantity/price IDs and use new identity on product replacement.
4. Allow explicitly unselected shipping in Draft with useful saved readiness explanation. A reviewed customer default may initialize selection; primary address alone is not default, no previous-customer/foreign destination fallback.
5. New select/refresh validates current customer/address/master revision; retain visibly preserves saved complete address after legal removal/metadata edits. Customer change clears incompatible address; warehouse change invalidates any future preview.
6. Product defaults initialize new selection only; catalog/refetch never reprices dirty/saved 1250 line to1500. Explicit refreshed source/master choices are deliberate, not silent saved snapshot mutation.
7. Initialize from authoritative source/revision, preserve useful dirty fields on background changes/422/stale/unavailable; never adopt newer expectedRevision or source assignment from an old/retired request.
8. Submit ordinary create/PATCH retry:false/networkMode:always with connectivity/duplicate-save guard and no persistence/resume/reconnect queue, Idempotency-Key or posting marker.
9. Response-lost create/save remains ordinary uncertainty: inspect current authorized records/known source with clear guidance, no matching-values proof, auto-recreate or K replay promise. After deliberate fresh review use exact current source contract, not an automatic revision rebase.
10. Render accessible field/summary/date/selection/address/line/money errors and actual accepted/no-op/refresh-failed/save-uncertain feedback without presenting saved Draft as reserved/confirmed; source/event query invalidation scoped.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S01-T008-AC-001 | Complete exact ordinary form | Real required fields/zero-blank/line/amount/date/currency/selection and strict create/replace/assignment/no-op behavior with no hidden stock/posting | FR-SAL-001; AS-017-C05; AS-015-C04 | [P06-S01-T008-VERIFY-001](#p06-s01-t008) |
| P06-S01-T008-AC-002 | Customer/address/price history deliberate | Nullable/default/primary/select/retain/removal/customer change and saved 1250/current 1500 preserve reviewed intended destination/facts | BR-006; AS-009-C01/C05; AS-015-C05 | [P06-S01-T008-VERIFY-002](#p06-s01-t008) |
| P06-S01-T008-AC-003 | Dirty/revision/access lifetime safe | Background/late replies cannot overwrite input/reprice/adopt expectedRevision or fill retired query/navigation state | AS-017-C07/C08; AS-010-C05 | [P06-S01-T008-VERIFY-003](#p06-s01-t008) |
| P06-S01-T008-AC-004 | Ordinary uncertainty/no persistence honest | No K key/marker/accepted identity promise, payload persistence/automatic resubmit/queued reconnect/matching-values dedup; safe inspection remains | D30 sections 6/13; NFR-008/014 | [P06-S01-T008-VERIFY-004](#p06-s01-t008) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S07-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t008). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P06-S01-T009

**Deliver saved-source confirmation entry and exact reviewed-plan integration contract**

- [x] P06-S01-T009 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p06-sales-reservations; isolated p06-sales-reservations/ERP worktree |
| Execution/evidence | Saved-source confirmation route and exact reviewed-plan contracts are connected to the real server preview and posting provider. Workspace typecheck, production build and targeted lint PASS. Qualification/evidence remain P14-S07. |
| Blocking condition | No implementation blocker; qualification remains P14-S07 |
| Qualification owner | [P14-S07-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t009) |

#### 1. Objective and scope

Provide the real saved-order/destination/commercial review entry and typed preview/ConfirmInput presentation/composition boundary, keeping all stock policy and dispatch unavailable until S02's real producer qualifies it.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver saved-source confirmation entry and exact reviewed-plan integration contract | Provide the real saved-order/destination/commercial review entry and typed preview/ConfirmInput presentation/composition boundary, keeping all stock policy and dispatch unavailable until S02's real producer qualifies it. | FR-SAL-002 entry contribution; FR-SAL-001/004 contribution; NFR-006/007/008/014; AS-017-C05/C07/C08; P06-GATE-003/005; SG-04 |
| S02/fulfillment/global boundary | T011/T012 hand this source/typed review contract to S02. S02 implements actual full candidate server preview/whole-order reserve/cancel, real K UI/lookup/recovery and all stock/race acceptance before enablement. | P06 sections 3/6/8/9/12; D19/D29/D30/D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-002 entry contribution; FR-SAL-001/004 contribution; NFR-006/007/008/014; AS-017-C05/C07/C08; P06-GATE-003/005; SG-04 | P06 sections 3.1/3.2/5/6; central schedule S01/S02 split; D19 sections 4–6/11; D27/D28 section 11.1; D30 section 10; D31 section 10.1 | Provide the real saved-order/destination/commercial review entry and typed preview/ConfirmInput presentation/composition boundary, keeping all stock policy and dispatch unavailable until S02's real producer qualifies it. | P06-S01-T009-AC-001, P06-S01-T009-AC-002, P06-S01-T009-AC-003, P06-S01-T009-AC-004 | T011/T012 hand this source/typed review contract to S02. S02 implements actual full candidate server preview/whole-order reserve/cancel, real K UI/lookup/recovery and all stock/race acceptance before enablement. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S01-T002](#p06-s01-t002) | Entry | Provide canonical SO/source-event storage and safe ordinary request/query/DTO plus exact future reviewed-entry types without implementing a second reservation engine or fabricating accepted confirmation. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T005](#p06-s01-t005) | Entry | Expose actual current Draft source/history reads and narrow source/dependency interfaces with exact query/scope/observation/DTO behavior, without fake committed history or an allocator. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T006](#p06-s01-t006) | Entry | Prove current non-keyed source create/edit/read/event/selection/use/currency/security behavior on real owned replica-set transactions, preserving later confirm/reservation/fulfillment proof. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T007](#p06-s01-t007) | Entry | Expose API-backed current sales/source/event views with exact URL/query/current-scope/read feedback and truthful saved facts, without fake reservation or fulfillment history. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| [P06-S01-T008](#p06-s01-t008) | Entry | Implement real valid sales Draft creation/replacement forms with stable line assignment, exact raw quantities/prices, nullable or deliberately selected destination and truthful ordinary-save uncertainty. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/check capability, not authored checkbox | Start only when required actual capability is usable |
| Future S02 normal preview/confirm/cancel producer and consumer | Downstream before enabling action | Exact contract/entry output ready without fake accepted source; actual server stock policy/reserve/release/source API/accepted lookup/marker/frozen intent/epoch must be qualified by S02 | NOT RUN; NONE RECORDED; actual S02 atomic binding UNBOUND | No reverse prerequisite requiring future accepted confirmation to build its contract; no unqualified S01 K dispatch | Hand exact interface and independent remaining assertions to planned S02 |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/sales/ saved confirmation-entry view/typed review components and thin existing confirm route wrapper | PLANNED; reuse actual source API/query/forms | /app/sales-orders/:salesOrderId/confirm reads actual saved SO facts/shipping context, no fake stock plan/action | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Exact shared sales ConfirmationPreview/ConfirmInput types and narrow real-adapter composition interfaces | PLANNED contract outputs; runtime producer belongs S02 | Closed source/bin/balance/review identity and typed real preview/dispatch hooks, no new persisted readiness/capability/API flag | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |
| Actual saved-entry source/API tests and separately labeled pure review/codec component fixtures | PLANNED | Current real saved source read versus controlled presentation proof, no accepted confirmation claim | Reuse actual canonical owner/current consumer; inspect equivalent path before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Wire exact /app/sales-orders/:salesOrderId/confirm saved-source entry through actual GET SO/current scope; show saved customer/destination/warehouse/date/units/quantity/prices/currency and source revision.
2. Show useful null-shipping setup/edit path based on actual saved DTO; no hidden current-address fallback and no invented backend readiness/confirmable field or API error from an uncalled endpoint.
3. Before actual S02 preview exists, do not fetch an unimplemented preview route, compute bins/availability locally, fabricate ready/shortage values or expose a dispatchable Confirm action. Keep saved-order review usable with edit/back paths and no implementation jargon in product copy.
4. Define exact typed real preview/read and submit composition interfaces using D30 ConfirmationPreview/ConfirmInput, closed route/action/input contracts and existing query/provider owners, not arbitrary URL/raw payload callback or a new feature-flag service.
5. Implement reusable typed review presentation for complete server-provided ready plan/shortage observation, fixed source/destination/price context and exact source-line/product/bin/balance review fields; safe current reader versus future preview states remain distinct.
6. Use test-only reviewed valid DTO fixtures for presentation/codec/empty allocation on shortage/order/revision/null/bounds/error/access cases; label that evidence as component/contract, never real server preview/stock hold/accepted source.
7. Preserve original reviewed array order/source/bin/balance identity/revision on conversion to exact ConfirmInput, no sorting to hide meaningful intent, manual override/substitution/auto-trim or revision rebase.
8. Current entry uses no operation key/minimal marker/posting/accepted outcome because no K is dispatched. Actual S02 must bind real full candidate preview/source/API/accepted lookup/marker/frozen intent/epoch/outcomes and qualify before enabling confirmation.
9. Inspect mounted server/browser surfaces and network/write-set: no successful stub /confirmation-preview,/confirm,/cancel, production test action/seed/opening route, fake Confirmed/reservation/event or optimistic lifecycle.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S01-T009-AC-001 | Actual saved entry usable | Real saved-source/destination/commercial facts and nullable shipping setup/back/edit paths available at agreed route without stock readiness invention | FR-SAL-002 entry; AS-017-C05; D28 section 11.1 | [P06-S01-T009-VERIFY-001](#p06-s01-t009) |
| P06-S01-T009-AC-002 | Exact review contract/presentation | Typed valid server ready/shortage/plan/revision/order/bounds mapping and ConfirmInput conversion preserve owning shape and original review | D30 section 10; P06-GATE-003 | [P06-S01-T009-VERIFY-002](#p06-s01-t009) |
| P06-S01-T009-AC-003 | No unqualified action/effect | No dispatchable confirm/manual allocator/key/marker/queued mutation/fake accepted source or backend success stub before real S02 qualification | P06-GATE-005; SG-04; NFR-008 | [P06-S01-T009-VERIFY-003](#p06-s01-t009) |
| P06-S01-T009-AC-004 | Receiving gate concrete | Exact real source/preview/dispatch/current lookup/replay/marker/outcome owner and mandatory S02 qualification recorded with no reverse dependency | Central schedule; FR-SAL-002 remainder | [P06-S01-T009-VERIFY-004](#p06-s01-t009) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S07-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t009). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P06-S01-T010

**Qualify current sales Draft/read/entry screens and accessibility lifetimes — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S07-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t010) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P06-S01-T011

**Run affected Draft/entry integration checks and audit actual S02 readiness — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S07-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t011) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P06-S01-T012

**Reconcile sprint records and exact S02 confirmation handoff — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S07-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t012) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.


## 8. Sprint implementation completion

All active implementation tasks must be DONE with their scoped consumers and buildability intact. Migrated routing entries are excluded. Pending P14 checks do not block this sprint. Briefly record source changes, real implementation blockers and the exact next action; regenerate progress.

## Legacy section anchors

<a id="p06-s01---sales-order-drafts-and-confirmation-entry"></a>
<a id="1-sprint-objective-outcomes-and-scope"></a>
<a id="2-authority-and-exact-contract-reading"></a>
<a id="3-requirement-and-acceptance-contribution"></a>
<a id="31-exact-current-scope-and-sourceevent-contracts"></a>
<a id="32-current-controls-ordinary-uncertainty-and-honest-entry-gate"></a>
<a id="33-actual-current-evidence-and-remaining-requirement-ownership"></a>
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
<a id="7-sprint-integration-and-verification"></a>
<a id="8-sprint-exit-acceptance"></a>
<a id="9-deliverables-and-downstream-handoff"></a>
<a id="10-risks-decisions-blockers-and-records"></a>

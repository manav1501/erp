# P03-S02 - Suppliers, customers and addresses

> Implementation status: DONE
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
| [P03-S02-T001](#p03-s02-t001) | Verify the actual contact sprint prerequisites and safe execution context | DONE | [P14-S04-T015](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t015) |
| [P03-S02-T002](#p03-s02-t002) | Implement exact separate contact, address and persistence contracts | DONE | [P14-S04-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t016) |
| [P03-S02-T003](#p03-s02-t003) | Implement scoped supplier/customer lists, details and active reads | DONE | [P14-S04-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t017) |
| [P03-S02-T004](#p03-s02-t004) | Implement atomic supplier/customer creation and address assignments | DONE | [P14-S04-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t018) |
| [P03-S02-T005](#p03-s02-t005) | Implement atomic contact edits and complete address-book replacement | DONE | [P14-S04-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t019) |
| [P03-S02-T006](#p03-s02-t006) | Implement canonical party selection, retain and snapshot collaborators | DONE | [P14-S04-T020](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t020) |
| [P03-S02-T007](#p03-s02-t007) | Implement complete family-specific archive predicates and read-only previews | DONE | [P14-S04-T021](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t021) |
| [P03-S02-T008](#p03-s02-t008) | Implement final contact archive, current-writer races and retained history | DONE | [P14-S04-T022](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t022) |
| [P03-S02-T009](#p03-s02-t009) | Implement actual canonical contact-related order and shipment reads | DONE | [P14-S04-T023](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t023) |
| [P03-S02-T010](#p03-s02-t010) | Build real contact list/detail and identity-safe address forms | DONE | [P14-S04-T024](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t024) |
| [P03-S02-T011](#p03-s02-t011) | Build contact archive dialogs and honest nonunique save recovery | DONE | [P14-S04-T025](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t025) |
| [P03-S02-T012](#p03-s02-t012) | Qualify real contact, address, control, read and accessible UI invariants | MIGRATED | [P14-S04-T026](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t026) |
| [P03-S02-T013](#p03-s02-t013) | Reconcile evidence, traceability and exact order-consumer handoff | MIGRATED | [P14-S04-T027](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t027) |

## 6. Atomic tasks

### P03-S02-T001

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Verify the actual contact sprint prerequisites and safe execution context**

- [x] P03-S02-T001 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T015](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t015) |

#### 1. Objective and scope

Establish the real consumed owner, session, CSRF, workspace, transaction, contract, shared UI and safe test capabilities before contact work. Contacts do not acquire a product or future successful-order prerequisite.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Establish the real consumed owner, session, CSRF, workspace, transaction, contract, shared UI and safe test capabilities before contact work. Contacts do not acquire a product or future successful-order prerequisite. | FR-CON-001/002; NFR-003/004/018; AS-018-C01/C07; SG-03 |
| Exact consumed contract | P03 sections 3.3/4-7; master/schedule; protocol; D04/D12/D13/D29-D31/D34/D35 | D15/D29/D30/D31 retain authority |
| Later boundary | T002 onward consume verified P01/P02 capabilities; P03-S01/S03 remain independent scheduled masters and future P05-P07 normal-source proof remains open. | Parent phase sections 3.3/6/12 |
| Current authoring | Definition only; no implementation/control/evidence action | Only requested Markdown authorized |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; NFR-003/004/018; AS-018-C01/C07; SG-03 | P03 sections 3.3/4-7; master/schedule; protocol; D04/D12/D13/D29-D31/D34/D35 | Required independent branches below | P03-S02-T001-AC-001, P03-S02-T001-AC-002, P03-S02-T001-AC-003, P03-S02-T001-AC-004 | T002 onward consume verified P01/P02 capabilities; P03-S01/S03 remain independent scheduled masters and future P05-P07 normal-source proof remains open. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Normal P05-P07 source/receipt/shipment services; P12 integration and P11/P13 public/host scope | Downstream, not reversed entry | Same canonical selection/control/query interfaces; actual saved/frozen/populated/admission proof | UNBOUND receiving atomic association; NOT RUN | Keep exact later assertions owned/open; no fake accepted fixture | Current real required scope still must pass; later producer absence cannot become static read success |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual P01/P02 source/public contracts/harness and predecessor evidence | Inspect only until an assigned implementation gap is established | Record exact verified interfaces, installed constraints and synthetic target | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| This task and existing phase/progress/traceability/handoff records | Existing documentation; runtime evidence absent | Future execution observations only; no sibling changes during authoring | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect current instructions, Git/worktree/status, source and predecessor task evidence; preserve unrelated work and claim only one active task when authorized.
2. Verify actual P02 owner/session/origin/CSRF/scope and current-user/workspace genuine controls, P01 bounded runner/real replica/schema/compiled contracts, and P02 form/query/dialog/transport primitives.
3. Read the exact separate-family/address/default/select-retain/archive/history contracts; contacts are business records on both plans, not users or seats.
4. Inspect real scripts and establish independent owned run/app/worker/DB/ports/origin/currency/timezone/session/constraint inputs before mutable fixtures. No private/deployed/ordinary-dev/demo fallback.
5. Search actual available canonical purchasing/sales read ports; implement missing necessary reads in their owners later in this sprint rather than return static empty success.
6. Classify actual consumed dependencies separately from future normal order/receipt/shipment integration; P03-S01/S03 are not blanket entry gates.
7. Record actual missing capability, exact owner and next ready action. This document request executes no prerequisite or application task.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S02-T001-AC-001 | Consumed predecessor inspected | Required real security/control/runner/contract/UI capabilities verified or exact missing scope left open | AS-018-C01; P03-ENTRY-003 | P03-S02-T001-VERIFY-001 |
| P03-S02-T001-AC-002 | Safe fixture context established | Independent target capability matches actual isolated resources before writes or cleanup | D34 section 4; D35 section 6 | P03-S02-T001-VERIFY-002 |
| P03-S02-T001-AC-003 | Future producer absent | No product-first or successful-future-order cycle; actual current required read owner remains identified | P03-GATE-009/011; schedule P03-S02 | P03-S02-T001-VERIFY-003 |
| P03-S02-T001-AC-004 | Readiness recorded | Real context, missing producer and next action recorded without invented run/evidence | AS-018-C07 | P03-S02-T001-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T015](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t015). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S02-T002

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement exact separate contact, address and persistence contracts**

- [x] P03-S02-T002 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t016) |

#### 1. Objective and scope

Implement browser-safe exact contact/address schemas and separate canonical supplier/customer model mappings, including nonunique communication fields, bounded identities/defaults and safe response assignments.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Implement browser-safe exact contact/address schemas and separate canonical supplier/customer model mappings, including nonunique communication fields, bounded identities/defaults and safe response assignments. | FR-CON-001/002; BR-024; NFR-004/011; AS-017-C03; V34-05 |
| Exact consumed contract | D15 sections 2-5/11; D29 sections 2-4/6.2/15-17; D30 sections 2-6/8/14-15; D04 | D15/D29/D30/D31 retain authority |
| Later boundary | T003-T011 consume these exact contracts; no contact-specific account, stock, currency, financial or messaging schema is added. | Parent phase sections 3.3/6/12 |
| Current authoring | Definition only; no implementation/control/evidence action | Only requested Markdown authorized |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; BR-024; NFR-004/011; AS-017-C03; V34-05 | D15 sections 2-5/11; D29 sections 2-4/6.2/15-17; D30 sections 2-6/8/14-15; D04 | Required independent branches below | P03-S02-T002-AC-001, P03-S02-T002-AC-002, P03-S02-T002-AC-003, P03-S02-T002-AC-004 | T003-T011 consume these exact contracts; no contact-specific account, stock, currency, financial or messaging schema is added. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S02-T001](#p03-s02-t001) | Before consuming earned interface | Verify the actual contact sprint prerequisites and safe execution context | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| Normal P05-P07 source/receipt/shipment services; P12 integration and P11/P13 public/host scope | Downstream, not reversed entry | Same canonical selection/control/query interfaces; actual saved/frozen/populated/admission proof | UNBOUND receiving atomic association; NOT RUN | Keep exact later assertions owned/open; no fake accepted fixture | Current real required scope still must pass; later producer absence cannot become static read success |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/contacts/index.ts and owned schemas/types/tests | PLANNED; reuse real compiled exports | Exact SupplierCreate/Patch, CustomerCreate/Patch, Contact/Row, Address/Input/Ref, ContactQuery, PartySelect/Retain and ArchivePreview | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/src/modules/suppliers/suppliers.validation.ts, suppliers.mapper.ts, models/supplier.model.ts; backend/src/modules/customers/customers.validation.ts, customers.mapper.ts, models/customer.model.ts | PLANNED on canonical P01 schema | Separate collections/models, explicit field/null/search/revision mapping; no universal party collection | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/tests/unit/contactContracts.test.ts; actual owned constraint/mapping integration cases | PLANNED | Independent scalar/address/identity/BSON/index/DTO oracle | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect existing canonical models/validators/index manifest and compiled contract exports before editing; reuse actual equivalents rather than create competing models.
2. Implement exact D30 complete create payload and sparse PATCH with original expectedRevision and at least one editable field. Every declared nullable scalar uses explicit null; nonnull blank is invalid.
3. Implement required business name, optional contact name, supported ASCII contact email with preserved local part/lowercase domain, and display phone with a digit and text bounds. Never apply owner-login normalization/uniqueness.
4. Implement AddressInput's exact new/existing identity union and all scalar keys; AddressRef existing/new/null resolves within the same submitted parent/book; clientKey is correlation only.
5. Persist bounded address IDs/normalized label keys and valid same-book primary/customer shipping pointers; no implicit subdocument _id/__v, unknown fields or supplier shipping-default field.
6. Derive NFC/lowercase search keys correctly; no unique name/email/phone constraint. Inspect actual nonunique status/name indexes and safe Long/public-revision mapping.
7. Map exact ContactRow/detail/assignments without clientKey/search/control/security fields; public DTOs and compiled imports stay browser-safe.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S02-T002-AC-001 | Scalar/email/family boundary | Exact normalized values/nulls and permitted duplicates; invalid or privileged fields rejected whole | AS-017-C03; NFR-004 | P03-S02-T002-VERIFY-001 |
| P03-S02-T002-AC-002 | Address identity/shape parsed | Exact new/existing union, complete nullable keys, distinct row keys and legal same-book refs only | D30 section 6; D15 section 4 | P03-S02-T002-VERIFY-002 |
| P03-S02-T002-AC-003 | Canonical schema installed | Separate supplier/customer models, correct types/search keys/nonunique indexes and bounded book/default invariants | D29 sections 6.2/15-16; V34-05 | P03-S02-T002-VERIFY-003 |
| P03-S02-T002-AC-004 | Safe contracts consumed | Correct ContactRow/detail/Assignment/public exports, no raw internal field or universal party store | D04/D30; AS-018-C01 | P03-S02-T002-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t016). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S02-T003

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement scoped supplier/customer lists, details and active reads**

- [x] P03-S02-T003 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t017) |

#### 1. Objective and scope

Deliver actual separate-family read APIs with literal search, deterministic pagination/counts, safe identity lookup and active operational selection reads.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Deliver actual separate-family read APIs with literal search, deterministic pagination/counts, safe identity lookup and active operational selection reads. | FR-CON-001/002; NFR-003/004/007; AS-017-C03; AS-010-C01; V31-13/V34-05 |
| Exact consumed contract | D15 sections 3.2/8-9; D30 sections 3-5/8; D31 section 16.1; D13 | D15/D29/D30/D31 retain authority |
| Later boundary | Actual typed reads feed CRUD/UI and canonical order collaborators; full purchase/sales/shipment composition remains T009. | Parent phase sections 3.3/6/12 |
| Current authoring | Definition only; no implementation/control/evidence action | Only requested Markdown authorized |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; NFR-003/004/007; AS-017-C03; AS-010-C01; V31-13/V34-05 | D15 sections 3.2/8-9; D30 sections 3-5/8; D31 section 16.1; D13 | Required independent branches below | P03-S02-T003-AC-001, P03-S02-T003-AC-002, P03-S02-T003-AC-003, P03-S02-T003-AC-004 | Actual typed reads feed CRUD/UI and canonical order collaborators; full purchase/sales/shipment composition remains T009. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S02-T002](#p03-s02-t002) | Before consuming earned interface | Implement exact separate contact, address and persistence contracts | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| Normal P05-P07 source/receipt/shipment services; P12 integration and P11/P13 public/host scope | Downstream, not reversed entry | Same canonical selection/control/query interfaces; actual saved/frozen/populated/admission proof | UNBOUND receiving atomic association; NOT RUN | Keep exact later assertions owned/open; no fake accepted fixture | Current real required scope still must pass; later producer absence cannot become static read success |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/suppliers/suppliers.routes.ts, suppliers.controller.ts, suppliers.public.ts, repositories/supplier.repository.ts, services/listSuppliers.ts, services/getSupplier.ts | PLANNED | Canonical supplier GET list/detail and narrow scoped read interface | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/src/modules/customers/ matching routes/controller/public/repository/listCustomers.ts/getCustomer.ts | PLANNED | Canonical customer reads with correct family-specific DTO/default fields | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/tests/integration/contactReads.test.ts; backend/tests/unit/contactQueries.test.ts | PLANNED | Independent IDs/search/filter/tie-break/page/count/method/no-effect checks | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement GET /api/v1/suppliers and /customers plus each /:id against actual current workspace and its own collection.
2. Apply exact ContactQuery: q/state and common page/pageSize/sort/order; default active/name asc/page 1/25, max 100; only name sort with stable family ID tie-breaker.
3. Search literal trimmed/NFC <=100 code points across businessName/contactName/email, locale-independent lowercase and accent-sensitive; escape regex syntax, reject unknown/repeated/unsupported query values.
4. Return safe ContactRow versus Contact detail, full matching scoped counts/meta and successful beyond-page empty; required read failure is an error.
5. New operational selectors/read ports allow only active correct-family records regardless of browser archived/all filter; no guessed selector endpoint.
6. Implement exact private missing/foreign/wrong-family non-disclosure, ordinary HEAD/OPTIONS/Allow/no-store behavior and bounded primary read observation without state/control/session allocation.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S02-T003-AC-001 | Actual current-family read | Only authorized matching rows/detail/counts returned; other-family/foreign/missing IDs safely inaccessible | AS-010-C01; FR-CON-001/002 | P03-S02-T003-VERIFY-001 |
| P03-S02-T003-AC-002 | Search/sort/page changed | Exact literal matching, stable duplicate-name order and truthful full counts/beyond-page empty | D15 section 8.1; D30 section 5 | P03-S02-T003-VERIFY-002 |
| P03-S02-T003-AC-003 | Archived/history selection varied | Explicit archived/all reads remain useful; new operational selection stays active correct-family only | BR-024; D15 sections 7-8 | P03-S02-T003-VERIFY-003 |
| P03-S02-T003-AC-004 | Read/method fails | Exact safe failure/headers/methods and no false empty result or business/control/session mutation | NFR-007; D30/D31 | P03-S02-T003-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t017). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S02-T004

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement atomic supplier/customer creation and address assignments**

- [x] P03-S02-T004 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t018) |

#### 1. Objective and scope

Create either family atomically with a valid optional book/defaults and explicit new-row assignments, permitting legitimate duplicate communication values and no account, stock or currency effects.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Create either family atomically with a valid optional book/defaults and explicit new-row assignments, permitting legitimate duplicate communication values and no account, stock or currency effects. | FR-CON-001/002; NFR-004/005; AS-017-C03; V34-05 |
| Exact consumed contract | D15 sections 3-5/9-10; D29 sections 3/6.2; D30 sections 3/6/8; D31 sections 4/6 | D15/D29/D30/D31 retain authority |
| Later boundary | T005 edits the accepted identity; T006 uses canonical controlled reads. Contacts remain nonunique business records on Starter and Pro. | Parent phase sections 3.3/6/12 |
| Current authoring | Definition only; no implementation/control/evidence action | Only requested Markdown authorized |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; NFR-004/005; AS-017-C03; V34-05 | D15 sections 3-5/9-10; D29 sections 3/6.2; D30 sections 3/6/8; D31 sections 4/6 | Required independent branches below | P03-S02-T004-AC-001, P03-S02-T004-AC-002, P03-S02-T004-AC-003, P03-S02-T004-AC-004, P03-S02-T004-AC-005 | T005 edits the accepted identity; T006 uses canonical controlled reads. Contacts remain nonunique business records on Starter and Pro. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S02-T002](#p03-s02-t002) | Before consuming earned interface | Implement exact separate contact, address and persistence contracts | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T003](#p03-s02-t003) | Before consuming earned interface | Implement scoped supplier/customer lists, details and active reads | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| Normal P05-P07 source/receipt/shipment services; P12 integration and P11/P13 public/host scope | Downstream, not reversed entry | Same canonical selection/control/query interfaces; actual saved/frozen/populated/admission proof | UNBOUND receiving atomic association; NOT RUN | Keep exact later assertions owned/open; no fake accepted fixture | Current real required scope still must pass; later producer absence cannot become static read success |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/suppliers/services/createSupplier.ts and customers/services/createCustomer.ts; canonical routes/controllers/repositories/mappers | PLANNED | Current protected scope, genuine user/workspace controls, one committed master and exact 201/Location | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| Shared pure address validation/identity mapping in existing canonical owners or contracts | PLANNED; reuse actual helpers | Pure common validation only; no generic party controller/address service/collection | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/tests/integration/contactCreate.test.ts; contactAddressAssignments.test.ts | PLANNED | Real API/replica independent identity/default/assignment/rollback/no-effect oracle | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate complete SupplierCreate or CustomerCreate from D30; business name alone in the form maps to explicit null optional fields, [] book and null pointers, not omitted required wire keys.
2. Reject privileged/other-family fields, existing address IDs on new parent, invalid RowKey/default references and unexpected Idempotency-Key before any accepted mutation.
3. Use current private session/CSRF/origin and real runner with genuine current-user/workspace controls; contacts require neither Pro nor currency-bearing admission/lock.
4. Generate fresh parent/new address IDs and resolve same-request new refs after whole-book validation; commit master, revision/provenance and required controls together.
5. Return safe committed Contact 201 with Location and exact meta.assignments for every new address clientKey; client keys never persist.
6. Permit same name/email/phone concurrently in one family and independently across families/workspaces; each deliberate accepted create has a distinct identity, no dedupe/merge/reuse.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S02-T004-AC-001 | Minimal/full valid create | One active correct-family Contact with valid book/defaults/revision and exact 201/Location/assignments | AS-017-C03; D30 section 8 | P03-S02-T004-VERIFY-001 |
| P03-S02-T004-AC-002 | Duplicate values/concurrent create | Distinct accepted same-value records remain legal in same/different family; no identity merge or false conflict | D15 section 3.2; V34-05 | P03-S02-T004-VERIFY-002 |
| P03-S02-T004-AC-003 | Invalid/foreign/after-write fault | Whole safe rejection or definite rollback including generated book/control changes; no partial contact | NFR-004/005; D30/D31 | P03-S02-T004-VERIFY-003 |
| P03-S02-T004-AC-004 | Non-business side effect inspected | No users/seats/messages/orders/stock/monetary blocker/permanent currency lock; both plans allowed | D15 sections 2/5.1; D12/D24 | P03-S02-T004-VERIFY-004 |
| P03-S02-T004-AC-005 | Create response lost | Uncertainty retained, no automatic retry/dedupe/key or name/email match as conclusive acceptance | NFR-008; D15 section 10.1 | P03-S02-T004-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t018). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S02-T005

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement atomic contact edits and complete address-book replacement**

- [x] P03-S02-T005 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t019) |

#### 1. Objective and scope

Save all permitted contact fields and supplied book/default changes as one revision-protected outcome, retaining stable address identity and source facts while enforcing every null/omission/removal rule.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Save all permitted contact fields and supplied book/default changes as one revision-protected outcome, retaining stable address identity and source facts while enforcing every null/omission/removal rule. | FR-CON-001/002; BR-006/024; NFR-004/005; AS-017-C03; AS-009-C05 supporting |
| Exact consumed contract | D15 sections 3-6; D29 sections 3-4/6.2/16; D30 sections 6/8; D31 sections 6/14.1 | D15/D29/D30/D31 retain authority |
| Later boundary | T006/T008 share the same contact fence; later PO/SO services preserve actual saved snapshots through explicit select/retain, not live joins. | Parent phase sections 3.3/6/12 |
| Current authoring | Definition only; no implementation/control/evidence action | Only requested Markdown authorized |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; BR-006/024; NFR-004/005; AS-017-C03; AS-009-C05 supporting | D15 sections 3-6; D29 sections 3-4/6.2/16; D30 sections 6/8; D31 sections 6/14.1 | Required independent branches below | P03-S02-T005-AC-001, P03-S02-T005-AC-002, P03-S02-T005-AC-003, P03-S02-T005-AC-004, P03-S02-T005-AC-005 | T006/T008 share the same contact fence; later PO/SO services preserve actual saved snapshots through explicit select/retain, not live joins. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S02-T002](#p03-s02-t002) | Before consuming earned interface | Implement exact separate contact, address and persistence contracts | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T003](#p03-s02-t003) | Before consuming earned interface | Implement scoped supplier/customer lists, details and active reads | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T004](#p03-s02-t004) | Before consuming earned interface | Implement atomic supplier/customer creation and address assignments | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| Normal P05-P07 source/receipt/shipment services; P12 integration and P11/P13 public/host scope | Downstream, not reversed entry | Same canonical selection/control/query interfaces; actual saved/frozen/populated/admission proof | UNBOUND receiving atomic association; NOT RUN | Keep exact later assertions owned/open; no fake accepted fixture | Current real required scope still must pass; later producer absence cannot become static read success |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/suppliers/services/updateSupplier.ts and customers/services/updateCustomer.ts; owned repositories/mappers | PLANNED | Genuine contact eligibility fence, original expectedRevision, complete validated field/book/default save | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| Canonical pure address replacement/ref resolution helper reused by both family services | PLANNED | Stable existing IDs and exact new assignments without cross-family persistence | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/tests/unit/contactAddressReplacement.test.ts; backend/tests/integration/contactEdit.test.ts | PLANNED | Independent book identity/default/no-op/stale/rollback/source-write-set assertions | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Require original expectedRevision and at least one editable field; do not accept arbitrary status/workspace/role or supplier shipping-default fields.
2. Recheck current authority and active master after genuine user/workspace/contact eligibility writes in the same bounded runner/session; do not pre-load revision/predicate as final authority.
3. Build the complete candidate: omitted scalars/book/pointers unchanged, declared scalar null clears, [] book clears, null book invalid, every supplied address row complete.
4. Retain existing address IDs only from current same-family parent/book, generate fresh IDs for new rows and reject removed/foreign/unknown/recycled IDs, duplicate IDs/clientKeys/normalized labels or >10 entries.
5. Resolve new/existing primary/default refs against candidate book. Removing a selected entry requires explicitly cleared/replaced pointer(s) in the same request; no first-row/primary-as-shipping fallback.
6. Validate all fields/book/defaults before whole atomic persistence. Material save advances public revision/time/provenance; fresh semantic no-op leaves material values/revision/time unchanged; stale same-value still conflicts.
7. Return exact assignments only for newly accepted rows and safe Contact. Reordering retains identities; labels/text/postal remain text; master writes never cascade into saved order/shipment facts.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S02-T005-AC-001 | Permitted fields/material/no-op | Whole correct active save with proper public/control distinction; fresh no-op unchanged, stale conflicts | AS-017-C03; D30 section 6 | P03-S02-T005-VERIFY-001 |
| P03-S02-T005-AC-002 | Book omitted/null/empty/bounded | Omission unchanged, [] deliberate clear with legal pointers, null/eleventh/invalid row reject all fields | D15 section 4.2; D30 section 8 | P03-S02-T005-VERIFY-002 |
| P03-S02-T005-AC-003 | Address identity/ref changed | Existing edit/reorder stable; new assignments exact; foreign/removed/duplicate/recycled IDs/labels/refs reject | D29 section 3.2/6.2; D30 section 6 | P03-S02-T005-VERIFY-003 |
| P03-S02-T005-AC-004 | Selected defaults removed | Explicit replacement/clear required for each affected pointer; customer-only shipping enforced, no implicit fallback | AS-017-C03; D15 section 4 | P03-S02-T005-VERIFY-004 |
| P03-S02-T005-AC-005 | Conflict/fault/history boundary | No partial master/control change, archive/foreign/stale safe denial, no source/snapshot/stock/currency cascade | NFR-005; BR-006; AS-009-C05 supporting | P03-S02-T005-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t019). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S02-T006

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement canonical party selection, retain and snapshot collaborators**

- [x] P03-S02-T006 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T020](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t020) |

#### 1. Objective and scope

Expose real narrow supplier/customer collaborators for current reviewed selection versus retained saved facts, with same-contact address identity and genuine caller-session admission controls.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Expose real narrow supplier/customer collaborators for current reviewed selection versus retained saved facts, with same-contact address identity and genuine caller-session admission controls. | BR-006/024; NFR-005; AS-009-C05/C06 supporting; AS-017-C05 supporting; V31-11 |
| Exact consumed contract | D15 sections 4.3/6/11; D18-D20 snapshots; D29 section 3.2; D30 section 6; D31 sections 6/14.1 | D15/D29/D30/D31 retain authority |
| Later boundary | P05 supplier and P06/P07 customer/order/fulfillment coordinators must use these controls and earn real saved/frozen/address/admission/removal/history/race proof. | Parent phase sections 3.3/6/12 |
| Current authoring | Definition only; no implementation/control/evidence action | Only requested Markdown authorized |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-006/024; NFR-005; AS-009-C05/C06 supporting; AS-017-C05 supporting; V31-11 | D15 sections 4.3/6/11; D18-D20 snapshots; D29 section 3.2; D30 section 6; D31 sections 6/14.1 | Required independent branches below | P03-S02-T006-AC-001, P03-S02-T006-AC-002, P03-S02-T006-AC-003, P03-S02-T006-AC-004, P03-S02-T006-AC-005 | P05 supplier and P06/P07 customer/order/fulfillment coordinators must use these controls and earn real saved/frozen/address/admission/removal/history/race proof. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S02-T003](#p03-s02-t003) | Before consuming earned interface | Implement scoped supplier/customer lists, details and active reads | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T004](#p03-s02-t004) | Before consuming earned interface | Implement atomic supplier/customer creation and address assignments | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T005](#p03-s02-t005) | Before consuming earned interface | Implement atomic contact edits and complete address-book replacement | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| Normal P05-P07 source/receipt/shipment services; P12 integration and P11/P13 public/host scope | Downstream, not reversed entry | Same canonical selection/control/query interfaces; actual saved/frozen/populated/admission proof | UNBOUND receiving atomic association; NOT RUN | Keep exact later assertions owned/open; no fake accepted fixture | Current real required scope still must pass; later producer absence cannot become static read success |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/suppliers/suppliers.public.ts, services/resolveSupplierSelection.ts; customers/customers.public.ts, services/resolveCustomerSelection.ts | PLANNED | Typed trusted workspace/actor/session/deadline, genuine contact controls and source-specific snapshot facts | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| Owned pure snapshot projection helper and current family read repositories | PLANNED | Exact PartySnapshot/AddressSnapshot persisted versus public field subsets; no raw client snapshot | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/tests/unit/contactSnapshots.test.ts; backend/tests/integration/contactEligibility.test.ts | PLANNED | Real controlled caller-contract and independent select/retain/address/revision/race assertions | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement exact PartySelect/PartyRetain under owning supplier versus customer public surface; require trusted current workspace/actor/transaction session/deadline, no sessionless or nested commit fallback.
2. Acquire genuine ordered contact eligibility under current user/workspace control before mutable checks; never use unchanged $set/in-memory mutex or client-supplied workspace authority.
3. New select checks correct active family/current reviewed public revision/addressId membership or explicit null; reject stale MASTER_CHANGED and removed/wrong-parent addresses without substituting latest/default data.
4. Project only required reviewed PartySnapshot/AddressSnapshot fields from canonical data with exact persistence/public distinction; no full address-book copy or invented private wire fields.
5. Retain applies only to that source's already saved same party/address snapshot and preserves it after permitted master/default/removal edits while checking current lifecycle/eligibility; changing party cannot hide old address.
6. Support a customer with no address as valid contact and null shipping snapshot in a valid Draft; owning later SO confirmation must require complete saved destination, never primary/default live replacement.
9. Keep actual normal PO/SO Draft/issue/confirm/receipt/shipment/freeze/retained-destination/end-to-end races required in P05-P07/P12 on the same interface.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S02-T006-AC-001 | New reviewed party selected | Only correct active scoped current family/address selected with exact reviewed snapshots; stale/foreign/wrong-parent denied | BR-024; D30 section 6 | P03-S02-T006-VERIFY-001 |
| P03-S02-T006-AC-002 | Saved source retained | Only exact same-source retained party/address facts survive master/default/removal edits; no live snapshot refresh | BR-006; AS-009-C05 supporting | P03-S02-T006-VERIFY-002 |
| P03-S02-T006-AC-003 | Shipping/default context varied | Primary never substitutes for shipping default; null contact address remains valid; later completeness contract explicit | AS-017-C05 supporting; D15 section 4.3 | P03-S02-T006-VERIFY-003 |
| P03-S02-T006-AC-004 | Edit/archive/selection overlap | Genuine shared controls, original review and legal ordered result/full rollback; no stale substitution/nested commit | AS-009-C06 supporting; V31-11 | P03-S02-T006-VERIFY-004 |
| P03-S02-T006-AC-005 | Public/source boundary inspected | No stock/account/source writer or public snapshot/lock endpoint; exact same interfaces and later normal-source assertions assigned | D04/D15; P03-EXIT-015 | P03-S02-T006-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T020](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t020). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S02-T007

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement complete family-specific archive predicates and read-only previews**

- [x] P03-S02-T007 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T021](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t021) |

#### 1. Objective and scope

Evaluate full canonical supplier and customer dependency blockers and expose safe bounded read-only previews without importing product/location stock-zero rules.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Evaluate full canonical supplier and customer dependency blockers and expose safe bounded read-only previews without importing product/location stock-zero rules. | FR-CON-001/002; BR-020/024; AS-009-C05/C06 scoped; V31-11 |
| Exact consumed contract | D15 section 7; D18-D20 lifecycles; D29 source/reservation models; D30 section 8; D31 sections 14.1/16.1 | D15/D29/D30/D31 retain authority |
| Later boundary | T008 must rerun these exact current predicates after genuine fences; a preview is never admission authority or a stock/financial cleanup command. | Parent phase sections 3.3/6/12 |
| Current authoring | Definition only; no implementation/control/evidence action | Only requested Markdown authorized |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; BR-020/024; AS-009-C05/C06 scoped; V31-11 | D15 section 7; D18-D20 lifecycles; D29 source/reservation models; D30 section 8; D31 sections 14.1/16.1 | Required independent branches below | P03-S02-T007-AC-001, P03-S02-T007-AC-002, P03-S02-T007-AC-003, P03-S02-T007-AC-004 | T008 must rerun these exact current predicates after genuine fences; a preview is never admission authority or a stock/financial cleanup command. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S02-T003](#p03-s02-t003) | Before consuming earned interface | Implement scoped supplier/customer lists, details and active reads | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T006](#p03-s02-t006) | Before consuming earned interface | Implement canonical party selection, retain and snapshot collaborators | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| Normal P05-P07 source/receipt/shipment services; P12 integration and P11/P13 public/host scope | Downstream, not reversed entry | Same canonical selection/control/query interfaces; actual saved/frozen/populated/admission proof | UNBOUND receiving atomic association; NOT RUN | Keep exact later assertions owned/open; no fake accepted fixture | Current real required scope still must pass; later producer absence cannot become static read success |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/suppliers/services/checkSupplierArchiveEligibility.ts, getSupplierArchivePreview.ts; customers matching services | PLANNED | Distinct full authorized dependency predicates and exact ArchivePreview | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| Canonical purchasing/sales/inventory public dependency queries/read repositories | PLANNED early supporting reads if missing | Actual complete scoped PO/SO/active commitment checks in source owners | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/tests/unit/contactArchivePolicy.test.ts; backend/tests/integration/contactArchivePreview.test.ts | PLANNED | Independent lifecycle/category/count/scope/failure/read-only assertions | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement supplier blockers for every related PO draft/issued/partiallyReceived and unresolved receiving/inconsistent dependency; received/cancelled/closed history alone is not a blocker.
2. Implement customer blockers for every SO draft/confirmed/picked and matching active reservations/unresolved fulfillment; shipped/cancelled only clear when commitments are validly consumed/released.
3. Query full authorized workspace/family/party identity across all source warehouses/pages; resolve reservation relationship through canonical source, fail closed on integrity or required-read failure.
4. Do not require zero received/sold history or zero warehouse stock for contact archive; do not copy product/bin/warehouse blockers or other-family sources.
5. Expose GET /:id/archive-preview per family under one bounded primary observation with no business/control/session/balance write or lease.
6. Return all applicable exact D30 category/counts and safe TargetRef examples, maximum 10 distinct groups/25 total examples with correct truncation; no raw private/foreign payload or arbitrary href.
7. Use actual source-owned public queries, not sibling internals, cached UI rows or hardcoded empty success. Implement narrow missing read support in its canonical owner.
9. Keep actual accepted receipt/shipment/reservation/physical history and normal PO/SO admissions/removals/races with P05-P07/P12; no fake accepted fixtures to make coverage green.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S02-T007-AC-001 | Supplier dependencies evaluated | All related nonterminal/unresolved purchase work blocks; terminal receipt history/received stock alone does not | D15 section 7; D31 section 14.1 | P03-S02-T007-VERIFY-001 |
| P03-S02-T007-AC-002 | Customer dependencies evaluated | All nonterminal sales/matching active commitments block; terminal history alone clears only with resolved commitments | AS-009-C05; BR-020 | P03-S02-T007-VERIFY-002 |
| P03-S02-T007-AC-003 | Scope/read/integrity changes | Hidden warehouse/page and invalid relationship cannot clear archive; unavailable/inconsistent dependency fails safely | BR-024; NFR-007 | P03-S02-T007-VERIFY-003 |
| P03-S02-T007-AC-004 | Preview/count/examples observed | Read-only exact family preview retains all true counts/categories within global bound and safe links | D30 section 8; D31 section 16.1 | P03-S02-T007-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T021](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t021). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S02-T008

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement final contact archive, current-writer races and retained history**

- [x] P03-S02-T008 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T022](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t022) |

#### 1. Objective and scope

Archive the correct contact atomically under current authority, original revision and complete rechecked blockers, retaining family identity/book/history and exact no-op/stale behavior.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Archive the correct contact atomically under current authority, original revision and complete rechecked blockers, retaining family identity/book/history and exact no-op/stale behavior. | FR-CON-001/002; BR-020/022/024; AS-009-C05/C06 scoped; V31-11/V34-05 |
| Exact consumed contract | D15 sections 7/9-10; D29 archive/provenance; D30 sections 6/8; D31 sections 4/6/14.1/15 | D15/D29/D30/D31 retain authority |
| Later boundary | T011 consumes authoritative archive/no-op/blocker/unknown results. All later source admissions use the same contact eligibility boundary. | Parent phase sections 3.3/6/12 |
| Current authoring | Definition only; no implementation/control/evidence action | Only requested Markdown authorized |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; BR-020/022/024; AS-009-C05/C06 scoped; V31-11/V34-05 | D15 sections 7/9-10; D29 archive/provenance; D30 sections 6/8; D31 sections 4/6/14.1/15 | Required independent branches below | P03-S02-T008-AC-001, P03-S02-T008-AC-002, P03-S02-T008-AC-003, P03-S02-T008-AC-004 | T011 consumes authoritative archive/no-op/blocker/unknown results. All later source admissions use the same contact eligibility boundary. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S02-T005](#p03-s02-t005) | Before consuming earned interface | Implement atomic contact edits and complete address-book replacement | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T006](#p03-s02-t006) | Before consuming earned interface | Implement canonical party selection, retain and snapshot collaborators | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T007](#p03-s02-t007) | Before consuming earned interface | Implement complete family-specific archive predicates and read-only previews | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| Normal P05-P07 source/receipt/shipment services; P12 integration and P11/P13 public/host scope | Downstream, not reversed entry | Same canonical selection/control/query interfaces; actual saved/frozen/populated/admission proof | UNBOUND receiving atomic association; NOT RUN | Keep exact later assertions owned/open; no fake accepted fixture | Current real required scope still must pass; later producer absence cannot become static read success |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/suppliers/services/archiveSupplier.ts and customers/services/archiveCustomer.ts; canonical routes/controllers/repositories/public entries | PLANNED | Exact non-keyed Expected action and same-session guard/predicate/status/provenance | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/tests/integration/contactArchive.test.ts; contactArchiveConcurrency.test.ts | PLANNED | Real final recheck/current writer/abort/repeat/retention and safe read outcome | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate exact Expected, current security and non-keyed header contract; no reason, force, delete/merge/restore/status patch or Idempotency-Key ledger.
2. Within actual bounded runner acquire genuine current-user/workspace/contact controls, recheck original expectedRevision and canonical family/status; retry never silently rebases review.
4. Persist only required active-to-archived material revision/actor/time and controls. Retain stable identity/contact/book/defaults/history and separate same-name other-family record.
5. Fresh already-archived returns changed:false without material revision/time/archive-provenance churn; stale same-value still conflicts, internal genuine controls remain truthful.
6. Blocked or definite failure aborts all tentative material/control work; never release reservations, close/cancel orders, delete addresses, mutate received stock or manufacture a reversal to archive.
9. Assign every later normal PO/SO admission/issue/confirm/fulfillment/removal versus archive race to the same canonical control protocol and real producer tests.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S02-T008-AC-001 | Clear active contact archived | One correct atomic archived identity with retained book/defaults/history and independent other-family record unchanged | AS-009-C05; D15 section 7 | P03-S02-T008-VERIFY-001 |
| P03-S02-T008-AC-002 | Preview/reference/edit becomes stale | Final current predicate/revision after genuine controls safely rejects or orders with current writer | AS-009-C06 scoped; V31-11 | P03-S02-T008-VERIFY-002 |
| P03-S02-T008-AC-003 | Fresh repeated/stale/forbidden action | Exact changed:false/current material no-op, stale conflict and no delete/restore/reason/key workaround | D30 section 8; NFR-004 | P03-S02-T008-VERIFY-003 |
| P03-S02-T008-AC-004 | After-write failure or lost response | Definite fault rolls back whole action; uncertain delivery uses current identity/state without claiming previous no-effect | NFR-005/008; D31 | P03-S02-T008-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T022](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t022). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S02-T009

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement actual canonical contact-related order and shipment reads**

- [x] P03-S02-T009 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations`; canonical read implementation `f5f95a2` (defect fixes `0ab1c69`, tests/UI `5a8ed6f`); merged to `main` at `fca208d` |
| Execution/evidence | Implementation commit `f5f95a2`; aggregate automated run `Evidence/P03/P03-EXIT/20261209T072000Z-r01` (not bound to these VERIFY rows) |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T023](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t023) |

#### 1. Objective and scope

Provide real bounded scoped supplier purchase, customer sales and shipment history queries/links for contact detail, without waiting for future successful posting or inventing history endpoints.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Provide real bounded scoped supplier purchase, customer sales and shipment history queries/links for contact detail, without waiting for future successful posting or inventing history endpoints. | FR-CON-001/002; NFR-003/007; AS-017-C03 supporting; AS-009-C05 supporting; V31-13 |
| Exact consumed contract | D15 section 8.2-8.3; D18-D20 reads; D29 source models; D30 sections 4-5/9-11; D31 section 16.1; D28 section 6 | D15/D29/D30/D31 retain authority |
| Later boundary | T010 uses actual related reads; P05-P07 extend the same owners with real populated order/receipt/shipment snapshots and normal source/history acceptance. | Parent phase sections 3.3/6/12 |
| Current authoring | Definition only; no implementation/control/evidence action | Only requested Markdown authorized |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; NFR-003/007; AS-017-C03 supporting; AS-009-C05 supporting; V31-13 | D15 section 8.2-8.3; D18-D20 reads; D29 source models; D30 sections 4-5/9-11; D31 section 16.1; D28 section 6 | Required independent branches below | P03-S02-T009-AC-001, P03-S02-T009-AC-002, P03-S02-T009-AC-003, P03-S02-T009-AC-004 | T010 uses actual related reads; P05-P07 extend the same owners with real populated order/receipt/shipment snapshots and normal source/history acceptance. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S02-T002](#p03-s02-t002) | Before consuming earned interface | Implement exact separate contact, address and persistence contracts | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T003](#p03-s02-t003) | Before consuming earned interface | Implement scoped supplier/customer lists, details and active reads | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| Normal P05-P07 source/receipt/shipment services; P12 integration and P11/P13 public/host scope | Downstream, not reversed entry | Same canonical selection/control/query interfaces; actual saved/frozen/populated/admission proof | UNBOUND receiving atomic association; NOT RUN | Keep exact later assertions owned/open; no fake accepted fixture | Current real required scope still must pass; later producer absence cannot become static read success |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/purchasing/purchasing.public.ts, canonical order/receipt read repositories/services/routes/mappers as needed | PLANNED early read support | Exact POQuery supplier filter, PO detail/receipt links and existing per-PO ReceiptHistoryQuery | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/src/modules/sales/sales.public.ts, canonical order/shipment read repositories/services/routes/mappers as needed | PLANNED early read support | Exact SOQuery/customer and ShipmentHistoryQuery customer/source relationship reads | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/tests/integration/contactRelatedReads.test.ts; independent source-query/DTO mapper tests | PLANNED | Actual empty/coherent metadata/scope/failure/count/date/link/query oracle; full accepted source history later | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect/reuse source-owner public read code. Implement actual required canonical queries and full exact finite D30 contract for any endpoint exposed now; no generic contact history store or /contacts/:id/history invention.
2. Supplier detail queries /purchase-orders with supplierId, safe source facts/progress and authorized PO links; receipts link through matching PO detail or /receipts?view=history&purchaseOrderId. Do not add unsupported supplierId to ReceiptHistoryQuery.
3. Customer detail independently queries /sales-orders with customerId and /shipments?view=history with customerId and permitted source filters. Resolve shipment/source/customer/workspace relationships server-side, not only a client filter.
4. Honor each owning date/state/sort/page/query contract: expected/ship Day versus postedAt workspace-local calendar boundaries, stable IDs and complete matching counts under bounded primary observation.
5. Use independent local pagination for each embedded history, default 25/max100/reset on source/scope; View all links use registered supported filters, not contact form data.
6. Separate current master address from recorded source/shipment destination, preserve terminal/archived history access and avoid live master joins replacing snapshots.
7. Successful actual empty query means no matching records; unavailable/foreign/wrong-parent/integrity failure is never empty or proof of archive eligibility. No financial totals, page-derived business counts or unbounded embedded history.
9. Hand same actual read implementation to P05-P07 for full populated Draft/terminal/receipt/shipment/frozen snapshot/count/page qualification through normal services.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S02-T009-AC-001 | Supplier history queried | Real complete scoped PO rows/counts/source receipt links; no name-based relationship or unsupported receipt filter | FR-CON-001; D15 section 8.2 | P03-S02-T009-VERIFY-001 |
| P03-S02-T009-AC-002 | Customer sales/shipment queried | Separate exact histories validate authorized customer/source relationship and retain recorded destination labels | FR-CON-002; D15 section 8.3 | P03-S02-T009-VERIFY-002 |
| P03-S02-T009-AC-003 | Pagination/date/filter varied | Full matching counts/stable sorting/independent pages and exact Day versus event-date interpretation | D30 section 5; D28 section 6 | P03-S02-T009-VERIFY-003 |
| P03-S02-T009-AC-004 | Query fails or source absent | Read failure/integrity not empty/unused/archivable; no stub or duplicate model/read-side mutation | NFR-007; P03-EXIT-014 | P03-S02-T009-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T023](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t023). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S02-T010

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Build real contact list/detail and identity-safe address forms**

- [x] P03-S02-T010 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations`; canonical read implementation `f5f95a2` (defect fixes `0ab1c69`, tests/UI `5a8ed6f`); merged to `main` at `fca208d` |
| Execution/evidence | Implementation commit `f5f95a2`; aggregate automated run `Evidence/P03/P03-EXIT/20261209T072000Z-r01` (not bound to these VERIFY rows) |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T024](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t024) |

#### 1. Objective and scope

Deliver both families' actual protected list/detail/new/edit screens and related-history integration, with stable address row identities, explicit defaults and original dirty edit baselines.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Deliver both families' actual protected list/detail/new/edit screens and related-history integration, with stable address row identities, explicit defaults and original dirty edit baselines. | FR-CON-001/002; FR-APP-001/002; NFR-006/007/008; AS-017-C03/C07/C08/C09 |
| Exact consumed contract | D15 sections 4/8/10; D07; D26/D27; D28 sections 5-6/8.2; D30 exact contacts | D15/D29/D30/D31 retain authority |
| Later boundary | T011 completes archive/outcome UI; later order forms must deliberately select/retain contact facts rather than share a mutable global address/default store. | Parent phase sections 3.3/6/12 |
| Current authoring | Definition only; no implementation/control/evidence action | Only requested Markdown authorized |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; FR-APP-001/002; NFR-006/007/008; AS-017-C03/C07/C08/C09 | D15 sections 4/8/10; D07; D26/D27; D28 sections 5-6/8.2; D30 exact contacts | Required independent branches below | P03-S02-T010-AC-001, P03-S02-T010-AC-002, P03-S02-T010-AC-003, P03-S02-T010-AC-004 | T011 completes archive/outcome UI; later order forms must deliberately select/retain contact facts rather than share a mutable global address/default store. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S02-T003](#p03-s02-t003) | Before consuming earned interface | Implement scoped supplier/customer lists, details and active reads | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T004](#p03-s02-t004) | Before consuming earned interface | Implement atomic supplier/customer creation and address assignments | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T005](#p03-s02-t005) | Before consuming earned interface | Implement atomic contact edits and complete address-book replacement | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T006](#p03-s02-t006) | Before consuming earned interface | Implement canonical party selection, retain and snapshot collaborators | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T009](#p03-s02-t009) | Before consuming earned interface | Implement actual canonical contact-related order and shipment reads | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| Normal P05-P07 source/receipt/shipment services; P12 integration and P11/P13 public/host scope | Downstream, not reversed entry | Same canonical selection/control/query interfaces; actual saved/frozen/populated/admission proof | UNBOUND receiving atomic association; NOT RUN | Keep exact later assertions owned/open; no fake accepted fixture | Current real required scope still must pass; later producer absence cannot become static read success |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/suppliers/ and customers/api.ts, queryKeys.ts, queries.ts, forms and components; actual route wrappers under pages/suppliers/ and pages/customers/ | PLANNED | Separate typed API/query/routes/DTO consumers; shared pure address UI where justified | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| Shared address-book form component and both-family thin list/detail/new/edit pages under D04 | PLANNED | RHF stable field keys distinct from addressId/clientKey; explicit pointer removal/default controls | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| frontend/tests/contacts/ContactForm.test.tsx, AddressBookForm.test.tsx; tests/e2e/contacts.spec.ts | PLANNED | Actual backend/address identity/validation/dirty/URL/history/empty/error/scope journeys | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Wire D28 supplier/customer routes under Contacts to real services and P02 scoped transport/query/table/form primitives; preserve separate family labels and same-name identity context.
2. Implement q/state/name sort/page URL behavior, 300 ms IME-safe search, reset/back-forward and full matching counts; no private/demo/other-query placeholder result.
3. Render actual current contact/book/default/status and separate related histories from T009; distinguish empty book/no history/no matches/loading/stale/unavailable/errors and recorded versus current addresses.
4. Map blank optional fields deliberately to null; preserve contact-email local part and phone/postal text. Do not require addresses/phone/email for a valid minimal contact.
5. Use bounded RHF address rows with stable local keys, exact existing/new wire union, unique new clientKeys and all scalar keys; apply accepted assignments to saved identities, never array-position identity.
6. Provide accessible add/remove and optional primary/customer-shipping controls; at most 10 entries, explicit pointer clear/replace on removal, no first row or primary fallback, no drag-only action.
7. Edit retains original authoritative revision and dirty values through refetch; whole invalid save stays unsaved, stale conflict needs deliberate review. Do not silently refresh dirty order/contact defaults.
8. Submit once to actual API; no optimistic server facts/automatic mutation retry/offline queue. On known acceptance reset correct DTO/IDs and invalidate captured-scope lists/detail/selectors/implemented histories.
9. Keep accepted save separate from refresh warning and old-scope callback; T011 supplies complete uncertain save/archive handling. Run actual UI/API/request/DB checks, not mocked backend acceptance.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S02-T010-AC-001 | List/detail/history navigated | Correct family/stable IDs/URL/server counts and actual separated read states/links; archived detail read-only | AS-017-C03/C07; D28 | P03-S02-T010-VERIFY-001 |
| P03-S02-T010-AC-002 | Minimal/full form saved | Exact payload/null/email/phone/postal/country rules and successful real family create/edit or useful whole rejection | FR-CON-001/002; AS-017-C03 | P03-S02-T010-VERIFY-002 |
| P03-S02-T010-AC-003 | Address identity/default edited | Reorder/edit/new assignments stable, explicit removal pointers and customer-only shipping without fallback | D15 section 4; D30 section 6 | P03-S02-T010-VERIFY-003 |
| P03-S02-T010-AC-004 | Dirty/refetch/stale/scope changes | Original baseline retained, accepted result survives refresh failure, no old-family/private completion overwrite | AS-017-C07/C08; AS-010-C05 | P03-S02-T010-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T024](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t024). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S02-T011

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Build contact archive dialogs and honest nonunique save recovery**

- [x] P03-S02-T011 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | `codex/p03-catalog-contacts-locations` at `206a881`; existing P03 source commits; documentation reconciliation 2026-12-09 |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S04-T025](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t025) |

#### 1. Objective and scope

Connect real family-specific archive previews/final actions and current-state recovery for non-keyed create/edit/archive, keeping duplicate-value ambiguity and late access changes visible.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Connect real family-specific archive previews/final actions and current-state recovery for non-keyed create/edit/archive, keeping duplicate-value ambiguity and late access changes visible. | FR-CON-001/002; NFR-006/008/014; AS-009-C05; AS-017-C03/C07/C08/C09 |
| Exact consumed contract | D15 sections 7/9-10; D07/D13; D27 dialogs/outcomes; D28 contacts; D30 section 8 | D15/D29/D30/D31 retain authority |
| Later boundary | Actual current nonphysical outcomes only; no automatic order/stock action, no contact journal or guessed unique create-result mechanism. | Parent phase sections 3.3/6/12 |
| Current authoring | Definition only; no implementation/control/evidence action | Only requested Markdown authorized |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; NFR-006/008/014; AS-009-C05; AS-017-C03/C07/C08/C09 | D15 sections 7/9-10; D07/D13; D27 dialogs/outcomes; D28 contacts; D30 section 8 | Required independent branches below | P03-S02-T011-AC-001, P03-S02-T011-AC-002, P03-S02-T011-AC-003, P03-S02-T011-AC-004 | Actual current nonphysical outcomes only; no automatic order/stock action, no contact journal or guessed unique create-result mechanism. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P03-S02-T007](#p03-s02-t007) | Before consuming earned interface | Implement complete family-specific archive predicates and read-only previews | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T008](#p03-s02-t008) | Before consuming earned interface | Implement final contact archive, current-writer races and retained history | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| [P03-S02-T010](#p03-s02-t010) | Before consuming earned interface | Build real contact list/detail and identity-safe address forms | NONE RECORDED; NOT RUN | Verify actual producer source and required assertions | Consume only after actual required capability passes |
| Normal P05-P07 source/receipt/shipment services; P12 integration and P11/P13 public/host scope | Downstream, not reversed entry | Same canonical selection/control/query interfaces; actual saved/frozen/populated/admission proof | UNBOUND receiving atomic association; NOT RUN | Keep exact later assertions owned/open; no fake accepted fixture | Current real required scope still must pass; later producer absence cannot become static read success |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/suppliers/components/ArchiveSupplierDialog.tsx and customers/components/ArchiveCustomerDialog.tsx; actual query/outcome consumers | PLANNED | Controlled family/business confirmation and exact source blockers/current Expected result | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| frontend/tests/contacts/ContactArchiveDialog.test.tsx; tests/e2e/contactArchive.spec.ts, contactOutcomes.spec.ts | PLANNED | Real preview/final/response-loss/refresh/scope/keyboard observations | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Open controlled archive dialog naming actual family/business/identity, retained-history effect and current read-only preview; show safe all-category counts/examples/truncation/links.
2. Keep pending/failed/blocked/eligible/already-archived distinct; read failure never enables archive, preview never reserves eligibility. No mandatory reason/force/reset/cascade.
3. Submit actual final Expected with original reviewed contact revision and current security. State changes after preview surface exact final rejection; no automatic revision rebase.
4. Apply authoritative archived/no-op response to current scope and new selectors; retained history remains readable and independent same-name other-family record unchanged.
5. Use shared route-lived nonphysical outcome ownership and reachable Close view while pending/unknown; navigation/unmount does not cancel a possible server commit.
6. Uncertain contact create has no unique natural key: current authorized matches may aid inspection but cannot identify the original request. Keep unresolved outcome and require deliberate next intent, never auto-retry/merge or invent correlation/ledger.
7. After uncertain edit/archive inspect known current identity/revision/state/blockers; later stale/validation failure or unchanged-looking value cannot prove earlier no-effect. Known acceptance plus refresh failure remains accepted.
8. Retire old access/family epochs, forms/query callbacks/toasts/navigation; do not persist contact/address payloads in browser storage, URLs/history state/auth hints/logs.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S02-T011-AC-001 | Archive preview/dialog varies | Identity/effect/current safe blockers/counts/links and no error-as-eligible or force/reason loophole | AS-009-C05; D30 section 8 | P03-S02-T011-VERIFY-001 |
| P03-S02-T011-AC-002 | Final/repeat/stale action | Original review/current server recheck and exact authoritative archived/no-op/conflict behavior | AS-017-C03/C08; D31 section 14.1 | P03-S02-T011-VERIFY-002 |
| P03-S02-T011-AC-003 | Create/edit/archive delivery uncertain | Nonunique match not proof, no automatic clone/retry/key/merge and no later response settling prior unknown | NFR-008; D15 section 10.1 | P03-S02-T011-VERIFY-003 |
| P03-S02-T011-AC-004 | Refresh/close/access retires | Accepted remains accepted, outcome stays route-lived/reachable, no retired private callback or storage leak | AS-017-C07/C08/C09; AS-010-C05 | P03-S02-T011-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S04-T025](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t025). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P03-S02-T012

**Qualify real contact, address, control, read and accessible UI invariants — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S04-T026](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t026) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P03-S02-T013

**Reconcile evidence, traceability and exact order-consumer handoff — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S04-T027](../Phase_14_Verification_Testing_and_Reconciliation/P14-S04_P03_Qualification.md#p14-s04-t027) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.


## 8. Sprint implementation completion

All active implementation tasks must be DONE with their scoped consumers and buildability intact. Migrated routing entries are excluded. Pending P14 checks do not block this sprint. Briefly record source changes, real implementation blockers and the exact next action; regenerate progress.

## Legacy section anchors

<a id="p03-s02---suppliers-customers-and-addresses"></a>
<a id="1-sprint-objective-outcomes-and-scope"></a>
<a id="2-authority-and-exact-contract-reading"></a>
<a id="3-requirement-and-acceptance-contribution"></a>
<a id="31-exact-contract-checklist"></a>
<a id="32-current-proof-and-later-normal-service-integration"></a>
<a id="33-planned-web-paths-and-source-ownership"></a>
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

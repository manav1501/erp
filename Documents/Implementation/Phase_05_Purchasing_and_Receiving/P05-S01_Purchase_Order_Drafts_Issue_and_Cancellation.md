# P05-S01 - Purchase order Drafts, issue and cancellation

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
| [P05-S01-T001](#p05-s01-t001) | Verify actual producer readiness, instructions and owned execution context | DONE | [P14-S06-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t001) |
| [P05-S01-T002](#p05-s01-t002) | Implement exact purchase contracts, model constraints and DTO mappings | DONE | [P14-S06-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t002) |
| [P05-S01-T003](#p05-s01-t003) | Implement atomic non-keyed valid Draft creation and complete replacement | DONE | [P14-S06-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t003) |
| [P05-S01-T004](#p05-s01-t004) | Implement scoped PO reads and narrow source, incoming and dependency interfaces | DONE | [P14-S06-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t004) |
| [P05-S01-T005](#p05-s01-t005) | Implement real keyed expected-only PO issue and accepted source lookup | DONE | [P14-S06-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t005) |
| [P05-S01-T006](#p05-s01-t006) | Implement real keyed whole unreceived cancellation and dependency release | DONE | [P14-S06-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t006) |
| [P05-S01-T007](#p05-s01-t007) | Qualify actual server source, atomicity, identity and current producer races | MIGRATED | [P14-S06-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t007) |
| [P05-S01-T008](#p05-s01-t008) | Deliver actual purchase list, recorded detail and stable Draft forms | DONE | [P14-S06-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t008) |
| [P05-S01-T009](#p05-s01-t009) | Integrate real issue/cancel review, markers and outcome recovery before dispatch | DONE | [P14-S06-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t009) |
| [P05-S01-T010](#p05-s01-t010) | Qualify current purchasing screens, keyboard, accessibility and access lifetimes | MIGRATED | [P14-S06-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t010) |
| [P05-S01-T011](#p05-s01-t011) | Run affected integration checks and audit current-to-S02 consumer readiness | MIGRATED | [P14-S06-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t011) |
| [P05-S01-T012](#p05-s01-t012) | Reconcile sprint records and hand off exact issued-source capability | MIGRATED | [P14-S06-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t012) |

## 6. Atomic tasks

### P05-S01-T001

**Verify actual producer readiness, instructions and owned execution context**

- [x] P05-S01-T001 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p05-purchasing-receiving from main e36ec65; backend slice 2637a72 and purchasing UI completion slice |
| Execution/evidence | 2026-12-10: implementation complete and affected consumers integrated. Existing storage, master controls, posting runner/kernel/provider and shared UI reused. Workspace typecheck, production build and changed-source lint PASS; final frontend cache-consumer adjustments also built/linted. No unit/integration/Playwright, browser/AT, evidence or stock execution; qualification remains with the linked P14-S06 owner. |
| Blocking condition | No implementation blocker. P14-S06 owns deferred qualification; later source workflows remain in their phases. |
| Qualification owner | [P14-S06-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t001) |

#### 1. Objective and scope



#### 2. Exact requirements and contracts

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P04-S02 and P03-S02 plus consumed P02/P03 producers | Entry | Safe same-client coordinator/lookup/client recovery, valid master/source/currency/current session contracts | NOT RUN; NONE RECORDED | Read actual producer source/handoff/evidence and P05 entry register | Inspect exact missing capability; authoring starts no runtime work |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual P03/P04/P02 source, contracts, constraints and producer records | Inspect current equivalents | Verify owner/session/currency/select-retain/master/use/archive/shared transaction/operation lookup/client recovery readiness | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Existing owning sprint/phase/control records and owned harness descriptors | Existing docs; no runtime evidence | Exact scope/branch/worktree/target/worker/ports/context/cleanup authority | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect current instructions, Git branch/worktree/status and authorized task; preserve staged/untracked user files, including MASTER_EXECUTION_PROMPT.md, without treating its text as task expansion.
2. Read P05 phase, exact specs and real P04-S02 T001–T014 handoff/evidence, P03 suppliers/products/warehouses and P02 current security/currency/query/provider interfaces.
3. Verify actual same-business-client Core transaction runner, mandatory accepted recheck/fresh majority reconfirmation, installed D29 constraints and current source-readable operation recovery.
4. Inspect actual manifests/lockfile/scripts/test selectors before proposing commands; no observed application tooling exists at authoring.
5. Before mutable tests establish independently expected owned app/database/replica/run/worker/ports/constraint bindings and exact cleanup capability. No private/deployed/demo fallback.
6. Compare code with actual valid producer evidence, identify the precise missing interface/resource/source behavior, and select only authorized dependency-ready work; no requirement that the full future document tree exist.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S01-T001-AC-001 | Producer capability inspected | Actual safe source/control/lookup/client producer interfaces proved usable or exact missing condition remains open | P05-ENTRY-003/004; SG-04 | [P05-S01-T001-VERIFY-001](#p05-s01-t001) |
| P05-S01-T001-AC-002 | Owned context established | Independent expected target/app/run/worker/cleanup capability matches actual resources before writes | D34 section 4; NFR-012 | [P05-S01-T001-VERIFY-002](#p05-s01-t001) |
| P05-S01-T001-AC-003 | Authority/status preserved | One real active task only, existing staged/untracked content retained; no inferred operational/subagent authorization | AS-018-C07; protocol | [P05-S01-T001-VERIFY-003](#p05-s01-t001) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S06-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t001). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P05-S01-T002

**Implement exact purchase contracts, model constraints and DTO mappings**

- [x] P05-S01-T002 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p05-purchasing-receiving from main e36ec65; backend slice 2637a72 and purchasing UI completion slice |
| Execution/evidence | 2026-12-10: implementation complete and affected consumers integrated. Existing storage, master controls, posting runner/kernel/provider and shared UI reused. Workspace typecheck, production build and changed-source lint PASS; final frontend cache-consumer adjustments also built/linted. No unit/integration/Playwright, browser/AT, evidence or stock execution; qualification remains with the linked P14-S06 owner. |
| Blocking condition | No implementation blocker. P14-S06 owns deferred qualification; later source workflows remain in their phases. |
| Qualification owner | [P14-S06-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t002) |

#### 1. Objective and scope

Provide one canonical PO storage/wire/source identity boundary for actual Draft/issue/cancel services and future receipts without redefining owning schemas or exposing unsupported actions.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement exact purchase contracts, model constraints and DTO mappings | Provide one canonical PO storage/wire/source identity boundary for actual Draft/issue/cancel services and future receipts without redefining owning schemas or exposing unsupported actions. | FR-PUR-001/002/004/005; BR-003/004/006/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 |
| Receiving/downstream boundary | T003–T006 use the same contracts/model. S02 owns normal receipt/closure producers and complete immutable receipt history; no such acceptance is fabricated now. | P05 sections 3/6/8/9/12; D29–D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-001/002/004/005; BR-003/004/006/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 | D18 sections 3–5/11/13; D29 sections 2–4/8.1/13/15–18; D30 sections 2–6/9/13/14; D04 | Provide one canonical PO storage/wire/source identity boundary for actual Draft/issue/cancel services and future receipts without redefining owning schemas or exposing unsupported actions. | P05-S01-T002-AC-001, P05-S01-T002-AC-002, P05-S01-T002-AC-003 | T003–T006 use the same contracts/model. S02 owns normal receipt/closure producers and complete immutable receipt history; no such acceptance is fabricated now. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.



#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/purchasing/ and existing operation/shared scalar exports | PLANNED; reuse exact export owners | POCreate/PODraftReplace/Expected/POQuery/PO/POListRow/Problem/AcceptedOperation types and schemas | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| backend/src/modules/purchasing/models/purchaseOrder.model.ts; purchasing.validation.ts; purchasing.mapper.ts | PLANNED per D04 | Closed exact PO schema/state/stamps/snapshots/raw types and safe derived DTOs | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Actual reviewed constraint manifest/migration and owned contract/persistence tests | PLANNED; reuse P01 owner | Exact PO reference/read/seed indexes and schema validators; no request/startup DDL | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement D29 PO common fields, six exact persisted states, null/stamp/progress arithmetic, bounded 1–100 unique line/product identities and exact BSON scalar representation.
2. Use HumanRef from the PO source _id with exact immutable PO-prefix format; no sequence/gap-free counter or new collection. Reuse actual migration/constraint owner and inspect installed options before writes.
3. Implement exact D30 create/select/retain/new-or-existing identity unions, complete replacement plus Expected, canonical numeric/revision strings, closed fields and duplicate-decoded-JSON-member handling at existing ingress.
4. Validate positive ordered quantity, nonnegative cost including zero, checked line product and order sum using exact scalar helpers; client totals/progress/snapshots/status/actor/workspace are never trusted input.
5. Map explicit PO and POListRow DTOs: recorded snapshots, status-sensitive openReceivable, counts rather than unlike-unit sum, no internal controls/party revision/seed/raw BSON/clientKey leak.
6. Keep all six model states understood for future S02; creating a valid partially received/received/closed record requires its actual normal producer, not a raw positive test write here.
7. Add independent boundary/type/null/state/duplicate identity/field/money/reference/schema/index/projection vectors. Receipt/closure schema owners remain exact and unchanged; no stub receive/close endpoint is mounted.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S01-T002-AC-001 | Exact closed schema/scalars | Correct raw types/nulls/stamps/line bounds/duplicate checks and exact costs; unsafe coercion or client state input denied | D29 sections 8.1/16; V31-15 | [P05-S01-T002-VERIFY-001](#p05-s01-t002) |
| P05-S01-T002-AC-002 | Identity/reference constraints | Stable source/line/ref identities and actual canonical index options; no sequence/receipt-to-PO uniqueness or runtime DDL | BR-025; D29 section 15 | [P05-S01-T002-VERIFY-002](#p05-s01-t002) |
| P05-S01-T002-AC-003 | Finite safe mappings | Exact DTO/list/open progress and recorded snapshots, no internal fields/arrays/key/digest/raw data leak | D30 sections 4/5/9; NFR-014 | [P05-S01-T002-VERIFY-003](#p05-s01-t002) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S06-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t002). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P05-S01-T003

**Implement atomic non-keyed valid Draft creation and complete replacement**

- [x] P05-S01-T003 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p05-purchasing-receiving from main e36ec65; backend slice 2637a72 and purchasing UI completion slice |
| Execution/evidence | 2026-12-10: implementation complete and affected consumers integrated. Existing storage, master controls, posting runner/kernel/provider and shared UI reused. Workspace typecheck, production build and changed-source lint PASS; final frontend cache-consumer adjustments also built/linted. No unit/integration/Playwright, browser/AT, evidence or stock execution; qualification remains with the linked P14-S06 owner. |
| Blocking condition | No implementation blocker. P14-S06 owns deferred qualification; later source workflows remain in their phases. |
| Qualification owner | [P14-S06-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t003) |

#### 1. Objective and scope

Save only complete valid PO Drafts through exact source/master/use/currency controls, preserving line and snapshot identity without adding expectation, physical stock or durable posting replay.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement atomic non-keyed valid Draft creation and complete replacement | Save only complete valid PO Drafts through exact source/master/use/currency controls, preserving line and snapshot identity without adding expectation, physical stock or durable posting replay. | FR-PUR-001; BR-003/004/005/006/020/024; AS-009-C01/C05/C06; AS-015-C04/C05/C06; AS-017-C05; V31-11/12 |
| Receiving/downstream boundary | T004 reads real valid Drafts; T005/T006 transition these same records. Frontend T008 consumes actual meta assignments/revisions; future receipt uses only genuinely issued frozen source. | P05 sections 3/6/8/9/12; D29–D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-001; BR-003/004/005/006/020/024; AS-009-C01/C05/C06; AS-015-C04/C05/C06; AS-017-C05; V31-11/12 | D18 sections 4/5.1/9/10; D29 sections 4/6/8.1; D30 sections 6/9; D31 sections 6/9.1/14 | Save only complete valid PO Drafts through exact source/master/use/currency controls, preserving line and snapshot identity without adding expectation, physical stock or durable posting replay. | P05-S01-T003-AC-001, P05-S01-T003-AC-002, P05-S01-T003-AC-003, P05-S01-T003-AC-004 | T004 reads real valid Drafts; T005/T006 transition these same records. Frontend T008 consumes actual meta assignments/revisions; future receipt uses only genuinely issued frozen source. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S01-T002](#p05-s01-t002) | Entry | Provide one canonical PO storage/wire/source identity boundary for actual Draft/issue/cancel services and future receipts without redefining owning schemas or exposing unsupported actions. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/purchasing/services/createPurchaseOrder.ts and complete Draft replacement service; purchaseOrder.repository.ts | PLANNED; inspect actual equivalent names | One non-keyed caller-owned transaction for source/control/use/snapshot writes | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Actual products/suppliers/warehouses/workspaces public collaborators and source routes/controller | PLANNED/reuse canonical producers | Trusted session/deadline, exact selection/retain/revision/old+new dependency participation | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| backend/tests/integration/ under actual purchasing test owner; independent policy tests | PLANNED; inspect selectors/scripts | Real ordinary mutation/snapshot/use/currency/rollback/no-physical oracle | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Require current trusted owner/private workspace/session/CSRF/origin under existing transport; Idempotency-Key is forbidden for these ordinary create/PATCH actions.
2. Use genuine user->workspace/currency control and sorted master dependency union for old, retained, removed and newly selected references in one same-session sequential transaction.
3. Validate required active supplier family, fixed active warehouse, required Day (past allowed), configured currency, full 1–100 unique valid product lines and exact arithmetic.
4. On create accept only new row identities/select modes. On replacement require Draft plus original source expectedRevision, preserve IDs for same product, allocate new IDs for replacement product and reject foreign/recycled identities.
5. Apply exact select to reviewed current master/address context or retain only same-source saved snapshot. Supplier change visibly invalidates old address; removed/foreign address cannot be newly selected.
6. Establish monotonic product unit use once per grouped product/reference without self-staling the reviewed version; persist data guard and source facts atomically. No permanent currency lock is newly established merely by Draft save.
7. Fresh semantically unchanged complete replacement follows changed=false/material revision/time rules while acquiring permitted internal controls; stale revision conflicts even if editable values happen to match.
8. Return exact PO/meta.assignments/Location/create versus PATCH result. No balances/reservations/movements/incoming/accepted operation or generic audit record is created by save.
9. Inject first/later source/control/use failures and verify complete definite abort. Save uncertainty remains non-keyed inspection/review, with no deduplication by supplier/date/lines/clientKey or automatic recreate.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S01-T003-AC-001 | Valid complete create/replace | Only valid bounded complete Draft accepted; required date/currency/cost/product/supplier/warehouse and strict response metadata correct | FR-PUR-001; D30 sections 6/9 | [P05-S01-T003-VERIFY-001](#p05-s01-t003) |
| P05-S01-T003-AC-002 | Identity/snapshot deliberate | Reorder/quantity/cost same-product edit retains ID; replacing product new ID; select/retain/address changes preserve permitted saved facts without hidden substitution | BR-006; AS-009-C01/C05; AS-015-C05 | [P05-S01-T003-VERIFY-002](#p05-s01-t003) |
| P05-S01-T003-AC-003 | Use/data guard atomic | Genuine scoped old+new controls, monotonic grouped unit use and monetary-data boundary, no new posting lock or partial rollback | AS-009-C06; AS-015-C06; BR-021/024 | [P05-S01-T003-VERIFY-003](#p05-s01-t003) |
| P05-S01-T003-AC-004 | Ordinary no-effect/replay boundary | No incoming/physical/operation journal/key acceptance; lost create response not automatically retried/deduplicated | D31 section 9.1; NFR-008 | [P05-S01-T003-VERIFY-004](#p05-s01-t003) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S06-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t003). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P05-S01-T004

**Implement scoped PO reads and narrow source, incoming and dependency interfaces**

- [x] P05-S01-T004 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p05-purchasing-receiving from main e36ec65; backend slice 2637a72 and purchasing UI completion slice |
| Execution/evidence | 2026-12-10: implementation complete and affected consumers integrated. Existing storage, master controls, posting runner/kernel/provider and shared UI reused. Workspace typecheck, production build and changed-source lint PASS; final frontend cache-consumer adjustments also built/linted. No unit/integration/Playwright, browser/AT, evidence or stock execution; qualification remains with the linked P14-S06 owner. |
| Blocking condition | No implementation blocker. P14-S06 owns deferred qualification; later source workflows remain in their phases. |
| Qualification owner | [P14-S06-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t004) |

#### 1. Objective and scope

Expose actual safe purchase lists/details and composable current source/expectation/dependency readers needed by lookup, archive, inventory and future receiving, without fake history or report implementation.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement scoped PO reads and narrow source, incoming and dependency interfaces | Expose actual safe purchase lists/details and composable current source/expectation/dependency readers needed by lookup, archive, inventory and future receiving, without fake history or report implementation. | FR-PUR-004; BR-002/006/019/020/024; NFR-003/004/017; AS-017-C05; V34-08/13 |
| Receiving/downstream boundary | T005/T006/T009 consume real source reader and protected lookup binding. S02 completes positive received/closed state history and receivable/receipt endpoints; P10 owns full reports. | P05 sections 3/6/8/9/12; D29–D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-004; BR-002/006/019/020/024; NFR-003/004/017; AS-017-C05; V34-08/13 | D18 sections 3/9/11; D29 sections 8/15.2/17; D30 sections 4/5/9/13; D04 sections 5/6 | Expose actual safe purchase lists/details and composable current source/expectation/dependency readers needed by lookup, archive, inventory and future receiving, without fake history or report implementation. | P05-S01-T004-AC-001, P05-S01-T004-AC-002, P05-S01-T004-AC-003 | T005/T006/T009 consume real source reader and protected lookup binding. S02 completes positive received/closed state history and receivable/receipt endpoints; P10 owns full reports. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S01-T002](#p05-s01-t002) | Entry | Provide one canonical PO storage/wire/source identity boundary for actual Draft/issue/cancel services and future receipts without redefining owning schemas or exposing unsupported actions. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T003](#p05-s01-t003) | Entry | Save only complete valid PO Drafts through exact source/master/use/currency controls, preserving line and snapshot identity without adding expectation, physical stock or durable posting replay. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/purchasing/repositories/purchaseOrder.repository.ts; purchasing.public.ts; mapper/controller/routes | PLANNED | Scoped POQuery/list/detail, exact source readers and nonterminal/incoming facts | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Existing inventory/contacts/warehouse read composition and protected operation source resolver | PLANNED/reuse actual narrow public interfaces | Current source binding and existing consumer facts without raw sibling models/controllers | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Actual purchasing API/read/index/observation tests and query plans | PLANNED | Independent scope/filter/date/pagination/progress/no-write oracle | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement GET /api/v1/purchase-orders and /:id exact finite query/method/no-store/DTO rules, no body/detail query, no invented sort/filter.
2. Use D30 literal normalized reference search, status enum adapter, supplier/W/expected-date bounds, default page 1/pageSize 25/max 100/expected-date ascending plus stable ID tie-break.
3. Scope source and linked IDs to current authorized workspace/family, distinguish unknown/foreign from valid same-scope context errors without leaking private canaries.
4. Compute exact status-sensitive openReceivable and full matching line counts/metadata from canonical source under bounded coherent observation; no page sums, unlike-unit quantity totals or today-master snapshot rewrite.
5. Provide narrow typed same-context PO identity/read/admission/current progress/nonterminal dependency interfaces for accepted lookup and P03 archive/current inventory composition; keep purchasing source ownership.
6. Incoming is positive remaining in issued/partiallyReceived only. Draft/cancelled/terminal contribute zero even with retained ordered quantity; invalid source arithmetic/read failure is not a fabricated successful zero.
7. Integrate actual existing supplier/inventory source consumers where this new source is needed, with correct observation/currency/date/scope behavior and no alternate reporting ledger.
8. Do not return fake empty receipt history or mount success stubs for future S02 routes; complete source-to-receipt history, receivable/history API and receive/closure pages remain explicit S02 output.
9. Verify actual exact constraints/read plans and read-only effects against independent valid Draft/issue/cancel records as producers become available; no GET materialization or forged terminal source fixture.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S01-T004-AC-001 | Exact scoped list/detail | Finite queries/normalization/date/sort/page/metadata and full-source recorded DTOs correct; foreign/no-store/body/method cases safe | D30 sections 4/5/9; NFR-003/004 | [P05-S01-T004-VERIFY-001](#p05-s01-t004) |
| P05-S01-T004-AC-002 | Source/incoming/dependency honest | Exact narrow source and nonterminal/eligible incoming facts; no stock inclusion/page sum/read-as-zero or raw sibling owner access | BR-002/020/024; D31 section 14.1 | [P05-S01-T004-VERIFY-002](#p05-s01-t004) |
| P05-S01-T004-AC-003 | Future history boundary retained | No receipt/closure success stub or fabricated accepted later-state row, real current consumers usable | P05 sections 3.3/12; FR-PUR-004 contribution | [P05-S01-T004-VERIFY-003](#p05-s01-t004) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S06-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t004). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P05-S01-T005

**Implement real keyed expected-only PO issue and accepted source lookup**

- [x] P05-S01-T005 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p05-purchasing-receiving from main e36ec65; backend slice 2637a72 and purchasing UI completion slice |
| Execution/evidence | 2026-12-10: implementation complete and affected consumers integrated. Existing storage, master controls, posting runner/kernel/provider and shared UI reused. Workspace typecheck, production build and changed-source lint PASS; final frontend cache-consumer adjustments also built/linted. No unit/integration/Playwright, browser/AT, evidence or stock execution; qualification remains with the linked P14-S06 owner. |
| Blocking condition | No implementation blocker. P14-S06 owns deferred qualification; later source workflows remain in their phases. |
| Qualification owner | [P14-S06-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t005) |

#### 1. Objective and scope

Transition a real valid Draft to Issued through the existing accepted coordinator, freezing source facts and locking currency without physical stock, while integrating real accepted public source lookup.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement real keyed expected-only PO issue and accepted source lookup | Transition a real valid Draft to Issued through the existing accepted coordinator, freezing source facts and locking currency without physical stock, while integrating real accepted public source lookup. | FR-PUR-002; BR-002/005/006/021/023/024/025; AS-001-C01; AS-005-C02/C03/C04; AS-015-C03/C06; SG-04 |
| Receiving/downstream boundary | T007 verifies server integration; T009 wires real issue form/storage/recovery before enablement. S02 receives a genuinely issued source and exact original accepted evidence, never manually staged issued rows. | P05 sections 3/6/8/9/12; D29–D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-002; BR-002/005/006/021/023/024/025; AS-001-C01; AS-005-C02/C03/C04; AS-015-C03/C06; SG-04 | D18 sections 4/5.2/9/10; D29 sections 8.1/13/15; D30 sections 9/13/14; D31 sections 4–7/9.1/14–16 | Transition a real valid Draft to Issued through the existing accepted coordinator, freezing source facts and locking currency without physical stock, while integrating real accepted public source lookup. | P05-S01-T005-AC-001, P05-S01-T005-AC-002, P05-S01-T005-AC-003, P05-S01-T005-AC-004 | T007 verifies server integration; T009 wires real issue form/storage/recovery before enablement. S02 receives a genuinely issued source and exact original accepted evidence, never manually staged issued rows. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S01-T002](#p05-s01-t002) | Entry | Provide one canonical PO storage/wire/source identity boundary for actual Draft/issue/cancel services and future receipts without redefining owning schemas or exposing unsupported actions. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T003](#p05-s01-t003) | Entry | Save only complete valid PO Drafts through exact source/master/use/currency controls, preserving line and snapshot identity without adding expectation, physical stock or durable posting replay. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T004](#p05-s01-t004) | Entry | Expose actual safe purchase lists/details and composable current source/expectation/dependency readers needed by lookup, archive, inventory and future receiving, without fake history or report implementation. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/purchasing/services/issuePurchaseOrder.ts; public source adapter and repository | PLANNED; reuse same canonical coordinator | Exact issue source CAS/stamp/frozen facts/currency lock and accepted result | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Existing inventory-owned accepted coordinator/evidence routes and application source-reader composition | PLANNED/reuse P04 implementation | Real source-bound accepted lookup/history, no second ledger/runner | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Actual purchasing issue/operation lookup/fault/API tests | PLANNED | Real no-opening PO100/status/lock/evidence/control/no-physical oracle | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Bind POST /api/v1/purchase-orders/:id/issue to exact K(purchase.issue), Expected and current private auth/origin/CSRF; both Starter/Pro included, no mandatory extra reason.
2. Use real source ID/readers and strict accepted preflight before today's Draft/revision/master gates. Freeze meaningful source/workspace/action/input and attempt-stable operation/time identity under D31; no live source rebase.
3. Inside same actual transaction acquire genuine user/workspace currency/master controls in exact order and mandatory accepted recheck. If found abort provisional fences, fresh current-authorized primary-majority reconfirm before replay.
4. For a genuine new action require complete Draft/original revision and current active in-scope source eligibility; retain the already saved reviewed commercial/address/product/location snapshots rather than joining new defaults.
5. Apply one complete conditional PO issued transition/revision/stamp, establish currencyLock once with exact provenance if absent, and insert accepted evidence last; never overwrite an existing prior lock.
6. Return exact historical AcceptedOperation/source result with no receiptId/shipmentId/movement/reservation/event effects beyond owning result null/empty rules; do not fabricate a generic audit record.
7. Integrate real PO source binding into POST operations/lookup and safe result history; exact accepted/unresolved/security/KEY_REUSE handling and historical-versus-current source separation.
10. Use real current settings/catalog constraints: existing currency-bearing products/Draft already prevent effective currency change. No fake currency-free product or claim that issue races can permit reinterpretation.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S01-T005-AC-001 | Expected-only issue complete | Real Draft becomes issued/open100, correct one source revision/stamp/lock, H/R/A0 and no balance/receipt/movement/reservation change | AS-001-C01; BR-002/005 | [P05-S01-T005-VERIFY-001](#p05-s01-t005) |
| P05-S01-T005-AC-002 | Original accepted result accessible | Current-authorized real accepted public lookup/history and same original-key replay before new-state gates; conflict/new-key repeat safe | AS-005-C03/C04; V31-05; SG-04 | [P05-S01-T005-VERIFY-002](#p05-s01-t005) |
| P05-S01-T005-AC-003 | Atomic source/currency/control failure | Definite applicable source/lock/accepted write failures leave no partial current-attempt effect; no replay control writes | BR-021; AS-015-C03/C06; V31-01 | [P05-S01-T005-VERIFY-003](#p05-s01-t005) |
| P05-S01-T005-AC-004 | Eligibility/history preserved | New issue checks current active scope/original review, saved metadata/address/cost stays frozen; no Pro/extra action/data fields | BR-006/024; D18 section 5.2 | [P05-S01-T005-VERIFY-004](#p05-s01-t005) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S06-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t005). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P05-S01-T006

**Implement real keyed whole unreceived cancellation and dependency release**

- [x] P05-S01-T006 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p05-purchasing-receiving from main e36ec65; backend slice 2637a72 and purchasing UI completion slice |
| Execution/evidence | 2026-12-10: implementation complete and affected consumers integrated. Existing storage, master controls, posting runner/kernel/provider and shared UI reused. Workspace typecheck, production build and changed-source lint PASS; final frontend cache-consumer adjustments also built/linted. No unit/integration/Playwright, browser/AT, evidence or stock execution; qualification remains with the linked P14-S06 owner. |
| Blocking condition | No implementation blocker. P14-S06 owns deferred qualification; later source workflows remain in their phases. |
| Qualification owner | [P14-S06-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t006) |

#### 1. Objective and scope

Cancel an entirely unreceived Draft or Issued PO without physical effect, retaining original facts/origin and ordering source/dependency cleanup through the existing accepted mechanism.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement real keyed whole unreceived cancellation and dependency release | Cancel an entirely unreceived Draft or Issued PO without physical effect, retaining original facts/origin and ordering source/dependency cleanup through the existing accepted mechanism. | FR-PUR-005; BR-008/020/021/022/023/024; AS-002-C06 cancellation contribution; AS-005-C03/C04; AS-009-C06 |
| Receiving/downstream boundary | T007/T009 consume real cancellation. S02 must prove normal receipt versus unreceived cancellation and actual partial/received cancellation denials; current policy proof is not that accepted source scenario. | P05 sections 3/6/8/9/12; D29–D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-005; BR-008/020/021/022/023/024; AS-002-C06 cancellation contribution; AS-005-C03/C04; AS-009-C06 | D18 sections 3/8.1/8.3/9/10; D29 section 8.1/13/15; D30 sections 9/13/14; D31 sections 6/7/9.1/14–16 | Cancel an entirely unreceived Draft or Issued PO without physical effect, retaining original facts/origin and ordering source/dependency cleanup through the existing accepted mechanism. | P05-S01-T006-AC-001, P05-S01-T006-AC-002, P05-S01-T006-AC-003 | T007/T009 consume real cancellation. S02 must prove normal receipt versus unreceived cancellation and actual partial/received cancellation denials; current policy proof is not that accepted source scenario. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S01-T002](#p05-s01-t002) | Entry | Provide one canonical PO storage/wire/source identity boundary for actual Draft/issue/cancel services and future receipts without redefining owning schemas or exposing unsupported actions. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T003](#p05-s01-t003) | Entry | Save only complete valid PO Drafts through exact source/master/use/currency controls, preserving line and snapshot identity without adding expectation, physical stock or durable posting replay. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T004](#p05-s01-t004) | Entry | Expose actual safe purchase lists/details and composable current source/expectation/dependency readers needed by lookup, archive, inventory and future receiving, without fake history or report implementation. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T005](#p05-s01-t005) | Entry | Transition a real valid Draft to Issued through the existing accepted coordinator, freezing source facts and locking currency without physical stock, while integrating real accepted public source lookup. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/purchasing/ cancellation service, source adapter/repository and routes/controller/public reads | PLANNED; actual equivalent name inspected | Whole-source zero-progress state predicate/CAS/stamp, history and dependency-ending controls | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Existing operation coordinator/current source readers and P03 archive public consumers | PLANNED/reuse | Current-authorized accepted replay/lookup and genuine removal dependency controls | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Actual purchasing cancel/source/rollback/lookup tests | PLANNED | Independent Draft/Issued cancel/terminal/replay/no-physical and guarded policy corpus | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Bind POST /api/v1/purchase-orders/:id/cancel to K(purchase.cancel), exact Expected and existing security for both plans; do not add required cancellation reason, DELETE or progress patch.
2. Apply same accepted lookup/current authority/mandatory gated recheck/fresh majority reconfirmation as issue; new source state gates do not preempt old accepted identity.
3. For a new cancellation require original revision and status Draft/Issued with all received/closedRemainder zero, not merely header total or no visible receipt page.
4. Acquire the complete documented dependency-removal controls for supplier/products/warehouse and current source; permitted in-scope inactive-reference cleanup follows D18/D31 without admitting stock or substituting source.
5. Conditionally set whole source Cancelled/cancel stamp/revision, preserve original quantities/cost/date/currency/snapshots and nullable issued origin, and insert exact accepted result last.
6. Eligible incoming goes to zero, but arithmetic ordered remains retained; no closed remainder receipt, movement, H/R/materialization/reservation effect or lock/unit reset.
7. Integrate accepted source lookup/history and source/current incoming/dependency reads. Source terminal cleanup must serialize with archive and ordinary edits/issue, not a read-only middleware precheck.
8. Verify independent Draft-origin and Issued-origin valid cancellation, empty expectation after each, current invalid/stale/foreign/terminal attempts, matching accepted replay/new-key duplicate and after-write aborts.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S01-T006-AC-001 | Both valid origins retained | Draft or Issued unreceived source cancelled exactly once; correct issued nullable history, ordered/cost facts, open0 and no physical effect | FR-PUR-005; AS-002-C06 contribution | [P05-S01-T006-VERIFY-001](#p05-s01-t006) |
| P05-S01-T006-AC-002 | Admission and replay distinct | Current invalid/stale/foreign/terminal new action denied, original accepted key returns recorded result; received/closed guard exact at policy layer | BR-008/023/024; AS-005-C03/C04 | [P05-S01-T006-VERIFY-002](#p05-s01-t006) |
| P05-S01-T006-AC-003 | Whole cleanup atomic/serialized | Genuine old-reference removal/source controls and accepted-last prevent partial cleanup/history deletion or archive bypass | BR-020/021/022; AS-009-C06 | [P05-S01-T006-VERIFY-003](#p05-s01-t006) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S06-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t006). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P05-S01-T007

**Qualify actual server source, atomicity, identity and current producer races — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S06-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t007) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P05-S01-T008

**Deliver actual purchase list, recorded detail and stable Draft forms**

- [x] P05-S01-T008 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p05-purchasing-receiving from main e36ec65; backend slice 2637a72 and purchasing UI completion slice |
| Execution/evidence | 2026-12-10: implementation complete and affected consumers integrated. Existing storage, master controls, posting runner/kernel/provider and shared UI reused. Workspace typecheck, production build and changed-source lint PASS; final frontend cache-consumer adjustments also built/linted. No unit/integration/Playwright, browser/AT, evidence or stock execution; qualification remains with the linked P14-S06 owner. |
| Blocking condition | No implementation blocker. P14-S06 owns deferred qualification; later source workflows remain in their phases. |
| Qualification owner | [P14-S06-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t008) |

#### 1. Objective and scope

Provide real scoped list/detail/new/edit consumers of normal Draft APIs with deliberate historical snapshot handling and truthful save/stale/uncertain behavior, without an unqualified keyed action dispatch.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver actual purchase list, recorded detail and stable Draft forms | Provide real scoped list/detail/new/edit consumers of normal Draft APIs with deliberate historical snapshot handling and truthful save/stale/uncertain behavior, without an unqualified keyed action dispatch. | FR-PUR-001/004; BR-006; NFR-006/007/008; AS-009-C01/C05; AS-015-C05; AS-017-C05/C07/C08 |
| Receiving/downstream boundary | T009 adds only qualified real issue/cancel interaction to these actual source views. S02 completes receipt queue/placement/history/closure; source-only current forms remain verifiable independently. | P05 sections 3/6/8/9/12; D29–D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-001/004; BR-006; NFR-006/007/008; AS-009-C01/C05; AS-015-C05; AS-017-C05/C07/C08 | D07 sections 3–10; D18 sections 4/11/12; D26/D27; D28 sections 3–6/10; D30 sections 4–6/9 | Provide real scoped list/detail/new/edit consumers of normal Draft APIs with deliberate historical snapshot handling and truthful save/stale/uncertain behavior, without an unqualified keyed action dispatch. | P05-S01-T008-AC-001, P05-S01-T008-AC-002, P05-S01-T008-AC-003, P05-S01-T008-AC-004 | T009 adds only qualified real issue/cancel interaction to these actual source views. S02 completes receipt queue/placement/history/closure; source-only current forms remain verifiable independently. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S01-T002](#p05-s01-t002) | Entry | Provide one canonical PO storage/wire/source identity boundary for actual Draft/issue/cancel services and future receipts without redefining owning schemas or exposing unsupported actions. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T003](#p05-s01-t003) | Entry | Save only complete valid PO Drafts through exact source/master/use/currency controls, preserving line and snapshot identity without adding expectation, physical stock or durable posting replay. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T004](#p05-s01-t004) | Entry | Expose actual safe purchase lists/details and composable current source/expectation/dependency readers needed by lookup, archive, inventory and future receiving, without fake history or report implementation. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T007](#p05-s01-t007) | Entry | Prove the current normal Draft/issue/cancel HTTP and shared source/lookup/control mechanism with real independent replica-set/fault/overlap assertions before browser action consumption. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/purchasing/ actual API/query-key/mapper/form/list/detail owners; frontend/src/pages/purchasing/ thin route wrappers | PLANNED; reuse actual P02 components/providers | Exact four source routes/list/detail/new/edit and ordinary save consumers | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Shared typed fields/selectors/date/currency/line table/error/read feedback components | PLANNED/reuse canonical P02/P03 UI | Same-name supplier identity, active selection/retain context, stable React versus persisted line IDs | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| frontend/tests/purchasing/ and actual isolated browser test owner | PLANNED | Independent source/form/dirty/revision/assignment/query/unknown-save oracle | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Wire only D28 exact /app/purchase-orders,/new,/:purchaseOrderId,/:purchaseOrderId/edit paths into actual navigation, thin wrappers and canonical feature/query owners.
2. Implement exact URL->POQuery translation including partially-received slug versus partiallyReceived wire value, applied filters/search/date/sort/page/reset and no cross-query/scope placeholder data.
3. Render exact source list rows/counts, recorded complete detail/line progress/cost/currency/source status and links only when the real destination/producer exists. No fake receipt history/receiving success stub.
4. Implement RHF raw text quantity/cost and required date editing, deliberate zero versus blank, scoped supplier/product/warehouse selectors and checked totals without float/repricing.
5. Keep local field-array keys distinct from server line IDs/new clientKey mapping; apply exact meta.assignments only to the originating successful save, preserving same-product identity/replacement/removal rules.
6. Initialize saved snapshots/source revision deliberately. Retain saved removed-address/name/default context visibly; explicit refresh/reselection uses reviewed current master, supplier change clears incompatible address context.
7. Background refresh/late master/default/source update never overwrites dirty values or adopts new expectedRevision. Stale rejection preserves useful input and requires deliberate reload/review.
8. Ordinary mutations retry:false/no persistence/reconnect queue. Lost response to create/save stays uncertain for that ordinary operation; inspect current authorized records/known source, no K marker, auto-recreate or deduplication by matching values.
9. Render actual loading/empty/no-matches/offline/invalid-filter/error/no-data/same-query-refresh/not-found/stale/save feedback and accessible summary/focus, preserving scope epochs/late response isolation.
10. Keep issue/cancel controls undispatchable until T009's real integration gate is met. Receipt/closure actions and history are planned S02 consumers, not production fake-disabled endpoints masquerading as complete feature.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S01-T008-AC-001 | Exact current routes/read views | Real list/detail/new/edit navigation/query/progress/snapshot/read states work with actual source DTOs | FR-PUR-004 contribution; AS-017-C05; D28 | [P05-S01-T008-VERIFY-001](#p05-s01-t008) |
| P05-S01-T008-AC-002 | Stable complete form save | Correct raw scalar/zero/blank/line identity/meta assignments/select-retain/address/default behavior, no hidden issue/stock | FR-PUR-001; AS-009-C01/C05; AS-015-C05 | [P05-S01-T008-VERIFY-002](#p05-s01-t008) |
| P05-S01-T008-AC-003 | Dirty/revision/scope protected | Background/late replies cannot reprice/adopt new revision/overwrite input or fill retired scope cache | AS-017-C07/C08; AS-010-C05 | [P05-S01-T008-VERIFY-003](#p05-s01-t008) |
| P05-S01-T008-AC-004 | Non-K uncertainty truthful | No posting marker/key/replay promise, queued retry or response-lost create guessed from matching values; safe read inspection retained | D30 sections 6/13; NFR-008 | [P05-S01-T008-VERIFY-004](#p05-s01-t008) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S06-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t008). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P05-S01-T009

**Integrate real issue/cancel review, markers and outcome recovery before dispatch**

- [x] P05-S01-T009 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p05-purchasing-receiving from main e36ec65; backend slice 2637a72 and purchasing UI completion slice |
| Execution/evidence | 2026-12-10: implementation complete and affected consumers integrated. Existing storage, master controls, posting runner/kernel/provider and shared UI reused. Workspace typecheck, production build and changed-source lint PASS; final frontend cache-consumer adjustments also built/linted. No unit/integration/Playwright, browser/AT, evidence or stock execution; qualification remains with the linked P14-S06 owner. |
| Blocking condition | No implementation blocker. P14-S06 owns deferred qualification; later source workflows remain in their phases. |
| Qualification owner | [P14-S06-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t009) |

#### 1. Objective and scope

Wire actual issue/cancel forms to the qualified normal server source/API/accepted lookup and P04 route-lived client mechanism, earning the first-public-K safety gate before enabling dispatch.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Integrate and qualify real issue/cancel review, markers and outcome recovery before dispatch | Wire actual issue/cancel forms to the qualified normal server source/API/accepted lookup and P04 route-lived client mechanism, earning the first-public-K safety gate before enabling dispatch. | FR-PUR-002/005; BR-023; NFR-003/007/008/014; AS-005-C02/C03/C04/C05/C06/C07/C08; AS-010-C05/C06; AS-017-C07/C08; SG-04 |
| Receiving/downstream boundary | T010/T011 verify remaining required current browser/AT/cross-task branches; current safety failures keep controls gated. S02 reuses same exact owner and must qualify actual receive/close adapters before enabling their own forms. | P05 sections 3/6/8/9/12; D29–D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-002/005; BR-023; NFR-003/007/008/014; AS-005-C02/C03/C04/C05/C06/C07/C08; AS-010-C05/C06; AS-017-C07/C08; SG-04 | P05-GATE-003; P05-VERIFY-009/010/013; D07/D13; D18 sections 5.2/8.1/10/12; D27/D28; D30 section 13/14; D31 section 16 | Wire actual issue/cancel forms to the qualified normal server source/API/accepted lookup and P04 route-lived client mechanism, earning the first-public-K safety gate before enabling dispatch. | P05-S01-T009-AC-001, P05-S01-T009-AC-002, P05-S01-T009-AC-003, P05-S01-T009-AC-004, P05-S01-T009-AC-005 | T010/T011 verify remaining required current browser/AT/cross-task branches; current safety failures keep controls gated. S02 reuses same exact owner and must qualify actual receive/close adapters before enabling their own forms. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S01-T005](#p05-s01-t005) | Entry | Transition a real valid Draft to Issued through the existing accepted coordinator, freezing source facts and locking currency without physical stock, while integrating real accepted public source lookup. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T006](#p05-s01-t006) | Entry | Cancel an entirely unreceived Draft or Issued PO without physical effect, retaining original facts/origin and ordering source/dependency cleanup through the existing accepted mechanism. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T007](#p05-s01-t007) | Entry | Prove the current normal Draft/issue/cancel HTTP and shared source/lookup/control mechanism with real independent replica-set/fault/overlap assertions before browser action consumption. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| [P05-S01-T008](#p05-s01-t008) | Entry | Provide real scoped list/detail/new/edit consumers of normal Draft APIs with deliberate historical snapshot handling and truthful save/stale/uncertain behavior, without an unqualified keyed action dispatch. | NOT RUN; NONE RECORDED | Verify consumed actual source/interface/checks, not authored checkbox | Start only when the required capability is usable |
| SG-04 / P05-GATE-003 real source consumer | Before enabling issue/cancel form dispatch | This task's real normal-source/API/lookup/marker/recovery qualification must pass; code/tests can be developed within owned composition first | NOT RUN; NONE RECORDED | No unqualified production dispatch while readiness is being earned | Execute independent real safety assertions, then enable only when they pass |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/purchasing/ typed issue/cancel API adapters, dialogs/reviews and source result/cache bindings | PLANNED; consume actual T008 source views | Exact Expected body/original source/key, deliberate full review, action availability and normal accepted result links | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Existing frontend/src/lib/api/ operation owner, marker/recovery and app providers/query-key factories/OperationOutcomePanel | PLANNED/reuse actual P04/P02 outputs | Same frozen intent/epoch/persist-before-send/outcome/read-only recovery, no feature-owned second coordinator | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |
| Actual issue/cancel API-backed browser/recovery tests under existing isolated test owner | PLANNED | Real server accepted/replayed/unknown result plus raw storage/request/lifetime oracle before enabling action | Reuse actual canonical owners and affected current consumers; planned equivalents are not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Keep form dispatch gated while implementing; use actual normal source/API within owned test composition to earn readiness, not a production test endpoint or P04-only controlled transport fixture.
2. Build deliberate issue review of complete saved supplier/address/warehouse/date/product/quantity/cost/currency and expected-supply/no-physical message. Cancel review permits only current eligible wholly unreceived states and adds no mandatory reason.
3. Capture exact reviewed source revision and immutable Expected/source/action/key/current principal/workspace/epoch in canonical operation owner above route/dialog; never rebuild from refetched current source.
4. Validate/write exact minimal stockroom.operations.v1 marker before Fetch for BOTH nonphysical K actions, using PublicAction/current server-resolved scope and maximum 20 unresolved/2 KiB UTF-8 per marker.
6. Configure existing mutation retry:false/networkMode:always with pre-dispatch connectivity check and duplicate local target/action rejection, no offline/reconnect/persistence/resume/serialization queue.
7. Use real protected source-bound POST operations/lookup and GET safe result history; accepted action summary is recorded historical source status/revision, not a replacement current PO DTO.
8. Record valid acceptance before invalidation; refresh actual source/list/supplier/incoming/inventory/blocker/settings consumers where affected, using captured scope and implemented key factories. Failed view refresh remains separate from accepted business result.
10. Verify four bounded read-only lookups after 1/2/4/8 seconds, Retry-After/stop/unresolved/recheck behavior and no generic read-retry multiplier; missing record/later 401/403/422/stale/rolledBack cannot clear earlier unknown.
11. Verify exact original in-memory replay only by deliberate user action/current security. Reload/payload loss means read-only lookup/source/history/operator guidance and disabled replay explanation; no reconstructed Expected revision.
12. Verify route/dialog close/Escape, logout/demo/reauth/principal/workspace/epoch retirement and late accepted/cache/toast/navigation responses; preserve hidden original unresolved minimal marker and isolate new scope.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S01-T009-AC-001 | Real first K consumed safely | Actual issue/cancel normal source/API/accepted public lookup/replay and marker/outcome integration verified before form dispatch enablement | SG-04; P05-GATE-003; AS-005-C03/C04 | [P05-S01-T009-VERIFY-001](#p05-s01-t009) |
| P05-S01-T009-AC-002 | Marker bounds/privacy enforced | Exact minimal scoped record before Fetch; 20/2 KiB/Unicode/full/corrupt/unavailable cases block new dispatch, never inspection or payload privacy | AS-005-C06; AS-010-C06; D30 section 13 | [P05-S01-T009-VERIFY-002](#p05-s01-t009) |
| P05-S01-T009-AC-003 | Accepted/unknown/refresh separated | Real response loss reconciles original acceptance once; refresh failure stays accepted; later failure/absent lookup never settles prior unknown | AS-005-C02/C05/C07; V31-06/16 | [P05-S01-T009-VERIFY-003](#p05-s01-t009) |
| P05-S01-T009-AC-004 | Recovery bounded and explicit | Four read-only inspections/Retry-After/recheck; no mutation queue, implicit retry/new-key guess/rebase/reconstructed replay after reload | AS-005-C06/C08; NFR-008 | [P05-S01-T009-VERIFY-004](#p05-s01-t009) |
| P05-S01-T009-AC-005 | Access/lifetime/feedback safe | Scope retirement hides old marker/private data, late replies cannot populate new context; close view/Escape preserves truthful outcome and accessible guidance | AS-010-C05/C06; AS-017-C07/C08 | [P05-S01-T009-VERIFY-005](#p05-s01-t009) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S06-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t009). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P05-S01-T010

**Qualify current purchasing screens, keyboard, accessibility and access lifetimes — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S06-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t010) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P05-S01-T011

**Run affected integration checks and audit current-to-S02 consumer readiness — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S06-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t011) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P05-S01-T012

**Reconcile sprint records and hand off exact issued-source capability — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S06-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S06_P05_Qualification.md#p14-s06-t012) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.


## 8. Sprint implementation completion

All active implementation tasks must be DONE with their scoped consumers and buildability intact. Migrated routing entries are excluded. Pending P14 checks do not block this sprint. Briefly record source changes, real implementation blockers and the exact next action; regenerate progress.

## Legacy section anchors

<a id="p05-s01---purchase-order-drafts-issue-and-cancellation"></a>
<a id="1-sprint-objective-outcomes-and-scope"></a>
<a id="2-authority-and-exact-contract-reading"></a>
<a id="3-requirement-and-acceptance-contribution"></a>
<a id="31-exact-current-action-source-and-physical-boundaries"></a>
<a id="32-actual-safety-order-and-first-public-consumer-gate"></a>
<a id="33-independent-current-oracles-and-exact-later-obligations"></a>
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

# P06-S02 - Bin reservations, shortages and cancellation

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
| [P06-S02-T001](#p06-s02-t001) | Verify actual S01 source and safe stock/coordinator readiness | DONE | [P14-S07-T014](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t014) |
| [P06-S02-T002](#p06-s02-t002) | Complete exact allocation, reservation, confirm/cancel and event contracts | DONE | [P14-S07-T015](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t015) |
| [P06-S02-T003](#p06-s02-t003) | Implement complete candidate discovery and real read-only greedy preview | DONE | [P14-S07-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t016) |
| [P06-S02-T004](#p06-s02-t004) | Implement complete atomic reviewed confirmation and active own reservations | DONE | [P14-S07-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t017) |
| [P06-S02-T005](#p06-s02-t005) | Implement Draft/Confirmed whole cancellation and exact own release | DONE | [P14-S07-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t018) |
| [P06-S02-T006](#p06-s02-t006) | Integrate populated commitments, timeline, lookup and no-repair reconciliation | DONE | [P14-S07-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t019) |
| [P06-S02-T007](#p06-s02-t007) | Qualify full candidate, last-unit, source, identity and rollback races | MIGRATED | [P14-S07-T020](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t020) |
| [P06-S02-T008](#p06-s02-t008) | Wire actual full server confirmation review before dispatch | DONE | [P14-S07-T021](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t021) |
| [P06-S02-T009](#p06-s02-t009) | Deliver actual Draft/Confirmed cancellation review and guarded P07 return interface | DONE | [P14-S07-T022](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t022) |
| [P06-S02-T010](#p06-s02-t010) | Qualify actual confirmation/cancellation lookup, marker and recovery lifetimes | MIGRATED | [P14-S07-T023](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t023) |
| [P06-S02-T011](#p06-s02-t011) | Qualify complete current sales/reservation/cancellation browser and AT states | MIGRATED | [P14-S07-T024](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t024) |
| [P06-S02-T012](#p06-s02-t012) | Run affected full P06 integration and independent evidence checks | MIGRATED | [P14-S07-T025](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t025) |
| [P06-S02-T013](#p06-s02-t013) | Validate frozen commitment and same-owner cancellation handoff to P07 | MIGRATED | [P14-S07-T026](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t026) |
| [P06-S02-T014](#p06-s02-t014) | Reconcile both P06 sprints, current phase exits and downstream records | MIGRATED | [P14-S07-T027](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t027) |

## 6. Atomic tasks

### P06-S02-T001

**Verify actual S01 source and safe stock/coordinator readiness**

- [x] P06-S02-T001 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p06-sales-reservations; isolated p06-sales-reservations/ERP worktree |
| Execution/evidence | Implemented through canonical sales source, read, allocation and posting services; workspace typecheck and backend production compile PASS. Runtime qualification/evidence remain P14-S07. |
| Blocking condition | No implementation blocker; qualification remains with P14-S07 |
| Qualification owner | [P14-S07-T014](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t014) |

#### 1. Objective and scope

Verify real valid sales Draft/event/read/entry, canonical stock/current controls/lookup/client interfaces and owned context before consuming them; foundation files and inspection evidence are not sales runtime proof.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Verify actual S01 source and safe stock/coordinator readiness | Verify real valid sales Draft/event/read/entry, canonical stock/current controls/lookup/client interfaces and owned context before consuming them; foundation files and inspection evidence are not sales runtime proof. | FR-SAL-002/003/004; NFR-005/012/018; AS-018-C07; SG-04 |
| P07/global consumer boundary | T002 onward consume verified real producers; no confirmation or reservation capability is earned by authoring this file. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-002/003/004; NFR-005/012/018; AS-018-C07; SG-04 | P06 sections 4/6/12; S01 T002–T012; master section 7.7; schedule P06-S02; D34 section 4; D35; protocol | Verify real valid sales Draft/event/read/entry, canonical stock/current controls/lookup/client interfaces and owned context before consuming them; foundation files and inspection evidence are not sales runtime proof. | P06-S02-T001-AC-001, P06-S02-T001-AC-002, P06-S02-T001-AC-003 | T002 onward consume verified real producers; no confirmation or reservation capability is earned by authoring this file. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual [S01 T012](P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t012) and actual consumed T002–T011/P04/P03/P02 producers | Entry | Usable real Draft/source/event/entry/stock/controls/lookup/client and owned execution context | NOT RUN; NONE RECORDED for P06 | Read actual source/constraints/checks/evidence; foundation file presence not domain proof | Inspect precise missing capability; authoring starts no runtime task |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual S01/P04/P03/P02 contracts/source/tests/evidence and current foundation app/package graph | Inspect current equivalents | Normal Draft/stable line/shipping/price/event/entry and same-client stock/coordinator/current authority/read/recovery capability | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Existing control/evidence/owned harness descriptors | Existing docs; no P06 runtime proof observed | Current branch/user changes/run/app/DB/replica/worker/constraints/resources/cleanup readiness | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect current instructions/authorized one-task scope/Git/worktree/status, preserve unrelated foundation/P00/P05/P06 work and do not interpret an execution-prompt document as broader authority.
2. Read actual S01 T002–T012 source/results/handoff: valid source/line/saved destination/price/revision/events and entry contract, not its labeled component preview fixtures as accepted stock.
3. Verify actual P04 guarded stock/own reservation/Core runner/accepted recheck/fresh-majority reconfirmation and current P03/P02 eligibility/currency/session/CSRF/query/provider/marker interfaces.
4. Inspect real current manifests/lockfile/exports/scripts/nonempty selectors/installed constraints; foundation scaffolds exist but sales/inventory source was absent at inspection, so no usable domain capability is assumed.
5. Before mutable tests independently establish exact owned app/DB/replica/run/worker/ports/fault/resource/constraint and cleanup capability, never private/deployed/demo fallback.
6. Use legitimate P04 opening or actual P05 receipt stock when verified, not raw H/R/reservations; P05 is not a universal hard dependency for independent sales.
7. Record precise missing producer/interface/resource and next ready action only during authorized implementation; authoring updates no sibling or runtime record.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T001-AC-001 | Actual producer consumed | Real S01 Draft/read/event/entry and safe stock/lookup/client/current control capability usable or exact missing dependency stays open | P06-GATE-001/002/003; SG-04 | [P06-S02-T001-VERIFY-001](#p06-s02-t001) |
| P06-S02-T001-AC-002 | Owned target established | Independent expected resource/app/run/worker/cleanup bindings match actual context before writes | D34 section 4; NFR-012 | [P06-S02-T001-VERIFY-002](#p06-s02-t001) |
| P06-S02-T001-AC-003 | Authority/status preserved | One actual active task, exact current scope and unrelated file/index/branch/evidence preserved | AS-018-C07; protocol | [P06-S02-T001-VERIFY-003](#p06-s02-t001) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S07-T014](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t014). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P06-S02-T002

**Complete exact allocation, reservation, confirm/cancel and event contracts**

- [x] P06-S02-T002 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p06-sales-reservations; isolated p06-sales-reservations/ERP worktree |
| Execution/evidence | Implemented through canonical sales source, read, allocation and posting services; workspace typecheck and backend production compile PASS. Runtime qualification/evidence remain P14-S07. |
| Blocking condition | No implementation blocker; qualification remains with P14-S07 |
| Qualification owner | [P14-S07-T015](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t015) |

#### 1. Objective and scope

Reuse S01's source/entry types and inventory-owned canonical reservations for exact real preview/confirm/cancel/result/own-commitment interfaces, without a second model or stock engine.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Complete exact allocation, reservation, confirm/cancel and event contracts | Reuse S01's source/entry types and inventory-owned canonical reservations for exact real preview/confirm/cancel/result/own-commitment interfaces, without a second model or stock engine. | FR-SAL-002/003/004; BR-001/003/004/019/023/024/025; NFR-004/014; V31-15; V34-01/02 |
| P07/global consumer boundary | T003–T005 build actual normal preview/confirm/cancel on these interfaces. P07 owns actual Picked-return/pick/ship integration and qualified normal future states. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-002/003/004; BR-001/003/004/019/023/024/025; NFR-004/014; V31-15; V34-01/02 | D19 sections 3–10; D29 sections 4/7.2/9/13/15–18; D30 sections 4/6/10/13/14; D31 sections 5/8/10 | Reuse S01's source/entry types and inventory-owned canonical reservations for exact real preview/confirm/cancel/result/own-commitment interfaces, without a second model or stock engine. | P06-S02-T002-AC-001, P06-S02-T002-AC-002, P06-S02-T002-AC-003 | T003–T005 build actual normal preview/confirm/cancel on these interfaces. P07 owns actual Picked-return/pick/ship integration and qualified normal future states. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S02-T001](#p06-s02-t001) | Entry | Verify real valid sales Draft/event/read/entry, canonical stock/current controls/lookup/client interfaces and owned context before consuming them; foundation files and inspection evidence are not sales runtime proof. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| Normal source producer -> accepted linkage | Downstream | T004/T005/T006/T007 prove actual accepted source/reservation/event/result on these exact contracts | NOT RUN; NONE RECORDED | Current codec/model/index/negative-or-aborted probes do not claim normal accepted proof | No reverse dependency requiring producer PASS to construct its own contract |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/sales/ and existing scalar/operation exports; S01 source/event model/mapper/validation | PLANNED; reuse current actual owners | Exact ConfirmationPreview/ConfirmInput/CancelSalesInput/accepted/problem/SourceRow/SO/Event shapes | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Inventory-owned reservation model/repository/public contract and accepted evidence/source interfaces | PLANNED/reuse P04 owner | Immutable identity/active-terminal state/full own-set sums/CAS and exact installed indexes | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual contract/codec/schema/index/export tests | PLANNED; inspect actual selector owners | Independent finite vector/negative or aborted DB layer, actual accepted linkage later T004/T005/T006 | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect S01 exact contracts/models and P04 canonical reservation/public interfaces; extend same owners rather than duplicate sales reservation schema.
2. Implement exact complete preview and ConfirmInput source-line/product/bin/binRevision/balance/balanceRevision/positive quantity fields and 1–200 allocation bound, no token/lease/manual arbitrary input.
3. Preserve ready complete plan versus shortage allocations=[]; exact missing shipping/stale/shortage/computed complexity/input/scalar errors and safe authorized context.
4. Implement immutable reservation SO/line/allocation/product/warehouse/bin/balance/quantity/confirmation operation identities, active terminal=null and released/consumed exact ActionStamp/revision rules; no partial remaining counter/TTL/reassignment.
5. Keep unique allocation/order-line-bin/source action-key/partial single-source/event-source revision/event-operation definitions and exact reference/seed/read constraints, no request/startup DDL.
6. Define exact Draft/Confirmed CancelSalesInput returnAcknowledgements=[] and same-owner Picked full-set interface for P07; no mandatory reason or alternate release action.
7. Map exact source/frozen plan/event/reservation result IDs and safe DTOs; raw controls/digest/operation key/private actor credentials/body never response/history fields.
8. Use independent model/codec/strict ingress/array/Long/minor/revision/provenance/index/export/DTO and rejected-or-explicitly-aborted constraint probes. Real accepted source/reservation/event linkage is T004–T007, not a reverse prerequisite.
9. Preserve D31 semantic array order/key/source digest versus unique plan-fact verification; no client ordering as extra stock or hidden rebase.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T002-AC-001 | Exact closed interfaces | Strict finite preview/confirm/cancel/scalar/bounds/reason-free state/input/DTO schemas and typed exports preserve owning contract | D30 sections 10/13/14; V31-15 | [P06-S02-T002-VERIFY-001](#p06-s02-t002) |
| P06-S02-T002-AC-002 | Canonical reservation identity/constraints | Exact immutable full own-set/state/index options, no duplicate model/TTL/remaining counter/key partition | D29 sections 7.2/15/16; BR-025 | [P06-S02-T002-VERIFY-002](#p06-s02-t002) |
| P06-S02-T002-AC-003 | Safe source/event/result mapping | Finite IDs/stamps/source/ordered result bounds and private projection exact, no fabricated accepted future Picked/Shipped record | BR-019/023; D29/D30/D31 | [P06-S02-T002-VERIFY-003](#p06-s02-t002) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S07-T015](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t015). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P06-S02-T003

**Implement complete candidate discovery and real read-only greedy preview**

- [x] P06-S02-T003 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p06-sales-reservations; isolated p06-sales-reservations/ERP worktree |
| Execution/evidence | Implemented through canonical sales source, read, allocation and posting services; workspace typecheck and backend production compile PASS. Runtime qualification/evidence remain P14-S07. |
| Blocking condition | No implementation blocker; qualification remains with P14-S07 |
| Qualification owner | [P14-S07-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t016) |

#### 1. Objective and scope

Deliver actual bounded coherent server preview from the full eligible one-warehouse candidate universe using canonical bin-code/ID greedy policy, returning a whole ready plan or honest shortages without holds/writes.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement complete candidate discovery and real read-only greedy preview | Deliver actual bounded coherent server preview from the full eligible one-warehouse candidate universe using canonical bin-code/ID greedy policy, returning a whole ready plan or honest shortages without holds/writes. | FR-SAL-002; BR-001/009/024; AS-003-C01/C02/C03/C04 policy; V31-03/13/15; V34-09 |
| P07/global consumer boundary | T004 invokes the same policy inside genuine mutation boundary and revalidates exact reviewed plan. S01 entry becomes real stock preview only when T008 wires this actual producer. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-002; BR-001/009/024; AS-003-C01/C02/C03/C04 policy; V31-03/13/15; V34-09 | D19 sections 4/5; D30 section 10; D31 sections 6/10.1/16.1; D34 sections 7/8/9 | Deliver actual bounded coherent server preview from the full eligible one-warehouse candidate universe using canonical bin-code/ID greedy policy, returning a whole ready plan or honest shortages without holds/writes. | P06-S02-T003-AC-001, P06-S02-T003-AC-002, P06-S02-T003-AC-003 | T004 invokes the same policy inside genuine mutation boundary and revalidates exact reviewed plan. S01 entry becomes real stock preview only when T008 wires this actual producer. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S02-T002](#p06-s02-t002) | Entry | Reuse S01's source/entry types and inventory-owned canonical reservations for exact real preview/confirm/cancel/result/own-commitment interfaces, without a second model or stock engine. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/ preview/candidate policy/service/repository/public read and exact route/controller | PLANNED; extend S01 owner | GET /sales-orders/:id/confirmation-preview and one shared deterministic policy for preview and transactional confirm | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual scoped inventory/product/warehouse/bin read interfaces and bounded snapshot runner | PLANNED/reuse canonical current producers | Complete authoritative candidate H/R/identity/revision/eligibility observation, no GET materialization | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual preview/policy/query/read/API tests | PLANNED | Independent literal plans/full availability/empty stock/limits/foreign/no-write oracle | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Mount exact protected GET /api/v1/sales-orders/:id/confirmation-preview, no query/body, finite DTO/meta/no-store/method/scope; both private plans included.
2. Resolve real Draft/original source facts/complete saved shipping/current active customer/product/warehouse/bin eligibility and current currency; no live default address replacement or null shipping accepted as ready.
3. Discover the full eligible candidate universe for every unique product line in one warehouse, not submitted bins/first 200 candidates/visible table page; read authoritative balances/parents and current H/R.
4. Compute A=H-R, ignore zero availability only after successful consistent read, treat missing tuples as no stock without writing them, and fail rather than fabricate zero on required read/integrity error.
5. Sort immutable canonical bin code ascending then stable bin ID, greedily min(unfilled, A) per source line. Exclude other warehouses/incoming/transit/other order commitments; no FIFO/manual override.
6. Evaluate all lines, return exact ready full plan/no shortages or shortage full line observations/allocations=[]; computed >200 required plan gets ALLOCATION_LIMIT, not truncated alternate policy.
7. Use exact safe scalar/aggregate conversion, complete source/bin/balance review identities/revisions and bounded primary coherent read; preview does not reserve/lease/fence/persist token/materialize balance/advance business controls.
9. Use normal master/guarded opening stock for positive candidates and independent expected policy, not production allocator to generate expected output or fake accepted confirmation.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T003-AC-001 | Real complete ready/shortage preview | Actual eligible saved source produces exact full plan or all short observations with allocations=[], no hold/write/physical or source change | AS-003-C01/C02; D30 section 10 | [P06-S02-T003-VERIFY-001](#p06-s02-t003) |
| P06-S02-T003-AC-002 | Canonical full candidate policy | Exact code/ID greedy and whole universe/true availability, no first 200/manual/cross-warehouse/incoming/transit fallback; computed limit distinct | AS-003-C04 policy; V31-03 | [P06-S02-T003-VERIFY-002](#p06-s02-t003) |
| P06-S02-T003-AC-003 | Current shipping/scope/error safe | Missing complete saved address/active or scoped relationship/required read fails exact contract without leakage/fake zero or balance materialization | AS-003-C03; NFR-003/004/017 | [P06-S02-T003-VERIFY-003](#p06-s02-t003) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S07-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t016). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P06-S02-T004

**Implement complete atomic reviewed confirmation and active own reservations**

- [x] P06-S02-T004 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p06-sales-reservations; isolated p06-sales-reservations/ERP worktree |
| Execution/evidence | Implemented through canonical sales source, read, allocation and posting services; workspace typecheck and backend production compile PASS. Runtime qualification/evidence remain P14-S07. |
| Blocking condition | No implementation blocker; qualification remains with P14-S07 |
| Qualification owner | [P14-S07-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t017) |

#### 1. Objective and scope

Confirm the whole real Draft or leave every line uncommitted, redoing full candidate policy under genuine controls and atomically writing own reservations/source/event/use/accepted evidence without physical stock change.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement complete atomic reviewed confirmation and active own reservations | Confirm the whole real Draft or leave every line uncommitted, redoing full candidate policy under genuine controls and atomically writing own reservations/source/event/use/accepted evidence without physical stock change. | FR-SAL-002/004; BR-001/009/019/021/022/023/024/025; AS-003-C01/C02/C03/C04; AS-004; V31-01/02/03/05 |
| P07/global consumer boundary | T005 cancels genuine confirmed own commitments; T006 populates real source/lookup/history; T007 qualifies actual last-unit/phantom/fault/replay and T008 binds real form before dispatch. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-002/004; BR-001/009/019/021/022/023/024/025; AS-003-C01/C02/C03/C04; AS-004; V31-01/02/03/05 | D19 sections 5–7/9; D29 sections 4/7.2/9/13/15; D30 sections 10/13/14; D31 sections 4–8/10.1/14–16 | Confirm the whole real Draft or leave every line uncommitted, redoing full candidate policy under genuine controls and atomically writing own reservations/source/event/use/accepted evidence without physical stock change. | P06-S02-T004-AC-001, P06-S02-T004-AC-002, P06-S02-T004-AC-003, P06-S02-T004-AC-004 | T005 cancels genuine confirmed own commitments; T006 populates real source/lookup/history; T007 qualifies actual last-unit/phantom/fault/replay and T008 binds real form before dispatch. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S02-T002](#p06-s02-t002) | Entry | Reuse S01's source/entry types and inventory-owned canonical reservations for exact real preview/confirm/cancel/result/own-commitment interfaces, without a second model or stock engine. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T003](#p06-s02-t003) | Entry | Deliver actual bounded coherent server preview from the full eligible one-warehouse candidate universe using canonical bin-code/ID greedy policy, returning a whole ready plan or honest shortages without holds/writes. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/ confirmation coordinator/source adapter/repositories/routes/controller | PLANNED; reuse canonical source and P04 accepted core | Exact K(sales.confirm)/ConfirmInput and one whole-source CAS/event/result | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Existing inventory.public.ts checked reserve/reservation/active sum/accepted operations plus current master/workspace controls | PLANNED/reuse actual P04/P03/P02 interfaces | Same-client session/deadline, sorted genuine current eligibility/candidate/balance predicates | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual confirmation atomicity/shortage/stale/identity API/replica tests | PLANNED | Independent complete source/stock/reservation/event/lock/control/evidence oracle | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Bind exact POST /api/v1/sales-orders/:id/confirm K(sales.confirm), strict original ConfirmInput/current session/origin/CSRF/scope on both private plans.
2. Freeze original normalized workspace/action/source/body/key and attempt-stable allocation/reservation/operation identities; accepted preflight before new Draft/revision/master/plan gates.
3. Acquire genuine user->workspace/currency and mandatory in-transaction accepted recheck; a hit aborts provisional fences and fresh current-authorized primary-majority reconfirms before replay, no replay control writes.
4. For new action validate original source revision/Draft/complete saved destination/line/price/currency and current active scoped masters, then rediscover/recompute complete candidates under same common boundary every relevant writer also uses.
5. Evaluate every line before effects: current insufficient -> STOCK_SHORTAGE; sufficient changed full plan/bin revision/balance identity/freshness -> ALLOCATION_STALE; required plan>200 -> ALLOCATION_LIMIT. No auto-trim/review rebase/bin substitution.
6. Match unique source-line/product/bin/quantity facts exactly with deterministic policy and original selected revisions; duplicates/foreign/wrong parent reject, request array order still binds semantic digest.
7. Generate stable full allocation/reservation IDs, group checked balance reserve updates with full current CAS/invariant/active sum checks and exact genuine control/freshness, create matching immutable-identity active reservations.
8. Set one complete Confirmed source CAS/revision/stamp/frozen commercial/destination/full plan, preserve or establish allowed use/lock facts, append one confirmed/reserve/full-plan event and accepted evidence last, all sequential same-session.
9. Physical H/movement/shipment remain unchanged. Canonical R sums all own active rows, 0<=R<=H; no losing partial source/plan/event/lock/control/evidence after definite failure.
10. Return only known majority exact historical AcceptedOperation/source revision/status/reservation/event IDs and separately refresh current source. Real stock origin already has currency lock; preserve its provenance, no unlocked-stock fiction.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T004-AC-001 | Whole source reserve or rollback | All A3/B2 commitments accepted only in sufficient branch, shortage B1 leaves whole Draft/source/H/R/rows/event/accepted facts at baseline | AS-003-C01/C02; BR-009/021 | [P06-S02-T004-VERIFY-001](#p06-s02-t004) |
| P06-S02-T004-AC-002 | Exact reviewed policy/identity | Current full candidate recomputation and source/bin/balance review enforce shortage/stale/limit/foreign/duplicates without substitution | AS-003-C03/C04 policy; V31-03 | [P06-S02-T004-VERIFY-002](#p06-s02-t004) |
| P06-S02-T004-AC-003 | Atomic evidence/nonphysical effect | One source revision/full own active set/reserve event/accepted result/use/control, H unchanged/no movement/shipment, definite fault aborts all | BR-001/019/021/025; V31-01 | [P06-S02-T004-VERIFY-003](#p06-s02-t004) |
| P06-S02-T004-AC-004 | Replay/current result truthful | Original accepted identity before new gates, no duplicate reserve/event/control, current source read distinct and prior lock provenance preserved | BR-023; AS-005-C03/C04; V31-05 | [P06-S02-T004-VERIFY-004](#p06-s02-t004) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S07-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t017). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P06-S02-T005

**Implement Draft/Confirmed whole cancellation and exact own release**

- [x] P06-S02-T005 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p06-sales-reservations; isolated p06-sales-reservations/ERP worktree |
| Execution/evidence | Implemented through canonical sales source, read, allocation and posting services; workspace typecheck and backend production compile PASS. Runtime qualification/evidence remain P14-S07. |
| Blocking condition | No implementation blocker; qualification remains with P14-S07 |
| Qualification owner | [P14-S07-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t018) |

#### 1. Objective and scope

End an eligible whole unshipped source through the same sales cancellation owner, releasing only its complete active commitments and retaining the exact Picked-return interface for gated P07 integration.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement Draft/Confirmed whole cancellation and exact own release | End an eligible whole unshipped source through the same sales cancellation owner, releasing only its complete active commitments and retaining the exact Picked-return interface for gated P07 integration. | FR-SAL-003; BR-001/012/019/020/021/023/024/025; AS-006-C01; AS-005-C03/C04; V31-07 |
| P07/global consumer boundary | T006 proves current own history/lookup, T009 current cancel UI. T013 hands same source/cancellation owner to P07, including mandatory full original-bin return before actual picked release. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-003; BR-001/012/019/020/021/023/024/025; AS-006-C01; AS-005-C03/C04; V31-07 | D19 sections 7–9; D20 section 8; D29 sections 7.2/9; D30 section 10; D31 sections 6–8/10.4/14–16 | End an eligible whole unshipped source through the same sales cancellation owner, releasing only its complete active commitments and retaining the exact Picked-return interface for gated P07 integration. | P06-S02-T005-AC-001, P06-S02-T005-AC-002, P06-S02-T005-AC-003 | T006 proves current own history/lookup, T009 current cancel UI. T013 hands same source/cancellation owner to P07, including mandatory full original-bin return before actual picked release. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S02-T002](#p06-s02-t002) | Entry | Reuse S01's source/entry types and inventory-owned canonical reservations for exact real preview/confirm/cancel/result/own-commitment interfaces, without a second model or stock engine. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T004](#p06-s02-t004) | Entry | Confirm the whole real Draft or leave every line uncommitted, redoing full candidate policy under genuine controls and atomically writing own reservations/source/event/use/accepted evidence without physical stock change. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/ cancellation coordinator/source adapter/event/repositories/routes | PLANNED; single sales owner | Exact K(sales.cancel)/Expected+returnAcknowledgements state/source CAS/event/result | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Canonical inventory own-active-set/release/state transition and master dependency controls | PLANNED/reuse P04/P03/P02 | Exact current scoped reservation identities/quantity/status/revision/terminal stamps and checked R release | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual cancel/own-set/rollback/source-state API and real replica tests | PLANNED | Independent normal H10/O1R4/O2R2 and Draft/source/event/other-order oracle | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Bind exact private K(sales.cancel), current authority/CSRF/origin/scoped source, original body/key and accepted preflight/recheck/abort/fresh-majority replay protocol.
2. New Draft/Confirmed cancellation requires original source revision and returnAcknowledgements=[]; add no mandatory reason, delete/reopen/unconfirm/independent reservation command.
3. Draft has no committed set: preserve original source facts, set cancelled/cancellation stamp/one revision and cancellation event effect none with empty arrays.
4. Confirmed reads full exact own active reservation identities/confirmation operation/line/product/warehouse/bin/balance/quantity/status/revision against frozen source and complete current R sums. Current balance context, not original confirm snapshot or free-A>=own quantity, controls release.
5. Acquire genuine source/old dependency/master/workspace/balance boundaries; safe verified in-scope inactive-reference terminal cleanup follows D19/D31, never substitutes absent identity or hides corrupt arithmetic.
6. Apply checked R-=own q/H unchanged, transition every own row to released with same action stamp, set source Cancelled/one event release/full exact set/accepted last atomically; preserve O2 and all historical source/price/address/unit/currency facts.
7. Preserve exact Picked full original-bin acknowledgement interface and state dispatch rules; never treat Picked as Confirmed/empty returns or add second release path. P07 completes actual physical-return UI/service integration/qualification before enabling real Mark picked.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T005-AC-001 | Whole current cancellation correct | Draft no release or Confirmed exact O1 full release to H10/R2/A8, O2 active2 preserved, source/event/terminal rows linked with no physical movement | AS-006-C01; BR-012/019 | [P06-S02-T005-VERIFY-001](#p06-s02-t005) |
| P06-S02-T005-AC-002 | Mismatch/atomic replay safe | Wrong own identities/quantity/status/revision/relationship or definite write fault fails without approximate/clamped release; original accepted replay once/new-key conflict | BR-021/023/024/025; V31-07 | [P06-S02-T005-VERIFY-002](#p06-s02-t005) |
| P06-S02-T005-AC-003 | Picked/ship handoff guarded | Exact common state/ack interface, no empty-ack Picked fallback/second release/path or fake future state acceptance; real qualification P07 before pick | P06-GATE-007; D20 section 8 | [P06-S02-T005-VERIFY-003](#p06-s02-t005) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S07-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t018). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P06-S02-T006

**Integrate populated commitments, timeline, lookup and no-repair reconciliation**

- [x] P06-S02-T006 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p06-sales-reservations; isolated p06-sales-reservations/ERP worktree |
| Execution/evidence | Implemented through canonical sales source, read, allocation and posting services; workspace typecheck and backend production compile PASS. Runtime qualification/evidence remain P14-S07. |
| Blocking condition | No implementation blocker; qualification remains with P14-S07 |
| Qualification owner | [P14-S07-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t019) |

#### 1. Objective and scope

Expose actual committed/released source and current stock/finite event/history consumers, source-bound accepted lookup and independent coherent physical/commitment/source conservation.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Integrate populated commitments, timeline, lookup and no-repair reconciliation | Expose actual committed/released source and current stock/finite event/history consumers, source-bound accepted lookup and independent coherent physical/commitment/source conservation. | FR-SAL-004; BR-001/006/019/020/023/024; NFR-003/014/017; AS-003-C04 current contribution; AS-009-C01/C05; V34-09/13 |
| P07/global consumer boundary | T007/T010 use actual source/lookup/reconciliation evidence; T008/T009 real forms link current source/result; P07/P09/P10 receive exact frozen/current canonical facts. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-004; BR-001/006/019/020/023/024; NFR-003/014/017; AS-003-C04 current contribution; AS-009-C01/C05; V34-09/13 | D19 sections 7/10/11; D17; D29 sections 7/9/13; D30 sections 4/5/10/13; D31 section 16.1; D36 read-only diagnostics | Expose actual committed/released source and current stock/finite event/history consumers, source-bound accepted lookup and independent coherent physical/commitment/source conservation. | P06-S02-T006-AC-001, P06-S02-T006-AC-002, P06-S02-T006-AC-003 | T007/T010 use actual source/lookup/reconciliation evidence; T008/T009 real forms link current source/result; P07/P09/P10 receive exact frozen/current canonical facts. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S02-T003](#p06-s02-t003) | Entry | Deliver actual bounded coherent server preview from the full eligible one-warehouse candidate universe using canonical bin-code/ID greedy policy, returning a whole ready plan or honest shortages without holds/writes. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T004](#p06-s02-t004) | Entry | Confirm the whole real Draft or leave every line uncommitted, redoing full candidate policy under genuine controls and atomically writing own reservations/source/event/use/accepted evidence without physical stock change. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T005](#p06-s02-t005) | Entry | End an eligible whole unshipped source through the same sales cancellation owner, releasing only its complete active commitments and retaining the exact Picked-return interface for gated P07 integration. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Existing sales/public source/event/read mappers and inventory own commitment queries | PLANNED; extend S01/P04 owners | Real full source/alloc/reservation/event/result/recorded facts and finite timeline | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Existing operation source resolver/evidence and current inventory/customer/location/blocker consumers | PLANNED/reuse narrow application composition | Actual authorized PO-independent sales source binding/majority lookup/current history and no-repair diagnostics | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Integrate actual normal confirmation/cancellation into exact SO/SourceRow/Event and protected operations lookup/history, no hardcoded accepted/unresolved or fake preview data.
2. Keep historical accepted sourceStatus/revision distinct from current SO, complete frozen allocation/reservation IDs and terminal reservation history retained after cancellation; no duplicate replay event.
3. Independently reconcile full scoped H physical contributions, R active matching reservations, own full line allocation quantities, source/event/operation IDs/stamps/actor/time and current control/freshness, not visible pages/production helper as oracle.
4. Expose actual finite separately paginated timeline and correct current source/customer/inventory/location/eligible archive dependency readers; no unbounded embedded history or independent reservation CRUD.
5. Verify saved1250/default1500/destination removal/metadata changes and eligible terminal customer archive preserve recorded facts; positive H or active commitments still block relevant location archive.
6. Read/integrity errors fail visibly/DATA_INTEGRITY per owner; preserve evidence/gate affected admission, never repair balances/rows/history, manufacture known zero or a public no-effect oracle.
7. Current real count snapshots/receipt-into-reserved-stock/transfer/pick/ship/cleared location history require their actual producers; bind exact later assertion rather than fake physical movement or future source.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T006-AC-001 | Actual commitment/history source faithful | Complete full current SO/own allocation/reservation/events/result identities, safe snapshots/timeline and accepted-current separation | AS-003-C04 contribution; FR-SAL-004; BR-019 | [P06-S02-T006-VERIFY-001](#p06-s02-t006) |
| P06-S02-T006-AC-002 | Coherent conservation/current consumers | H unchanged by current actions, R complete active sum, own line quantities/source/event/evidence agree; errors no repair/zero fabrication | BR-001/024; V34-13 | [P06-S02-T006-VERIFY-002](#p06-s02-t006) |
| P06-S02-T006-AC-003 | Lookup/remaining ownership honest | Real source-bound current-authorized majority accepted/unresolved behavior without key/digest/private leak, no fake P07/count/report proof | NFR-003/014/017; D30 section 13 | [P06-S02-T006-VERIFY-003](#p06-s02-t006) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S07-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t019). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P06-S02-T007

**Qualify full candidate, last-unit, source, identity and rollback races — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S07-T020](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t020) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P06-S02-T008

**Wire actual full server confirmation review before dispatch**

- [x] P06-S02-T008 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p06-sales-reservations; isolated p06-sales-reservations/ERP worktree |
| Execution/evidence | Complete server plan/shortages, explicit immutable review, marker-backed posting, accepted-before-refresh and retired-view guards implemented. Workspace typecheck, production build and targeted lint PASS. Qualification/evidence remain P14-S07. |
| Blocking condition | No implementation blocker; qualification remains P14-S07 |
| Qualification owner | [P14-S07-T021](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t021) |

#### 1. Objective and scope

Replace S01's saved-source entry boundary with real complete server preview and reviewed confirmation, qualifying actual normal source/API/lookup/marker/outcome before enabling K submission.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Wire and qualify actual full server confirmation review before dispatch | Replace S01's saved-source entry boundary with real complete server preview and reviewed confirmation, qualifying actual normal source/API/lookup/marker/outcome before enabling K submission. | FR-SAL-002; BR-009/023; NFR-006/007/008/014; AS-003; AS-005-C02–C08 support; AS-017-C05/C07/C08; SG-04 |
| P07/global consumer boundary | T009 current cancellation uses same owner; T010 actual recovery permutations and T011 full current matrix. No current safety failure permits dispatch. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-002; BR-009/023; NFR-006/007/008/014; AS-003; AS-005-C02–C08 support; AS-017-C05/C07/C08; SG-04 | P06-GATE-004/005; D19 sections 5/6/11; D07/D13/D27/D28; D30 section 10/13/14; D31 section 16 | Replace S01's saved-source entry boundary with real complete server preview and reviewed confirmation, qualifying actual normal source/API/lookup/marker/outcome before enabling K submission. | P06-S02-T008-AC-001, P06-S02-T008-AC-002, P06-S02-T008-AC-003 | T009 current cancellation uses same owner; T010 actual recovery permutations and T011 full current matrix. No current safety failure permits dispatch. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S02-T003](#p06-s02-t003) | Entry | Deliver actual bounded coherent server preview from the full eligible one-warehouse candidate universe using canonical bin-code/ID greedy policy, returning a whole ready plan or honest shortages without holds/writes. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T004](#p06-s02-t004) | Entry | Confirm the whole real Draft or leave every line uncommitted, redoing full candidate policy under genuine controls and atomically writing own reservations/source/event/use/accepted evidence without physical stock change. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T006](#p06-s02-t006) | Entry | Expose actual committed/released source and current stock/finite event/history consumers, source-bound accepted lookup and independent coherent physical/commitment/source conservation. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T007](#p06-s02-t007) | Entry | Prove actual normal full-order reserve/release/candidate predicates, key/effect/event identity, transaction faults and commit uncertainty with independent real separate-session evidence. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| SG-04 / P06-GATE-005 real source consumer | Before enabling form dispatch | This task qualifies actual source/API/accepted lookup/replay/minimal marker/frozen body/epoch/error/outcome on normal sources | NOT RUN; NONE RECORDED | Develop/test through owned composition first, not unqualified public action or shared fixture | Enable only after all required current form safety assertions pass |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/sales/ confirmation-entry/review/typed real preview and confirm adapters plus existing route | PLANNED; extend actual S01 components | /app/sales-orders/:salesOrderId/confirm, actual saved source/preview/no client allocator | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Existing scoped operation/query/provider/marker/outcome owners | PLANNED/reuse qualified P04/P02 | Real source key/frozen plan/epoch/storage-before-Fetch/result/current refresh | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual normal API-backed confirmation browser/contract/recovery tests | PLANNED | Independent source/plan/revision/request/storage/result/reservation oracle | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Bind exact actual GET confirmation-preview and normal saved source at agreed route; remove current contract-only production gate only after real producer/safety qualifications pass, no fake data fallback.
2. Render complete saved customer/destination/warehouse/date/price/unit and server line requested/available/shortage or complete bin plan/revisions; missing saved address directs deliberate source edit.
3. Preview reserves nothing. Show no manual bin override/other warehouse/partial acceptance; shortages disable confirmation, stale/limit/error remain distinct and source/stock query failure not zero.
4. Freeze exact original reviewed source/bin/balance IDs/revisions/array order/body/key/current epoch in existing route-lived coordinator, not latest dirty form/refetch or regenerated preview on submission.
5. Persist validated exact minimal marker before Fetch, retry:false/networkMode:always/pre-dispatch connectivity and local duplicate target/action rejection, no persistence/resume/reconnect/serialization queue.
7. Show current line shortage/stale/revision/reference/limit errors with input/plan context and explicit new review, never auto-trim/substitute/rebase.
8. Record known acceptance before targeted scoped source/timeline/inventory/customer/blocker/settings and implemented consumer invalidation. Historical result never overwrites newer full source; refresh failure separate.
9. Keep safe Close view/Escape/back/edit and persistent accepted/unknown/result links; closing Fetch/view is not source cancellation or rollback. T010/T011 additional corpus cannot waive form safety.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T008-AC-001 | Real complete preview/review | Actual normal source/server policy/line/plan/shipping/error states and complete bounded review match owning DTO, no client allocation/partial/manual fallback | AS-003 current scope; AS-017-C05 | [P06-S02-T008-VERIFY-001](#p06-s02-t008) |
| P06-S02-T008-AC-002 | Real first K consumer qualified | Actual confirmation source/API/accepted lookup/replay/marker-before-send/outcome proven before enablement, original plan/epoch preserved | SG-04; AS-005-C02–C08 support | [P06-S02-T008-VERIFY-002](#p06-s02-t008) |
| P06-S02-T008-AC-003 | Dirty/result/unknown feedback truthful | No review rebase/auto-trim/optimistic reserve, accepted-refresh warning distinct, route/access lifetime cannot lose original intent or leak old callback | AS-017-C07/C08; AS-010-C05; BR-023 | [P06-S02-T008-VERIFY-003](#p06-s02-t008) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S07-T021](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t021). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P06-S02-T009

**Deliver actual Draft/Confirmed cancellation review and guarded P07 return interface**

- [x] P06-S02-T009 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p06-sales-reservations; isolated p06-sales-reservations/ERP worktree |
| Execution/evidence | Full Draft/Confirmed cancellation review submits exact empty acknowledgements; Picked original-bin return integration remains P07 with the same owner. Workspace typecheck, production build and targeted lint PASS. Qualification/evidence remain P14-S07. |
| Blocking condition | No implementation blocker; qualification remains P14-S07 |
| Qualification owner | [P14-S07-T022](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t022) |

#### 1. Objective and scope

Implement exact full cancellation page on actual current source/own commitments with real K recovery, preserving P07's mandatory original-bin return and same service ownership.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver actual Draft/Confirmed cancellation review and guarded P07 return interface | Implement exact full cancellation page on actual current source/own commitments with real K recovery, preserving P07's mandatory original-bin return and same service ownership. | FR-SAL-003; BR-012/023; NFR-006/007/008/014; AS-006-C01; AS-005 scoped; AS-017-C07/C08; P06-GATE-007 |
| P07/global consumer boundary | T010/T011 qualify current real cancel states/lifetimes. T013 hands actual same-owner picked-return integration/qualification to P07 before enabling its Mark picked workflow. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-003; BR-012/023; NFR-006/007/008/014; AS-006-C01; AS-005 scoped; AS-017-C07/C08; P06-GATE-007 | D19 section 8/11; D20 section 8; D28 section 11; D30 section 10/13; D31 section 10.4/16 | Implement exact full cancellation page on actual current source/own commitments with real K recovery, preserving P07's mandatory original-bin return and same service ownership. | P06-S02-T009-AC-001, P06-S02-T009-AC-002, P06-S02-T009-AC-003 | T010/T011 qualify current real cancel states/lifetimes. T013 hands actual same-owner picked-return integration/qualification to P07 before enabling its Mark picked workflow. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S02-T005](#p06-s02-t005) | Entry | End an eligible whole unshipped source through the same sales cancellation owner, releasing only its complete active commitments and retaining the exact Picked-return interface for gated P07 integration. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T006](#p06-s02-t006) | Entry | Expose actual committed/released source and current stock/finite event/history consumers, source-bound accepted lookup and independent coherent physical/commitment/source conservation. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T007](#p06-s02-t007) | Entry | Prove actual normal full-order reserve/release/candidate predicates, key/effect/event identity, transaction faults and commit uncertainty with independent real separate-session evidence. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T008](#p06-s02-t008) | Entry | Replace S01's saved-source entry boundary with real complete server preview and reviewed confirmation, qualifying actual normal source/API/lookup/marker/outcome before enabling K submission. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| SG-04 / P06-GATE-005 real source consumer | Before enabling form dispatch | This task qualifies actual source/API/accepted lookup/replay/minimal marker/frozen body/epoch/error/outcome on normal sources | NOT RUN; NONE RECORDED | Develop/test through owned composition first, not unqualified public action or shared fixture | Enable only after all required current form safety assertions pass |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/sales/ cancellation page/typed adapter/source/own plan/current result bindings | PLANNED; existing sales owner | /app/sales-orders/:salesOrderId/cancel with exact current full source/returnAcknowledgements=[] | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Existing operation/marker/provider/query/outcome/shared review components | PLANNED/reuse qualified owners | Same original source/body/key/epoch, marker-before-send/no queue/current safe result | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual normal current cancellation API/browser tests and separate Picked contract fixtures | PLANNED | Independent own/other-order/review/storage/result/no-physical oracle; future state proof labeled | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Wire exact cancellation page from current source; Draft explains planned work only, Confirmed reviews complete own committed bins/quantities and release, no mandatory reason added.
2. Submit original Expected+returnAcknowledgements=[] for Draft/Confirmed, no header attestation pretending Picked physical return or arbitrary partial own release.
3. Use real source/API/accepted lookup/replay/minimal marker/frozen body/epoch/outcome integration, qualify before enabling this action, no new cancellation coordinator.
4. Show preserved other orders and unchanged physical H/no movement after exact accepted own release, source and event result links and separate refresh warning.
5. Retain exact full-set original-bin Picked acknowledgement contract and safe state presentation/composition for P07; no dispatchable ordinary no-ack cancellation of a Picked source or false implemented physical proof.
6. Explain unfinished physical preparation must be restored to assigned bins before ordinary Confirmed cancellation/abandonment under D20; no new partial-pick state or simulated stock handling.
7. Stale/new terminal/error/unknown remains honest with current source inspection, explicit original-memory replay only, no new key/automatic release/refresh-triggered submit; close view not server cancel.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T009-AC-001 | Whole current review/release correct | Actual Draft or full own Confirmed review/body[]/source/result/other orders preserved, H unchanged/no movement or mandatory reason | AS-006-C01; FR-SAL-003 contribution | [P06-S02-T009-VERIFY-001](#p06-s02-t009) |
| P06-S02-T009-AC-002 | Real K cancellation safe | Actual source/API/lookup/replay/marker/storage/outcome/epoch qualify before dispatch, no queue/rebase/private body persistence or accepted-refresh false failure | SG-04; AS-005 current support; V34-19 | [P06-S02-T009-VERIFY-002](#p06-s02-t009) |
| P06-S02-T009-AC-003 | P07 return/state gate preserved | No Picked-as-Confirmed fallback/fake physical acknowledgement/new release service; exact original-bin full-set interface and first-pick integration owner | P06-GATE-007; D20 section 8 | [P06-S02-T009-VERIFY-003](#p06-s02-t009) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S07-T022](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t022). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P06-S02-T010

**Qualify actual confirmation/cancellation lookup, marker and recovery lifetimes — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S07-T023](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t023) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P06-S02-T011

**Qualify complete current sales/reservation/cancellation browser and AT states — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S07-T024](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t024) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P06-S02-T012

**Run affected full P06 integration and independent evidence checks — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S07-T025](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t025) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P06-S02-T013

**Validate frozen commitment and same-owner cancellation handoff to P07 — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S07-T026](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t026) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P06-S02-T014

**Reconcile both P06 sprints, current phase exits and downstream records — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S07-T027](../Phase_14_Verification_Testing_and_Reconciliation/P14-S07_P06_Qualification.md#p14-s07-t027) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.


## 8. Sprint implementation completion

All active implementation tasks must be DONE with their scoped consumers and buildability intact. Migrated routing entries are excluded. Pending P14 checks do not block this sprint. Briefly record source changes, real implementation blockers and the exact next action; regenerate progress.

## Legacy section anchors

<a id="p06-s02---bin-reservations-shortages-and-cancellation"></a>
<a id="1-sprint-objective-outcomes-and-scope"></a>
<a id="2-authority-and-exact-contract-reading"></a>
<a id="3-requirement-and-acceptance-contribution"></a>
<a id="31-exact-current-sourceactioneffect-boundaries"></a>
<a id="32-actual-identity-uncertainty-client-safety-and-proof-stages"></a>
<a id="33-independent-current-oracles-and-actual-routes"></a>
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

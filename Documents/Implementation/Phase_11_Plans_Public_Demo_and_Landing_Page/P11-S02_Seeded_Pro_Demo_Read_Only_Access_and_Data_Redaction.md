# P11-S02 - Seeded Pro demo, read-only access and data redaction

> Implementation status: DONE
> Work mode: IMPLEMENTATION; qualification belongs to P14-S12
> Updated: 2026-12-11 (Asia/Calcutta)

## 1. Sprint objective, outcomes and scope

Deliver the implementation outcomes in the active task index below. Inspect real prerequisite code and owning specifications before use. P00 establishes the requirements/contracts baseline; it does not claim application behavior. P12 addresses known implementation gaps; P13 prepares deployment tooling and drafts. Actual deployment/publication is separately authorized.

P00–P13 DONE means implementation complete and buildable. Test authoring/execution, evidence, browser/AT qualification and formal reconciliation are owned by [P14](../Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md). Continue dependency-ready development without requesting a qualification-mode decision.

## 2. Authority and exact contract reading

Read [AGENTS](../../../AGENTS.md), [protocol](../AGENT_PROTOCOL.md), [phase](00_Phase_Plan.md), [master](../00_Master_Implementation_Plan.md) and each task's exact contracts. Product behavior, storage/wire rules, transaction safety, accessibility implementation and runtime recovery remain required.

## 5. Task index and intended execution order

| Task | Implementation outcome | Status / kind | P14 qualification owner |
| --- | --- | --- | --- |
| [P11-S02-T001](#p11-s02-t001) | Compile the exact server-only sample manifest and identities | DONE | [P14-S12-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t016) |
| [P11-S02-T002](#p11-s02-t002) | Build the guarded operator target and mode entry | DONE | [P14-S12-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t017) |
| [P11-S02-T003](#p11-s02-t003) | Analyze complete known state and preserve resumable intent | DONE | [P14-S12-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t018) |
| [P11-S02-T004](#p11-s02-t004) | Integrate normal sample masters and the single opening action | DONE | [P14-S12-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t019) |
| [P11-S02-T005](#p11-s02-t005) | Integrate exact purchasing and partial-receipt adapters | DONE | [P14-S12-T020](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t020) |
| [P11-S02-T006](#p11-s02-t006) | Integrate exact sales, reservation and fulfillment adapters | DONE | [P14-S12-T021](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t021) |
| [P11-S02-T007](#p11-s02-t007) | Integrate exact transfer and unavailable-transit adapters | DONE | [P14-S12-T022](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t022) |
| [P11-S02-T008](#p11-s02-t008) | Integrate count, durable-zero and historical-price adapters | DONE | [P14-S12-T023](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t023) |
| [P11-S02-T009](#p11-s02-t009) | Deliver ordered apply and independent full read-only verification | DONE | [P14-S12-T024](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t024) |
| [P11-S02-T010](#p11-s02-t010) | Qualify rerun, interruption, preserved edits and seed contention | MIGRATED | [P14-S12-T025](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t025) |
| [P11-S02-T011](#p11-s02-t011) | Implement finite recursive public projections and search policy | DONE | [P14-S12-T026](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t026) |
| [P11-S02-T012](#p11-s02-t012) | Compose the fixed sample-only read router and direct denials | DONE | [P14-S12-T027](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t027) |
| [P11-S02-T013](#p11-s02-t013) | Build the real read-only demo shell and operational views | DONE | [P14-S12-T028](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t028) |
| [P11-S02-T014](#p11-s02-t014) | Qualify private-demo-private state and unknown-operation lifetimes | MIGRATED | [P14-S12-T029](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t029) |
| [P11-S02-T015](#p11-s02-t015) | Qualify live isolation, bundle privacy and bounded public reads | MIGRATED | [P14-S12-T030](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t030) |
| [P11-S02-T016](#p11-s02-t016) | Qualify real demo browsing across current UI and AT layers | MIGRATED | [P14-S12-T031](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t031) |
| [P11-S02-T017](#p11-s02-t017) | Earn publication readiness and define the real capture handoff | MIGRATED | [P14-S12-T032](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t032) |
| [P11-S02-T018](#p11-s02-t018) | Reconcile full demo acceptance and the receiving handoff | MIGRATED | [P14-S12-T033](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t033) |

## 6. Atomic tasks

### P11-S02-T001

**Compile the exact server-only sample manifest and identities**

- [x] P11-S02-T001 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p11-plans-demo-landing; attached isolated worktree |
| Execution/evidence | Complete server-only v1 manifest compiles 108 ordered steps and 34 original frozen operations with deterministic server identities, original CAS inputs and retained snapshot proofs. Canonical services now accept branded ownerless seed execution and scoped ID/provenance allocation; ordinary private controls remain intact. Typecheck passed; runtime qualification remains P14-S12. |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S12-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t016) |

#### 1. Objective and scope

Produce the complete immutable v1 definitions and trusted ID/command factory consumed by T002–T010. Copy the exact owning manifest, operation registry and original input revisions into server-only definitions; do not invent a smaller sample or reconstruct past intent from current data.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Produce the complete immutable v1 definitions and trusted ID/command factory consumed by T002–T010. Copy the exact owning manifest, operation registry and original input revisions into server-only definitions; do not invent a smaller sample or reconstruct past intent from current data. | FR-SED-001/002; BR-023/BR-025; AS-016-C01/C03; V32-06/V32-07 |
| Explicit remaining boundary | T002/T003 and T004–T009 consume this full frozen server manifest. Pure factory tests do not prove domain posting, current safe publication or accepted replay. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SED-001/002; BR-023/BR-025; AS-016-C01/C03; V32-06/V32-07 | D32 §§4–12; D29 provenance/indexes; D30 request/identity contracts; D31 §5; D04 scripts/contracts boundaries | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T001-AC-001–P11-S02-T001-AC-004 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T001-AC-001–P11-S02-T001-AC-004 | T002/T003 and T004–T009 consume this full frozen server manifest. Pure factory tests do not prove domain posting, current safe publication or accepted replay. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| T002/T003 and T004–T009 consume this full frozen server manifest. Pure factory tests do not prove domain posting, current safe publication or accepted replay. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/scripts/seedData/manifest.ts; identity.ts; descriptors.ts (proposed server-only files) | Planned; no seedData entry observed | Pure full D32 master/non-keyed/action descriptors and deterministic IDs, fixed original registry, typed contribution mapping | Target analyzer and normal domain adapter consumers |
| backend/src/modules/ owning trusted ID/provenance ports; packages/contracts/ existing public input types | Models/contracts exist; complete normal service ports require earlier producers | Use narrow server-trusted identity factory and exact shared shapes, never accept seed identity through public mutation input | Normal master/source/stock services |
| backend/tests/unit/seed.manifest.test.ts; seed.identity.test.ts | Planned | Independent literal descriptor/byte/hash/identity/registry/expected revision assertions | T003/T009/T010; no server registry in frontend |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual P10-S02 and all consumed normal domain/transaction services, source contracts and server-only module layout; preserve concurrent work.
2. Compile all D32 §§5–12 entities, stable embedded IDs, original non-keyed CAS inputs and all 34 keyed action descriptors in S00–S12 order; do not print raw keys/payloads/digests into routine evidence.
3. Implement D32's exact JSON-array SHA-256 first-24-hex recipe with validated lower-case target root and kind/entity key. Exclude version/mutable names; preserve root as configured rather than derived. Map request-local new-row RowKeys to trusted deterministic IDs; never persist RowKeys as source/allocation/contribution identity or add public client-ID permissions.
4. Validate full registry, unique IDs/seed keys/source/effect mappings, stable ordered allocations/placements and original reviewed master/source/balance revisions before any apply.
5. Retain fixed planned Day strings and exact INR minor amounts; execution stamps remain actual runtime. Expose only public DTO/schema code through contracts, never Node crypto/manifest/key registry/test clocks.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S02-T001-AC-001 | Same explicit target v1 definitions compiled repeatedly or after permitted current master edits | Identical original descriptors/IDs/keys/array order and V1 canonical intent; no current queries rebuilding old revisions/prices or version-derived identity | V32-06/V32-07; D32 §4 | P11-S02-T001-VERIFY-001 |
| P11-S02-T001-AC-002 | Different/null-provenance or manifest-internal ID/code/tuple/source collision | Preflight identifies conflict; no salting, adoption, overwrite, alternate identity or version bump | V32-01/V32-06; D29/D32 §4 | P11-S02-T001-VERIFY-002 |
| P11-S02-T001-AC-003 | Master/source/embedded and operation/effect mapping inspected | Complete exact D32 recipes, all 34 fixed keys and original action/source/input/revisions; actual HumanRefs derive from source ObjectIds, not PO01/SO01 aliases | V32-06/V32-07; D32 §§4/12 | P11-S02-T001-VERIFY-003 |
| P11-S02-T001-AC-004 | Planned dates/currency and compilation graph inspected | Fixed December 2026 Days, whole units and exact INR minor units; actual accepted/capture times not backdated. No manifest/registry/Node/test-clock code enters client/contracts/public assets | D32 §§4.3/15; AS-018-C01 | P11-S02-T001-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S12-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t016). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P11-S02-T002

**Build the guarded operator target and mode entry**

- [x] P11-S02-T002 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Execution/evidence | Guarded seedDemo plan/apply/verify CLI with exact dataset/version/fingerprint flags, protected target/URI inputs, local/test and hosted SRV/TLS/topology guards, unpublished maintenance apply, documented exit codes and tracked resource draining. No command/data operation executed. Typecheck/build and targeted lint observed; formal qualification is deferred. |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S12-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t017) |

#### 1. Objective and scope

Deliver the strict seedDemo operator front door and target-admission interface. Read-only target planning/verification never repairs anything. T009 later wires the complete executor/verifier; apply fails closed before any write until its required complete implementation and recognized plan are present.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Deliver the strict seedDemo operator front door and target-admission interface. Read-only target planning/verification never repairs anything. T009 later wires the complete executor/verifier; apply fails closed before any write until its required complete implementation and recognized plan are present. | FR-SED-001/002; AS-016-C04/C05; V32-01; V35-07 |
| Explicit remaining boundary | T003 analyzes admissible targets; T009 supplies actual ordered apply/full verify. No public binding or script invocation is created by authoring. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SED-001/002; AS-016-C04/C05; V32-01; V35-07 | D32 §3; D35 §10 target descriptor/modes/publication; D12 private provisioning; D31 trusted operator boundary | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T002-AC-001–P11-S02-T002-AC-005 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T002-AC-001–P11-S02-T002-AC-005 | T003 analyzes admissible targets; T009 supplies actual ordered apply/full verify. No public binding or script invocation is created by authoring. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T001 | entry | Compile the exact server-only sample manifest and identities | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| T003 analyzes admissible targets; T009 supplies actual ordered apply/full verify. No public binding or script invocation is created by authoring. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/scripts/seedDemo.ts; backend/src/scripts/seedData/target.ts (planned); existing scripts target/config helpers | Planned seed entry; existing owner/database scripts and infrastructure/database/target.ts require reuse inspection | Mandatory exact modes/flags, independent descriptor proof and safe exit categories | Operator plan/apply/verify |
| backend/src/config/env.ts (existing); backend/src/scripts/seedData/target.ts (planned) | Existing config/target infrastructure plus planned sample inspector | Explicit absent-or-matching active demo Pro root/private separation/publication-disabled validation and schema/index/topology checks | T003 analyzer and T009 executor |
| backend/tests/integration/seed.target.test.ts; CLI tests | Planned | Actual owned target mismatch/read-only/collision/missing-capability/no-startup side-effect checks | No private/deployed target fallback |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual script argument parser/config/target helper and D35 exact invocation interface; do not select a new config convention or package manager.
2. Require --mode plan|apply|verify, --dataset stockroom-office-demo, --version 1 and --expect-target from the separately reviewed protected target descriptor. Compare actual topology/TLS/replica set/DB and owner/private/demo bindings.
3. Admit only explicitly authorized absent root or exact matching seed-owned active demo/Pro/simulated/INR/Asia/Kolkata root; reject private/disabled/ambiguous/provenance/version/currency/plan/schema/index/collision faults before writes.
4. Use trusted ownerless seed actor and explicit target; never call login/provisionOwner, seed users/sessions, select first workspace or infer private defaults from sample cities.
5. Keep STOCKROOM_DEMO_ENABLED=false during setup/verify; active domain root is not publication. Plan/verify perform read-only inspection, not index/setup/control/session/provenance repair.
6. Return safe mode/fingerprint/category/count summaries and exact exit 0/2/3/1 meanings. Require the complete T003/T009 implementation before apply can admit any new action; imports/install/startup/health/GET never seed.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S02-T002-AC-001 | Wrong/missing mode/dataset/version/independent target descriptor/fingerprint/topology/TLS/DB/binding | Safe exit 2 target/config failure before writes; self-hashed current config or DB-name substring is insufficient proof | V32-01; V35-07; AS-016-C05 | P11-S02-T002-VERIFY-001 |
| P11-S02-T002-AC-002 | Existing private/disabled/non-Pro/wrong currency/timezone/provenance/version root or canonical collision | Preserve actual state and fail before new dependent writes; no auto-upgrade/reactivate/adopt/reprice or fallback workspace | V32-01; D32 §3 | P11-S02-T002-VERIFY-002 |
| P11-S02-T002-AC-003 | Plan/verify mode, module import/install/build/startup/health/public GET or incomplete apply implementation | No business/index/control/credential/auth-session write or implicit provision/seed/reset; missing apply capability fails closed, not partial success | AS-016-C05; V32-01/V32-03 | P11-S02-T002-VERIFY-003 |
| P11-S02-T002-AC-004 | Authorized absent sample root versus matching active root while publication disabled | Trusted explicit target and seed actor userId=null admitted only to declared normal services; no sample owner/session/login or private mutation | AS-016-C04/C05; D31 §6 | P11-S02-T002-VERIFY-004 |
| P11-S02-T002-AC-005 | Requested mode succeeds, drift found or execution fails | Exit 0 only requested assertions met; 3 drift/conflict; 1 other execution failure; sanitized fingerprint/category output, no URI/password/key/payload/session dump | D35 §10; AS-018-C05 | P11-S02-T002-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S12-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t017). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P11-S02-T003

**Analyze complete known state and preserve resumable intent**

- [x] P11-S02-T003 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Execution/evidence | Coherent bounded prefix/full-state analyzer checks deterministic provenance, codes/IDs, original accepted digests/results, immutable source/effect linkage, balance history and owning reservations. Drift, missing predecessors and unproven metadata stop dependent writes; original frozen keys remain unchanged. Typecheck/build and targeted lint observed; formal qualification is deferred. |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S12-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t018) |

#### 1. Objective and scope

Implement the read-only whole-known-state analyzer before any new seed step. Recognize exact completed state or unchanged prefix, distinguish preserved legitimate drift from integrity failure and uncertain or unprovable history, and produce only the original next descriptors. This is the safety producer for T009, not a baseline-restoring upsert loop.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Implement the read-only whole-known-state analyzer before any new seed step. Recognize exact completed state or unchanged prefix, distinguish preserved legitimate drift from integrity failure and uncertain or unprovable history, and produce only the original next descriptors. This is the safety producer for T009, not a baseline-restoring upsert loop. | FR-SED-002; AS-016-C03/C04/C05; V32-03/V32-04/V32-05/V32-07 |
| Explicit remaining boundary | T009 may write only after this analyzer approves its exact current target/prefix. T010 earns comprehensive interruption/drift/concurrency proof. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SED-002; AS-016-C03/C04/C05; V32-03/V32-04/V32-05/V32-07 | D32 §14; D29 immutable provenance/source/effect constraints; D31 §§5–7/15–16 | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T003-AC-001–P11-S02-T003-AC-005 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T003-AC-001–P11-S02-T003-AC-005 | T009 may write only after this analyzer approves its exact current target/prefix. T010 earns comprehensive interruption/drift/concurrency proof. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T001 | entry | Compile the exact server-only sample manifest and identities | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T002 | entry | Build the guarded operator target and mode entry | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| T009 may write only after this analyzer approves its exact current target/prefix. T010 earns comprehensive interruption/drift/concurrency proof. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/scripts/seedData/analyze.ts; prefix.ts; preservation.ts (proposed files) | Planned; frozen manifest producer T001 | Coherent scoped inspection/classification and exact next-step plan, no mutations | Plan/apply/verify modes |
| backend/src/modules/inventory/ accepted lookup; owning source public read ports | Earlier normal producers required; inspect actual complete interfaces | Current-authorized exact accepted identity/source/result/effect validation without raw private dumps | Frozen original-key reconciliation |
| backend/tests/integration/seed.analysis.test.ts; unit prefix-vector tests | Planned | Independent prefix/drift/hole/collision/non-keyed overwritten-history cases | T009/T010 actual resume consumers |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Read the whole known seed-owned manifest/target state at a coherent bounded observation, plus private preservation assertions; do not infer prefix from row count/latest timestamp/final marker.
2. Validate exact immutable source/effect/accepted registry correspondence and creation provenance before selecting any missing step.
3. Classify absent root, exact unchanged prefix, complete exact v1, legitimate completed drift, incomplete edited dependency, collision, hole/integrity failure and uncertain store/outcome distinctly.
4. Reproduce original full descriptors/keys/CAS/revisions/array order from T001; accepted exact matching history reconciles before current new-action gates. Absence of accepted evidence is not proof of original failure.
5. For non-keyed steps use deterministic seed identity and surviving exact source/revision/projection facts. An overwritten final price/review postcondition can be historically unprovable; preserve value and uncertainty rather than replay/rebase/certify completion.
6. Return a read-only safe plan/classification and original next action only if recognized dependencies remain unchanged. Never reset counters/firstUse/snapshots, detach seed tags, repair effects or restore catalog/plan/private credentials.
7. Assert analyzer no-effect and independent classification with both valid normal histories and clearly labeled impossible/hole fixtures; T010 adds complete runtime interruption coverage.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S02-T003-AC-001 | Complete exact quiescent v1 inspected or rerun planned | No missing work and no business/control/timestamp/seed/provenance writes to certify; report exact only after all required literal/source checks | V32-03; D32 §14 | P11-S02-T003-VERIFY-001 |
| P11-S02-T003-AC-002 | Exact recognized incomplete prefix versus later hole or mismatched accepted/source/effect | Only original missing next steps eligible; hole/mismatch stops new dependent writes and reports integrity; no effect-by-effect repair | V32-04/V32-07; D32 §14 | P11-S02-T003-VERIFY-002 |
| P11-S02-T003-AC-003 | Permitted later private/sample edits, archives or additional valid operations | Preserve credentials/plan/currency/user edits and history; classify baseline drift separately from invariant failure; incomplete edited dependencies block resume | V32-05; AS-016-C03/C04 | P11-S02-T003-VERIFY-003 |
| P11-S02-T003-AC-004 | Only evidence of final non-keyed price save was overwritten | Historical completion remains unproven; preserve current price, no forced 2000/rebase/new marker or exact-baseline completion claim | V32-05; D32 §14.1 | P11-S02-T003-VERIFY-004 |
| P11-S02-T003-AC-005 | Store outage, missing accepted lookup or delayed original commit | Unknown remains unresolved; only authorized original frozen reconciliation/replay allowed, never replacement key or absence/time-based rollback claim | V32-07; D31 §§15–16 | P11-S02-T003-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S12-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t018). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P11-S02-T004

**Integrate normal sample masters and the single opening action**

- [x] P11-S02-T004 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Execution/evidence | Ownerless root, exact synthetic masters/addresses, unused archives and 19-line opening execute through branded canonical services and real controls with deterministic IDs/provenance; no fake owner/session or direct balance patching. Typecheck/build and targeted lint observed; formal qualification is deferred. |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S12-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t019) |

#### 1. Objective and scope

Provide complete trusted normal-service adapters for sample root/masters/unused archives and the one 19-line opening. T009 is the actual ordered production consumer; adapter tests use isolated prefixes/normal services and never run later workflow families out of D32 stage order.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Provide complete trusted normal-service adapters for sample root/masters/unused archives and the one 19-line opening. T009 is the actual ordered production consumer; adapter tests use isolated prefixes/normal services and never run later workflow families out of D32 stage order. | FR-SED-001; FR-INV-004; AS-016-C01/C04; V32-02/V32-06/V32-08 |
| Explicit remaining boundary | T009 consumes these adapters only in S01/S02; full seed baseline/rerun/public readiness remain separate earned outcomes. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SED-001; FR-INV-004; AS-016-C01/C04; V32-02/V32-06/V32-08 | D32 §§5–6/11 S01–S02; D14–17; D29–31; D31 §13 | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T004-AC-001–P11-S02-T004-AC-004 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T004-AC-001–P11-S02-T004-AC-004 | T009 consumes these adapters only in S01/S02; full seed baseline/rerun/public readiness remain separate earned outcomes. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T001 | entry | Compile the exact server-only sample manifest and identities | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T002 | entry | Build the guarded operator target and mode entry | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T003 | entry | Analyze complete known state and preserve resumable intent | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| T009 consumes these adapters only in S01/S02; full seed baseline/rerun/public readiness remain separate earned outcomes. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/scripts/seedData/masters.ts; opening.ts (proposed normal-service adapters) | Planned server-only definitions; no seed writer observed | Call normal workspace/catalog/contact/location/archive/opening services with original IDs/revisions | T009 S01/S02 |
| Public entry files in backend/src/modules/workspaces/, products/, suppliers/, customers/, warehouses/ and inventory/ (reuse actual owning filenames) | Models/access source exist; actual operational producers required | Trusted seed provenance/ID injection with genuine controls and no raw balances/movements | Normal private behavior preserved |
| backend/tests/integration/seed.masters-opening.test.ts | Planned | Exact masters/archives/19 opening contributions/unit locks/currency lock/private separation | Isolated owned replica |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Verify normal create/archive/opening services and genuine operator workspace/master controls before adapters can write; keep owner provisioning separate.
2. Map exact D32 workspace/settings/currency/timezone, 12 products, 3 suppliers/4 customers, 2 warehouses/7 bins and synthetic books to ordinary validated operations.
3. Archive only unused Z-99/P12/S03/C04 through normal checked archive; repeated bin codes retain distinct parents and existing identities.
4. Post OP01 once with all 19 positive lines in fixed order, P02–P10 reviewed product revision 1 and selected location revision 1; group repeated product use within the command.
5. Require opening virgin/no-use predicates, positive real balances, immutable contributions/accepted operation and original currencyLock atomically; no P01/P11/P12 or zero opening rows.
6. Preserve sample ownerlessness and private data. Test exact source/effect/lock/use facts and original opening replay after later valid use without rerunning new-opening gates.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S02-T004-AC-001 | Masters/unused archives built through normal services | Exact D32 fields/IDs/status/revisions/parent-scoped bins and synthetic contact books; no user/session or copied private values | AS-016-C01/C04; D32 §5 | P11-S02-T004-VERIFY-001 |
| P11-S02-T004-AC-002 | Opening accepted once from declared virgin state | 19 real positive balances/movements and immutable accepted OP01; correct sourceLine/contribution identity, whole units, original currency lock, grouped unitLocked changes | FR-INV-004; V32-02/V32-08; D31 §13 | P11-S02-T004-VERIFY-002 |
| P11-S02-T004-AC-003 | Opening repeated with original accepted identity after later stock use | Existing accepted result and no new balance/movement/control/currency effect; no new key/virgin-check stock rebuild | V32-03/V32-07; D31 §13 | P11-S02-T004-VERIFY-003 |
| P11-S02-T004-AC-004 | Bad archive dependency/parent/revision or failure during opening | Normal validation/stock/use guards apply, definite failed action no partial effect; prior committed master prefix remains | V32-01/V32-11; D31 | P11-S02-T004-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S12-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t019). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P11-S02-T005

**Integrate exact purchasing and partial-receipt adapters**

- [x] P11-S02-T005 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Execution/evidence | All seven PO definitions, original commercial snapshots, four receipts/five placements and issue/cancel/partial-receipt/closure actions are compiled in D32 order and dispatched through existing purchasing/posting owners. Typecheck/build and targeted lint observed; formal qualification is deferred. |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S12-T020](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t020) |

#### 1. Objective and scope

Implement the seven PO/four receipt scenario adapters using normal purchasing services. T009 interleaves SO01/count work and CT06 review at their exact stages; this task must not bulk-run all purchasing before sales/counts or bypass frozen receipt placements.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Implement the seven PO/four receipt scenario adapters using normal purchasing services. T009 interleaves SO01/count work and CT06 review at their exact stages; this task must not bulk-run all purchasing before sales/counts or bypass frozen receipt placements. | FR-SED-001; AS-016-C01/C02; V32-02/V32-08 |
| Explicit remaining boundary | T009 owns exact cross-family ordering. Normal P05 purchasing services retain operation semantics and immediate independent verification. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SED-001; AS-016-C01/C02; V32-02/V32-08 | D32 §§7/11 S03/S05–S07; D18; D29/D30 §9; D31 §9 | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T005-AC-001–P11-S02-T005-AC-004 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T005-AC-001–P11-S02-T005-AC-004 | T009 owns exact cross-family ordering. Normal P05 purchasing services retain operation semantics and immediate independent verification. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T001 | entry | Compile the exact server-only sample manifest and identities | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T003 | entry | Analyze complete known state and preserve resumable intent | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T004 | entry | Integrate normal sample masters and the single opening action | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| T009 owns exact cross-family ordering. Normal P05 purchasing services retain operation semantics and immediate independent verification. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/scripts/seedData/purchasing.ts (proposed normal-service adapters) | Planned | Exact Draft/issue/receipt/close/cancel descriptors and source/result mappings | T009 staged S03/S05–S07 |
| backend/src/modules/purchasing/ public services; inventory shared ports | Earlier P05 full producer required | Same-session bounded ordinary workflows, snapshots/progress/currency/effects | Canonical PO/receipt state |
| backend/tests/integration/seed.purchasing.test.ts | Planned | Independent full literal PO/receipt/progress/placement source oracle | Owned normal domain fixture |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Verify actual normal PO draft/issue/partial receipt/close/cancel and checked money/snapshot behavior.
2. Map exact seven PO headers/lines/dates/addresses/costs and original revisions; maintain actual generated references and deterministic receipt/line/placement IDs.
3. Preserve PO01 ordered 100 / received 60 / closed 40 with one receipt split 40/20 in original bin order and exact closure reason; closure has no physical movement.
4. Map PO02 received 5 / open 15 only after T009 invokes CT06 capture/save/review while H 40 / revision 2; receipt then makes H 45 / revision 3 without editing CT06.
5. Map PO03 issued, PO04 Draft, PO05 issued-then-cancelled, PO06 receipts 3+5 under distinct original keys, PO07 Draft cancellation with null issue stamp.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S02-T005-AC-001 | Full seven PO/four receipt definitions executed at declared stages | Exact D32 lifecycle/source revisions/quantities/money/header snapshots and generated references; received/closed history never rewritten | AS-016-C02; V32-02 | P11-S02-T005-VERIFY-001 |
| P11-S02-T005-AC-002 | PO01 receipt 60 split 40/20 then close 40 | Two receipt movements plus retained ordered/received/closed quantities; closure no physical effect and no fake ordered 60 rewrite | D32 §7; D18 | P11-S02-T005-VERIFY-002 |
| P11-S02-T005-AC-003 | CT06 reviewed before PO02 received 5 | Receipt changes P02 H 40→45 / revision 2→3; CT06 retains old Reviewed capture39 and becomes stale with no automatic recount/post | D32 §§7/10–11; V32-08 | P11-S02-T005-VERIFY-003 |
| P11-S02-T005-AC-004 | PO06 two distinct receipts, issued-only/Draft/cancelled branches | Four receipts/five positive receipt contributions total; only PO02 P02/SRT 15 and PO03 P04/AMD 12 incoming; other histories zero expected supply | V32-02/V32-10 | P11-S02-T005-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S12-T020](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t020). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P11-S02-T006

**Integrate exact sales, reservation and fulfillment adapters**

- [x] P11-S02-T006 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Execution/evidence | All eight SO definitions, seven reservations, 22 events and two shipments reuse normal Draft/allocation/pick/cancel/ship services with fixed original selections, acknowledgements, snapshots and effect identities. Typecheck/build and targeted lint observed; formal qualification is deferred. |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S12-T021](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t021) |

#### 1. Objective and scope

Implement eight SO paths with exact normal greedy reservations, pick acknowledgements, full shipments and cancellation returns. Preserve saved Draft shortage/shipping examples without deliberately posting invalid confirmations or fabricating failure records.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Implement eight SO paths with exact normal greedy reservations, pick acknowledgements, full shipments and cancellation returns. Preserve saved Draft shortage/shipping examples without deliberately posting invalid confirmations or fabricating failure records. | FR-SED-001; AS-016-C01/C02; V32-02/V32-08 |
| Explicit remaining boundary | T009 interleaves SO01 then CT01 and later S08. Partial sales shipments/split fulfillment/returns remain excluded. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SED-001; AS-016-C01/C02; V32-02/V32-08 | D32 §§8/11 S04/S08; D19/D20; D29/D30 §10; D31 §10 | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T006-AC-001–P11-S02-T006-AC-004 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T006-AC-001–P11-S02-T006-AC-004 | T009 interleaves SO01 then CT01 and later S08. Partial sales shipments/split fulfillment/returns remain excluded. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T001 | entry | Compile the exact server-only sample manifest and identities | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T003 | entry | Analyze complete known state and preserve resumable intent | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T004 | entry | Integrate normal sample masters and the single opening action | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T005 | entry | Integrate exact purchasing and partial-receipt adapters | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| T009 interleaves SO01 then CT01 and later S08. Partial sales shipments/split fulfillment/returns remain excluded. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/scripts/seedData/sales.ts (proposed normal-service adapters) | Planned | Frozen original source/bin/balance revisions, allocations/acknowledgements, snapshots and shipment IDs | T009 S04/S08 |
| backend/src/modules/sales/ public services; inventory reservation/stock ports | Actual P06/P07 normal producers required | Whole-order confirmation, pick/full ship and unpicked/picked cancellation under shared controls | Canonical seven reservations/two shipments/22 events |
| backend/tests/integration/seed.sales-fulfillment.test.ts | Planned | Independent exact allocations/stock/reservation/event/snapshot oracles | Owned normal domain target |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Verify full normal Draft/confirm/pick/ship/cancel service APIs and accepted evidence; never use a sample owner login or raw reservation insert.
2. Map SO01 shipment before CT01 and later S08 SO02–SO08 exactly, retaining original customer address selection/planned dates/initial prices and reviewed revisions.
3. Use complete greedy bin code/ID ordered allocation plans and original balance/bin versions from D32 §12; persist actual allocation IDs for picks/returns/shipments.
4. Leave SO04 Draft shortage 3 and SO08 null shipping Draft with no accepted confirmation attempt or partial hold. Keep SO02 Confirmed and SO03 Picked.
5. Cancel SO05 with empty return acknowledgements and SO06 after exact full return to original allocation bin; no physical pick/release/positive-return pseudo movements.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S02-T006-AC-001 | SO01/SO07 confirm/pick/full ship and other exact SO paths | Eight SO final revisions/states; seven reservations active 3 / consumed 2 / released 2, two shipments and 22 events with exact source/quantity identity | AS-016-C02; V32-02/V32-08 | P11-S02-T006-VERIFY-001 |
| P11-S02-T006-AC-002 | SO04 shortage and SO08 no shipping saved Drafts | No allocations/reservations/invalid accepted command/failure row; real read preview reflects shortage/setup; no locally simulated acceptance | D32 §8; D19 | P11-S02-T006-VERIFY-002 |
| P11-S02-T006-AC-003 | SO05 unpicked and SO06 picked cancellation | Exact release/return acknowledgements and source history, H unchanged by return/release/pick, no pseudo physical movements | D32 §8; D20 | P11-S02-T006-VERIFY-003 |
| P11-S02-T006-AC-004 | SO01 price snapshot versus final P01 catalog edit | Historical 1800 price retained with exact totals/INR; no future default lookup or snapshot rewrite | D32 §§8/11; AS-016-C02 | P11-S02-T006-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S12-T021](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t021). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P11-S02-T007

**Integrate exact transfer and unavailable-transit adapters**

- [x] P11-S02-T007 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Execution/evidence | Four transfer definitions and exact dispatch/receive/cancel descriptors reuse canonical services; in-transit supply stays separate from destination availability and history remains immutable. Typecheck/build and targeted lint observed; formal qualification is deferred. |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S12-T022](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t022) |

#### 1. Objective and scope

Provide normal Pro transfer descriptors for all four sample states with real dispatch/full receipt and source/placement identity. Keep unresolved TR02 transit unavailable at both warehouses and retain TR03 Draft; the sample intentionally blocks downgrade.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Provide normal Pro transfer descriptors for all four sample states with real dispatch/full receipt and source/placement identity. Keep unresolved TR02 transit unavailable at both warehouses and retain TR03 Draft; the sample intentionally blocks downgrade. | FR-SED-001; AS-016-C02; V32-02/V32-08 |
| Explicit remaining boundary | T009 consumes S09 callbacks; full inter-warehouse semantics remain owned by P08 and must already be independently verified. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SED-001; AS-016-C02; V32-02/V32-08 | D32 §§9/11 S09; D21; D29/D30 §11; D31 §11 | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T007-AC-001–P11-S02-T007-AC-004 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T007-AC-001–P11-S02-T007-AC-004 | T009 consumes S09 callbacks; full inter-warehouse semantics remain owned by P08 and must already be independently verified. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T001 | entry | Compile the exact server-only sample manifest and identities | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T003 | entry | Analyze complete known state and preserve resumable intent | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T004 | entry | Integrate normal sample masters and the single opening action | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T006 | entry | Integrate exact sales, reservation and fulfillment adapters | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| T009 consumes S09 callbacks; full inter-warehouse semantics remain owned by P08 and must already be independently verified. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/scripts/seedData/transfers.ts (proposed normal-service adapters) | Planned | Original manual source allocations, full receipt placement and Draft cancel descriptors | T009 S09 |
| backend/src/modules/transfers/ public coordinators; inventory ports | Earlier full P08 producer required | Current Pro/masters/source/available-stock controls and immutable transfer legs | Normal dispatch/receive/cancel source |
| backend/tests/integration/seed.transfers.test.ts | Planned | Independent exact source/destination/transit/conservation oracles | Owned normal service fixtures |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Verify normal P08 Pro/current master/control/full dispatch/receipt APIs; retain original frozen revisions/keys and deterministic source/allocation/placement mappings.
2. Map TR01 P03 eight from SRT A-02 to AMD A-02 through real dispatch then full receipt, distinct from SO02 reservation in SRT A-01.
3. Map TR02 P06 five SRT A-01 dispatched to AMD with no premature destination placement/availability; TR03 P08 three AMD B-01 remains Draft; TR04 P10 two cancels Draft.
4. Preserve distinct active warehouses and normal archive dependencies. Two active plus two unfinished transfers are intentional, never clear/archive/fake receive for a downgrade showcase.
5. Assert exact three physical transfer movements, separate affected/counterpart warehouse filtering, no receipt/shipment pseudo records and no R change from Draft/dispatch beyond normal available guards.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S02-T007-AC-001 | TR01 full dispatch and receipt | Two genuine immutable opposite legs conserve eight P03 units, source/destination identity and current source revision exact; no double receipt or sales reservation consumption | D32 §9; V32-08 | P11-S02-T007-VERIFY-001 |
| P11-S02-T007-AC-002 | TR02 dispatched but unreceived | P06 source reduces five; one unresolved transit 5 counted once; AMD physical 10 unaffected and transit unavailable at both locations | D32 §9; V32-02/V32-10 | P11-S02-T007-VERIFY-002 |
| P11-S02-T007-AC-003 | TR03 saved Draft and TR04 cancelled Draft | No physical movement/reservation/transit/receipt record; exact state/revisions/unused placements | D32 §9; AS-016-C02 | P11-S02-T007-VERIFY-003 |
| P11-S02-T007-AC-004 | Sample has two active warehouses and TR02/TR03 unfinished | Preserve valid combined downgrade blockers and domain archive guards; no source rewrite or illegal archive to make sample eligible | D24/D32 §9; V32-08 | P11-S02-T007-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S12-T022](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t022). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P11-S02-T008

**Integrate count, durable-zero and historical-price adapters**

- [x] P11-S02-T008 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Execution/evidence | Eight counts, original capture/review revisions, reservation-floor/stale examples, durable zero capture/post and the final original-revision P01 price save reuse canonical services without balance/history repair. Typecheck/build and targeted lint observed; formal qualification is deferred. |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S12-T023](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t023) |

#### 1. Objective and scope

Provide exact normal count create/entry/review/post/cancel and final P01 price-edit adapters. T009 calls them at S04, S05 and S10–S11, never reorders all counts to the end. Preserve stale/floor-blocked Reviewed work and distinguish real durable zero from absent derived zero.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Provide exact normal count create/entry/review/post/cancel and final P01 price-edit adapters. T009 calls them at S04, S05 and S10–S11, never reorders all counts to the end. Preserve stale/floor-blocked Reviewed work and distinguish real durable zero from absent derived zero. | FR-SED-001/002; AS-016-C01/C02; V32-02/V32-08 |
| Explicit remaining boundary | T009 composes all count stages in exact D32 order; T003/T010 preserve historically unprovable overwritten final metadata edits. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SED-001/002; AS-016-C01/C02; V32-02/V32-08 | D32 §§10–11; D22/D14; D29/D30 §§8/11; D31 §§12/14 | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T008-AC-001–P11-S02-T008-AC-005 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T008-AC-001–P11-S02-T008-AC-005 | T009 composes all count stages in exact D32 order; T003/T010 preserve historically unprovable overwritten final metadata edits. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T001 | entry | Compile the exact server-only sample manifest and identities | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T003 | entry | Analyze complete known state and preserve resumable intent | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T004 | entry | Integrate normal sample masters and the single opening action | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T005 | entry | Integrate exact purchasing and partial-receipt adapters | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T006 | entry | Integrate exact sales, reservation and fulfillment adapters | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T007 | entry | Integrate exact transfer and unavailable-transit adapters | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| T009 composes all count stages in exact D32 order; T003/T010 preserve historically unprovable overwritten final metadata edits. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/scripts/seedData/counts.ts; finalCatalogEdit.ts (proposed files) | Planned | Eight exact count snapshots/entries/reasons/review/source generations, OP08/OP33/OP34 and original final price CAS | T009 cross-stage sequence |
| Public entries in backend/src/modules/counts/ and products/; inventory public ports | Full P09/normal product edit producers required | Actual snapshot/capture/control/revision/reservation-floor/zero-post/use/currency semantics | Count sources and catalog snapshots |
| backend/tests/integration/seed.counts-price.test.ts | Planned | Independent count revisions/H/R/floor/stale/zero/movement/history assertions | No invented count status or fake effect |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Verify actual P09 count/source/generation/zero-post/current reservation-floor APIs and normal price edit service.
2. Map CT01 after SO01 shipment: capture H 10 / R 0 / revision 4, save 9/reason, review and OP08 -1 post to H 9 / revision 5.
3. Expose CT06 capture/save 39/review while P02 is H40/rev2 for T009 before PO02 receipt; retain Reviewed historical state after receipt without recount/post.
4. Map CT02 zero on existing stock, CT03 fresh review 6, CT04 unentered Draft, CT05 reviewed below SO03 reservations 6, CT07 cancelled unentered and CT08 absent P11/AMD capture 0 / save 0 / review/OP34 durable-zero post.
5. Use original generation 1/source revisions and proper reasons; zero posts advance required balance freshness/firstUse but create no physical movement. Never materialize absent P01/AMD or P11/SRT on read.
6. Expose final non-keyed P01 sales default1800→2000 at original revision2/Currency context for S11; preserve SO01 1800 and original opening currency lock.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S02-T008-AC-001 | CT01 posted after actual SO01 ship | Normal -1 adjustment only, exact source/line/reason/review and H 9 / revision 5; no unreviewed count or copied baseline stock row | D32 §10; V32-08 | P11-S02-T008-VERIFY-001 |
| P11-S02-T008-AC-002 | CT02 and CT08 zero posts on used versus absent stock | Both post normally with no movement; CT08 creates one real P11/AMD balance revision 2 / firstUse=count.post, product use locked; P11/SRT stays absent | D32 §10; V32-02/V32-10 | P11-S02-T008-VERIFY-002 |
| P11-S02-T008-AC-003 | CT03/CT04/CT05/CT06/CT07 retained incomplete or cancelled scenarios | Fresh Reviewed, unentered Draft, floor-blocked Reviewed with SO03 link, historically Reviewed-now-stale and cancelled states exact; no fake failure record/automatic review/recount/stock edit | AS-016-C02; D32 §10 | P11-S02-T008-VERIFY-003 |
| P11-S02-T008-AC-004 | Final P01 original-CAS price edit after all sources | Current default 2000/product revision 3; SO01 snapshot 1800 unchanged; no movement/source-event/currency-lock rewrite | D32 §11 S11; V32-02/V32-05 | P11-S02-T008-VERIFY-004 |
| P11-S02-T008-AC-005 | Replayed zero post or changed original source/master precondition | Exact accepted identity reconciles without duplicate effect/freshness; new invalid command rejected; no counter/snapshot/firstUse reset or forced baseline | V32-03/V32-07; D31 §12 | P11-S02-T008-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S12-T023](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t023). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P11-S02-T009

**Deliver ordered apply and independent full read-only verification**

- [x] P11-S02-T009 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Execution/evidence | Sequential verify-or-resume orchestration reinspects each committed prefix. Independent literals reconcile 34 operations, 30 movements, 23 balances, source/reservation/snapshot/first-use facts, report/card totals, movement pagination and count eligibility. Runtime execution/proof remains P14-S12. Typecheck/build and targeted lint observed; formal qualification is deferred. |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S12-T024](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t024) |

#### 1. Objective and scope

Wire the actual CLI to the complete analyzer, normal-service adapters and independent literal verifier. Apply is verify-or-resume under exact S00–S12 order, each action separately atomic; plan/verify and complete exact rerun write nothing. Complete baseline means every required field/source/identity/invariant, not only counts.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Wire the actual CLI to the complete analyzer, normal-service adapters and independent literal verifier. Apply is verify-or-resume under exact S00–S12 order, each action separately atomic; plan/verify and complete exact rerun write nothing. Complete baseline means every required field/source/identity/invariant, not only counts. | FR-SED-001/002; FR-DEM-001; AS-016-C01–C05; V32-01–V32-10 |
| Explicit remaining boundary | T010 expands every-boundary interruption/fault/concurrency/preservation proof. T011/T012/T017 consume verified sample only within explicit current scope. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SED-001/002; FR-DEM-001; AS-016-C01–C05; V32-01–V32-10 | D32 §§5–14/17; D35 §10; D29/D31; P11-V08–P11-V17 | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T009-AC-001–P11-S02-T009-AC-006 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T009-AC-001–P11-S02-T009-AC-006 | T010 expands every-boundary interruption/fault/concurrency/preservation proof. T011/T012/T017 consume verified sample only within explicit current scope. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T001 | entry | Compile the exact server-only sample manifest and identities | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T002 | entry | Build the guarded operator target and mode entry | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T003 | entry | Analyze complete known state and preserve resumable intent | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T004 | entry | Integrate normal sample masters and the single opening action | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T005 | entry | Integrate exact purchasing and partial-receipt adapters | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T006 | entry | Integrate exact sales, reservation and fulfillment adapters | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T007 | entry | Integrate exact transfer and unavailable-transit adapters | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T008 | entry | Integrate count, durable-zero and historical-price adapters | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| T010 expands every-boundary interruption/fault/concurrency/preservation proof. T011/T012/T017 consume verified sample only within explicit current scope. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/scripts/seedDemo.ts; backend/src/scripts/seedData/orchestrator.ts; verify.ts; readOracles.ts (proposed integration files) | Planned front door/adapters from T001–T008 | Complete runnable modes and exact staged sequential normal calls; full source/effect/read reconciliation | Operator-only CLI and publication readiness inputs |
| backend/src/modules/ domain public read/service ports; infrastructure transaction runner | Actual complete prior producers required | One caller context per action, bounded sequential sessions, trusted actor/IDs and immutable accepted identity | No direct balance/movement/source patch |
| backend/tests/integration/seed.full-baseline.test.ts; seed.read-oracles.test.ts | Planned | Independent literal full v1 expectations and raw BSON/source/amount/identity/query checks | T010 rigorous interruption and preservation, T017 publish gate |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Verify every adapter, analyzer, exact normal domain service and real replica target before wiring apply; fail before new effects if any required capability is absent.
2. Implement strict sequential S00–S12 dispatcher over original descriptors, preserving S03→SO01/CT01→PO02/CT06-before-receipt→remaining purchase→sales→transfer→counts→final price order.
3. Re-analyze known state and mutable dependencies before each new missing action using genuine D31 controls and original CAS/key input. Each action commits its own complete source/effects; previous committed prefix remains after later failure.
4. Implement independent read-only scoped full literal verifier for all D32 master/status/field/date/cost/price/revision/provenance/ID/source/result/contribution tables and raw BSON numeric types; never use seed factory output as sole oracle.
5. Reconcile H from accepted signed physical contributions and R from active matching reservations, remaining purchases/transit/count snapshots/use/currency lock/source stamps/results at one coherent observation.
6. Verify exact complete counts and query oracles: 34 accepted/30 physical/23 real balances/25 active inventory; all scoped cards/low pair versus SKU/transit/known-zero/movement page totals exact.
7. Wire plan/apply/verify safe summaries/exit categories, no keys/payload dump or completion marker. Exact complete apply inspects/skips and performs zero writes; legitimate drift classified/preserved under T003.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S02-T009-AC-001 | Fresh explicit target completes full normal sequence while unpublished | All D32 master/source/status/revision/money/identity/BSON/actor/time/use/lock fields exact and independently reconciled; 34 accepted only, 30 movements, 23 balances, no fake completion/source state | V32-02/V32-06/V32-08; AS-016-C01/C02 | P11-S02-T009-VERIFY-001 |
| P11-S02-T009-AC-002 | Full physical/reservation/source conservation checked coherently | H=sum accepted signed contributions, R=active matching reservations, no double shipment/receipt/transit, exact immutable source/result IDs/stamps and historical snapshots | V32-08; D32 §13 | P11-S02-T009-VERIFY-002 |
| P11-S02-T009-AC-003 | Default active inventory/known zero and warehouse low-stock/cards queried | 25 rows=23 real including P11/AMD zero+P01/AMD and P11/SRT derived zero; low6 SKU/7 pairs/SRT1/AMD6; receipt2(1/1), awaiting dispatch 2 (2/0), incoming 15/12, P06 transit 5 separate | V32-10; D32 §13 | P11-S02-T009-VERIFY-003 |
| P11-S02-T009-AC-004 | Movement/current source readings use actual event instants | 30 movements pages 25 + 5, correct source/warehouse filters, recent≤10 postedAt/ID; no assumed hash chronology, arbitrary Today fixture or static26/three-movement illustration equality | V32-10; D32 §§4.3/13/16 | P11-S02-T009-VERIFY-004 |
| P11-S02-T009-AC-005 | Exact completed apply rerun, plan and verify on quiescent unchanged target | No added/updated/deleted business/control/time/revision/provenance/key/stock/schema/auth-session rows; exit0 means only requested assertions, no repair or seal write | V32-03; AS-016-C03/C05 | P11-S02-T009-VERIFY-005 |
| P11-S02-T009-AC-006 | Later action fails or target has legitimate drift/unproven history | Earlier committed prefix remains, no whole-run rollback claim/reset/upsert restoration; exact classification/next original step or blocker, unsafe/incomplete sample not published | V32-04/V32-05/V32-11; D32 §14 | P11-S02-T009-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S12-T024](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t024). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P11-S02-T010

**Qualify rerun, interruption, preserved edits and seed contention — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S12-T025](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t025) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P11-S02-T011

**Implement finite recursive public projections and search policy**

- [x] P11-S02-T011 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Execution/evidence | Closed recursive demo schemas construct safe DTOs from validated canonical projections, omit private revisions/operation and stock identities, redact nested contact/address snapshots and normalize actors. Contact search uses published aliases only; finite public tuple display keys retain known-zero semantics. Workspace typecheck, production build and targeted lint PASS; runtime/security qualification remains P14-S12. |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S12-T026](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t026) |

#### 1. Objective and scope

Deliver exact server-side demo schemas/mappers and public contact-search predicates for every enabled read family. Apply explicit finite transformations before serialization, including all nested historical addresses/actors/source/count rows and safe summaries. A synthetic database record is not permission to dump it.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Deliver exact server-side demo schemas/mappers and public contact-search predicates for every enabled read family. Apply explicit finite transformations before serialization, including all nested historical addresses/actors/source/count rows and safe summaries. A synthetic database record is not permission to dump it. | FR-DEM-003; NFR-003/014; AS-010-C04; AS-016-C04; V32-09 |
| Explicit remaining boundary | T012 can serialize only these exact projections. T015 independently verifies full live JSON/DOM/bundle/private separation. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-DEM-003; NFR-003/014; AS-010-C04; AS-016-C04; V32-09 | D25 §7; D30 §15 exact transformations; D29 source fields; D32 §15 | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T011-AC-001–P11-S02-T011-AC-005 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T011-AC-001–P11-S02-T011-AC-005 | T012 can serialize only these exact projections. T015 independently verifies full live JSON/DOM/bundle/private separation. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T001 | entry | Compile the exact server-only sample manifest and identities | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T009 | entry | Deliver ordered apply and independent full read-only verification | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| T012 can serialize only these exact projections. T015 independently verifies full live JSON/DOM/bundle/private separation. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/demo/index.ts; demo.schemas.ts (proposed exported schema files; preserve existing compatible exports) | Planned demo projection contracts; existing common/access schemas reused | Exact D30 demo types only, no server manifest/registry/environment imports | Actual API/UI finite demo consumers |
| backend/src/modules/demo/demo.mapper.ts; demo.public.ts; publicContactSearch.ts (proposed public read projection files) | Planned; no complete demo module observed | Allowlisted nested DTOs and published-alias-only contact search | T012 actual router and T013 views |
| backend/tests/unit/demo.projections.test.ts; integration/demo.redaction.test.ts | Planned | Independent expected finite schemas and sentinel-rich real nested sources/errors/options | No mapper-output-as-oracle or UI-only redaction |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Enumerate every D30 §15 allowed DTO/row/nested snapshot and its exact allowed fields, including safe source/line/allocation/placement identities and common metadata.
2. Implement explicit finite schema/mapping over normal read results, recursively omitting every listed revision/generation/control/operation/confirmation/reservation/balance identity and action-operation linkage; no raw spread/populated document fallback.
3. Map actors to {kind:'seed',displayName:'Sample Owner'}, count snapshots to H/R with permitted capture times, inventory balance displayKey stock:<productId>:<warehouseId>:<binId> without raw balanceId.
4. Implement exact DemoContact/Row/Address/PartySnapshot and sample workspace/billing overviews; omit channels/street/postal/primary-default address IDs, private owner/lastPlanChange/currency-lock source/downgrade data everywhere.
5. Constrain public contact q to approved published business/contact aliases, not hidden email/address/phone. Preserve approved synthetic city/region/country and plain escaped tracking/reasons; never mailto/tel/live carrier/HTML/unsafe arbitrary notes.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S02-T011-AC-001 | Every enabled read DTO/row/nested source/actor/count/summary is mapped | Only exact D30 finite output before serialization; forbidden revisions/controls/schema/seed/keys/digests/payloads/user/session/operation/reservation/balance mutation identities absent recursively | V32-09; D30 §15 | P11-S02-T011-VERIFY-001 |
| P11-S02-T011-AC-002 | Contacts/addresses and historical party/address/Archived actor snapshots | Approved synthetic aliases/labels/city/region/country/detailsOmitted only; no email/phone/street/postal/primary-default address IDs in any nested DTO | AS-016-C04; D30 §15 | P11-S02-T011-VERIFY-002 |
| P11-S02-T011-AC-003 | Public contact q uses a hidden-channel sentinel versus a published alias | Hidden value does not match/count/reveal a record; approved alias search works with normal escaped text and exact query semantics | FR-DEM-003; D25 §7; D30 §15 | P11-S02-T011-VERIFY-003 |
| P11-S02-T011-AC-004 | Inventory durable zero/derived zero and count snapshots/public metadata mapped | Correct stock displayKey and quantities/kind without raw balance/review/generation identity; replayed/changed null and assignments empty as specified | V32-09/V32-10; D30 §15 | P11-S02-T011-VERIFY-004 |
| P11-S02-T011-AC-005 | Workspace/billing safe public overview and tracking/reason text | Fixed sample Pro/readOnly/csvAvailable=false/catalog usage only; ownerSeats1 is catalog, no login/private provenance; plain text, no live/active links or injected HTML | D30 §15; AS-017-C12 | P11-S02-T011-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S12-T026](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t026). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P11-S02-T012

**Compose the fixed sample-only read router and direct denials**

- [x] P11-S02-T012 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Execution/evidence | Explicit fixed-root GET/HEAD allowlist reuses canonical read owners in one caller-owned bounded snapshot. Startup read-only verification admits only the configured complete safe Pro sample. Shared public/expensive-read admission counts direct denials; owner cookies never enable mutations, exports, private fallback or proxy routes. Workspace typecheck, production build and targeted lint PASS; runtime/security qualification remains P14-S12. |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S12-T027](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t027) |

#### 1. Objective and scope

Implement the exact finite public read API over normal domain queries, bound only to the configured safe active synthetic Pro sample. Reuse and complete existing early demo write/export guards; do not generically proxy private controllers. Publicly enabling any real target still waits for T017/SG-06.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Implement the exact finite public read API over normal domain queries, bound only to the configured safe active synthetic Pro sample. Reuse and complete existing early demo write/export guards; do not generically proxy private controllers. Publicly enabling any real target still waits for T017/SG-06. | FR-DEM-001/002/003; BR-024; AS-010-C01–C04; AS-016-C05; V32-09/V32-10; V34-17 |
| Explicit remaining boundary | T013 uses these actual safe read APIs. T015 qualifies whole live isolation; T017 earns external enablement/capture readiness separately. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-DEM-001/002/003; BR-024; AS-010-C01–C04; AS-016-C05; V32-09/V32-10; V34-17 | D25 §§6/8; D30 §§2–5/15; D35 sample binding/publication; D13 | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T012-AC-001–P11-S02-T012-AC-005 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T012-AC-001–P11-S02-T012-AC-005 | T013 uses these actual safe read APIs. T015 qualifies whole live isolation; T017 earns external enablement/capture readiness separately. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T002 | entry | Build the guarded operator target and mode entry | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T009 | entry | Deliver ordered apply and independent full read-only verification | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T011 | entry | Implement finite recursive public projections and search policy | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| T013 uses these actual safe read APIs. T015 qualifies whole live isolation; T017 earns external enablement/capture readiness separately. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/demo/demo.routes.ts; demo.context.ts; demo.binding.ts (proposed files) | Planned complete module; current http/router.ts has early recognized write/CSV guards | Fixed binding/no-owner context and finite GET/HEAD composition with exact no-store/problems | /api/v1/demo supported routes only |
| backend/src/http/router.ts; app/config composition; owning domain read public entries | Existing P02 guard source and normal producer interfaces required | Order explicit guards/read projection ahead of private auth/controller paths; no automatic seed or session bootstrap | API and later real deployment |
| backend/tests/integration/demo.routes.test.ts; demo.denials.test.ts | Planned | Finite route/method/filter/binding/foreign/no-write/no-session behavior | Actual normal verified sample; isolated prospective-publication test mode only |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect current early denial router and domain read APIs; preserve tested private access behavior and exact method/query/problem contracts.
2. Validate fixed ID distinct from private and active kind=demo/Pro/simulated sample with valid verification/publication context. Missing/ambiguous/private/disabled/non-Pro/incomplete/unsafe binding returns unavailable, no first-workspace/private/static-data fallback.
3. Expose exact D30 context plus enumerated collection/detail/bin/inventory/movement/dashboard/PO/receipt/SO/pick-list/events/shipment/transfer/count/four-report/workspace/billing GET/HEAD paths using T011 projections.
4. Reject recognized POST/PATCH/PUT/DELETE business paths with DEMO_READ_ONLY and recognized report export GET/HEAD/POST with DEMO_EXPORT_DISABLED before business/preparation services regardless of owner cookie/CSRF.
5. Keep operations/me/auth/options/archive-preview/confirmation-preview/mutable-count review-recount/blocker/private result proxies outside the allowlist; exact unknown 404 / unsupported 405 and strict filter/foreign-ID rules.
6. Retain bounded normal query/date/sort/pagination/observations and no-store, no API error→SPA HTML fallback. GET/HEAD/context performs no auth-session/business/control changes except permitted request counters/logs.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S02-T012-AC-001 | Valid full verified sample and exact supported read routes under no cookie versus private cookie | Same constrained sample-only context/data; all allowed GET/HEAD families work with exact query/observation/DTO metadata; no owner token/session creation/refresh/destruction | FR-DEM-001/002; V32-09/V32-10 | P11-S02-T012-VERIFY-001 |
| P11-S02-T012-AC-002 | Binding missing/ambiguous/private/disabled/non-Pro/incomplete/unsafe or publication disabled | Business reads unavailable safely; no auto seed/upgrade/repair/private/static success fallback; public landing independent | AS-016-C05; V32-01/V32-09; D35 | P11-S02-T012-VERIFY-002 |
| P11-S02-T012-AC-003 | Every recognized mutation or report export with private cookie/token/privilege claims | Exact 403 DEMO_READ_ONLY or DEMO_EXPORT_DISABLED before mutation/export preparation; no source/stock/evidence/session change | BR-024; AS-010-C01/C03; D30 §15 | P11-S02-T012-VERIFY-003 |
| P11-S02-T012-AC-004 | Forbidden/unknown/unsupported route or foreign resource/filter/selector | No private proxy/operation lookup/options/preview/controller exposure; exact non-disclosing 404/422/405 as owning contract, no broadened failed filter | AS-010-C02/C04; D30 §15 | P11-S02-T012-VERIFY-004 |
| P11-S02-T012-AC-005 | GET/HEAD/dashboard/report repeated and errors inspected | No GET materialized balances/counters/provenance/credentials/auth-session writes; no-store/safe problem/media and exact read bounds, infrastructure counters/logs distinguished | V32-09/V32-10; D30 §§2–5 | P11-S02-T012-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S12-T027](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t027). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P11-S02-T013

**Build the real read-only demo shell and operational views**

- [x] P11-S02-T013 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Execution/evidence | Explicit read-only provider/shell covers master/location/stock/source/history/dashboard/report/workspace/plan views using finite public DTOs, shared tables/selectors/formatters and validated URL filters. Separate query/request lifetimes retire private drafts/tokens/callbacks while retaining the server session and required minimal posting markers. Includes loading/empty/unavailable/stale/archive states, recorded/current links, workspace-timezone dates and separate illustrative USD pricing. Typecheck/build/targeted lint PASS; browser/AT/screenshots remain P14-S12. |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S12-T028](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t028) |

#### 1. Objective and scope

Replace the current demo-unavailable placeholder with the actual sample entry/shell and reused operational read views. Every supported route remains sample-only; saved Drafts display facts without mutable forms or simulated accepted actions. No copied stock engine or hard-coded dashboard replaces real source-backed reads.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Replace the current demo-unavailable placeholder with the actual sample entry/shell and reused operational read views. Every supported route remains sample-only; saved Drafts display facts without mutable forms or simulated accepted actions. No copied stock engine or hard-coded dashboard replaces real source-backed reads. | FR-DEM-001/002; AS-016-C02; AS-017-C01/C06/C07/C12; V32-09/V32-10 |
| Explicit remaining boundary | T014 guards transition privacy; T016 earns actual current supported browser/AT/style coverage. Public landing and final captures stay S03. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-DEM-001/002; AS-016-C02; AS-017-C01/C06/C07/C12; V32-09/V32-10 | D25 §6/9; D07; D26/D27/D28; D23; D30 §15 | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T013-AC-001–P11-S02-T013-AC-004 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T013-AC-001–P11-S02-T013-AC-004 | T014 guards transition privacy; T016 earns actual current supported browser/AT/style coverage. Public landing and final captures stay S03. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T009 | entry | Deliver ordered apply and independent full read-only verification | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T011 | entry | Implement finite recursive public projections and search policy | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T012 | entry | Compose the fixed sample-only read router and direct denials | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| T014 guards transition privacy; T016 earns actual current supported browser/AT/style coverage. Public landing and final captures stay S03. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/demo/api.ts; queries.ts; queryKeys.ts; components/DemoShell.tsx; components/DemoNotice.tsx; frontend/src/pages/public/DemoEntryPage.tsx (proposed files) | Planned; existing /demo/* unavailable placeholder inspected | Constrained context bootstrap, persistent notice, true data states and safe entry/return links | /demo and supported deep links |
| frontend/src/app/router/AppRouter.tsx; layouts and operational read components/features | Existing context-keyed providers/routes plus required earlier domain views | Explicit demo mode and safe API/query/link adapters; reuse shared read layouts | All D28 supported demo routes |
| tests/e2e/demo.browse.spec.ts; frontend/tests/demo.views.test.tsx | Planned | Normal sample browse/search/filters/source/link/query states across both warehouses | T014 lifetime and T016 full current matrix |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect current P02 demo branch/provider and actual operational view/query interfaces; add explicit safe demo context rather than copy pages/calculations.
2. Resolve /api/v1/demo/context before business queries, then show real dashboard with persistent Read-only demo · Synthetic Pro sample notice and sample name at every width/loading/error state.
3. Compose all supported catalog/contact/location/stock/movement/purchase/receipt/sales/pick/shipment/transfer/count/report/workspace/plan read paths. Browser /demo/counts maps API /demo/stock-counts.
4. Keep Draft views saved/read-only, no mutation forms/action mounts/preview calls/private owner profile or fake accepted toast/reset button. Supported source links and filter targets stay /demo.
5. Use normal applied URL search/filter/sort/page behavior and both-warehouse selectors, known-zero/low/incoming/transit distinctions, source history and four report views; no public CSV affordance implying permission.
6. Represent resolving/loading/genuine zero/no matches/invalid/foreign/not found/offline/unavailable/stale separately; notice remains visible, retry only reads and Return to site works without owner login/private fallback.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S02-T013-AC-001 | Initial /demo and supported deep routes/reload/back/forward across both warehouses | Actual fixed sample dashboard/views/queries and persistent synthetic read-only Pro notice; safe navigation grouping and source/detail/filter links never switch to /app/private API | AS-017-C01/C12; V32-09 | P11-S02-T013-VERIFY-001 |
| P11-S02-T013-AC-002 | Search/filter/pagination/warehouse/product/bin/date/type/card drilldown and four reports | Canonical facts match D32: inventory25 vs balances23, low SKU6/pairs7, correct scoped cards/incoming/transit/history; no client recompute/materialization or current-page totals | AS-017-C06/C12; V32-10 | P11-S02-T013-VERIFY-002 |
| P11-S02-T013-AC-003 | Saved Draft/Reviewed/Picked/terminal sources and supported pick/event/history views | Read-only stored facts and safe links, no mutable form/preview/action mount/local stock edit/fake success/CSV/reset capability | FR-DEM-002; AS-017-C12 | P11-S02-T013-VERIFY-003 |
| P11-S02-T013-AC-004 | Resolving/empty/zero/invalid/foreign/offline/unavailable/stale responses | Distinct truthful feedback with notice throughout and retry/Return to site; no fake zeros, owner credentials prompt/private/static fallback or seed-on-retry | AS-017-C07/C12; D25 §9 | P11-S02-T013-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S12-T028](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t028). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P11-S02-T014

**Qualify private-demo-private state and unknown-operation lifetimes — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S12-T029](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t029) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P11-S02-T015

**Qualify live isolation, bundle privacy and bounded public reads — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S12-T030](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t030) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P11-S02-T016

**Qualify real demo browsing across current UI and AT layers — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S12-T031](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t031) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P11-S02-T017

**Earn publication readiness and define the real capture handoff — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S12-T032](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t032) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P11-S02-T018

**Reconcile full demo acceptance and the receiving handoff — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S12-T033](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t033) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.


## 8. Sprint implementation completion

All active implementation tasks must be DONE with their scoped consumers and buildability intact. Migrated routing entries are excluded. Pending P14 checks do not block this sprint. Briefly record source changes, real implementation blockers and the exact next action; regenerate progress.

## Legacy section anchors

<a id="p11-s02---seeded-pro-demo-read-only-access-and-data-redaction"></a>
<a id="1-sprint-objective-outcomes-and-scope"></a>
<a id="2-authority-and-exact-contract-reading"></a>
<a id="3-requirement-and-acceptance-contribution"></a>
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

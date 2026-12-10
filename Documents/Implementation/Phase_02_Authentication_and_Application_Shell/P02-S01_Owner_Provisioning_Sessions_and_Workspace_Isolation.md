# P02-S01 - Owner provisioning, sessions and workspace isolation

> Implementation status: DONE
> Work mode: IMPLEMENTATION; qualification belongs to P14-S03
> Updated: 2026-12-10 (Asia/Calcutta)

## 1. Sprint objective, outcomes and scope

Deliver the implementation outcomes in the active task index below. Inspect real prerequisite code and owning specifications before use. P00 establishes the requirements/contracts baseline; it does not claim application behavior. P12 addresses known implementation gaps; P13 prepares deployment tooling and drafts. Actual deployment/publication is separately authorized.

P00–P13 DONE means implementation complete and buildable. Test authoring/execution, evidence, browser/AT qualification and formal reconciliation are owned by [P14](../Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md). Continue dependency-ready development without requesting a qualification-mode decision.

## 2. Authority and exact contract reading

Read [AGENTS](../../../AGENTS.md), [protocol](../AGENT_PROTOCOL.md), [phase](00_Phase_Plan.md), [master](../00_Master_Implementation_Plan.md) and each task's exact contracts. Product behavior, storage/wire rules, transaction safety, accessibility implementation and runtime recovery remain required.

## 5. Task index and intended execution order

| Task | Implementation outcome | Status / kind | P14 qualification owner |
| --- | --- | --- | --- |
| [P02-S01-T001](#p02-s01-t001) | Verify the real P01 producer, contracts and safe execution inputs | DONE | [P14-S03-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t001) |
| [P02-S01-T002](#p02-s01-t002) | Implement exact shared security DTOs and HTTP boundary composition | DONE | [P14-S03-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t002) |
| [P02-S01-T003](#p02-s01-t003) | Implement guarded atomic owner provisioning and unchanged reruns | DONE | [P14-S03-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t003) |
| [P02-S01-T004](#p02-s01-t004) | Implement absolute session security bootstrap and CSRF enforcement | DONE | [P14-S03-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t004) |
| [P02-S01-T005](#p02-s01-t005) | Implement current-owner resolution and genuine mutation admission controls | DONE | [P14-S03-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t005) |
| [P02-S01-T006](#p02-s01-t006) | Implement native credential login, throttles and current-access API | DONE | [P14-S03-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t006) |
| [P02-S01-T007](#p02-s01-t007) | Implement confirmed logout, absolute expiry and session race safety | DONE | [P14-S03-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t007) |
| [P02-S01-T008](#p02-s01-t008) | Implement explicit credential recovery and controlled eligibility invalidation | DONE | [P14-S03-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t008) |
| [P02-S01-T009](#p02-s01-t009) | Implement the authoritative catalog, scoped usage queries and billing read | DONE | [P14-S03-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t009) |
| [P02-S01-T010](#p02-s01-t010) | Implement guarded simulated plan changes and transactional consumer ports | DONE | [P14-S03-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t010) |
| [P02-S01-T011](#p02-s01-t011) | Qualify private workspace isolation and demo denial boundaries | MIGRATED | [P14-S03-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t011) |
| [P02-S01-T012](#p02-s01-t012) | Qualify the integrated authentication, control and plan API foundation | MIGRATED | [P14-S03-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t012) |
| [P02-S01-T013](#p02-s01-t013) | Reconcile sprint evidence and the exact S02 and feature handoffs | MIGRATED | [P14-S03-T013](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t013) |

## 6. Atomic tasks

### P02-S01-T001

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Verify the real P01 producer, contracts and safe execution inputs**

- [x] P02-S01-T001 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex, authorized Phase 02 session |
| Branch/worktree/change context | `codex/p02-auth-shell` at `4700413` plus uncommitted Phase 01 and Phase 02 changes |
| Execution/evidence | [Local prerequisite checks](../Evidence/P02/P02-S01-T001/20261208T063330Z-r01/README.md); [current execution handoff](../HANDOFF.md) |
| Blocking condition | None for the isolated local entry. Later P02 scope qualification stays open. |
| Qualification owner | [P14-S03-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t001) |

#### 1. Objective and scope

Verify actual consumed P01 packages, configuration, app/store/runner/constraints/harness and explicit isolated owner/workspace inputs before dependent work. Documentation availability does not establish runtime readiness.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-ACC-001/004; NFR-005/011/012/018; AS-018-C01/C06/C07; SG-02/03 | P02 phase sections 2-6; P01-S01 tasks/exits; P01-S02 tasks/exits/handoff; D12/D29-D35; protocol | Concrete independent branches in section 6; exact per-AC source references below | P02-S01-T001-AC-001; P02-S01-T001-AC-002; P02-S01-T001-AC-003; P02-S01-T001-AC-004 | Later consumer scope in section 9; no family/global completion |
| AS-018-C07; NFR-018 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/check/result/context and owning records agree | P02-S01-T001-AC-001; P02-S01-T001-AC-002; P02-S01-T001-AC-003; P02-S01-T001-AC-004 | Required failed/unrun branch remains open; missing records not fabricated |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P01-S01 actual tasks/exit](../Phase_01_Foundation_and_Tooling/P01-S01_Repository_Tooling_and_Application_Scaffolds.md); [P01-S02 T003-T010/exit/handoff](../Phase_01_Foundation_and_Tooling/P01-S02_Database_Replica_Set_and_Test_Infrastructure.md) | Inspect before dependent implementation | Actual compiled contracts/config/factory, real schema/client/store/bounded Core/context/read/control/owned harness | NOT RUN; all 32 upstream tasks NOT STARTED at authoring | Needed producer proof absent, no live/private inputs guessed | Verify actual scoped capability; do not require a future UI/login to build its backend interface |
| Exact scope and independent target/run/app capability | Before every affected process/DDL/fixture/operator/data action | Authorized actual task/profile, real installed constraints and same-client ownership; runtime/operator/test credentials separated | NONE RECORDED | T001 readiness is not live-target authorization; revalidate actual target at setup/cleanup | Use P01 guarded synthetic resources only for tests; no ordinary private/demo fallback |
| Later UI/domain/keyed/host consumers | Downstream before affected feature/admission/release | S02 UI/private epochs/settings; P03/P08/P10 actual plan consumers; P04 full accepted/marker path; P13 host/operator proof | UNBOUND later atomic associations; NOT RUN | Shared helper is not full consumer/host acceptance | Preserve exact later scope stated in objective/handoff; no unsafe early dispatch |

#### 4. Existing implementation and expected files

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual instructions, Git/worktree/status and relevant P01 producer tasks/evidence; verify code/build/public contracts/store/client/runner/control/harness capabilities, not checkboxes or authored names.
2. Read D12/D13/D24 and exact D29/D30/D31/D35 current clauses. Inspect actual resolved selected graph before commands; do not choose new package versions, topology, hosting or router state.
3. Establish explicit synthetic configured private IDs/name/email/password secret/timezone/currency, fixed separate demo/foreign fixture identities where required, canonical origin and independent exact target/run/app capability.
4. Require real installed constraints before ordinary fixture/provisioning writes. Keep runtime/operator/recovery input profiles separate; no secrets in arguments/output/browser/evidence or source default owner.
5. Classify source/target/procedure readiness versus earned output. Preserve C32-01's unrelated report-only correction; every actually consumed safe-test/config contract must be usable.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S01-T001-AC-001 | Actual P01 interface inspected | Required code/artifact/test evidence is present and matches source; missing capability prevents dependent execution | P02-ENTRY-003; AS-018-C01/C06 | P02-S01-T001-VERIFY-001 |
| P02-S01-T001-AC-002 | Exact synthetic target/input context | Explicit stable IDs/timezone/currency/origin and protected secret sources plus run/worker/app capability are validated before action | D12 section 5; D34 section 4; D35 sections 5-7/10 | P02-S01-T001-VERIFY-002 |
| P02-S01-T001-AC-003 | Required source conflict or missing input | Affected dependency remains open without guessed schemas/credentials/authorization or blanket unrelated stop | SG-02/03; DEC-019/BLK-002 | P02-S01-T001-VERIFY-003 |
| P02-S01-T001-AC-004 | Readiness handed off | Actual task/worktree/source/evidence context and exact remaining action are recorded; no implementation PASS inferred | AS-018-C07; protocol/D37 | P02-S01-T001-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S03-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t001). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P02-S01-T002

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement exact shared security DTOs and HTTP boundary composition**

- [x] P02-S01-T002 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Cursor agent |
| Branch/worktree/change context | `codex/p02-auth-shell` @ `4700413` uncommitted |
| Execution/evidence | [T002 contract and HTTP boundary checks](../Evidence/P02/P02-S01-T002/20261208T070500Z-r01/README.md) |
| Blocking condition | None for the recorded T002 scope; later authentication and session qualification remains open. |
| Qualification owner | [P14-S03-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t002) |

#### 1. Objective and scope

Provide meaningful compiled auth/context/billing public schemas, safe DTO/problem mapping and executable finite transport/method/security-composition boundaries consumed by later S01 routes. Do not introduce dummy successful authentication or duplicate endpoint contracts.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-002/003/004/011/014; FR-ACC-004; AS-014-C04/C05; AS-018-C01 | D04 sections 5-8; D13 sections 6-8/11; D29 sections 2-5/14; D30 sections 2-7/14-15; D35 sections 5/8 | Concrete independent branches in section 6; exact per-AC source references below | P02-S01-T002-AC-001; P02-S01-T002-AC-002; P02-S01-T002-AC-003; P02-S01-T002-AC-004 | Later consumer scope in section 9; no family/global completion |
| AS-018-C07; NFR-018 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/check/result/context and owning records agree | P02-S01-T002-AC-001; P02-S01-T002-AC-002; P02-S01-T002-AC-003; P02-S01-T002-AC-004 | Required failed/unrun branch remains open; missing records not fabricated |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S01-T001](#p02-s01-t001) | Entry before consuming earned interface | Verify the real P01 producer, contracts and safe execution inputs | DONE; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| Exact scope and independent target/run/app capability | Before every affected process/DDL/fixture/operator/data action | Authorized actual task/profile, real installed constraints and same-client ownership; runtime/operator/test credentials separated | NONE RECORDED | T001 readiness is not live-target authorization; revalidate actual target at setup/cleanup | Use P01 guarded synthetic resources only for tests; no ordinary private/demo fallback |
| Later UI/domain/keyed/host consumers | Downstream before affected feature/admission/release | S02 UI/private epochs/settings; P03/P08/P10 actual plan consumers; P04 full accepted/marker path; P13 host/operator proof | UNBOUND later atomic associations; NOT RUN | Shared helper is not full consumer/host acceptance | Preserve exact later scope stated in objective/handoff; no unsafe early dispatch |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/ actual auth/context/billing public schemas and tests | PLANNED; build on P01 package | Exact D30 inputs/results/envelopes/metadata/problem/context validation and public runtime exports | No password hash/session authority/backend import or alternate DTO schema |
| backend/src/http/ router/middleware/errors/types; app.ts; actual module mappers/public entries | PLANNED S01 continuation | Finite request/response/method/header/error handling and injectable real dependencies | No fake login/me/billing response or public operator/test route |
| packages/contracts/tests/; backend/tests/unit/ and integration/ boundary cases | PLANNED | Independent scalar/shape/DTO/HTTP failure and non-disclosure assertions | Actual session/token route integration T004-T011 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume actual P01 compiled contracts/app composition. Implement exact D30 auth/profile/context/billing schema branches required now, canonical strings/required nulls/no unknown fields and checked BSON-to-wire mappings.
2. Implement safe success/meta/problem mapping, request correlation/no-store/header behavior and finite payload/media/query/depth/encoded-target limits for exposed scope from D30/D35.
3. Compose real origin/bootstrap policy and CSRF/session dependency ports without fake accepted context. Actual session/token implementation is T004; private resolver T005 and real routes T006-T010 use the same owners.
4. Implement exact method/Allow/OPTIONS/unknown API versus SPA behavior, explicitly excluding HEAD fallback on /auth/csrf. Do not expose a business path as successful before its real handler exists.
5. Redact before serializing logs/nested errors; reject client workspace/principal/plan authority and do not echo password/token/URI/hash or raw records.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S01-T002-AC-001 | Public contract parsed/emitted | Exact D30 schemas/JS exports and safe DTO mapping resolve in actual consumers without raw BSON/BigInt/server secrets | AS-018-C01; D29/D30 | P02-S01-T002-VERIFY-001 |
| P02-S01-T002-AC-002 | Bad transport/method/route | Exact finite errors/Allow/status/header/no-store behavior; no domain or session effect from unsupported paths/OPTIONS/HEAD csrf | AS-014-C04/C05; D30 sections 2-3/14 | P02-S01-T002-VERIFY-002 |
| P02-S01-T002-AC-003 | Privileged input or nested error | No authority accepted or private/credential disclosure through validation/problem/log output | NFR-003/014; D13 sections 8/11 | P02-S01-T002-VERIFY-003 |
| P02-S01-T002-AC-004 | Composition import/dependency absent | No connect/listen/setup/provision/seed/reset on import; absent real capability fails honestly, no success stub | D04/D35; P02-EXIT-010 | P02-S01-T002-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S03-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t002). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P02-S01-T003

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement guarded atomic owner provisioning and unchanged reruns**

- [x] P02-S01-T003 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` @ `4700413` (uncommitted) |
| Execution/evidence | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md): concurrent `created`/`unchanged`, one workspace, and changed-name rerun returned unchanged. |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S03-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t003) |

#### 1. Objective and scope

Implement the dedicated explicit provisionOwner plan/apply/verify interface and coherent initial private Starter owner/workspace creation, with real uniqueness, unchanged reruns and safe failure/collision behavior.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-ACC-001; NFR-001/005/015; AS-014-C01; AS-016-C04; V35-05 | D12 sections 4-6; D29 sections 2-5/15-16; D31 sections 4/6/15; D35 sections 5.4/10.1-10.3; P01 target/setup | Concrete independent branches in section 6; exact per-AC source references below | P02-S01-T003-AC-001; P02-S01-T003-AC-002; P02-S01-T003-AC-003; P02-S01-T003-AC-004; P02-S01-T003-AC-005 | Later consumer scope in section 9; no family/global completion |
| AS-018-C07; NFR-018 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/check/result/context and owning records agree | P02-S01-T003-AC-001; P02-S01-T003-AC-002; P02-S01-T003-AC-003; P02-S01-T003-AC-004; P02-S01-T003-AC-005 | Required failed/unrun branch remains open; missing records not fabricated |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S01-T001](#p02-s01-t001) | Entry before consuming earned interface | Verify the real P01 producer, contracts and safe execution inputs | DONE; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T002](#p02-s01-t002) | Entry before consuming earned interface | Implement exact shared security DTOs and HTTP boundary composition | DONE; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| Exact scope and independent target/run/app capability | Before every affected process/DDL/fixture/operator/data action | Authorized actual task/profile, real installed constraints and same-client ownership; runtime/operator/test credentials separated | NONE RECORDED | T001 readiness is not live-target authorization; revalidate actual target at setup/cleanup | Use P01 guarded synthetic resources only for tests; no ordinary private/demo fallback |
| Later UI/domain/keyed/host consumers | Downstream before affected feature/admission/release | S02 UI/private epochs/settings; P03/P08/P10 actual plan consumers; P04 full accepted/marker path; P13 host/operator proof | UNBOUND later atomic associations; NOT RUN | Shared helper is not full consumer/host acceptance | Preserve exact later scope stated in objective/handoff; no unsafe early dispatch |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/scripts/provisionOwner.ts; dedicated config and shared target helpers | PLANNED | D35 exact modes/expect-target/profile/input/exit contract and read-only plan/verify | No startup/install/import/login/HTTP provisioning or recovery-by-rerun |
| backend/src/modules/auth/ and workspaces/ canonical provision services/public repositories | PLANNED; reuse installed models | Coherent atomic linked configured identities, strict names/email/password/currency/timezone and provenance | No membership collection, second owner, adoption/repair or sample stock |
| backend/tests/unit/ provision policy/hash validation; integration/ actual command/transaction cases | PLANNED | Independent before/after/hash predicates, collisions/concurrent first apply/fault/readonly evidence | Hash/secret actual bytes never logged or saved as evidence |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume verified target, constraints and P01 bounded transaction infrastructure. Validate dedicated provision inputs/independent descriptor before writes; plan/verify must not create DB/index/session/hash/owner records.
2. Implement exact D12 email/name/password rules and supported currency/timezone metadata, explicit configured IDs/private binding and initial active Starter/simulated state. Never infer private settings from sample geography.
3. Hash initial password with D12 Argon2id outside retried database work. Atomically create one linked owner/workspace under installed uniqueness; first creation does not require the nonexistent existing-workspace fence.
4. Classify exact existing relationship as unchanged, preserving hash/authVersion/names/timezone/currency/lock/plan/status/revisions/timestamps/private records despite changed input defaults. Existing verify does not claim it compared a resupplied password.
5. Fail foreign email/occupied IDs/second seat/wrong kind/partial relationship without adoption, reassignment or repair. Concurrent commands produce one coherent pair or safe exact existing/conflict result; no orphan or half login-capable identity.
7. Record safe categories/mode/target fingerprint/context/result; ordinary provision never performs credential recovery, plan reset, demo setup or physical stock.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S01-T003-AC-001 | Fresh valid apply | Exactly one coherent active private Starter/simulated owner/workspace is committed with exact configured values, no stock/sample/extra seat | AS-014-C01; D12 section 5 | P02-S01-T003-VERIFY-001 |
| P02-S01-T003-AC-002 | Existing exact pair and changed defaults | Unchanged result preserves credential/authVersion/plan/preferences/status/revisions/timestamps/private facts | AS-016-C04; V35-05 | P02-S01-T003-VERIFY-002 |
| P02-S01-T003-AC-003 | Collision/partial/wrong binding | Safe conflict and no reassignment/repair/second owner/partial overwrite | FR-ACC-001; D35 section 10.3 | P02-S01-T003-VERIFY-003 |
| P02-S01-T003-AC-004 | Concurrent first creation or write failure | One coherent winner or definite full rollback, no orphan/duplicate seat; hash computed outside retried work | NFR-005; V35-05 | P02-S01-T003-VERIFY-004 |
| P02-S01-T003-AC-005 | Plan/verify/unsafe target/input | Read-only modes cause no allocation/hash/data mutation; bad target/profile/mode refuses before writes with source exit contract | D35 section 10.1-10.3 | P02-S01-T003-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S03-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t003). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P02-S01-T004

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement absolute session security bootstrap and CSRF enforcement**

- [x] P02-S01-T004 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` @ `4700413` (uncommitted) |
| Execution/evidence | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md): HEAD/OPTIONS and origin/fetch denials, old-token rejection, and fixed stored expiry after touch. |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S03-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t004) |

#### 1. Objective and scope

Provide actual persistent anonymous security bootstrap, absolute session/adapter contract and exact origin/fetch/token write protection. These capabilities do not themselves authenticate the owner; T006 handles real login/regeneration.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-001/002/003/014; AS-014-C04/C05; V34-03/V35-12 | D12 section 7; D13 section 6; D29 section 14; D30 sections 2-3/7; D35 sections 8.2/11; D34 sections 4/11 | Concrete independent branches in section 6; exact per-AC source references below | P02-S01-T004-AC-001; P02-S01-T004-AC-002; P02-S01-T004-AC-003; P02-S01-T004-AC-004; P02-S01-T004-AC-005 | Later consumer scope in section 9; no family/global completion |
| AS-018-C07; NFR-018 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/check/result/context and owning records agree | P02-S01-T004-AC-001; P02-S01-T004-AC-002; P02-S01-T004-AC-003; P02-S01-T004-AC-004; P02-S01-T004-AC-005 | Required failed/unrun branch remains open; missing records not fabricated |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S01-T002](#p02-s01-t002) | Entry before consuming earned interface | Implement exact shared security DTOs and HTTP boundary composition | DONE; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T003](#p02-s01-t003) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| Exact scope and independent target/run/app capability | Before every affected process/DDL/fixture/operator/data action | Authorized actual task/profile, real installed constraints and same-client ownership; runtime/operator/test credentials separated | NONE RECORDED | T001 readiness is not live-target authorization; revalidate actual target at setup/cleanup | Use P01 guarded synthetic resources only for tests; no ordinary private/demo fallback |
| Later UI/domain/keyed/host consumers | Downstream before affected feature/admission/release | S02 UI/private epochs/settings; P03/P08/P10 actual plan consumers; P04 full accepted/marker path; P13 host/operator proof | UNBOUND later atomic associations; NOT RUN | Shared helper is not full consumer/host acceptance | Preserve exact later scope stated in objective/handoff; no unsafe early dispatch |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/infrastructure/sessions/; config/env.ts; http security/session middleware | PLANNED; extend P01 actual store | Fixed deadlines/payload/cookie/adapter options, trusted clocks and write/bootstrap guards | No production MemoryStore, sliding fallback, new business session fields or public test switches |
| backend/src/modules/auth/ real bootstrap route/controller/service | PLANNED | GET /api/v1/auth/csrf exact DTO/save-before-token, throttle and no HEAD fallback | No user/workspace provision/private grant or unsupported demo bootstrap |
| backend/tests/unit/ security matrices; integration/ real agent/store/bootstrap/token cases | PLANNED | Actual persistence/expiry/touch/read-only/method/origin/token failures | No globally fake MongoDB/network/TTL clock, no raw security-state capture |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use actual P01 compatible connect-mongo and D29 native shape/index. Enforce resave:false/saveUninitialized:false/rolling:false, explicit anonymous 10-minute/authenticated 8-hour deadlines and correct selected cookie profile without extra session fields.
2. Implement GET /auth/csrf admission before allocation: exact D13 same-origin API-fetch metadata/fallback, independent 60-per-IP-per-minute bound, no query/body and no framework HEAD allocation.
3. Reuse valid token/deadline; create and persist a new anonymous session/token only when appropriate, never copying expired authenticated identity. Generate 32 random bytes/43 canonical base64url chars and return only exact no-store Bootstrap after save.
4. Implement protected-write exact Origin or absent-Origin Referer fallback, Fetch Metadata and constant-time valid session-bound X-CSRF-Token comparison. Present invalid Origin cannot be rescued; SameSite/headers are not token replacements.
5. Preserve fixed application/cookie/store expires on set/touch/bootstrap/read. Reject expired state before TTL deletion; no ordinary GET/HEAD/OPTIONS/demo/health allocation or identity save.
7. Keep current private authority and regenerated login in T005/T006; no dummy owner or permissive middleware to make bootstrap tests look authenticated.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S01-T004-AC-001 | Allowed bootstrap | Persisted exact token/anonymous deadline returned with no business/private effect; repeat valid fetch reuses token/deadline | AS-014-C04; D30 section 7 | P02-S01-T004-VERIFY-001 |
| P02-S01-T004-AC-002 | Forbidden origin/fetch/method or throttle | Exact denial/429/Allow behavior before allocation; no HEAD csrf fallback or accidental session on OPTIONS/health/demo | AS-014-C04/C05; D13 section 6 | P02-S01-T004-VERIFY-002 |
| P02-S01-T004-AC-003 | Protected write token/origin invalid | Missing/mismatched/expired/old-context token or unverifiable origin/fetch cannot invoke business handler | NFR-002; D30 section 3 | P02-S01-T004-VERIFY-003 |
| P02-S01-T004-AC-004 | Absolute set/touch/expiry boundary | Fixed application/cookie/adapter deadlines, no default 14-day/sliding extension; expired row grants no authority despite TTL lag | D12 section 7.1; D29 section 14 | P02-S01-T004-VERIFY-004 |
| P02-S01-T004-AC-005 | Store/security persistence unavailable | 503/safe failure, no returned usable token or fake private state; secret/cookie/session/token values not logged | NFR-001/014; V35-12 | P02-S01-T004-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S03-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t004). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P02-S01-T005

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement current-owner resolution and genuine mutation admission controls**

- [x] P02-S01-T005 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` @ `4700413` (uncommitted) |
| Execution/evidence | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md): owner-scoped access, retirement after disable and ordered workspace/plan/currency mutation paths. |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S03-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t005) |

#### 1. Objective and scope

Implement canonical private identity/workspace resolver and nonoptional trusted same-session mutation admission interfaces. Qualify their direct real persistence/session contract now; T006 supplies the real HTTP login and /me consumer, avoiding a circular requirement to log in before building its resolver.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-ACC-004; NFR-001/003/005; BR-022/024; AS-010-C01/C03; AS-014-C02/C04 | D12 sections 4/8; D13 sections 3-4; D29 sections 4-5; D31 sections 4/6/14.4/15-16; D30 sections 3-4 | Concrete independent branches in section 6; exact per-AC source references below | P02-S01-T005-AC-001; P02-S01-T005-AC-002; P02-S01-T005-AC-003; P02-S01-T005-AC-004; P02-S01-T005-AC-005 | Later consumer scope in section 9; no family/global completion |
| AS-018-C07; NFR-018 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/check/result/context and owning records agree | P02-S01-T005-AC-001; P02-S01-T005-AC-002; P02-S01-T005-AC-003; P02-S01-T005-AC-004; P02-S01-T005-AC-005 | Required failed/unrun branch remains open; missing records not fabricated |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S01-T002](#p02-s01-t002) | Entry before consuming earned interface | Implement exact shared security DTOs and HTTP boundary composition | DONE; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T003](#p02-s01-t003) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T004](#p02-s01-t004) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| Exact scope and independent target/run/app capability | Before every affected process/DDL/fixture/operator/data action | Authorized actual task/profile, real installed constraints and same-client ownership; runtime/operator/test credentials separated | NONE RECORDED | T001 readiness is not live-target authorization; revalidate actual target at setup/cleanup | Use P01 guarded synthetic resources only for tests; no ordinary private/demo fallback |
| Later UI/domain/keyed/host consumers | Downstream before affected feature/admission/release | S02 UI/private epochs/settings; P03/P08/P10 actual plan consumers; P04 full accepted/marker path; P13 host/operator proof | UNBOUND later atomic associations; NOT RUN | Shared helper is not full consumer/host acceptance | Preserve exact later scope stated in objective/handoff; no unsafe early dispatch |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/auth/ and workspaces/ scoped queries/control public operations | PLANNED | Authoritative configured owner/membership/workspace/authVersion/expiry and genuine conditional user/workspace fences | No guessed/default workspace, stale plan authority or optional unscoped repository |
| backend/src/http/ request-context/security types and canonical database context composition | PLANNED | Backend-only trusted context and current-session recheck before every body retry | Client DTO/TypeScript cast/ID/epoch grants no authority |
| backend/tests/unit/ and integration/ resolver/control/session-context cases | PLANNED | Real stored configured/foreign/inactive/stale session and sequential mutation-control assertions | Trusted isolated session fixture only for this bounded interface; no claim of successful public login yet |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement read resolution from actual persisted security/session state, absolute expiry/authVersion, configured user/single membership and designated active private workspace; unreadable authorities fail503, missing/ineligible state yields safe401 retirement.
2. Expose only safe exact Me/owner/workspace context mapping and backend-constructed request context. Every implemented read/write/aggregate/linked collaborator receives explicit authorized scope; no ID-only/global lookup or client role/plan switch.
3. Implement real conditional findOneAndUpdate user eligibility then workspace eligibility/applicable plan/currency Long increments with exact active/binding/authVersion/nonexhausted predicates and post-images.
4. Recheck authoritative session/expiry/CSRF before each new body attempt; dependent predicate reads follow genuine fences in the same P01 business ClientSession/monotonic budget, with original reviewed revisions retained.
5. Keep public edit revision, authVersion and internal controls distinct. Controlled credential/status writers must use same ordering; no unchanged $set/matchedCount-only/in-memory mutex as a conflict write.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S01-T005-AC-001 | Current real configured session resolved | Only exact eligible owner/workspace and current authVersion/deadline yield trusted scope/safe DTO; no foreign details | FR-ACC-004; AS-010-C01/C03 | P02-S01-T005-VERIFY-001 |
| P02-S01-T005-AC-002 | Missing/inactive/stale/unreadable authority | Generic401 and retirement for ineligibility versus503 for unavailable authority; no fallback demo/default private scope | AS-014-C02; D12 sections 4/8 | P02-S01-T005-VERIFY-002 |
| P02-S01-T005-AC-003 | Existing-workspace mutation admitted | Actual user then workspace genuine Long post-image increments and current predicates precede dependent reads in same session | BR-022; D31 section 6 | P02-S01-T005-VERIFY-003 |
| P02-S01-T005-AC-004 | Retry/exhaustion/conditional conflict | Session revalidated per body, original review retained; failure aborts all provisional controls and no sessionless fallback | D31 sections 4/14.4/15 | P02-S01-T005-VERIFY-004 |
| P02-S01-T005-AC-005 | Read/context ownership inspected | No raw hash/session/plan authority snapshot or business writes from read resolution; only backend constructs trusted context | NFR-003/014; D13 sections 3-4 | P02-S01-T005-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S03-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t005). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P02-S01-T006

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement native credential login, throttles and current-access API**

- [x] P02-S01-T006 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` @ `4700413` (uncommitted) |
| Execution/evidence | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md): native login/`me`, rotated CSRF, safe owner keys, malformed media/body denials and selected ineligible credentials. |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S03-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t006) |

#### 1. Objective and scope

Implement real POST /auth/login and GET /me with native Argon2id verification, current binding, bounded admission, regenerated persisted session/token and exact safe response. No UI or fake owner bypass substitutes for direct real API behavior.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-ACC-002/004; NFR-001/002/014; AS-014-C02/C04/C05; V34-03/V35-12 | D12 sections 6-8; D13 section 6; D29 section 14; D30 sections 3/7/14; D35 section 8.2 | Concrete independent branches in section 6; exact per-AC source references below | P02-S01-T006-AC-001; P02-S01-T006-AC-002; P02-S01-T006-AC-003; P02-S01-T006-AC-004; P02-S01-T006-AC-005; P02-S01-T006-AC-006 | Later consumer scope in section 9; no family/global completion |
| AS-018-C07; NFR-018 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/check/result/context and owning records agree | P02-S01-T006-AC-001; P02-S01-T006-AC-002; P02-S01-T006-AC-003; P02-S01-T006-AC-004; P02-S01-T006-AC-005; P02-S01-T006-AC-006 | Required failed/unrun branch remains open; missing records not fabricated |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S01-T003](#p02-s01-t003) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T004](#p02-s01-t004) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T005](#p02-s01-t005) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| Exact scope and independent target/run/app capability | Before every affected process/DDL/fixture/operator/data action | Authorized actual task/profile, real installed constraints and same-client ownership; runtime/operator/test credentials separated | NONE RECORDED | T001 readiness is not live-target authorization; revalidate actual target at setup/cleanup | Use P01 guarded synthetic resources only for tests; no ordinary private/demo fallback |
| Later UI/domain/keyed/host consumers | Downstream before affected feature/admission/release | S02 UI/private epochs/settings; P03/P08/P10 actual plan consumers; P04 full accepted/marker path; P13 host/operator proof | UNBOUND later atomic associations; NOT RUN | Shared helper is not full consumer/host acceptance | Preserve exact later scope stated in objective/handoff; no unsafe early dispatch |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/auth/ credential/login/current-access routes/controllers/services/mappers | PLANNED | Exact login and Me contracts, generic credential result and actual native verification | No public registration, role/workspace selector, bearer-token flow or password editor |
| backend/src/http/ admission/rate/key normalization and infrastructure/sessions/ regeneration/save owners | PLANNED | Selected pair/IP limits before expensive verify, exact token/ID rotation and awaited save | No Redis/shared limiter service or new session schema |
| backend/tests/integration/ login/me/store/rate tests; unit/ credential boundary tests | PLANNED | Real Supertest agents/persisted store/native hash and independent cookie/version/deadline predicates | No real credential/hash/token/cookie in logs/artifacts |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Reuse provisioned synthetic credential policy and T005 current binding resolver; implement exact normalized ASCII email and untrimmed/un-normalized bounded Unicode login password. Never echo or truncate the submitted secret.
2. Use native Argon2id verify with D12 selected costs and precomputed same-cost non-user dummy hash for syntactically valid unknown/ineligible accounts; generic public feedback, no identical network timing promise or weakened costs.
3. Apply independent process-local fixed-window5 pair/IP attempts per 15 minutes and 30/IP per 15 minutes before expensive verification, counting success/failure and unknown email consistently. Use supported IPv6-safe IP keys/bounded retention and safe429/Retry-After; actual trusted proxy profile, no guessed forwarding trust.
4. After valid credentials and current eligible binding, regenerate ID, clear prelogin identity, rotate token and set fixed 8-hour expiry; await actual authenticated-store save before LoginResult200. On regeneration/save failure ensure no usable orphan authentication and fail safely.
5. Implement GET /me/HEAD method behavior using current persisted authority, exact safe Me projection/no-store and sessionExpiresAt. It never provisions or caches authorization from a plan snapshot; outages distinct from401.
7. Record actual local/compiled/native/process scope and hand exact LoginResult/Me/security expiry to S02; production cookie/IP/proxy delivery remains separately qualified on the real host.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S01-T006-AC-001 | Valid configured login | Real native verification and regenerated persisted authenticated session precede exact200 LoginResult and eligible /me | AS-014-C02/C04; D30 section 7 | P02-S01-T006-VERIFY-001 |
| P02-S01-T006-AC-002 | Unknown/invalid/inactive/wrong version | Generic safe401 and no private result; proper dummy verification path for applicable subjects, no early account disclosure | AS-014-C02; D12 section 6 | P02-S01-T006-VERIFY-002 |
| P02-S01-T006-AC-003 | Pair/IP/bootstrap admission exhausted | Exact independent fixed-window bounds count successful/failed/unknown attempts and reject before expensive verify with 429 guidance | AS-014-C05; NFR-002 | P02-S01-T006-VERIFY-003 |
| P02-S01-T006-AC-004 | Regeneration/save/store failure | No false success/usable orphan/old prelogin authenticated credential; missing current authority401 versus unavailable 503 | D12 section 7.3; V35-12 | P02-S01-T006-VERIFY-004 |
| P02-S01-T006-AC-005 | Password/email bounds and output privacy | Exact values supported/rejected, no password trim/normalization/truncation/hash/session/token/URI leakage | NFR-001/014; D12 section 6 | P02-S01-T006-VERIFY-005 |
| P02-S01-T006-AC-006 | /me or old ID/token reused | Current access/expiry/authVersion reapplied, safe exact DTO/headers and no session allocation/business write | FR-ACC-004; AS-014-C04 | P02-S01-T006-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S03-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t006). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P02-S01-T007

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement confirmed logout, absolute expiry and session race safety**

- [x] P02-S01-T007 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` @ `4700413` (uncommitted) |
| Execution/evidence | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md); [historical compiled restart](../Evidence/P02/P02-S01-T012/20261208T062707Z-r01/README.md). |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S03-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t007) |

#### 1. Objective and scope

Implement protected confirmed logout and qualify real adapter lifetime/restart/non-resurrection behavior. Preserve the distinction between current-session destruction, all-session invalidation and an already admitted transaction.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-ACC-002; NFR-001/002/005; AS-014-C03/C04; V34-03/V35-12 | D12 section 7.1/7.4; D29 section 14; D31 section 14.4; D35 sections 8.2/11; D34 sections 4/9/11 | Concrete independent branches in section 6; exact per-AC source references below | P02-S01-T007-AC-001; P02-S01-T007-AC-002; P02-S01-T007-AC-003; P02-S01-T007-AC-004; P02-S01-T007-AC-005 | Later consumer scope in section 9; no family/global completion |
| AS-018-C07; NFR-018 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/check/result/context and owning records agree | P02-S01-T007-AC-001; P02-S01-T007-AC-002; P02-S01-T007-AC-003; P02-S01-T007-AC-004; P02-S01-T007-AC-005 | Required failed/unrun branch remains open; missing records not fabricated |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S01-T004](#p02-s01-t004) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T005](#p02-s01-t005) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T006](#p02-s01-t006) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| Exact scope and independent target/run/app capability | Before every affected process/DDL/fixture/operator/data action | Authorized actual task/profile, real installed constraints and same-client ownership; runtime/operator/test credentials separated | NONE RECORDED | T001 readiness is not live-target authorization; revalidate actual target at setup/cleanup | Use P01 guarded synthetic resources only for tests; no ordinary private/demo fallback |
| Later UI/domain/keyed/host consumers | Downstream before affected feature/admission/release | S02 UI/private epochs/settings; P03/P08/P10 actual plan consumers; P04 full accepted/marker path; P13 host/operator proof | UNBOUND later atomic associations; NOT RUN | Shared helper is not full consumer/host acceptance | Preserve exact later scope stated in objective/handoff; no unsafe early dispatch |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/auth/ logout/current session services and routes | PLANNED | POST /api/v1/auth/logout exact{} ->204 only after actual destroy, matching cookie clear | No GET logout, fake success on outage, public session management UI or fresh login side effect |
| backend/src/infrastructure/sessions/ and http session lifecycle owners | PLANNED | Actual no stale authenticated resave, absolute touch/expiry and tracked failures | Native D29 adapter shape retained; no ad hoc business session fields/collection |
| backend/tests/integration/ logout/expiry/restart/race tests and owned process support | PLANNED | Separate agents/barriers and exact persisted/session/process outcome observations | No globally fake network/TTL time or raw authenticated trace/storage |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement protected logout under real current-session security and exact D30 empty body/method contract; await store destruction then matching cookie clear before 204. Already absent/expired reconciliation uses current-access contract, not fake authenticated allocation.
2. Inspect locked express-session/connect-mongo set/touch/regeneration/save behavior in actual composition. Eliminate ordinary handler identity saves/expiry extensions; prevent stale loaded requests from restoring a usable destroyed ID without changing D29 adapter schema.
6. Retain exact server-side outcome/current-access inspection path for response-lost logout; S02 must mask private content and show unconfirmed sign-out without auto-reopening. This task does not implement client epochs/UI.
7. Record actual local native signal/process/store context and safe session predicates; actual deployed edge, key rotation/recovery and host shutdown remain P13.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S01-T007-AC-001 | Protected logout confirmed | Actual current session destroyed and matching cookie cleared before 204; new replay denied, another valid owner session unaffected | AS-014-C03; D30 section 7 | P02-S01-T007-VERIFY-001 |
| P02-S01-T007-AC-002 | Old ordinary request overlaps destroy | No post-destroy usable authenticated resurrection via actual set/touch/resave; admitted prior transaction outcome remains independent | D12 section 7.4; D31 section 14.4 | P02-S01-T007-VERIFY-002 |
| P02-S01-T007-AC-003 | Absolute deadline reached/touched | Reads/activity/bootstrap do not extend deadlines; application denies expiry despite retained TTL row | AS-014-C04; D29 section 14 | P02-S01-T007-VERIFY-003 |
| P02-S01-T007-AC-004 | Process restarts with unchanged keys/store | Unexpired eligible persisted session survives; invalid/expired/missing state does not become access | V35-12; D35 section 8.2 | P02-S01-T007-VERIFY-004 |
| P02-S01-T007-AC-005 | Destroy/store/delivery unconfirmed | No false204/server logout claim; outage remains safe503/unresolved; no identity allocation or automatic login | AS-014-C03; NFR-001 | P02-S01-T007-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S03-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t007). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P02-S01-T008

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement explicit credential recovery and controlled eligibility invalidation**

- [x] P02-S01-T008 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` @ `4700413` (uncommitted) |
| Execution/evidence | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md): `authVersion` advance, old session/password denied, replacement login, and disable/reactivate through the service. |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S03-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t008) |

#### 1. Objective and scope

Implement the separate guarded recoverOwner interface and canonical credential/status invalidation behavior with local real session proof. This does not authorize a real private recovery, host/custody action or in-app reset flow.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-001/005/014; AS-014-C01/C02/C03/C04; V35-06; SG-03 | D12 sections 4-7; D29 sections 4-5; D31 sections 6/14.4; D35 sections 5.4/10.1-10.3; D36 controlled recovery | Concrete independent branches in section 6; exact per-AC source references below | P02-S01-T008-AC-001; P02-S01-T008-AC-002; P02-S01-T008-AC-003; P02-S01-T008-AC-004; P02-S01-T008-AC-005 | Later consumer scope in section 9; no family/global completion |
| AS-018-C07; NFR-018 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/check/result/context and owning records agree | P02-S01-T008-AC-001; P02-S01-T008-AC-002; P02-S01-T008-AC-003; P02-S01-T008-AC-004; P02-S01-T008-AC-005 | Required failed/unrun branch remains open; missing records not fabricated |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S01-T003](#p02-s01-t003) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T005](#p02-s01-t005) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T006](#p02-s01-t006) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T007](#p02-s01-t007) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| Exact scope and independent target/run/app capability | Before every affected process/DDL/fixture/operator/data action | Authorized actual task/profile, real installed constraints and same-client ownership; runtime/operator/test credentials separated | NONE RECORDED | T001 readiness is not live-target authorization; revalidate actual target at setup/cleanup | Use P01 guarded synthetic resources only for tests; no ordinary private/demo fallback |
| Later UI/domain/keyed/host consumers | Downstream before affected feature/admission/release | S02 UI/private epochs/settings; P03/P08/P10 actual plan consumers; P04 full accepted/marker path; P13 host/operator proof | UNBOUND later atomic associations; NOT RUN | Shared helper is not full consumer/host acceptance | Preserve exact later scope stated in objective/handoff; no unsafe early dispatch |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/scripts/recoverOwner.ts; dedicated recovery config/target boundary | PLANNED D35 exact interface | Explicit plan/apply/verify and expected target, protected new-password input, no recovery-by-provision-rerun | No HTTP reset/signup/credential editor or secret CLI value |
| backend/src/modules/auth/ and workspaces/ canonical controlled change services/public operations | PLANNED | Atomic credential/authVersion/eligibility ordering and explicit controlled status-change primitives as required | No membership/email/plan/currency/private record reassignment or public status UI |
| backend/tests/integration/ credential/invalidation/operator-mode/race cases | PLANNED | Real normal login before/after recovery, multiple old-session denial and actual admission order | Synthetic owned target only; host procedure/custody/restore requalification P13 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement D35 dedicated recovery profile/expect-target/mode separation and real read-only plan/verify classification of the exact existing configured owner. Never adopt a matching email/name or reset partial relationships.
2. Validate separately supplied new password under D12 and hash outside retried DB work. Under documented maintenance/operator composition, atomically replace credential and advance authVersion with genuine user/workspace ordering.
3. Preserve email/membership/plan/base currency/business data and exact canonical identity. A normal provision rerun remains unchanged even after recovery; changed initial env defaults never replace this command.
4. Provide only needed canonical controlled eligibility/status invalidation interfaces. Disable/credential/membership-affecting changes advance authVersion as owned; normal profile/stock controls do not. Tests never patch these fields around required controls.
7. For lost recovery response inspect actual credential/authVersion under protected procedure before deliberate further action; no blind repeated apply or stock-operation ledger. Record safe local proof and exact remaining P13 operational custody/host scope.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S01-T008-AC-001 | Guarded recovery accepted | Exact configured credential/authVersion change commits atomically, replacement works via normal login, all prior sessions denied | V35-06; NFR-001 | P02-S01-T008-VERIFY-001 |
| P02-S01-T008-AC-002 | Ordinary provision rerun or wrong/partial target | Provision never resets credential; recovery rejects wrong identity/target/profile without repair/adoption or private data change | AS-014-C01; D35 section 10.3 | P02-S01-T008-VERIFY-002 |
| P02-S01-T008-AC-003 | Controlled disable/reactivation or credential race | Old-version access never revives; real mutation admission has one valid ordered outcome, no stale control bypass | D31 section 14.4; AS-014-C02/C03 | P02-S01-T008-VERIFY-003 |
| P02-S01-T008-AC-004 | Read-only mode or injected failure | Plan/verify no hash/session/data mutation; definite failure rolls back credential/control changes; possible commit remains unresolved | D35 sections 10.1/10.3; NFR-005 | P02-S01-T008-VERIFY-004 |
| P02-S01-T008-AC-005 | Secrets/service/operational boundary reviewed | No secret CLI/browser/log/evidence or public reset route; same core services preserved for authorized P13 procedure | NFR-014; D35/D36 | P02-S01-T008-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S03-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t008). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P02-S01-T009

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement the authoritative catalog, scoped usage queries and billing read**

- [x] P02-S01-T009 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` @ `4700413` (uncommitted) |
| Execution/evidence | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md); [catalog contract evidence](../Evidence/P02/P02-S01-T002/20261208T070500Z-r01/README.md). |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S03-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t009) |

#### 1. Objective and scope

Implement the single finite server plan catalog/policy and bounded canonical usage/blocker read surface, including GET /billing. T010 adds actual plan writes and Pro transition integration on the same implementation.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-ACC-004; FR-PLN-001/002 supporting; BR-026/027; AS-011-C01; AS-012-C01/C06; V34-16 | D24 sections 3-4/6-7/9/11; D29 workspace/warehouse/transfer fields; D30 sections 4-5/7/14; D31 section 16.1 | Concrete independent branches in section 6; exact per-AC source references below | P02-S01-T009-AC-001; P02-S01-T009-AC-002; P02-S01-T009-AC-003; P02-S01-T009-AC-004; P02-S01-T009-AC-005 | Later consumer scope in section 9; no family/global completion |
| AS-018-C07; NFR-018 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/check/result/context and owning records agree | P02-S01-T009-AC-001; P02-S01-T009-AC-002; P02-S01-T009-AC-003; P02-S01-T009-AC-004; P02-S01-T009-AC-005 | Required failed/unrun branch remains open; missing records not fabricated |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S01-T002](#p02-s01-t002) | Entry before consuming earned interface | Implement exact shared security DTOs and HTTP boundary composition | DONE; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T005](#p02-s01-t005) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T006](#p02-s01-t006) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| Exact scope and independent target/run/app capability | Before every affected process/DDL/fixture/operator/data action | Authorized actual task/profile, real installed constraints and same-client ownership; runtime/operator/test credentials separated | NONE RECORDED | T001 readiness is not live-target authorization; revalidate actual target at setup/cleanup | Use P01 guarded synthetic resources only for tests; no ordinary private/demo fallback |
| Later UI/domain/keyed/host consumers | Downstream before affected feature/admission/release | S02 UI/private epochs/settings; P03/P08/P10 actual plan consumers; P04 full accepted/marker path; P13 host/operator proof | UNBOUND later atomic associations; NOT RUN | Shared helper is not full consumer/host acceptance | Preserve exact later scope stated in objective/handoff; no unsafe early dispatch |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/policies/planPolicy.ts; modules/billing/ read/catalog service/controller/mapper/public surface | PLANNED | Authoritative supplied facts, exact Billing DTO and one bounded primary observation | No client/session price/cap authority, payment ledger, persisted usage counter or extra service |
| modules/workspaces/warehouses/transfers/ canonical scoped public read collaborators | PLANNED using P01 installed models | Canonical active count and Draft/InTransit predicates with safe bounded blocker examples | No dependency on future controllers, raw sibling models or invented transfer/warehouse CRUD |
| backend/tests/unit/ catalog/policy/oracle; integration/ billing read/observation cases | PLANNED | Independent Starter/catalog/allowed metadata read and policy boundaries; actual Pro service cases T010 | No direct plan patch or fabricated InTransit/physical accepted history |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement finite D24 Starter/Pro catalog: one seat, caps 1/3, illustrative0/2900USD/month, simulated mode, common operations/reports and Pro transfer/CSV policy. Keep catalog separate from workspace money/currency lock.
2. Implement pure policy from authoritative supplied facts; unknown plan/mode/unreadable facts fail safely, never defaultPro or invent free capacity.
3. Compose scoped canonical warehouse active counts and transfer Draft/InTransit counts after correct trusted context; no materialized counters/page-count/selected-warehouse shortcut. Use narrow canonical public collaborators and no circular billing-controller dependency.
4. Implement GET /billing exactD30 projection/observation/catalog/blocker/provenance shape from one bounded primary snapshot; required read failure is unavailable, never zero/partial success.
5. Represent all downgrade blockers including0active/exactly1 requirement, multiwarehouse and unfinishedstate totals/safe examples. Starter at0active is valid; same-plan policy does not apply effective-downgrade blockers.
7. Hand same catalog/query/service interfaces to T010 and later P03/P08/P10/P11; record remaining real domain/CSV/history/UI integration.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S01-T009-AC-001 | Catalog/policy evaluated | Exact finite0/2900USD, one seat/caps 1/3/common operations/Pro gates and no currency/stock/payment effect | AS-011-C01; AS-012-C06; D24 section 3 | P02-S01-T009-VERIFY-001 |
| P02-S01-T009-AC-002 | Current Starter billing read | Actual authorized GET returns exact safe canonical current facts/observation with valid zero setup and no allocation/business effect | FR-ACC-004; D30 section 7 | P02-S01-T009-VERIFY-002 |
| P02-S01-T009-AC-003 | Required read fails or races | One bounded primary observation or explicit unavailable, no fabricated zero/mixed snapshot/partial result | D31 section 16.1; D24 section 4 | P02-S01-T009-VERIFY-003 |
| P02-S01-T009-AC-004 | Downgrade predicate/blocker categories | Exact-one and every Draft/InTransit policy category/totals/safe examples; impossible transfer-only case labeled | AS-012-C01; BR-027 | P02-S01-T009-VERIFY-004 |
| P02-S01-T009-AC-005 | Scope/dependency/authority boundary | No foreign count/link/provenance/plan authority snapshot or direct plan mutation; canonical owners and later consumer ports explicit | NFR-003/014; D24 section 11 | P02-S01-T009-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S03-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t009). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P02-S01-T010

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement guarded simulated plan changes and transactional consumer ports**

- [x] P02-S01-T010 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` @ `4700413` (uncommitted) |
| Execution/evidence | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md): live plan transitions and zero-warehouse denial; unfinished transfers modeled only by pure policy vectors. |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S03-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t010) |

#### 1. Objective and scope

Implement POST /billing/change-plan and complete the early shared transactional plan service required before Pro-dependent consumers. Preserve source revision/no-op/unknown semantics without implementing warehouse/transfer/CSV endpoints or P11 billing UI.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PLN-001..004 supporting; BR-022/026/027; AS-011-C03/C05; AS-012-C01/C02/C05/C06; V31-12/V34-16 | D24 sections 3-9/11-12; D29 plan/provenance/controls; D30 section 7; D31 sections 4/6/14.3/15 | Concrete independent branches in section 6; exact per-AC source references below | P02-S01-T010-AC-001; P02-S01-T010-AC-002; P02-S01-T010-AC-003; P02-S01-T010-AC-004; P02-S01-T010-AC-005; P02-S01-T010-AC-006; P02-S01-T010-AC-007 | Later consumer scope in section 9; no family/global completion |
| AS-018-C07; NFR-018 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/check/result/context and owning records agree | P02-S01-T010-AC-001; P02-S01-T010-AC-002; P02-S01-T010-AC-003; P02-S01-T010-AC-004; P02-S01-T010-AC-005; P02-S01-T010-AC-006; P02-S01-T010-AC-007 | Required failed/unrun branch remains open; missing records not fabricated |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S01-T005](#p02-s01-t005) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T006](#p02-s01-t006) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T009](#p02-s01-t009) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| Exact scope and independent target/run/app capability | Before every affected process/DDL/fixture/operator/data action | Authorized actual task/profile, real installed constraints and same-client ownership; runtime/operator/test credentials separated | NONE RECORDED | T001 readiness is not live-target authorization; revalidate actual target at setup/cleanup | Use P01 guarded synthetic resources only for tests; no ordinary private/demo fallback |
| Later UI/domain/keyed/host consumers | Downstream before affected feature/admission/release | S02 UI/private epochs/settings; P03/P08/P10 actual plan consumers; P04 full accepted/marker path; P13 host/operator proof | UNBOUND later atomic associations; NOT RUN | Shared helper is not full consumer/host acceptance | Preserve exact later scope stated in objective/handoff; no unsafe early dispatch |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/billing/ guarded change service/route/controller and canonical workspaces/ public persistence | PLANNED | Real user/workspace/plan controls, original planRevision and atomic plan/provenance result | No duplicate plan engine, payment side effect, materialized usage or posting_operations entry |
| backend/src/policies/planPolicy.ts and warehouse/transfer scoped usage collaborator interfaces | PLANNED T009 continuation | After-control canonical eligibility/counts/unfinished predicates and narrow consumer ports | Future feature writes must share boundary, not client policy or billing controller imports |
| backend/tests/integration/ plan change/race/rollback/response-loss; unit/ policy branches | PLANNED | Actual real service upgrade/downgrade/no-op/stale and independent record oracle | Every Pro test change via service; real transfer/history/CSV scenarios later through normal domain services |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement exact PlanInput target/expectedRevision and protected current access/CSRF admission; no price, cap, mode, actor, workspace or privileged fields accepted.
2. Use T005 real user->workspace eligibility/planControlRevision boundary in P01 bounded same-session runner; read canonical usage/unfinished facts after that control write and recheck original reviewed planRevision.
3. Implement Starter->Pro, valid exactly-one/no-unfinished Pro->Starter, all blocker categories and fresh same-target changed:false. Stale remains409 even if target matches or away-and-back; no public planRevision/provenance advancement for no-op, internal genuine control touches remain truthful.
4. Atomically update only selected plan/material planRevision/last-change trusted provenance and required controls. No warehouse/archive/transfer/stock/reservation/currency lock/history cleanup, payment or accepted-operation ledger.
5. Return committed exact Billing only when known; known acceptance survives later response/diagnostic/read refresh failure. Non-ledger uncertain delivery requires canonical current plan/revision/provenance inspection, no automatic retry/rebase/stock marker or equality-as-proof of old intent.
7. Keep actual warehouse final-slot/archive, new transfer/end-transit, accepted transfer replay and CSV pre-header races assigned to P03/P08/P10/P11 on the same complete service. Test all source predicates now at honest available layers; do not invent an impossible reachable fixture or fake posted history.
8. Bind actual user/workspace/control/plan/public revision/material/no-effect observations and expose canonical checked policy/control ports to S02/later consumers.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S01-T010-AC-001 | Eligible upgrade/downgrade command | Real protected service commits exact plan/new planRevision/trusted provenance with unchanged unrelated private/stock/currency facts | AS-011-C03; AS-012-C02/C06 | P02-S01-T010-VERIFY-001 |
| P02-S01-T010-AC-002 | Blocked downgrade or missing usage | Every applicable category reported safely, zeroactive rejected, no partial plan/provenance/business cleanup | AS-012-C01; BR-027 | P02-S01-T010-VERIFY-002 |
| P02-S01-T010-AC-003 | Fresh same target/stale/away-back | Fresh no-op preserves material revision/time/provenance; stale conflicts even if same target, no automatic original-intent rebase | D24 section 5; D30 section 7 | P02-S01-T010-VERIFY-003 |
| P02-S01-T010-AC-004 | Reviewed commands/eligibility change overlap | One valid ordered result, genuine controls/current authority and original review; no lost update or no-op fence | AS-011-C05; AS-012-C05 supporting; D31 section 6 | P02-S01-T010-VERIFY-004 |
| P02-S01-T010-AC-005 | Fault after material/control write | Definite abort restores complete plan/control/material state, no skipped evidence/remainder commit | NFR-005; D31 sections 4/15 | P02-S01-T010-VERIFY-005 |
| P02-S01-T010-AC-006 | Known/unknown response outcome | Known commit stays accepted; lost delivery unresolved until current-authorized inspection, no blind retry/new ledger or false earlier-no-effect claim | BR-023 supporting; D24 section 8 | P02-S01-T010-VERIFY-006 |
| P02-S01-T010-AC-007 | Early consumer interface reviewed | Canonical server policy/controls usable now and every Pro fixture uses service; later actual slot/transfer/CSV/history/UI proof remains open | SG-03; P02-EXIT-013 | P02-S01-T010-VERIFY-007 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S03-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t010). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P02-S01-T011

**Qualify private workspace isolation and demo denial boundaries — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S03-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t011) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P02-S01-T012

**Qualify the integrated authentication, control and plan API foundation — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S03-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t012) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P02-S01-T013

**Reconcile sprint evidence and the exact S02 and feature handoffs — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S03-T013](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t013) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.


## 8. Sprint implementation completion

All active implementation tasks must be DONE with their scoped consumers and buildability intact. Migrated routing entries are excluded. Pending P14 checks do not block this sprint. Briefly record source changes, real implementation blockers and the exact next action; regenerate progress.

## Legacy section anchors

<a id="p02-s01---owner-provisioning-sessions-and-workspace-isolation"></a>
<a id="1-sprint-objective-outcomes-and-scope"></a>
<a id="2-authority-and-exact-contract-reading"></a>
<a id="3-requirement-and-acceptance-contribution"></a>
<a id="31-exact-s01-interfaces-and-consumer-ownership"></a>
<a id="32-safety-proof-staging-and-real-fixture-limits"></a>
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

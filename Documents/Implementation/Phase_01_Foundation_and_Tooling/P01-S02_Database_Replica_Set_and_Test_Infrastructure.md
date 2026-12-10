# P01-S02 - Database replica set and test infrastructure

> Implementation status: DONE
> Work mode: IMPLEMENTATION; qualification belongs to P14-S02
> Updated: 2026-12-10 (Asia/Calcutta)

## 1. Sprint objective, outcomes and scope

Deliver the implementation outcomes in the active task index below. Inspect real prerequisite code and owning specifications before use. P00 establishes the requirements/contracts baseline; it does not claim application behavior. P12 addresses known implementation gaps; P13 prepares deployment tooling and drafts. Actual deployment/publication is separately authorized.

P00–P13 DONE means implementation complete and buildable. Test authoring/execution, evidence, browser/AT qualification and formal reconciliation are owned by [P14](../Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md). Continue dependency-ready development without requesting a qualification-mode decision.

## 2. Authority and exact contract reading

Read [AGENTS](../../../AGENTS.md), [protocol](../AGENT_PROTOCOL.md), [phase](00_Phase_Plan.md), [master](../00_Master_Implementation_Plan.md) and each task's exact contracts. Product behavior, storage/wire rules, transaction safety, accessibility implementation and runtime recovery remain required.

## 5. Task index and intended execution order

| Task | Implementation outcome | Status / kind | P14 qualification owner |
| --- | --- | --- | --- |
| [P01-S02-T001](#p01-s02-t001) | Verify the consumed S01 handoff and define the owned local/test profile | DONE | [P14-S02-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t010) |
| [P01-S02-T002](#p01-s02-t002) | Implement the run supervisor the owned real replica set | DONE | [P14-S02-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t011) |
| [P01-S02-T003](#p01-s02-t003) | Implement compatible bounded database clients and explicit session context | DONE | [P14-S02-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t012) |
| [P01-S02-T004](#p01-s02-t004) | Implement canonical models and explicit non-destructive schema setup | DONE | [P14-S02-T013](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t013) |
| [P01-S02-T005](#p01-s02-t005) | Qualify raw BSON, validators and installed identity constraints | MIGRATED | [P14-S02-T014](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t014) |
| [P01-S02-T006](#p01-s02-t006) | Implement persistent session adapter and connected maintenance lifecycle | DONE | [P14-S02-T015](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t015) |
| [P01-S02-T007](#p01-s02-t007) | Implement the bounded Core transaction runner | DONE | [P14-S02-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t016) |
| [P01-S02-T008](#p01-s02-t008) | Implement checked persistence, genuine controls and coherent read primitives | DONE | [P14-S02-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t017) |
| [P01-S02-T009](#p01-s02-t009) | Complete isolated integration fixtures, fault seams and safe teardown | MIGRATED | [P14-S02-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t018) |
| [P01-S02-T010](#p01-s02-t010) | Qualify integrated foundation and record the exact P02 handoff | MIGRATED | [P14-S02-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t019) |

## 6. Atomic tasks

### P01-S02-T001

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Verify the consumed S01 handoff and define the owned local/test profile**

- [x] P01-S02-T001 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Agent (P01 session); completed 2026-12-07 |
| Branch/worktree/change context | `codex/p01-foundation-tooling`; ops/local profile authored |
| Execution/evidence | `Evidence/P01/P01-S02-T001/20261207T065000Z-r01/` |
| Blocking condition | None; mongod install owned by T002 |
| Qualification owner | [P14-S02-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t010) |

#### 1. Objective and scope

Establish the actual usable package/config/app/test producer and exact non-secret profile needed to begin this sprint. This is readiness inspection and source/procedure work, not a live database, credential or completed-schema claim.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included implemented capability | Establish the actual usable package/config/app/test producer and exact non-secret profile needed to begin this sprint. This is readiness inspection and source/procedure work, not a live database, credential or completed-schema claim. | NFR-005/NFR-011/NFR-012; AS-018-C01/C06/C07 supporting scope; SG-01/SG-02; P01-GATE-004/005 |
| Consumed interface and exact source | D03 selected graph; D04 sections 5-8/10-12; D34 sections 3-4; D35 sections 4-7/10; S01 T001-T008; P00-S02 section 3.3 | Same canonical owner; current inspected implementation absent |
| Later boundary / receiving owner | T002 may establish only the verified owned local/test resources; no schema or transaction success is earned by this task. | No application/AS/V/domain/host/release completion inferred |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-011; AS-018-C01; P01-GATE-004 | D03 selected graph; D04 sections 5-8/10-12; D34 sections 3-4; D35 sections 4-7/10; S01 T001-T008; P00-S02 section 3.3 | Actual S01 producer inspected -> Built contracts and runtime graph/config/injectable no-side-effect factory/check interfaces are present and scoped evidence matches their change context; missing prerequisite prevents dependent execution | P01-S02-T001-AC-001 | T002 may establish only the verified owned local/test resources; no schema or transaction success is earned by this task. |
| D35 section 6.1; SG-02 | D03 selected graph; D04 sections 5-8/10-12; D34 sections 3-4; D35 sections 4-7/10; S01 T001-T008; P00-S02 section 3.3 | Selected local profile reviewed -> Procedure states exact selected binary/version, separate dev/test target, loopback/member/profile and absolute data/log/port/auth ownership; no assumed container or floating patch | P01-S02-T001-AC-002 | T002 may establish only the verified owned local/test resources; no schema or transaction success is earned by this task. |
| D34 section 4; D35 sections 5-6/10 | D03 selected graph; D04 sections 5-8/10-12; D34 sections 3-4; D35 sections 4-7/10; S01 T001-T008; P00-S02 section 3.3 | Missing/unsafe source or target -> Exact affected prerequisite remains open; no unknown-process reuse, private/deployed fallback, secret defaults or fabricated current target | P01-S02-T001-AC-003 | T002 may establish only the verified owned local/test resources; no schema or transaction success is earned by this task. |
| P00-S02 section 3.3; DEC-019/BLK-002 | D03 selected graph; D04 sections 5-8/10-12; D34 sections 3-4; D35 sections 4-7/10; S01 T001-T008; P00-S02 section 3.3 | Only report illustration unresolved -> Needed foundation contracts are checked independently; no false full P00/S02 completion or unrelated blanket stop | P01-S02-T001-AC-004 | T002 may establish only the verified owned local/test resources; no schema or transaction success is earned by this task. |
| AS-018-C07; protocol/D37 | D03 selected graph; D04 sections 5-8/10-12; D34 sections 3-4; D35 sections 4-7/10; S01 T001-T008; P00-S02 section 3.3 | Readiness handoff recorded -> T002 receives actual non-secret profile, producer context and ownership checks still required before action | P01-S02-T001-AC-005 | T002 may establish only the verified owned local/test resources; no schema or transaction success is earned by this task. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P01-S01-T001](P01-S01_Repository_Tooling_and_Application_Scaffolds.md#p01-s01-t001); [P01-S01-T002](P01-S01_Repository_Tooling_and_Application_Scaffolds.md#p01-s01-t002); [P01-S01-T003](P01-S01_Repository_Tooling_and_Application_Scaffolds.md#p01-s01-t003); [P01-S01-T004](P01-S01_Repository_Tooling_and_Application_Scaffolds.md#p01-s01-t004); [P01-S01-T005](P01-S01_Repository_Tooling_and_Application_Scaffolds.md#p01-s01-t005); [P01-S01-T006](P01-S01_Repository_Tooling_and_Application_Scaffolds.md#p01-s01-t006); [P01-S01-T007](P01-S01_Repository_Tooling_and_Application_Scaffolds.md#p01-s01-t007); [P01-S01-T008](P01-S01_Repository_Tooling_and_Application_Scaffolds.md#p01-s01-t008) | Inspect before dependent implementation | Actual selected packages/contracts/config/app/build/check interfaces and S01 scoped handoff, not live DB success before harness | NOT RUN; all eight S01 tasks NOT STARTED at inspected authoring baseline | No runtime/tooling/producer proof exists; verify or complete relevant authorized producer first | Read actual S01 state/evidence; documentation authoring here remains allowed |
| Root scope/protocol and actual target/run context | Before each affected action | Actual task/worktree/one-active-owner; independent target/capability/constraints at the appropriate stage | NONE RECORDED; no implementation/environment action performed | Target setup/constraint installation are earned outputs, not requirements before building themselves | T002 establishes guarded target; T004 installs/inspects constraints before ordinary fixtures; revalidate before cleanup |
| P02 current-owner/access/plan and P04 accepted/stock services | Downstream before protected/private/physical consumer | Real authoritative services and full accepted coordinator, no fake owner/session/direct stock writer | UNBOUND later atomic association; NOT RUN | Later included scope is not waived by an infrastructure helper | Preserve fail-closed admission and exact later ownership |

#### 4. Existing implementation and expected files

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect current instructions, Git/worktree/status and actual S01 task/evidence records. Verify T001-T008 required consumed package/config/factory/test/build interfaces instead of trusting authored tasks or historical source snapshots.
2. Read actual resolved selected Mongoose/driver/connect-mongo graph and D29/D31/D34/D35 contracts; record incompatibilities in their owners before dependent code. Do not choose another version, container, paid service or runtime silently.
3. Document D35 selected MongoDB Community 8.0.38, stockroom-local, loopback localhost:27017 and stockroom_local developer profile. Keep generated stockroom_test_<32hexRunID> worker targets separate; explicitly record local auth choice and verified absolute data/log/binary/port ownership.
4. Define the supervisor-held run capability, independent expected target descriptor/app binding, exact forbidden normal/private/deployed targets and safety checkpoints for T002. Do not print real URIs, credentials or accept public run IDs as authority.
5. Document exact native procedure and provenance/FCV/primary checks; if port/path is occupied inspect ownership before an explicit profile change. Do not stop/reuse unknown processes, initialize existing unknown data, provision users or start the service in this task.
6. Verify no source conflict affecting this scope. Preserve C32-01/DEC-019/BLK-002's unrelated report-only hold while checking every safe-test clause actually consumed. Record readiness, missing capability and next T002 action.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S02-T001-AC-001 | Actual S01 producer inspected | Built contracts and runtime graph/config/injectable no-side-effect factory/check interfaces are present and scoped evidence matches their change context; missing prerequisite prevents dependent execution | NFR-011; AS-018-C01; P01-GATE-004 | P01-S02-T001-VERIFY-001 |
| P01-S02-T001-AC-002 | Selected local profile reviewed | Procedure states exact selected binary/version, separate dev/test target, loopback/member/profile and absolute data/log/port/auth ownership; no assumed container or floating patch | D35 section 6.1; SG-02 | P01-S02-T001-VERIFY-002 |
| P01-S02-T001-AC-003 | Missing/unsafe source or target | Exact affected prerequisite remains open; no unknown-process reuse, private/deployed fallback, secret defaults or fabricated current target | D34 section 4; D35 sections 5-6/10 | P01-S02-T001-VERIFY-003 |
| P01-S02-T001-AC-004 | Only report illustration unresolved | Needed foundation contracts are checked independently; no false full P00/S02 completion or unrelated blanket stop | P00-S02 section 3.3; DEC-019/BLK-002 | P01-S02-T001-VERIFY-004 |
| P01-S02-T001-AC-005 | Readiness handoff recorded | T002 receives actual non-secret profile, producer context and ownership checks still required before action | AS-018-C07; protocol/D37 | P01-S02-T001-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S02-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t010). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P01-S02-T002

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement the run supervisor the owned real replica set**

- [x] P01-S02-T002 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Execution/evidence | Evidence/P01 + P02-S01-T001 hardening |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S02-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t011) |

#### 1. Objective and scope

Create the minimal safe supervisor/target capability infrastructure and actual selected loopback replica set needed by every subsequent setup/test. It must already guard process, namespace and cleanup ownership; T009 later extends this same harness.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included implemented capability | Create the minimal safe supervisor/target capability infrastructure and actual selected loopback replica set needed by every subsequent setup/test. It must already guard process, namespace and cleanup ownership; T009 later extends this same harness. | NFR-005/NFR-012; AS-018-C06 supporting scope; V34-02/V35-04 guarded-target branches; SG-02; P01-EXIT-010 |
| Consumed interface and exact source | D34 sections 3-4/16; D35 sections 6/10.1; D04 sections 10-12 | Same canonical owner; current inspected implementation absent |
| Later boundary / receiving owner | T003 obtains a proven selected real replica set and exact ephemeral target capability; constraints/fixtures remain absent until T004. | No application/AS/V/domain/host/release completion inferred |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| D35 section 6.1; NFR-005 | D34 sections 3-4/16; D35 sections 6/10.1; D04 sections 10-12 | Selected server actually started -> Actual selected version/FCV, set/member and writable primary are independently observed on owned loopback data/log/port resources | P01-S02-T002-AC-001 | T003 obtains a proven selected real replica set and exact ephemeral target capability; constraints/fixtures remain absent until T004. |
| D34 section 4.1; D35 section 6.2 | D34 sections 3-4/16; D35 sections 6/10.1; D04 sections 10-12 | Missing/wrong/forged capability or target -> Setup/writes/cleanup deny before mutation, including prefix-only names, normal stockroom_local, mismatched app/worker and forbidden targets | P01-S02-T002-AC-002 | T003 obtains a proven selected real replica set and exact ephemeral target capability; constraints/fixtures remain absent until T004. |
| SG-02; D31 section 4.1 | D34 sections 3-4/16; D35 sections 6/10.1; D04 sections 10-12 | Standalone or unexpected set/profile -> Target is not accepted for transaction tests; no fallback to ordinary dev/demo/private DB or relaxed checks | P01-S02-T002-AC-003 | T003 obtains a proven selected real replica set and exact ephemeral target capability; constraints/fixtures remain absent until T004. |
| D35 section 6.1; protocol section 9.2 | D34 sections 3-4/16; D35 sections 6/10.1; D04 sections 10-12 | Process/path/port ownership changed -> No unknown process is stopped, path recursively cleared or new target adopted automatically; precise conflict retained | P01-S02-T002-AC-004 | T003 obtains a proven selected real replica set and exact ephemeral target capability; constraints/fixtures remain absent until T004. |
| D34 section 4.3; P01-GATE-006 | D34 sections 3-4/16; D35 sections 6/10.1; D04 sections 10-12 | Owned stage ends/fails -> Resources are tracked and closed only under revalidated same-run ownership; evidence/uncertainty survives unsafe teardown | P01-S02-T002-AC-005 | T003 obtains a proven selected real replica set and exact ephemeral target capability; constraints/fixtures remain absent until T004. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P01-S02-T001](#p01-s02-t001) | Entry before consuming produced interface | Verify the consumed S01 handoff and define the owned local/test profile | DONE; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| Root scope/protocol and actual target/run context | Before each affected action | Actual task/worktree/one-active-owner; independent target/capability/constraints at the appropriate stage | NONE RECORDED; no implementation/environment action performed | Target setup/constraint installation are earned outputs, not requirements before building themselves | T002 establishes guarded target; T004 installs/inspects constraints before ordinary fixtures; revalidate before cleanup |
| P02 current-owner/access/plan and P04 accepted/stock services | Downstream before protected/private/physical consumer | Real authoritative services and full accepted coordinator, no fake owner/session/direct stock writer | UNBOUND later atomic association; NOT RUN | Later included scope is not waived by an infrastructure helper | Preserve fail-closed admission and exact later ownership |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| ops/local/ native procedure/helpers | PLANNED | Selected binary/provenance/absolute data-log path/start/init/stop and primary/topology inspection | Only owned local resources; Linux execution distinct from Windows observation |
| backend/tests/support/ supervisor, target descriptor and run/worker resource guards | PLANNED | Independent ephemeral run capability, generated DB/app/port identity and revalidated setup/cleanup | No new business collection, public endpoint, prefix sweep or production capability |
| backend/tests/unit/ target policy and backend/tests/integration/ target/topology cases | PLANNED | Negative unsafe/mismatched target tests and real primary/ownership proof | Reject dangerous descriptors before mutations; never probe a real private target to test denial |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume T001 profile and actual S01 scripts/configs. Implement supervisor ownership before starting processes or executing initialization; assign a fresh UUID runId, exact generated test DB and bounded worker descriptor.
2. Verify selected binary checksum/provenance/platform/version, resolved command and intended absolute data/log paths. Check loopback port/process and path ownership; refuse unknown, occupied or escaping paths rather than stopping/deleting them.
3. Start only the explicitly owned selected native server/profile, initialize only a new verified empty set as an explicit operator step and await writable primary within a separate bounded resource stage. Record actual server version/FCV/set/member/loopback identity.
4. Bind trusted app context and actual target to the supervisor-held capability. Revalidate exact database/replica/connection/environment and forbidden ordinary local/private/demo/deployed profiles before setup, ordinary writes and teardown; a name prefix/self-computed fingerprint is insufficient.
5. Implement bounded owned process/resource tracking and preliminary teardown that captures evidence and stops scheduling before cleanup. If outcome, ownership or preservation is unsettled, retain the isolated target for bounded investigation; never delete it to assert rollback.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S02-T002-AC-001 | Selected server actually started | Actual selected version/FCV, set/member and writable primary are independently observed on owned loopback data/log/port resources | D35 section 6.1; NFR-005 | P01-S02-T002-VERIFY-001 |
| P01-S02-T002-AC-002 | Missing/wrong/forged capability or target | Setup/writes/cleanup deny before mutation, including prefix-only names, normal stockroom_local, mismatched app/worker and forbidden targets | D34 section 4.1; D35 section 6.2 | P01-S02-T002-VERIFY-002 |
| P01-S02-T002-AC-003 | Standalone or unexpected set/profile | Target is not accepted for transaction tests; no fallback to ordinary dev/demo/private DB or relaxed checks | SG-02; D31 section 4.1 | P01-S02-T002-VERIFY-003 |
| P01-S02-T002-AC-004 | Process/path/port ownership changed | No unknown process is stopped, path recursively cleared or new target adopted automatically; precise conflict retained | D35 section 6.1; protocol section 9.2 | P01-S02-T002-VERIFY-004 |
| P01-S02-T002-AC-005 | Owned stage ends/fails | Resources are tracked and closed only under revalidated same-run ownership; evidence/uncertainty survives unsafe teardown | D34 section 4.3; P01-GATE-006 | P01-S02-T002-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S02-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t011). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P01-S02-T003

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement compatible bounded database clients and explicit session context**

- [x] P01-S02-T003 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Execution/evidence | Evidence/P01 + P02-S01-T001 hardening |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S02-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t012) |

#### 1. Objective and scope

Provide the real canonical connection/session/cursor/deadline ownership interfaces consumed by setup, reads and transaction collaborators. Establish actual driver compatibility and bounded resource behavior without installing business constraints or claiming the later complete posting coordinator.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included implemented capability | Provide the real canonical connection/session/cursor/deadline ownership interfaces consumed by setup, reads and transaction collaborators. Establish actual driver compatibility and bounded resource behavior without installing business constraints or claiming the later complete posting coordinator. | NFR-005/NFR-011/NFR-012; AS-018-C01/C06 supporting scope; V35-09 foundation; P01-GATE-007 |
| Consumed interface and exact source | D31 sections 4/6.3/16.1; D35 sections 7.3/11; D04 sections 5-8/10 | Same canonical owner; current inspected implementation absent |
| Later boundary / receiving owner | T004 consumes canonical bounded clients and target capability; T006 qualifies the real session adapter; T007/T008 add safe persistence/read/runner behavior on the same owners. | No application/AS/V/domain/host/release completion inferred |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| D31 section 4.1; D35 section 7.3 | D31 sections 4/6.3/16.1; D35 sections 7.3/11; D04 sections 5-8/10 | Installed driver graph inspected -> Business models/repositories and sessions use the actual compatible owning client; adapter reuse or separate-client reason/footprint is explicit | P01-S02-T003-AC-001 | T004 consumes canonical bounded clients and target capability; T006 qualifies the real session adapter; T007/T008 add safe persistence/read/runner behavior on the same owners. |
| D35 sections 5/7.1/7.3; V35-09 | D31 sections 4/6.3/16.1; D35 sections 7.3/11; D04 sections 5-8/10 | Connection/transport inputs applied -> Selected bounded options are observed; bad TLS/query/profile inputs fail closed without credential dumps or fallback | P01-S02-T003-AC-002 | T004 consumes canonical bounded clients and target capability; T006 qualifies the real session adapter; T007/T008 add safe persistence/read/runner behavior on the same owners. |
| D31 sections 4.1/6.3 | D31 sections 4/6.3/16.1; D35 sections 7.3/11; D04 sections 5-8/10 | Collaborator receives session/context -> No unguarded sessionless fallback, nested/parallel same-session work or client per repository/request exists | P01-S02-T003-AC-003 | T004 consumes canonical bounded clients and target capability; T006 qualifies the real session adapter; T007/T008 add safe persistence/read/runner behavior on the same owners. |
| D31 section 4.2; V35-09 | D31 sections 4/6.3/16.1; D35 sections 7.3/11; D04 sections 5-8/10 | Read/command times out or responds late -> No new scheduling after deadline; already-started work remains tracked to safe closure and is never called rolled back from timer alone | P01-S02-T003-AC-004 | T004 consumes canonical bounded clients and target capability; T006 qualifies the real session adapter; T007/T008 add safe persistence/read/runner behavior on the same owners. |
| P01-EXIT-009/012; D35 section 11 | D31 sections 4/6.3/16.1; D35 sections 7.3/11; D04 sections 5-8/10 | Import or close lifecycle exercised -> Imports cause no network/listener/schema/data work; owned cursors/sessions/clients close on success/failure within measured scope | P01-S02-T003-AC-005 | T004 consumes canonical bounded clients and target capability; T006 qualifies the real session adapter; T007/T008 add safe persistence/read/runner behavior on the same owners. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P01-S02-T001](#p01-s02-t001) | Entry before consuming produced interface | Verify the consumed S01 handoff and define the owned local/test profile | DONE; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T002](#p01-s02-t002) | Entry before consuming produced interface | Implement the run supervisor and qualify the owned real replica set | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| Root scope/protocol and actual target/run context | Before each affected action | Actual task/worktree/one-active-owner; independent target/capability/constraints at the appropriate stage | NONE RECORDED; no implementation/environment action performed | Target setup/constraint installation are earned outputs, not requirements before building themselves | T002 establishes guarded target; T004 installs/inspects constraints before ordinary fixtures; revalidate before cleanup |
| P02 current-owner/access/plan and P04 accepted/stock services | Downstream before protected/private/physical consumer | Real authoritative services and full accepted coordinator, no fake owner/session/direct stock writer | UNBOUND later atomic association; NOT RUN | Later included scope is not waived by an infrastructure helper | Preserve fail-closed admission and exact later ownership |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/infrastructure/database/; backend/src/config/env.ts; backend/src/server.ts | PLANNED; S01 owners must exist first | Canonical business connection/client, exact selected transport/options and tracked lifecycle | One compatible business client; explicit caller-owned session, no per-request clients or import-time IO |
| backend/src/modules/*/ repository/public transaction-context types actually needed | PLANNED | Nonoptional trusted context/session/deadline and sequential ownership contracts | No cross-module model imports, nested transactions or permissive sessionless write overload |
| backend/tests/unit/ and backend/tests/integration/ client/session/transport cases | PLANNED | Real resolved graph/options/session origin/bounded transport/cleanup assertions | No data fixtures before T004; use connection/session/command observations appropriate to this stage |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual pnpm resolution for Mongoose 9.13.1/direct driver 7.9.1 and connect-mongo 6.0.0 selected by sources. Verify compatible concrete client/session interfaces; record any separately required adapter client and bounded footprint before T006.
2. Implement explicit connect/close ownership and immutable config with D35 maxPoolSize10/min0/maxConnecting2/waitQueue1000ms/selection2000ms/connect5000ms/socket10000ms; no URI query override weakens concerns/TLS.
3. Obtain ClientSession from the actual business connection/client. Define nonoptional caller-owned context and sequential query/aggregate/update/insert boundaries; no Promise.all, nested transaction or no-session fallback inside an attempt.
4. Implement monotonic remaining-budget helpers and tracked command/cursor/session ownership. Apply remaining maxTimeMS only to supported operations; timeout/Promise.race does not cancel work or establish rollback. Do not rely on deprecated/no-effect timeoutMS.
6. Keep imports/build/startup free of setup/provision/seed/reset. Hand canonical clients/context/deadline interfaces to T004/T006/T007/T008 and record exact unresolved transport qualification.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S02-T003-AC-001 | Installed driver graph inspected | Business models/repositories and sessions use the actual compatible owning client; adapter reuse or separate-client reason/footprint is explicit | D31 section 4.1; D35 section 7.3 | P01-S02-T003-VERIFY-001 |
| P01-S02-T003-AC-002 | Connection/transport inputs applied | Selected bounded options are observed; bad TLS/query/profile inputs fail closed without credential dumps or fallback | D35 sections 5/7.1/7.3; V35-09 | P01-S02-T003-VERIFY-002 |
| P01-S02-T003-AC-003 | Collaborator receives session/context | No unguarded sessionless fallback, nested/parallel same-session work or client per repository/request exists | D31 sections 4.1/6.3 | P01-S02-T003-VERIFY-003 |
| P01-S02-T003-AC-004 | Read/command times out or responds late | No new scheduling after deadline; already-started work remains tracked to safe closure and is never called rolled back from timer alone | D31 section 4.2; V35-09 | P01-S02-T003-VERIFY-004 |
| P01-S02-T003-AC-005 | Import or close lifecycle exercised | Imports cause no network/listener/schema/data work; owned cursors/sessions/clients close on success/failure within measured scope | P01-EXIT-009/012; D35 section 11 | P01-S02-T003-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S02-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t012). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P01-S02-T004

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement canonical models and explicit non-destructive schema setup**

- [x] P01-S02-T004 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Execution/evidence | Evidence/P01 + P02-S01-T001 hardening |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S02-T013](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t013) |

#### 1. Objective and scope

Implement exact D29 model-owned business definitions and the selected plan/apply/verify setup interface for all 19 collections. This task establishes real installed constraints and non-destructive drift handling; T005 owns the independent expanded BSON/constraint corpus. Model availability is not domain-service completion.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included implemented capability | Implement exact D29 model-owned business definitions and the selected plan/apply/verify setup interface for all 19 collections. This task establishes real installed constraints and non-destructive drift handling; T005 owns the independent expanded BSON/constraint corpus. Model availability is not domain-service completion. | BR-025; NFR-004/NFR-005/NFR-012; AS-018-C06; V34-02/V35-04; P01-EXIT-011 |
| Consumed interface and exact source | D29 sections 1-18; D04 sections 5-8/10; D35 sections 7.2/10.1-10.2 | Same canonical owner; current inspected implementation absent |
| Later boundary / receiving owner | T005 can create only coherent isolated schema-valid foundation fixtures after verifying installed definitions. T006 exercises the adapter; domain repositories/services still need their own later behavior. | No application/AS/V/domain/host/release completion inferred |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| AS-018-C06; D29 sections 1-18; V35-04 | D29 sections 1-18; D04 sections 5-8/10; D35 sections 7.2/10.1-10.2 | Fresh exact guarded target -> All 19 required collections and exact model-owned validators/named indexes/native session shape are applied and freshly inspected against D29 | P01-S02-T004-AC-001 | T005 can create only coherent isolated schema-valid foundation fixtures after verifying installed definitions. T006 exercises the adapter; domain repositories/services still need their own later behavior. |
| D35 section 10.1; P01-EXIT-009 | D29 sections 1-18; D04 sections 5-8/10; D35 sections 7.2/10.1-10.2 | Plan or verify invoked before/after setup -> Mode is read-only, including no accidental adapter TTL/collection creation, credential hashing, owner/seed/session/business change | P01-S02-T004-AC-002 | T005 can create only coherent isolated schema-valid foundation fixtures after verifying installed definitions. T006 exercises the adapter; domain repositories/services still need their own later behavior. |
| D35 section 7.2; V35-04 | D29 sections 1-18; D04 sections 5-8/10; D35 sections 7.2/10.1-10.2 | Apply rerun on matching metadata -> Report unchanged; definition hashes, records, revisions, sessions and history remain unchanged | P01-S02-T004-AC-003 | T005 can create only coherent isolated schema-valid foundation fixtures after verifying installed definitions. T006 exercises the adapter; domain repositories/services still need their own later behavior. |
| D29 sections 15-16; D35 sections 7.2/10 | D29 sections 1-18; D04 sections 5-8/10; D35 sections 7.2/10.1-10.2 | Incompatible validator/index/options or duplicate -> Specific drift/conflict exit and safe category; no destructive repair or unrelated metadata/data change | P01-S02-T004-AC-004 | T005 can create only coherent isolated schema-valid foundation fixtures after verifying installed definitions. T006 exercises the adapter; domain repositories/services still need their own later behavior. |
| D35 sections 7.2/10.1; SG-02 | D29 sections 1-18; D04 sections 5-8/10; D35 sections 7.2/10.1-10.2 | Runtime/import or malformed target/mode -> No business auto-DDL/repair/startup setup; bad input/target exits2, drift3, other failure1; no bypass flags | P01-S02-T004-AC-005 | T005 can create only coherent isolated schema-valid foundation fixtures after verifying installed definitions. T006 exercises the adapter; domain repositories/services still need their own later behavior. |
| D29 section 14; D35 section 7.2 | D29 sections 1-18; D04 sections 5-8/10; D35 sections 7.2/10.1-10.2 | Adapter exception inspected -> Only sessions has native expires_1 {expires:1}/expireAfterSeconds0; no business history TTL/envelope or unselected adapter fields | P01-S02-T004-AC-006 | T005 can create only coherent isolated schema-valid foundation fixtures after verifying installed definitions. T006 exercises the adapter; domain repositories/services still need their own later behavior. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P01-S02-T002](#p01-s02-t002) | Entry before consuming produced interface | Implement the run supervisor and qualify the owned real replica set | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T003](#p01-s02-t003) | Entry before consuming produced interface | Implement compatible bounded database clients and explicit session context | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| Root scope/protocol and actual target/run context | Before each affected action | Actual task/worktree/one-active-owner; independent target/capability/constraints at the appropriate stage | NONE RECORDED; no implementation/environment action performed | Target setup/constraint installation are earned outputs, not requirements before building themselves | T002 establishes guarded target; T004 installs/inspects constraints before ordinary fixtures; revalidate before cleanup |
| P02 current-owner/access/plan and P04 accepted/stock services | Downstream before protected/private/physical consumer | Real authoritative services and full accepted coordinator, no fake owner/session/direct stock writer | UNBOUND later atomic association; NOT RUN | Later included scope is not waived by an infrastructure helper | Preserve fail-closed admission and exact later ownership |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/<canonical-owner>/models/ and model-owned finite validator/index definitions | PLANNED | Eighteen business collection contracts under D04 canonical owners; exact D29 types/nulls/arrays/revisions/same-document expressions | No competing infrastructure copy of domain schemas, implicit __v/subdocument fields or business CRUD generated |
| backend/src/scripts/database/setupDatabase.ts; shared database target/metadata helpers | PLANNED | Compiled setupDatabase.js --mode plan\|apply\|verify --expect-target contract, exact source-derived manifest/hash and fresh inspection | No migration ledger, force/drop/reset flag, request-time setup or automatic drift repair |
| backend/src/infrastructure/sessions/ adapter definition/metadata boundary | PLANNED | Nineteenth sessions collection with D29 native adapter shape and exact TTL exception | No Mongoose business envelope/fields/defaults or history TTL |
| backend/tests/integration/ setup/idempotence/drift tests and unit manifest checks | PLANNED | Fresh target, unchanged reapply, read-only modes and drift/duplicate/no-repair assertions | All writes remain target-guarded; T005 extends independent corpus |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume T002/T003 target/client interfaces. Inventory all 19 D35 section 7.2 collections and exact D29 envelope, object keys, nullable fields, finite expressions, index expansion rules/options/key order under their canonical modules; do not infer fields/indexes from Mongoose defaults.
2. Implement business schemas with strict:'throw', explicit collections, specified revision/control fields, no __v or extra embedded _id, explicit Int32/BigInt-to-Long handling and business autoCreate=false/autoIndex=false. Keep domain service/endpoint code outside this task.
3. Generate exact finite $jsonSchema and type-guarded $expr validators with strict/error, required-null/additionalProperties rules, exact long/Decimal128-bound expressions, embedded identity cardinality and same-document state/arithmetic constraints from D29.
4. Implement dedicated validated operator target/config/mode and independent --expect-target checks. Plan/verify are genuinely read-only: no database creation, adapter construction/index initialization, sessions, credential hashing or data repair. Apply only explicit reviewed non-destructive creation/compatible changes after exact target proof.
5. Install exact named indexes/partial filters/collations/options and adapter expires_1 TTL under D29. Compare incompatible existing metadata/duplicates before accepting; stop/report drift without dropping/rebuilding indexes, deleting records or resetting controls/balances. Do not run syncIndexes.
6. Freshly inspect actual metadata after apply and record deterministic definition fingerprints without credential/document dumps. Exact reapply must report unchanged and preserve all records; existing business metadata is not silently repaired.
7. Implement D35 exit0 requested-mode success/2 invalid config-target/3 drift-conflict/1 other execution failure. Run fresh apply/read-only/reapply/drift tests on isolated targets; hand installed constraint proof to T005 before ordinary fixtures.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S02-T004-AC-001 | Fresh exact guarded target | All 19 required collections and exact model-owned validators/named indexes/native session shape are applied and freshly inspected against D29 | AS-018-C06; D29 sections 1-18; V35-04 | P01-S02-T004-VERIFY-001 |
| P01-S02-T004-AC-002 | Plan or verify invoked before/after setup | Mode is read-only, including no accidental adapter TTL/collection creation, credential hashing, owner/seed/session/business change | D35 section 10.1; P01-EXIT-009 | P01-S02-T004-VERIFY-002 |
| P01-S02-T004-AC-003 | Apply rerun on matching metadata | Report unchanged; definition hashes, records, revisions, sessions and history remain unchanged | D35 section 7.2; V35-04 | P01-S02-T004-VERIFY-003 |
| P01-S02-T004-AC-004 | Incompatible validator/index/options or duplicate | Specific drift/conflict exit and safe category; no destructive repair or unrelated metadata/data change | D29 sections 15-16; D35 sections 7.2/10 | P01-S02-T004-VERIFY-004 |
| P01-S02-T004-AC-005 | Runtime/import or malformed target/mode | No business auto-DDL/repair/startup setup; bad input/target exits2, drift3, other failure1; no bypass flags | D35 sections 7.2/10.1; SG-02 | P01-S02-T004-VERIFY-005 |
| P01-S02-T004-AC-006 | Adapter exception inspected | Only sessions has native expires_1 {expires:1}/expireAfterSeconds0; no business history TTL/envelope or unselected adapter fields | D29 section 14; D35 section 7.2 | P01-S02-T004-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S02-T013](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t013). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P01-S02-T005

**Qualify raw BSON, validators and installed identity constraints — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S02-T014](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t014) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P01-S02-T006

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement persistent session adapter and connected maintenance lifecycle**

- [x] P01-S02-T006 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Execution/evidence | Evidence/P01 + P02-S01-T001 hardening |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S02-T015](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t015) |

#### 1. Objective and scope

Exercise the real selected connect-mongo adapter, exact client footprint and bounded connected maintenance/health/shutdown behavior on an owned target. This is storage/lifecycle qualification; P02 owns real provisioning, login, regeneration, authVersion/CSRF and request-race enforcement.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included implemented capability | Exercise the real selected connect-mongo adapter, exact client footprint and bounded connected maintenance/health/shutdown behavior on an owned target. This is storage/lifecycle qualification; P02 owns real provisioning, login, regeneration, authVersion/CSRF and request-race enforcement. | NFR-001/NFR-002/NFR-005/NFR-013/NFR-014; AS-014-C04; AS-018-C01 supporting; V35-09 foundation; P01-EXIT-009/012 |
| Consumed interface and exact source | D29 section 14; D12 session policy; D35 sections 5/7.2-7.3/8.2/11; D34 sections 4.3/11.1 | Same canonical owner; current inspected implementation absent |
| Later boundary / receiving owner | P02 gets a verified real adapter/client/lifecycle interface, not owner/login/logout/CSRF/current-user authorization. T009/T010 consume honest maintenance and resource behavior. | No application/AS/V/domain/host/release completion inferred |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| D29 section 14; D35 section 7.2-7.3 | D29 section 14; D12 session policy; D35 sections 5/7.2-7.3/8.2/11; D34 sections 4.3/11.1 | Adapter persists/loads/touches/destroys -> Actual selected adapter/client works with exact native shape/options/TTL; pool footprint and closure observed | P01-S02-T006-AC-001 | P02 gets a verified real adapter/client/lifecycle interface, not owner/login/logout/CSRF/current-user authorization. T009/T010 consume honest maintenance and resource behavior. |
| D12/D29 section 14; D34 section 4.3 | D29 section 14; D12 session policy; D35 sections 5/7.2-7.3/8.2/11; D34 sections 4.3/11.1 | Absolute expiry inputs touched -> Anonymous10min/authenticated8h deadline preserved, no rolling/fallback lifetime; TTL lag is not access authority | P01-S02-T006-AC-002 | P02 gets a verified real adapter/client/lifecycle interface, not owner/login/logout/CSRF/current-user authorization. T009/T010 consume honest maintenance and resource behavior. |
| D35 section 11.1 | D29 section 14; D12 session policy; D35 sections 5/7.2-7.3/8.2/11; D34 sections 4.3/11.1 | Maintenance starts with no owner/business schema prerequisite -> Valid artifacts/config and bounded real authorized DB probe precede ready maintenance; API denies before session allocation | P01-S02-T006-AC-003 | P02 gets a verified real adapter/client/lifecycle interface, not owner/login/logout/CSRF/current-user authorization. T009/T010 consume honest maintenance and resource behavior. |
| D35 sections 8/11; SG-03 | D29 section 14; D12 session policy; D35 sections 5/7.2-7.3/8.2/11; D34 sections 4.3/11.1 | Open configuration lacks real prerequisite or DB/store fails -> No private admission/fake owner/session; actual readiness fails closed, safe categories and bounded resource behavior recorded | P01-S02-T006-AC-004 | P02 gets a verified real adapter/client/lifecycle interface, not owner/login/logout/CSRF/current-user authorization. T009/T010 consume honest maintenance and resource behavior. |
| D35 section 11.2; P01-EXIT-009 | D29 section 14; D12 session policy; D35 sections 5/7.2-7.3/8.2/11; D34 sections 4.3/11.1 | Operational methods/routes invoked -> Exact D35 health response/method/Allow/cache/no-cookie contract; no topology/private IDs or schema/data changes | P01-S02-T006-AC-005 | P02 gets a verified real adapter/client/lifecycle interface, not owner/login/logout/CSRF/current-user authorization. T009/T010 consume honest maintenance and resource behavior. |
| D35 section 11.3; V35-09 | D29 section 14; D12 session policy; D35 sections 5/7.2-7.3/8.2/11; D34 sections 4.3/11.1 | Shutdown overlaps owned work -> New admission stops, existing budgets remain, resources close/late work stays tracked; unresolved outcomes preserved | P01-S02-T006-AC-006 | P02 gets a verified real adapter/client/lifecycle interface, not owner/login/logout/CSRF/current-user authorization. T009/T010 consume honest maintenance and resource behavior. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P01-S02-T002](#p01-s02-t002) | Entry before consuming produced interface | Implement the run supervisor and qualify the owned real replica set | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T003](#p01-s02-t003) | Entry before consuming produced interface | Implement compatible bounded database clients and explicit session context | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T004](#p01-s02-t004) | Entry before consuming produced interface | Implement canonical models and explicit non-destructive schema setup | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T005](#p01-s02-t005) | Entry before consuming produced interface | Qualify raw BSON, validators and installed identity constraints | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| Root scope/protocol and actual target/run context | Before each affected action | Actual task/worktree/one-active-owner; independent target/capability/constraints at the appropriate stage | NONE RECORDED; no implementation/environment action performed | Target setup/constraint installation are earned outputs, not requirements before building themselves | T002 establishes guarded target; T004 installs/inspects constraints before ordinary fixtures; revalidate before cleanup |
| P02 current-owner/access/plan and P04 accepted/stock services | Downstream before protected/private/physical consumer | Real authoritative services and full accepted coordinator, no fake owner/session/direct stock writer | UNBOUND later atomic association; NOT RUN | Later included scope is not waived by an infrastructure helper | Preserve fail-closed admission and exact later ownership |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/infrastructure/sessions/ and database lifecycle owners | PLANNED | Real compatible adapter construction/close, exact serialization/options/expiry transport | Prefer proven shared client; at most one justified bounded separate store client |
| backend/src/server.ts; app.ts; config/env.ts; http operational/admission owners | PLANNED S01 continuation | Real maintenance connection/probe, health/no-session semantics and tracked drain | Open/private business remains fail-closed until real P02 prerequisites |
| backend/tests/integration/ adapter/lifecycle/health and tests/support/ trusted payload/clock helpers | PLANNED | Synthetic adapter set/get/touch/destroy and bounded connected/failure/drain assertions | No public fake login/session/fixture/fault route; no fake networking clock |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume actual T003 compatible client and T004 verified sessions schema. Construct connect-mongo with stringify:true/timestamps:false/touchAfter:0/native TTL/no crypto transform; reuse actual compatible client or document separately bounded store pool and total footprint.
3. Inspect actual adapter native _id/string, session/string, expires/Date and exact expires_1 TTL; deny inheritance of workspace/revision/timestamp fields. Demonstrate stored expired rows can remain while the owning expiry predicate denies; full real route access/authVersion/logout races stay P02.
4. Complete real valid-artifact/config/authorized DB connected maintenance startup and coalesced bounded primary probe from D35. Maintenance rejects API traffic before session allocation; healthy maintenance means configured-mode readiness only. Open mode with missing real schema/owner/session binding remains unready/fails, never invents one.
5. Verify exact operational route method/status/body/Allow/no-store/no-cookie/no-private-data behavior and bounded store/DB failure. Health cannot run setup/seed/provision or allocate sessions; DB/store loss must not grant business admission.
6. Implement/observe tracked draining, no new admission, existing command/session ownership and safe closure without extending runner deadlines. Real Windows local signals are named; actual Linux/provider drain/forced-kill behavior stays later. Unknown commits cannot be called rolled back by close/process exit.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S02-T006-AC-001 | Adapter persists/loads/touches/destroys | Actual selected adapter/client works with exact native shape/options/TTL; pool footprint and closure observed | D29 section 14; D35 section 7.2-7.3 | P01-S02-T006-VERIFY-001 |
| P01-S02-T006-AC-002 | Absolute expiry inputs touched | Anonymous10min/authenticated8h deadline preserved, no rolling/fallback lifetime; TTL lag is not access authority | D12/D29 section 14; D34 section 4.3 | P01-S02-T006-VERIFY-002 |
| P01-S02-T006-AC-003 | Maintenance starts with no owner/business schema prerequisite | Valid artifacts/config and bounded real authorized DB probe precede ready maintenance; API denies before session allocation | D35 section 11.1 | P01-S02-T006-VERIFY-003 |
| P01-S02-T006-AC-004 | Open configuration lacks real prerequisite or DB/store fails | No private admission/fake owner/session; actual readiness fails closed, safe categories and bounded resource behavior recorded | D35 sections 8/11; SG-03 | P01-S02-T006-VERIFY-004 |
| P01-S02-T006-AC-005 | Operational methods/routes invoked | Exact D35 health response/method/Allow/cache/no-cookie contract; no topology/private IDs or schema/data changes | D35 section 11.2; P01-EXIT-009 | P01-S02-T006-VERIFY-005 |
| P01-S02-T006-AC-006 | Shutdown overlaps owned work | New admission stops, existing budgets remain, resources close/late work stays tracked; unresolved outcomes preserved | D35 section 11.3; V35-09 | P01-S02-T006-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S02-T015](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t015). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P01-S02-T007

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement the bounded Core transaction runner**

- [x] P01-S02-T007 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Execution/evidence | Evidence/P01 + P02-S01-T001 hardening |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S02-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t016) |

#### 1. Objective and scope

Implement the single canonical safe transaction scheduling/resource/outcome mechanism before any consumer uses it. Qualify every scheduling behavior exposed now; P04 later composes durable action identity/source/effect/evidence logic on this same runner, with no unsafe temporary writer or nested replacement.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included implemented capability | Implement the single canonical safe transaction scheduling/resource/outcome mechanism before any consumer uses it. Qualify every scheduling behavior exposed now; P04 later composes durable action identity/source/effect/evidence logic on this same runner, with no unsafe temporary writer or nested replacement. | NFR-005/NFR-012; BR-021/BR-022/BR-023 supporting; AS-004-C02; AS-004-C03; AS-005-C07 foundation supporting; V34-21/V35-09; P01-EXIT-012 |
| Consumed interface and exact source | D31 sections 4/6.3/7/15; D34 sections 4/9.2-9.3; D35 section 7.3/11 | Same canonical owner; current inspected implementation absent |
| Later boundary / receiving owner | T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. | No application/AS/V/domain/host/release completion inferred |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| D31 section 4.1; NFR-005 | D31 sections 4/6.3/7/15; D34 sections 4/9.2-9.3; D35 section 7.3/11 | Successful real transaction -> Majority commit is acceptance boundary for this scoped metadata operation; all actual writes use same session/options and complete together | P01-S02-T007-AC-001 | T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. |
| BR-021 supporting; D34 section 9.2 | D31 sections 4/6.3/7/15; D34 sections 4/9.2-9.3; D35 section 7.3/11 | Failure after real first/later write or before commit -> Definite abort leaves all source/control metadata unchanged; no direct repair/cleanup is used to simulate rollback | P01-S02-T007-AC-002 | T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. |
| D31 section 15.2; V34-21 | D31 sections 4/6.3/7/15; D34 sections 4/9.2-9.3; D35 section 7.3/11 | Conditional zero match or named unique conflict -> Whole attempt aborts and reports correct scoped category; no catch/skip remainder, generic KEY_REUSE or revision rebase | P01-S02-T007-AC-003 | T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. |
| D31 sections 4.2/15.1 | D31 sections 4/6.3/7/15; D34 sections 4/9.2-9.3; D35 section 7.3/11 | Definite transient abort -> Fresh body only within shared count/time bounds, identical frozen intent/IDs and fresh session snapshot/control reads | P01-S02-T007-AC-004 | T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. |
| BR-023 supporting; D31 section 15 | D31 sections 4/6.3/7/15; D34 sections 4/9.2-9.3; D35 section 7.3/11 | Commit may be sent or acknowledgement suppressed -> Same transaction commit-only path or honest unknown; never rerun body, infer rollback from absence/cleanup or manufacture accepted action evidence | P01-S02-T007-AC-005 | T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. |
| D31 section 4.2; V35-09 | D31 sections 4/6.3/7/15; D34 sections 4/9.2-9.3; D35 section 7.3/11 | Body/commit/response deadline reached -> Exact3/8s/3/15s/2.5s and chosen delays bound scheduling; no hidden automatic loop or new work after deadline | P01-S02-T007-AC-006 | T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. |
| D31 section 4.2; D35 section 11.3 | D31 sections 4/6.3/7/15; D34 sections 4/9.2-9.3; D35 section 7.3/11 | Response ends before command settles -> Command/session remains owned, no detached mutation retry; safe late outcome and cleanup bounded/observed, uncertainty preserved | P01-S02-T007-AC-007 | T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. |
| P01-GATE-007; D31 section 18 | D31 sections 4/6.3/7/15; D34 sections 4/9.2-9.3; D35 section 7.3/11 | Exposed interface and proof reviewed -> All exposed scheduling branches are qualified now; durable action identity/digest/replay/source/movement logic remains explicitly P04 | P01-S02-T007-AC-008 | T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P01-S02-T003](#p01-s02-t003) | Entry before consuming produced interface | Implement compatible bounded database clients and explicit session context | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T004](#p01-s02-t004) | Entry before consuming produced interface | Implement canonical models and explicit non-destructive schema setup | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T005](#p01-s02-t005) | Entry before consuming produced interface | Qualify raw BSON, validators and installed identity constraints | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| Root scope/protocol and actual target/run context | Before each affected action | Actual task/worktree/one-active-owner; independent target/capability/constraints at the appropriate stage | NONE RECORDED; no implementation/environment action performed | Target setup/constraint installation are earned outputs, not requirements before building themselves | T002 establishes guarded target; T004 installs/inspects constraints before ordinary fixtures; revalidate before cleanup |
| P02 current-owner/access/plan and P04 accepted/stock services | Downstream before protected/private/physical consumer | Real authoritative services and full accepted coordinator, no fake owner/session/direct stock writer | UNBOUND later atomic association; NOT RUN | Later included scope is not waived by an infrastructure helper | Preserve fail-closed admission and exact later ownership |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/infrastructure/database/ transaction/context/deadline/cleanup owners | PLANNED | Explicit Core API, shared bounds, sequential collaborator/session ownership and truthful internal outcomes | No withTransaction/Connection.transaction automatic wrapper, stock/accepted coordinator or public arbitrary transaction endpoint |
| backend/tests/unit/ runner classification/budget tests and backend/tests/integration/ real runner tests | PLANNED | Independent branch/count/state and real commit/abort/conditional/unique/late/ack-loss seam observations | Unit scheduling seams labeled; real baseline transaction and native transport proof mandatory |
| backend/tests/support/ isolated fault/barrier/monotonic dependencies | PLANNED; extend same T002 supervisor | Constructor-injected trusted test-only faults and tracked work | No production switch, public fault header/route, fake global MongoDB clock or direct physical fixture |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Build on T003 actual business ClientSession/context and T004/T005 installed constraints. Define frozen caller input/attempt-stable IDs, monotonic admission budget and explicit commitNotSent/commitMayBeSent/commitAcknowledged state.
2. Implement explicit startTransaction/commitTransaction/abortTransaction/endSession with primary/snapshot/majority+j/maxCommitTimeMS2000; pass the same session through every sequential operation. No nested automatic retry loop, sessionless fallback, Promise.all or retained hydrated attempt objects after abort.
3. Implement at most3 body attempts sharing first8s, no body scheduling beyond that deadline, and at most3 application commit calls per transaction only with >=2.5s of the15s budget left. Use D31 selected25/75ms body and50/150ms commit delays plus0-25ms jitter within the same budget; preserve original input/review/IDs.
4. Classify structured labels/codes and named constraints. Definite aborted retryable body gets fresh snapshot/controls; ambiguous possible commit permits same-session/transaction commit-only retry, never fresh body. Definitive precommit rejection has no new effect for this attempt; unknown cannot be converted by missing evidence/NoSuchTransaction/timer/abort/endSession into rollback.
5. Track in-flight driver/protocol retries, commands, cursors/session and bounded late cleanup after response scheduling closes. maxCommitTimeMS/socket options or deprecated timeoutMS are not the overall budget; real transport qualification remains mandatory for exposed behavior.
9. Bind observed body/application commit counts, transaction/session identity, timings, independent state, fault mechanism, limitations and resource closure. Hand the same runner to T008/P02/P04 without publishing arbitrary mutation capability.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S02-T007-AC-001 | Successful real transaction | Majority commit is acceptance boundary for this scoped metadata operation; all actual writes use same session/options and complete together | D31 section 4.1; NFR-005 | P01-S02-T007-VERIFY-001 |
| P01-S02-T007-AC-002 | Failure after real first/later write or before commit | Definite abort leaves all source/control metadata unchanged; no direct repair/cleanup is used to simulate rollback | BR-021 supporting; D34 section 9.2 | P01-S02-T007-VERIFY-002 |
| P01-S02-T007-AC-003 | Conditional zero match or named unique conflict | Whole attempt aborts and reports correct scoped category; no catch/skip remainder, generic KEY_REUSE or revision rebase | D31 section 15.2; V34-21 | P01-S02-T007-VERIFY-003 |
| P01-S02-T007-AC-004 | Definite transient abort | Fresh body only within shared count/time bounds, identical frozen intent/IDs and fresh session snapshot/control reads | D31 sections 4.2/15.1 | P01-S02-T007-VERIFY-004 |
| P01-S02-T007-AC-005 | Commit may be sent or acknowledgement suppressed | Same transaction commit-only path or honest unknown; never rerun body, infer rollback from absence/cleanup or manufacture accepted action evidence | BR-023 supporting; D31 section 15 | P01-S02-T007-VERIFY-005 |
| P01-S02-T007-AC-006 | Body/commit/response deadline reached | Exact3/8s/3/15s/2.5s and chosen delays bound scheduling; no hidden automatic loop or new work after deadline | D31 section 4.2; V35-09 | P01-S02-T007-VERIFY-006 |
| P01-S02-T007-AC-007 | Response ends before command settles | Command/session remains owned, no detached mutation retry; safe late outcome and cleanup bounded/observed, uncertainty preserved | D31 section 4.2; D35 section 11.3 | P01-S02-T007-VERIFY-007 |
| P01-S02-T007-AC-008 | Exposed interface and proof reviewed | All exposed scheduling branches are qualified now; durable action identity/digest/replay/source/movement logic remains explicitly P04 | P01-GATE-007; D31 section 18 | P01-S02-T007-VERIFY-008 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S02-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t016). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P01-S02-T008

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement checked persistence, genuine controls and coherent read primitives**

- [x] P01-S02-T008 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Execution/evidence | Evidence/P01 + P02-S01-T001 hardening |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S02-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t017) |

#### 1. Objective and scope

Provide reusable checked conversion/conditional/control/read foundations through canonical owners, using the bounded runner. Prove their finite nonstock scope without admitting private business traffic or implementing a second stock/posting engine.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included implemented capability | Provide reusable checked conversion/conditional/control/read foundations through canonical owners, using the bounded runner. Prove their finite nonstock scope without admitting private business traffic or implementing a second stock/posting engine. | BR-003/BR-004/BR-022/BR-024 supporting; NFR-004/NFR-005; AS-004-C02/C03 and AS-015-C04 supporting; V31-14/V31-15/V34-21 scoped; P01-EXIT-012 |
| Consumed interface and exact source | D29 sections 2-4/16; D31 sections 6/8/14/16.1; D30 exact boundary/problem contracts; D04 sections 5-8 | Same canonical owner; current inspected implementation absent |
| Later boundary / receiving owner | P02 builds genuine current-owner/workspace/plan service orchestration on these checked canonical methods; P04 adds guarded balances/accepted stock services before first physical opening. T009 uses the same primitives. | No application/AS/V/domain/host/release completion inferred |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| D31 section 6; BR-022 supporting | D29 sections 2-4/16; D31 sections 6/8/14/16.1; D30 exact boundary/problem contracts; D04 sections 5-8 | Control boundary acquired -> Actual conditional Long increments and post-images in canonical order serialize scoped metadata predicates; no no-op fence | P01-S02-T008-AC-001 | P02 builds genuine current-owner/workspace/plan service orchestration on these checked canonical methods; P04 adds guarded balances/accepted stock services before first physical opening. T009 uses the same primitives. |
| D29 sections 2/4; D31 section 15.2 | D29 sections 2-4/16; D31 sections 6/8/14/16.1; D30 exact boundary/problem contracts; D04 sections 5-8 | Wrong scope/predicate or revision exhausted -> No fallback/silent cast/wrap/rebase; whole attempted change aborts with exact safe problem category | P01-S02-T008-AC-002 | P02 builds genuine current-owner/workspace/plan service orchestration on these checked canonical methods; P04 adds guarded balances/accepted stock services before first physical opening. T009 uses the same primitives. |
| D34 section 9.1; AS-004-C02/C03 foundation only | D29 sections 2-4/16; D31 sections 6/8/14/16.1; D30 exact boundary/problem contracts; D04 sections 5-8 | Separate metadata writers overlap -> Both legal orderings and simultaneous release produce valid serial outcome, fresh snapshot where permitted and no partial conflicting state | P01-S02-T008-AC-003 | P02 builds genuine current-owner/workspace/plan service orchestration on these checked canonical methods; P04 adds guarded balances/accepted stock services before first physical opening. T009 uses the same primitives. |
| D31 section 16.1; V31-14 supporting | D29 sections 2-4/16; D31 sections 6/8/14/16.1; D30 exact boundary/problem contracts; D04 sections 5-8 | Composite observation races/fails -> One bounded primary snapshot for every required query; failure never becomes zero/partial success; cursor/session closes | P01-S02-T008-AC-004 | P02 builds genuine current-owner/workspace/plan service orchestration on these checked canonical methods; P04 adds guarded balances/accepted stock services before first physical opening. T009 uses the same primitives. |
| D31 sections 8/16.1; D30 | D29 sections 2-4/16; D31 sections 6/8/14/16.1; D30 exact boundary/problem contracts; D04 sections 5-8 | Read/GET/helper called on known zero -> No business/control/balance/session allocation side effect; explicit checked projections only | P01-S02-T008-AC-005 | P02 builds genuine current-owner/workspace/plan service orchestration on these checked canonical methods; P04 adds guarded balances/accepted stock services before first physical opening. T009 uses the same primitives. |
| D04 sections 5-8; D29/D30/D31 | D29 sections 2-4/16; D31 sections 6/8/14/16.1; D30 exact boundary/problem contracts; D04 sections 5-8 | Ownership and numeric boundaries reviewed -> Canonical public surfaces preserve exact conversions/ordering and no sessionless write/unauthorized private or early physical effect exists | P01-S02-T008-AC-006 | P02 builds genuine current-owner/workspace/plan service orchestration on these checked canonical methods; P04 adds guarded balances/accepted stock services before first physical opening. T009 uses the same primitives. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P01-S02-T003](#p01-s02-t003) | Entry before consuming produced interface | Implement compatible bounded database clients and explicit session context | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T004](#p01-s02-t004) | Entry before consuming produced interface | Implement canonical models and explicit non-destructive schema setup | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T005](#p01-s02-t005) | Entry before consuming produced interface | Qualify raw BSON, validators and installed identity constraints | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T007](#p01-s02-t007) | Entry before consuming produced interface | Implement and qualify the bounded Core transaction runner | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| Root scope/protocol and actual target/run context | Before each affected action | Actual task/worktree/one-active-owner; independent target/capability/constraints at the appropriate stage | NONE RECORDED; no implementation/environment action performed | Target setup/constraint installation are earned outputs, not requirements before building themselves | T002 establishes guarded target; T004 installs/inspects constraints before ordinary fixtures; revalidate before cleanup |
| P02 current-owner/access/plan and P04 accepted/stock services | Downstream before protected/private/physical consumer | Real authoritative services and full accepted coordinator, no fake owner/session/direct stock writer | UNBOUND later atomic association; NOT RUN | Later included scope is not waived by an infrastructure helper | Preserve fail-closed admission and exact later ownership |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/auth/, workspaces/ and relevant master canonical repository/public context owners | PLANNED | Finite checked user/workspace/control methods and trusted explicit context/ordering for real later service consumers | P02 owns authenticated admission/current-owner/plan orchestration; no permissive provisional middleware |
| backend/src/infrastructure/database/ coherent read/cursor/session helpers and domain numeric helpers | PLANNED | One bounded primary snapshot, checked BSON/DTO/conditional results and nonoptional session/deadline | No business writes on GET/read, zero materialization, partial successful composite or available/incoming counters |
| backend/tests/integration/ control/read/conditional/concurrency cases; tests/fixtures/ independent expected state | PLANNED | Real metadata/control ordering, coherent observation and exact revision/range failures | No last-unit business race or stock workflow claim; inventory physical mutators remain P04 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use T007 runner and T003 same-client context; put record-specific operations in D04 canonical modules. Keep infrastructure generic and stock mutation under inventory; no sibling model/repository imports or duplicate owner.
2. Implement checked Long/BigInt/Int32/revision arithmetic and conditional result handling required now. Genuine findOneAndUpdate control increments use exact scope/current predicates and post-image; matchedCount/no-op assignment is not a conflict write, and exhausted revision aborts.
3. Preserve D31 user-before-workspace-before-sorted-master ordering and separate eligibility/plan/currency/public/stock freshness fields. Private context requires current server authority when later P02 composes it; test/operator context is explicitly trusted and targeted, never fabricated owner or client workspace claims.
4. Implement bounded primary coherent read helper: composite queries share the same snapshot/session/majority commit, while single aggregate uses equivalent predicates and checked conversions. Required query failure returns unavailable, never zero/partial report; known zeros remain projections with no inserts.
5. Provide conditional read/persistence/control interfaces only at implemented scope. No public stock mutation, accepted lookup endpoint, plan change, owner provisioning or balance materializer appears before its P02/P04/domain coordinator. Future consumers must use same context and full required guards.
8. Record exact control/read/numeric/session scope and remaining private authorization/domain/stock/report integration; hand interfaces to T009/T010 and actual later P02 tasks.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S02-T008-AC-001 | Control boundary acquired | Actual conditional Long increments and post-images in canonical order serialize scoped metadata predicates; no no-op fence | D31 section 6; BR-022 supporting | P01-S02-T008-VERIFY-001 |
| P01-S02-T008-AC-002 | Wrong scope/predicate or revision exhausted | No fallback/silent cast/wrap/rebase; whole attempted change aborts with exact safe problem category | D29 sections 2/4; D31 section 15.2 | P01-S02-T008-VERIFY-002 |
| P01-S02-T008-AC-003 | Separate metadata writers overlap | Both legal orderings and simultaneous release produce valid serial outcome, fresh snapshot where permitted and no partial conflicting state | D34 section 9.1; AS-004-C02/C03 foundation only | P01-S02-T008-VERIFY-003 |
| P01-S02-T008-AC-004 | Composite observation races/fails | One bounded primary snapshot for every required query; failure never becomes zero/partial success; cursor/session closes | D31 section 16.1; V31-14 supporting | P01-S02-T008-VERIFY-004 |
| P01-S02-T008-AC-005 | Read/GET/helper called on known zero | No business/control/balance/session allocation side effect; explicit checked projections only | D31 sections 8/16.1; D30 | P01-S02-T008-VERIFY-005 |
| P01-S02-T008-AC-006 | Ownership and numeric boundaries reviewed | Canonical public surfaces preserve exact conversions/ordering and no sessionless write/unauthorized private or early physical effect exists | D04 sections 5-8; D29/D30/D31 | P01-S02-T008-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S02-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t017). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P01-S02-T009

**Complete isolated integration fixtures, fault seams and safe teardown — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S02-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t018) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P01-S02-T010

**Qualify integrated foundation and record the exact P02 handoff — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S02-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t019) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.


## 8. Sprint implementation completion

All active implementation tasks must be DONE with their scoped consumers and buildability intact. Migrated routing entries are excluded. Pending P14 checks do not block this sprint. Briefly record source changes, real implementation blockers and the exact next action; regenerate progress.

## Legacy section anchors

<a id="p01-s02---database-replica-set-and-test-infrastructure"></a>
<a id="1-sprint-objective-outcomes-and-scope"></a>
<a id="2-authority-and-exact-contract-reading"></a>
<a id="3-requirement-and-acceptance-contribution"></a>
<a id="31-exact-persistence-inventory-and-proof-ownership"></a>
<a id="32-staged-readiness-and-operation-boundaries"></a>
<a id="33-bounds-uncertainty-and-evidence-layers"></a>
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
<a id="7-sprint-integration-and-verification"></a>
<a id="8-sprint-exit-acceptance"></a>
<a id="9-deliverables-and-downstream-handoff"></a>
<a id="10-risks-decisions-blockers-and-records"></a>

# P01-S01 - Repository tooling and application scaffolds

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
| [P01-S01-T001](#p01-s01-t001) | Qualify the actual P00 foundation handoff and tool/bootstrap context | DONE | [P14-S02-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t001) |
| [P01-S01-T002](#p01-s01-t002) | Create the pinned private pnpm workspace and strict tooling graph | DONE | [P14-S02-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t002) |
| [P01-S01-T003](#p01-s01-t003) | Implement meaningful browser-safe shared runtime contracts and exports | DONE | [P14-S02-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t003) |
| [P01-S01-T004](#p01-s01-t004) | Implement strict API configuration and injectable fail-closed composition | DONE | [P14-S02-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t004) |
| [P01-S01-T005](#p01-s01-t005) | Implement the web bootstrap, runtime contract consumer and public-safe assets | DONE | [P14-S02-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t005) |
| [P01-S01-T006](#p01-s01-t006) | Implement meaningful foundation tests, matched browser smoke and native checks | MIGRATED | [P14-S02-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t006) |
| [P01-S01-T007](#p01-s01-t007) | Implement reproducible release-build interfaces and developer instructions | DONE | [P14-S02-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t007) |
| [P01-S01-T008](#p01-s01-t008) | Reconcile sprint evidence and the exact S02 implementation handoff | MIGRATED | [P14-S02-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t008) |

## 6. Atomic tasks

### P01-S01-T001

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Qualify the actual P00 foundation handoff and tool/bootstrap context**

- [x] P01-S01-T001 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Agent (P01 session); completed 2026-12-07 |
| Branch/worktree/change context | `codex/p01-foundation-tooling` @ `258de87`; DEC-020 applied |
| Execution/evidence | `Evidence/P01/P01-S01-T001/20261207T061000Z-r01/` |
| Blocking condition | None; MongoDB install owned by P01-S02-T002 |
| Qualification owner | [P14-S02-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t001) |

#### 1. Objective and scope

Verify the exact consumed P00 contracts and current repository/tooling authority before any executable foundation work, retaining report-only holds without bypassing a needed contract.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-011/NFR-012/NFR-018; AS-018-C01/C07 supporting scope; P01-ENTRY-001/002; P01-GATE-001/002; SG-01; DEC-002/018; BLK-001/004/007 | P00-S02 section 3.3 and actual source task proof; P01 phase sections 3-6/12; D03/D04/D29/D30/D34/D35; protocol readiness | Exact assigned foundation implementation and independently observable branch | P01-S01-T001-AC-001, P01-S01-T001-AC-002, P01-S01-T001-AC-003, P01-S01-T001-AC-004 | Actual DB/session/constraints/transaction/harness S02, owner/services P02 and real host/edge/recovery P13 remain required where outside this task |
| NFR-018; AS-018-C01/C07 supporting evidence scope | D37 section 14; protocol sections 9-10/14; Evidence guide | Actual task/source/check/context/record fidelity, not whole application/browser/native-host/REL qualification | P01-S01-T001-AC-001, P01-S01-T001-AC-002, P01-S01-T001-AC-003, P01-S01-T001-AC-004 | All unimplemented primary/consumer/native/host/restore branches remain open |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P00-S02-T001](../Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md#p00-s02-t001) | Entry for actual consumed foundation contract scope | Relevant actual data/state/wire/consistency/config/tool/guard definitions and proof, under P00-S02 section 3.3; not a whole-phase checkbox | NOT RUN; P00 tasks have no execution evidence in inspected baseline | Verify every required consumed clause and preserve exact unqualified scope | Do not start implementation from authored definitions or missing source proof |
| [P00-S02-T002](../Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md#p00-s02-t002) | Entry for actual consumed foundation contract scope | Relevant actual data/state/wire/consistency/config/tool/guard definitions and proof, under P00-S02 section 3.3; not a whole-phase checkbox | NOT RUN; P00 tasks have no execution evidence in inspected baseline | Verify every required consumed clause and preserve exact unqualified scope | Do not start implementation from authored definitions or missing source proof |
| [P00-S02-T003](../Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md#p00-s02-t003) | Entry for actual consumed foundation contract scope | Relevant actual data/state/wire/consistency/config/tool/guard definitions and proof, under P00-S02 section 3.3; not a whole-phase checkbox | NOT RUN; P00 tasks have no execution evidence in inspected baseline | Verify every required consumed clause and preserve exact unqualified scope | Do not start implementation from authored definitions or missing source proof |
| [P00-S02-T004](../Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md#p00-s02-t004) | Entry for actual consumed foundation contract scope | Relevant actual data/state/wire/consistency/config/tool/guard definitions and proof, under P00-S02 section 3.3; not a whole-phase checkbox | NOT RUN; P00 tasks have no execution evidence in inspected baseline | Verify every required consumed clause and preserve exact unqualified scope | Do not start implementation from authored definitions or missing source proof |
| [P00-S02-T005](../Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md#p00-s02-t005) | Entry for actual consumed foundation contract scope | Relevant actual data/state/wire/consistency/config/tool/guard definitions and proof, under P00-S02 section 3.3; not a whole-phase checkbox | NOT RUN; P00 tasks have no execution evidence in inspected baseline | Verify every required consumed clause and preserve exact unqualified scope | Do not start implementation from authored definitions or missing source proof |
| [P00-S02-T007](../Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md#p00-s02-t007) | Entry for actual consumed foundation contract scope | Relevant actual data/state/wire/consistency/config/tool/guard definitions and proof, under P00-S02 section 3.3; not a whole-phase checkbox | NOT RUN; P00 tasks have no execution evidence in inspected baseline | Verify every required consumed clause and preserve exact unqualified scope | Do not start implementation from authored definitions or missing source proof |
| [P00-S02-T006](../Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md#p00-s02-t006) relevant safe-test/fixture clauses | Entry only for clauses this consumer actually needs | Safe independent test/source/fixture definitions; report-only D23 correction need not block unrelated verified tooling | NOT RUN; needed proof unestablished | Do not bypass any needed clause or falsely complete T006/full P00; retain before-P10 report hold | Verify precise bounded contract handoff; no unrequested P00 execution or issue closure |

#### 4. Existing implementation and expected files

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual root/scoped instructions, user authority, Git/worktree/status/HEAD and any intervening manifests/lockfiles/config/source. Preserve user changes and one-active-task ownership before claim.
2. Consume the relevant actual P00-S02 T001-T005/T007 proof and every needed T006 safe-test/fixture clause under its section 3.3; inspect S01 scope/criterion/decision context as consumed. A report-only D23 hold need not block unrelated proven tooling; every truly consumed contract still must be usable.
3. Record exact missing producer/criterion/context if unverified and keep dependent code/bootstrap unstarted. A diagnostic reporting not ready does not complete this task's required usable-baseline outcome.
4. Inspect actual Node/pnpm/platform/native build context against D03/D35 selected pins and D04 ownership. Resolve real incompatibility in its owner within authority; verify current official facts when selecting/changing or newly relying on unstable provider/tool behavior.
5. Identify bounded S01 local build/import/no-DB tests versus S02 connected DB/session/constraint/harness qualification and P02 protected owner behavior. No successful live backend startup is a predecessor to building its own S02 harness.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S01-T001-AC-001 | Actual selected P00 contracts/source proof are inspected | Every consumed source clause is usable and evidenced or remains a precise unmet prerequisite; no checked-task/file-only readiness or false P00 completion | P00 scoped handoff / SG-01 | P01-S01-T001-VERIFY-001 |
| P01-S01-T001-AC-002 | Actual repository/tools/intervening user work are observed | Exact branch/no-HEAD/context, existing file ownership and actual versus selected tool versions are distinguished without modifying user work or choosing new policy silently | Protocol readiness; DEC-002 | P01-S01-T001-VERIFY-002 |
| P01-S01-T001-AC-003 | S01/S02 and protected-access boundaries are mapped | No connected-DB/owner/real-maintenance success is required to begin building those same later capabilities, and no needed contract is bypassed | P01-GATE-004/005/008 | P01-S01-T001-VERIFY-003 |
| P01-S01-T001-AC-004 | A report-only gap or missing input/tool fact is encountered | Exact affected scope/next action stays open without global halt, guessed secrets/target/versions or a negative-ready diagnostic treated as task DONE | BLK/DEC current owners | P01-S01-T001-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S02-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t001). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P01-S01-T002

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Create the pinned private pnpm workspace and strict tooling graph**

- [x] P01-S01-T002 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p01-foundation-tooling`; lockfile created |
| Execution/evidence | `Evidence/P01/P01-S01-T002/20261207T062100Z-r01/` |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S02-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t002) |

#### 1. Objective and scope

Implement D04's four private package identities, selected dependency graph, one reviewed lockfile and strict tooling/project orchestration interfaces as a bounded reproducible bootstrap for the named code consumers.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-011/NFR-012/NFR-018; AS-018-C01 supporting install/tool scope; V33-02/07; V35-01 source/native branch; D03/D04 package contract; P01-EXIT-007/008 | D03 sections 2-3/4-5/9-12; D04 sections 2-3/7-8/11-12; D35 section 4; protocol package discipline | Exact assigned foundation implementation and independently observable branch | P01-S01-T002-AC-001, P01-S01-T002-AC-002, P01-S01-T002-AC-003, P01-S01-T002-AC-004 | Actual DB/session/constraints/transaction/harness S02, owner/services P02 and real host/edge/recovery P13 remain required where outside this task |
| NFR-018; AS-018-C01/C07 supporting evidence scope | D37 section 14; protocol sections 9-10/14; Evidence guide | Actual task/source/check/context/record fidelity, not whole application/browser/native-host/REL qualification | P01-S01-T002-AC-001, P01-S01-T002-AC-002, P01-S01-T002-AC-003, P01-S01-T002-AC-004 | All unimplemented primary/consumer/native/host/restore branches remain open |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P01-S01-T001 | Before this dependent task's consumed work | Verified exact foundation source/tool context enables T002; existing P00 task definitions alone do not. Current authoring records no execution readiness. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| package.json; pnpm-workspace.yaml; pnpm-lock.yaml; .node-version | PLANNED implementation artifacts; absent now | Four private identities, exact selected packageManager/runtime/direct dependencies and single locked workspace resolution | No competing npm/yarn lockfile, floating latest or hidden root runtime dependency |
| frontend/package.json; backend/package.json; packages/contracts/package.json | PLANNED | Correct web/API/contracts ownership and workspace:* dependency; scripts/exports grow with real code in T003-T006 | No all-domain empty tree or undeclared transitive import |
| tsconfig.base.json; eslint.config.mjs; prettier.config.mjs; .prettierignore; .editorconfig; .gitignore and package compiler configs as needed | PLANNED; inspect intervening existing files first | Strict environment-appropriate ESM/TS/lint/format/import and generated/secret artifact boundaries | S01 runtime consumer sources and full positive root build are explicitly owned by T003-T007 |
| D03/D04 if actual justified graph correction; this sprint/phase/D37/controls/evidence | Existing source owners; future exact reconciliation only | Record actual install/resolution/native-permission context and bounded remaining checks | No optional package/service/CI vendor or automatic upgrade without concrete task reason |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume T001 readiness and preserve intervening user manifests/config. Create only the selected root/frontend/backend/contracts private manifests and workspace globs; each declares its direct imports, applications use contracts workspace dependency.
2. Use D03 exact Node/pnpm/direct package pins and actual reviewed transitive resolution. Bootstrap by the selected platform procedure, review each native/install-script permission, and do not assume preinstalled Corepack or allow every lifecycle script.
3. Create/reconcile one reviewed pnpm lockfile, then prove frozen-lockfile reproduction in an owned clean verification context. Do not copy node_modules across OS/architecture, silently delete another user lockfile or select latest to bypass a peer conflict.
4. Implement strict base/package compiler settings: browser/JSX/bundler versus Node/NodeNext/ESM and test/production output scopes; no universal DOM/Node globals, unsupported compiler suppression or backend alias magic.
5. Declare D03/D04 root/package script orchestration with explicit contract-before-consumer dependency order and real targets. Later consumer/test implementation is owned by T003-T006 and full positive script qualification by T007; honest failure before those files exist is never replaced by no-op/skip/pass-with-no-tests.
6. Configure practical lint/format/import and generated/secret-file ignore rules. No whole documentation reformat, reference palette/gallery, empty domain forest, payment/role/service addition or private .env overwrite.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S01-T002-AC-001 | Actual selected manifest/workspace inventory is inspected | Exactly four private manifest identities and selected workspace/direct dependency ownership agree with D03/D04; no extra package manager/hidden application import | D04 section 2 / NFR-011 | P01-S01-T002-VERIFY-001 |
| P01-S01-T002-AC-002 | Selected bootstrap/install then frozen reproduction runs | Actual reviewed graph and lockfile reproduce on recorded platform with explicit native permissions; selected metadata is not confused with observed installation | D03 version policy / V35-01 scoped branch | P01-S01-T002-VERIFY-002 |
| P01-S01-T002-AC-003 | Compiler/lint/format/import configurations are loaded/reviewed | Strict correct browser/Node/test/build boundaries and generated/secret exclusions exist without suppressions, source alias runtime workaround or unrelated rewrite | D04 sections 7-8/11-12 | P01-S01-T002-VERIFY-003 |
| P01-S01-T002-AC-004 | Script declarations and consumer handoffs are checked | Real intended target/ordering and later T003-T007 ownership are explicit; unimplemented code/test targets fail honestly and are not credited as a whole build/test pass | AS-018-C01 supporting scope | P01-S01-T002-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S02-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t002). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P01-S01-T003

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement meaningful browser-safe shared runtime contracts and exports**

- [x] P01-S01-T003 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p01-foundation-tooling`; contracts dist built |
| Execution/evidence | `Evidence/P01/P01-S01-T003/20261207T062200Z-r01/` |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S02-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t003) |

#### 1. Objective and scope

Deliver actual finite common schemas/types/constants required by foundation consumers, emitted ESM JavaScript/declarations and explicit runtime exports tested against exact D29/D30 representations.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-004/NFR-011; BR-003/BR-004; AS-015-C04 and AS-018-C01 supporting schema/build scope; V33-02/06/07; V34-01; P01-GATE-003 / EXIT-007 | D04 sections 7-8/11; D29 primitives/normalization/bounds; D30 sections 2-6/14; D33/D34 contract corpus | Exact assigned foundation implementation and independently observable branch | P01-S01-T003-AC-001, P01-S01-T003-AC-002, P01-S01-T003-AC-003, P01-S01-T003-AC-004 | Actual DB/session/constraints/transaction/harness S02, owner/services P02 and real host/edge/recovery P13 remain required where outside this task |
| NFR-018; AS-018-C01/C07 supporting evidence scope | D37 section 14; protocol sections 9-10/14; Evidence guide | Actual task/source/check/context/record fidelity, not whole application/browser/native-host/REL qualification | P01-S01-T003-AC-001, P01-S01-T003-AC-002, P01-S01-T003-AC-003, P01-S01-T003-AC-004 | All unimplemented primary/consumer/native/host/restore branches remain open |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P01-S01-T002 | Before this dependent task's consumed work | A real locked/tool-configured workspace enables T003 and application consumers. This bounded bootstrap does not claim missing code/build/integration/browser or host behavior already passes. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/index.ts; packages/contracts/src/common/ and actual implemented domain subpaths only | PLANNED | Meaningful exact scalar/identifier/revision/quantity/money/error/pagination and needed foundation boundary schemas/types/constants | No competing DTO definitions, business decisions, environment reader, React/Express/Mongoose/crypto imports |
| packages/contracts/package.json; packages/contracts/tsconfig.json; packages/contracts/vitest.config.ts; packages/contracts/tests/ | PLANNED | Strict Node-compatible emission, root/implemented subpath JS/types exports and independent boundary corpus | No wildcard src/dist export, raw source consumer or declaration-only success |
| packages/contracts/dist/ | Generated output after actual build; absent now | Runtime ESM JS and .d.ts files resolve by public exports | Generated output not ordinary source commit; final web/API proof also T006/T007 |
| This sprint/phase/D37 and actual evidence; D29/D30 if real contract conflict | Existing owners | Bind exact implemented schema branch and actual export/test context; preserve missing domain endpoints/runtime proof | No blanket implementation of every future DTO or fabricated test/evidence path |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume the actual workspace graph. Select required existing D29/D30 common boundary definitions used by this foundation; implement real schemas/types/constants rather than an empty export barrel or invented endpoint shape.
2. Preserve exact canonical strings/checked outputs/revision types, required null/array semantics, normalization and supported integer/money bounds; reject malformed/noncanonical/fraction/overflow/unknown shape according to owners.
3. Keep schemas browser-safe and independent of backend/frontend; server-trusted context and authoritative stock/plan rules remain backend-only. Add only actual implemented subpath entries when a real consumer needs them.
4. Compile src into dist ESM JS plus declarations using Node-compatible .js relative specifiers and explicit public package exports; do not export raw src/dist internals or rely on TypeScript paths to rewrite Node imports.
7. Record actual source/export/artifact/schema-test context and supporting D37/phase/control associations without claiming a complete endpoint/operation/browser/V-family result.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S01-T003-AC-001 | Actual initial shared schema inventory is compared with owners | Meaningful finite D29/D30 common boundary definitions exist and have no fabricated DTO/enum/default or duplicate business authority | NFR-004; D29/D30 | P01-S01-T003-VERIFY-001 |
| P01-S01-T003-AC-002 | Independent scalar/shape/precision vectors execute | Exact valid/invalid/null/array/noncanonical/fraction/boundary/overflow behavior matches owner; no rounding, unsafe cast or arbitrary tolerance | BR-003/004; AS-015-C04 contribution | P01-S01-T003-VERIFY-002 |
| P01-S01-T003-AC-003 | Actual package build/public Node imports execute | Real ESM JS/declarations and root/implemented subpaths resolve; no missing runtime export, src alias workaround or wildcard internal surface | D04 section 7; AS-018-C01 contribution | P01-S01-T003-VERIFY-003 |
| P01-S01-T003-AC-004 | Source/import graphs are inspected | Contracts contain no server/test/secret/React/session/DB/stock logic, later browser/API proof stays explicitly assigned and domain coverage unimplemented where absent | V33-02/07 scoped boundary | P01-S01-T003-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S02-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t003). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P01-S01-T004

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement strict API configuration and injectable fail-closed composition**

- [x] P01-S01-T004 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p01-foundation-tooling`; backend/dist built |
| Execution/evidence | `Evidence/P01/P01-S01-T004/20261207T062500Z-r01/` |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S02-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t004) |

#### 1. Objective and scope

Deliver a buildable side-effect-free Express factory, exact finite server configuration and explicit lifecycle/wiring boundaries with meaningful no-database proof, without claiming connected runtime readiness or faking protected access.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-001..004/011/013/014; AS-018-C01 supporting import/config scope; V33-02/07; V35-02; D35 startup/mode contract; P01-EXIT-009 | D04 sections 5/8/11-12; D09; D12/D13; D30 implemented transport/error boundaries; D35 sections 5/8/11; D34 test composition | Exact assigned foundation implementation and independently observable branch | P01-S01-T004-AC-001, P01-S01-T004-AC-002, P01-S01-T004-AC-003, P01-S01-T004-AC-004, P01-S01-T004-AC-005 | Actual DB/session/constraints/transaction/harness S02, owner/services P02 and real host/edge/recovery P13 remain required where outside this task |
| NFR-018; AS-018-C01/C07 supporting evidence scope | D37 section 14; protocol sections 9-10/14; Evidence guide | Actual task/source/check/context/record fidelity, not whole application/browser/native-host/REL qualification | P01-S01-T004-AC-001, P01-S01-T004-AC-002, P01-S01-T004-AC-003, P01-S01-T004-AC-004, P01-S01-T004-AC-005 | All unimplemented primary/consumer/native/host/restore branches remain open |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P01-S01-T002 | Before this dependent task's consumed work | A real locked/tool-configured workspace enables T003 and application consumers. This bounded bootstrap does not claim missing code/build/integration/browser or host behavior already passes. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |
| P01-S01-T003 | Before this dependent task's consumed work | A real built safe contracts package enables T004/T005. API/web bundle qualification and full domain DTO/behavior remain separately owned. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/app.ts; backend/src/server.ts; backend/src/config/env.ts; backend/src/http/ and actual infrastructure boundaries under backend/src/infrastructure/ | PLANNED | Real injectable application, finite typed immutable config at entry, explicit start/stop/dependency lifecycle and nonadmission until genuine prerequisites | No import-time connect/listen/setup/seed, unresolved imports, throw-TODO bodies or fake healthy/live adapter |
| backend/package.json; backend/tsconfig.json; backend/tsconfig.test.json; backend/.env.example | PLANNED | Compiled Node ESM/runtime contract dependency and separate test output; exact harmless server input template | No working secrets/URI/private values or unimplemented live input called actual qualified target |
| backend/tests/unit/; explicit backend/tests/support/ dependencies as needed | PLANNED | No-DB import/config/transport/fail-closed/production-hook and lifecycle-boundary assertions | Controlled dependencies prove only isolated composition; not real DB/session/readiness integration |
| P01-S02 planned consumer; this sprint/phase/D37/records/evidence | Consumer sprint uncreated; actual infrastructure proof absent | Carry connected client/store/schema/owner startup prerequisites to same canonical owners in S02/P02 | No reverse dependency requiring DB readiness before its harness can be built |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume built contracts and actual strict workspace config. Implement backend/src/app.ts as an injectable factory with no top-level process.env reads that trigger IO, database connection, listener, schema setup, provisioning or seed.
2. Implement D35's finite runtime/config profile parsing at the explicit boundary: exact environment pair/origin/mode/URI or protected file/session inputs/proxy/key rules, unknown STOCKROOM_ rejection and cross-field checks. Unrelated host environment keys are not blanket-rejected; errors name safe keys/categories, never input/config dumps.
3. Use only harmless documented .env.example names/placeholders and protected-input references. No sample secret default, private identity adoption, insecure production bypass, operator password in runtime/frontend or public test switch is introduced.
4. Provide real buildable explicit server orchestration and canonical dependency ports/wiring needed for the implemented composition. No unresolved import, always-success stub, throw-TODO live adapter or missing required body is accepted; unavailable not-yet-qualified live capability fails closed and its connected assertion is owned by S02, not misreported ready.
5. Preserve D35 ordering/modes: actual healthy maintenance still requires valid artifacts/config and bounded real authorized DB connection; open mode additionally requires exact constraints/owner/session prerequisites. S01 cannot use mock DB/owner/session to pass real startup or open private traffic. Keep no-DB compile/import/invalid-input checks distinct from later connected success.
6. Implement applicable implemented transport/error/static composition boundaries and safe logging interfaces without inventing business endpoints, login/seed/fault routes or direct stock handlers. Test dependencies are explicit, production-excluded and grant no public authority.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S01-T004-AC-001 | Finite actual config profiles are exercised | D35 exact parsing/cross-field/secret-source/unknown STOCKROOM_ rules hold, errors redacted and harmless templates contain no real values | V35-02 scoped source/runtime boundary | P01-S01-T004-VERIFY-001 |
| P01-S01-T004-AC-002 | Application/model/config modules are imported | No import-triggered listener/connect/schema/provision/seed/reset, and controlled tests need no private/deployed resource | D04 app/server distinction; AS-018-C01 contribution | P01-S01-T004-VERIFY-002 |
| P01-S01-T004-AC-003 | API package emits and compiled imports execute | All implemented composition/port/wiring code compiles and resolves built contracts with no missing import, throw-TODO body or successful fake live dependency | D04/D35 source/runtime exports | P01-S01-T004-VERIFY-003 |
| P01-S01-T004-AC-004 | Unavailable/protected or production test-only input paths are exercised | No guessed owner/session/DB readiness, permissive access, public fixture hook or leaked secret can make the service appear ready | D12/D13/D35 fail-closed boundary | P01-S01-T004-VERIFY-004 |
| P01-S01-T004-AC-005 | No-DB smoke and future connected readiness are reviewed | Healthy maintenance/open success is not claimed without required real DB/constraint/owner/store proof; S02/P02 missing prerequisites remain exact, not S01 entry cycles | P01-GATE-004/008; D35 section 11 | P01-S01-T004-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S02-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t004). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P01-S01-T005

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement the web bootstrap, runtime contract consumer and public-safe assets**

- [x] P01-S01-T005 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p01-foundation-tooling`; frontend/dist built |
| Execution/evidence | `Evidence/P01/P01-S01-T005/20261207T062800Z-r01/` |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S02-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t005) |

#### 1. Objective and scope

Deliver an actual minimal React/Vite bootstrap and declared providers/router/style/build configuration that consumes compiled contracts and is testable without fabricated owner, demo or operational data.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-006..008/011/013/014; AS-018-C01 supporting web/bundle scope; AS-017 foundation-only interaction contribution; V33-02/05/07; D04/D07/D26-D28; P01-EXIT-007/008 | D03 web graph; D04 sections 4/7-8/11-12; D07 authoritative query/access lifetime; D08/D26-D28 source boundaries; D35 public configuration | Exact assigned foundation implementation and independently observable branch | P01-S01-T005-AC-001, P01-S01-T005-AC-002, P01-S01-T005-AC-003, P01-S01-T005-AC-004 | Actual DB/session/constraints/transaction/harness S02, owner/services P02 and real host/edge/recovery P13 remain required where outside this task |
| NFR-018; AS-018-C01/C07 supporting evidence scope | D37 section 14; protocol sections 9-10/14; Evidence guide | Actual task/source/check/context/record fidelity, not whole application/browser/native-host/REL qualification | P01-S01-T005-AC-001, P01-S01-T005-AC-002, P01-S01-T005-AC-003, P01-S01-T005-AC-004 | All unimplemented primary/consumer/native/host/restore branches remain open |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P01-S01-T002 | Before this dependent task's consumed work | A real locked/tool-configured workspace enables T003 and application consumers. This bounded bootstrap does not claim missing code/build/integration/browser or host behavior already passes. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |
| P01-S01-T003 | Before this dependent task's consumed work | A real built safe contracts package enables T004/T005. API/web bundle qualification and full domain DTO/behavior remain separately owned. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/index.html; frontend/src/main.tsx; frontend/src/app/App.tsx; actual providers/router modules; frontend/src/styles/ entries | PLANNED | Actual React/Vite root/providers/router/error/bootstrap state and selected styling wiring appropriate to foundation | No fake dashboard/stock metrics/owner login/Pro demo or premature completed landing/route inventory |
| frontend/package.json; frontend/vite.config.ts; frontend/tsconfig*.json; frontend/.env.example | PLANNED | Bundler/browser/Node-tooling split, compiled contracts dependency and selected local /api proxy/public-only config | No backend import, raw contracts source, credential CORS workaround or server/private VITE_ input |
| frontend/tests/ and actual needed shared frontend lib modules | PLANNED | Meaningful bootstrap/error/provider/contract consumer/component checks and accessible basic interaction | Full tokens/components/private shell/forms/cache sessions and operational UI remain P02 onward |
| frontend/dist/; this sprint/phase/D37/control/evidence owners | Generated build output later; absent now | Actual Vite production asset/import inspection and bounded scope/context | No capture/visual/client-support/host proof inferred from build |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume exact built contracts/workspace. Implement an actual small bootstrap with correctly mounted React root, provider/router boundaries and safe loading/error/bootstrap semantics, not an empty success application.
2. Use the selected TanStack Query and routing/styling primitives only where real foundation consumers need them. Server remains authoritative; no dummy user/session/workspace/plan or mocked operational response is shipped to make protected routes appear complete.
3. Consume public built contracts exports in real frontend code. Keep backend/models/env/Node crypto/test support out of frontend/shared contracts; no raw workspace TS/path traversal import.
4. Configure correct JSX/browser versus Node tooling TS, Vite/Tailwind entry and local /api proxy under D35 exact origin/path contract. Public config is allowlisted/no private identity/secrets/external authority; no credential CORS workaround.
5. Respect D26-D28 semantic/accessibility/source ownership for basic real bootstrap interaction without generating a full component gallery/private shell/landing/demo page or calling those later routes implemented.
6. Add meaningful component/contract-consumer/bootstrap/error/keyboard checks; produce Vite assets and inspect the dependency/output graph. Actual browser bootstrap evidence is T006; full D34 browser/AT and real API/session behavior remain later.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S01-T005-AC-001 | Actual web root/provider/router/style bootstrap mounts | Real meaningful bootstrap/error and basic interaction work using selected packages, without fake private/sample/operational success | D04 frontend ownership; NFR-007/011 | P01-S01-T005-VERIFY-001 |
| P01-S01-T005-AC-002 | Real web imports and build output are inspected | Compiled declared contracts resolve and no backend/server/test/secret data enters the browser bundle | AS-018-C01 scoped bundle contribution | P01-S01-T005-VERIFY-002 |
| P01-S01-T005-AC-003 | Local/public configuration and proxy source are checked | Exact documented browser-origin/API path and public-only variables hold; no private binding or credential CORS workaround introduced | D35 local/public config boundary | P01-S01-T005-VERIFY-003 |
| P01-S01-T005-AC-004 | Component/interaction and remaining UI ownership are reviewed | Implemented bootstrap states are asserted; full P02 shell/tokens/forms/access/session/operational/landing/AT scope stays unclaimed and no capture is fabricated | AS-017 bounded contribution / P01 phase boundary | P01-S01-T005-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S02-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t005). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P01-S01-T006

**Implement meaningful foundation tests, matched browser smoke and native checks — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S02-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t006) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P01-S01-T007

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement reproducible release-build interfaces and developer instructions**

- [x] P01-S01-T007 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Agent (P01 session); completed 2026-12-07 |
| Branch/worktree/change context | `codex/p01-foundation-tooling`; buildRelease.sh added |
| Execution/evidence | `Evidence/P01/P01-S01-T007/20261207T064200Z-r01/` |
| Blocking condition | None; Linux bash host execution remains P13 NOT RUN |
| Qualification owner | [P14-S02-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t007) |

#### 1. Objective and scope

Prove the implemented S01 local build graph and public runtime artifacts reproduce and remain safe, preserving exact unrun connected/Linux-host/release claims and named later ownership.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-011/012/013/014/018; AS-018-C01 scoped foundation; V33-02/06/07; V35-01 local/build scope; D04/D35 build interface; P01-EXIT-007/008/009 | D03 lock/runtime graph; D04 sections 7-8/11-12; D35 section 4/11; D34 actual build/layer/evidence policy | Exact assigned foundation implementation and independently observable branch | P01-S01-T007-AC-001, P01-S01-T007-AC-002, P01-S01-T007-AC-003, P01-S01-T007-AC-004 | Actual DB/session/constraints/transaction/harness S02, owner/services P02 and real host/edge/recovery P13 remain required where outside this task |
| NFR-018; AS-018-C01/C07 supporting evidence scope | D37 section 14; protocol sections 9-10/14; Evidence guide | Actual task/source/check/context/record fidelity, not whole application/browser/native-host/REL qualification | P01-S01-T007-AC-001, P01-S01-T007-AC-002, P01-S01-T007-AC-003, P01-S01-T007-AC-004 | All unimplemented primary/consumer/native/host/restore branches remain open |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P01-S01-T002 | Before this dependent task's consumed work | A real locked/tool-configured workspace enables T003 and application consumers. This bounded bootstrap does not claim missing code/build/integration/browser or host behavior already passes. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |
| P01-S01-T003 | Before this dependent task's consumed work | A real built safe contracts package enables T004/T005. API/web bundle qualification and full domain DTO/behavior remain separately owned. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |
| P01-S01-T004 | Before this dependent task's consumed work | Buildable injectable API/config boundaries enable T006 and S02. No real DB/session/maintenance-ready/open-private/owner behavior is qualified by these no-DB assertions. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |
| P01-S01-T005 | Before this dependent task's consumed work | A real safe frontend/contracts consumer enables T006 browser/bootstrap and T007 bundle proof. P02 protected shell/state/forms and P11 public operational experience remain unimplemented. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |
| P01-S01-T006 | Before this dependent task's consumed work | Meaningful S01 unit/component/native/browser-bootstrap proof supports T007. It does not qualify real sessions/DB/transactions/full application browser/AT/host behavior. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Root/package actual scripts/config/lockfile and source output manifests | Created only during authorized T002-T006 execution | Run exact inspected format/lint/type/build/unit/bootstrap-native/browser scopes in dependency order and review failure propagation | Do not silently skip missing required S01 assertions or report global integration passed |
| packages/contracts/dist/; backend/dist/; frontend/dist/ with required runtime workspace dependency layout | Generated outputs after actual builds | Fresh contract-first JS/types/API/web artifact/import and bundle boundary inspection | Not ordinary source commit; backend/dist alone is not a complete runtime artifact |
| scripts/buildRelease.sh; README.md actual build/run instructions if needed | PLANNED D35 build interface/developer entry point | Implement selected finite wrapper/declared dependencies/order/stop-on-failure/no-DB build boundary; document exact local proof and unrun Linux/provider execution | Static wrapper review here is not actual Linux/Render qualification; no Vite deployment server, private secrets or provider connection in build |
| Actual task evidence; D37/phase/PROGRESS/HANDOFF/DEC/BLK as affected | Existing owners; no proof yet | Bind actual local platform/revision/lock/build/native/browser results and remaining S02/P13 contexts | No copied node_modules across platforms, fake host URL or current paid service selection |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume actual T002-T006 scope/results. Reproduce the established lock graph in an owned fresh verification context, inspecting actual pins/resolved peers/native permission and preserving user's real work/config.
3. Import actual emitted API/shared runtime exports under Node and inspect Vite output/import graphs, declarations/case-sensitive paths/assets/config for no backend/test/private data. No raw TS/path alias workaround or missing runtime workspace dependency is accepted.
4. Review complete intended artifact layout: contracts dist/manifests/required runtime dependencies/native compatibility plus backend/frontend outputs. No backend/dist-only packaging or Windows install copied to Linux; actual Linux/provider execution remains explicit P13 qualification unless separately actually run.
5. Implement/review D35's scripts/buildRelease.sh interface and developer instructions to install/build in correct scopes/order, stop on failure and never connect/provision/seed/migrate/reset. Source/static review does not imply its unrun Bash/Linux/provider execution passed; that named context is later-owned, not a waived S01 runtime assertion.
6. Verify dev commands prepare built contracts and explicit rebuild/watch behavior without source-import workaround. Valid connected API/DB/session/startup and root integration remain S02; actual one-origin proxy/edge/rollout/backup/restore remain P13.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S01-T007-AC-001 | Actual fresh graph and required S01 checks/builds run | Pinned graph and all declared S01-required positive format/lint/type/schema/unit/component/native/browser-bootstrap/build assertions reproduce, with failures visible and no subset passed as global integration | D03/D04/D34; AS-018-C01 contribution | P01-S01-T007-VERIFY-001 |
| P01-S01-T007-AC-002 | Emitted packages/artifacts are imported/inspected | Compiled ESM JS/types and API/web consumers resolve with complete runtime layout and no raw TS/internal wildcard/missing dependency/server-test-secret bundle leakage | D04 exports/build graph | P01-S01-T007-VERIFY-002 |
| P01-S01-T007-AC-003 | Build/release/dev interface sources are reviewed | Contract-first/failure-stop/no-DB/provision/seed/migration boundary and documented rebuild behavior are real; actual unrun Bash/Linux/provider contexts are clearly separate | D35 section 4; no claimed host qualification | P01-S01-T007-VERIFY-003 |
| P01-S01-T007-AC-004 | Actual evidence/context/remaining scope are reconciled | Declared-platform native/build/browser observations are specific; connected S02 and actual Linux/provider/proxy/edge/recovery branches stay unqualified without false SLA/READY/suite pass | V35-01 scoped branch; NFR-018 | P01-S01-T007-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S02-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t007). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P01-S01-T008

**Reconcile sprint evidence and the exact S02 implementation handoff — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S02-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S02_P01_Qualification.md#p14-s02-t008) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.


## 8. Sprint implementation completion

All active implementation tasks must be DONE with their scoped consumers and buildability intact. Migrated routing entries are excluded. Pending P14 checks do not block this sprint. Briefly record source changes, real implementation blockers and the exact next action; regenerate progress.

## Legacy section anchors

<a id="p01-s01---repository-tooling-and-application-scaffolds"></a>
<a id="1-sprint-objective-outcomes-and-scope"></a>
<a id="2-authority-and-exact-contract-reading"></a>
<a id="3-requirement-and-acceptance-contribution"></a>
<a id="31-selected-package-and-command-interfaces"></a>
<a id="32-no-database-proof-versus-connected-readiness"></a>
<a id="33-source-safety-and-scope-limits"></a>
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
<a id="7-sprint-integration-and-verification"></a>
<a id="8-sprint-exit-acceptance"></a>
<a id="9-deliverables-and-downstream-handoff"></a>
<a id="10-risks-decisions-blockers-and-records"></a>

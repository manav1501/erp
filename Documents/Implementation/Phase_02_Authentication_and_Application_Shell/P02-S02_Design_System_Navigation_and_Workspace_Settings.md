# P02-S02 - Design system, navigation and workspace settings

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
| [P02-S02-T001](#p02-s02-t001) | Verify the actual S01 handoff and UI/settings execution context | DONE | [P14-S03-T015](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t015) |
| [P02-S02-T002](#p02-s02-t002) | Implement the canonical semantic token and style integration | DONE | [P14-S03-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t016) |
| [P02-S02-T003](#p02-s02-t003) | Implement typed HTTP transport and scoped query/mutation policies | DONE | [P14-S03-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t017) |
| [P02-S02-T004](#p02-s02-t004) | Implement server-resolved access epochs, query boundaries and auth transitions | DONE | [P14-S03-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t018) |
| [P02-S02-T005](#p02-s02-t005) | Implement accessible shared controls, overlays and read feedback | DONE | [P14-S03-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t019) |
| [P02-S02-T006](#p02-s02-t006) | Implement the real login flow, private shell and safe route navigation | DONE | [P14-S03-T020](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t020) |
| [P02-S02-T007](#p02-s02-t007) | Implement reusable validated form fields and stable dirty baselines | DONE | [P14-S03-T021](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t021) |
| [P02-S02-T008](#p02-s02-t008) | Implement server-driven tables, selectors and canonical URL adapters | DONE | [P14-S03-T022](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t022) |
| [P02-S02-T009](#p02-s02-t009) | Implement transactional profile and workspace settings APIs with currency guards | DONE | [P14-S03-T023](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t023) |
| [P02-S02-T010](#p02-s02-t010) | Implement route-lived review, dirty navigation and nonphysical outcomes | DONE | [P14-S03-T024](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t024) |
| [P02-S02-T011](#p02-s02-t011) | Implement usable profile and workspace settings with truthful currency feedback | DONE | [P14-S03-T025](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t025) |
| [P02-S02-T012](#p02-s02-t012) | Qualify actual access transitions, dirty navigation and route-lived outcomes | MIGRATED | [P14-S03-T026](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t026) |
| [P02-S02-T013](#p02-s02-t013) | Qualify composed UI, settings concurrency and accessibility on the required matrix | MIGRATED | [P14-S03-T027](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t027) |
| [P02-S02-T014](#p02-s02-t014) | Reconcile S02 and P02 acceptance with precise feature handoffs | MIGRATED | [P14-S03-T028](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t028) |

## 6. Atomic tasks

### P02-S02-T001

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Verify the actual S01 handoff and UI/settings execution context**

- [x] P02-S02-T001 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Execution/evidence | Evidence/P02/P02-S02-T013/20261208T063624Z-r01; desktop Firefox/NVDA NOT RUN |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S03-T015](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t015) |

#### 1. Objective and scope

Verify actual backend/current-access/CSRF/control/plan services, P01 web/contracts/test tools and exact isolated inputs before consuming them. Authored source files and task checkboxes are not capability proof.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-ACC-003/004; NFR-005/011/012/018; AS-018-C01/C07; P02-ENTRY-003/004 | P02 phase sections 2-6; S01 tasks/exits/T013 handoff; master/schedule/protocol; D07/D12/D26-D35 | Concrete independent assertions below refine existing branches | P02-S02-T001-AC-001; P02-S02-T001-AC-002; P02-S02-T001-AC-003; P02-S02-T001-AC-004 | Later domain/public/host scope in section 9 stays open |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/result/context and owning records agree | P02-S02-T001-AC-001; P02-S02-T001-AC-002; P02-S02-T001-AC-003; P02-S02-T001-AC-004 | No invented evidence or required FAIL/NOT RUN removed |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S01 actual tasks/exits/T013 handoff](P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md); actual P01 packages/real harness | Inspect before dependent execution | Actual auth/bootstrap/login/logout/me/controls/catalog/plan/strict web/contracts/owned target and check tools | NOT RUN; all 45 prior tasks NOT STARTED at authoring | Required source/runtime capability unproved; no dummy login or private input guess | Inspect real needed producer proof; current document authoring allowed |
| Actual scope/source and exact safe run/app target | Before every applicable data/browser/process/cleanup action | Authorized task/worktree/profile plus independently held target/run/worker/app ownership, installed constraints and synthetic identities | NONE RECORDED | No normal private/demo target fallback or new operational authorization from a filename | Use actual guarded tests/normal available services; revalidate resource ownership before cleanup |
| Later keyed/domain/public/host integration | Downstream before corresponding first action/promotion | P04 accepted-key/marker/lookup before keyed dispatch; actual domain/service and P11/P13 qualification | UNBOUND later atomic associations; NOT RUN | A component/helper/mock cannot pass complete posting/history/browser/host behavior | Keep explicit bounded task/handoff scope; no unsafe temporary service or false whole-AS/V completion |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Existing P01/P02-S01 packages/config/API/session/control/plan/harness and actual evidence | No application artifacts exist at authoring | Inspect real contracts/security endpoints/runner/public ports/owned target and build/browser tool scope | Reuse canonical producers; no fake login, competing package graph or provider selection |
| This sprint and existing phase/D37/PROGRESS/HANDOFF/DEC/BLK | Existing documentation | Record actual authorized task/worktree/source/producer/input readiness during execution | Only requested Markdown created now |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual root/scoped instructions, Git/worktree/status, S01 task results and real required source/artifacts/evidence; preserve unrelated work.
2. Verify real auth/csrf/login/logout/me/billing responses, genuine same-session mutation/currency/plan interfaces and no security bypass. Inspect P01 web/runtime contracts/current selected scripts/lockfile and matched browser setup.
3. Read exact D07/D12/D13/D26-D31 interaction/settings contracts and relevant D34 lane/procedure requirements. No new store/router mode/theme/component library/version is chosen here.
4. Establish explicit synthetic configured owner/workspace/secret/origin/timezone/currency and independently owned real test target/run/app capability. Pro fixtures use S01 guarded plan service; no direct plan patch or private/deployed fallback.
5. Separate entry capabilities from this sprint's future settings/UI proof, and full domain/sample/host proof. Preserve C32-01 report-only hold while requiring every actually consumed contract.
6. Record true ready/missing capabilities and exact next action; current file authoring performs no code/test/resource/record update.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S02-T001-AC-001 | Actual producer inspected | Required real current-access/security/control/plan/web/contracts/harness evidence matches source; missing consumed capability prevents dependent work | P02-ENTRY-003; AS-018-C01 | P02-S02-T001-VERIFY-001 |
| P02-S02-T001-AC-002 | Synthetic safe context established | Explicit origin/identities/settings/secret profile and independent run/DB/app capability before data/browser action | D34 section 4; D35 sections 5-8 | P02-S02-T001-VERIFY-002 |
| P02-S02-T001-AC-003 | Missing contract/tool/lane encountered | Exact affected readiness/qualification stays open without fake UI, router switch or unavailable-tool PASS | NFR-012; protocol | P02-S02-T001-VERIFY-003 |
| P02-S02-T001-AC-004 | Handoff ready for selected task | Actual owner/task/worktree/source/dependency and concrete next action recorded without invented execution | AS-018-C07; D37 | P02-S02-T001-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S03-T015](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t015). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P02-S02-T002

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement the canonical semantic token and style integration**

- [x] P02-S02-T002 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Execution/evidence | Evidence/P02/P02-S02-T013/20261208T063624Z-r01; desktop Firefox/NVDA NOT RUN |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S03-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t016) |

#### 1. Objective and scope

Implement the complete D26 semantic token stylesheet and actual Tailwind/shadcn aliases, preserving one style authority and readable states. This task qualifies meaningful compiled/computed consumption; T013 qualifies complete composed UI/AT coverage.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-006/007/011; AS-017-C07/C09/C10; AS-018-C01; P02-EXIT-014 | D26 sections 2-12; D27 sections 2-4; D03/D04 selected Tailwind4/shadcn path; D34 section 13 | Concrete independent assertions below refine existing branches | P02-S02-T002-AC-001; P02-S02-T002-AC-002; P02-S02-T002-AC-003; P02-S02-T002-AC-004 | Later domain/public/host scope in section 9 stays open |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/result/context and owning records agree | P02-S02-T002-AC-001; P02-S02-T002-AC-002; P02-S02-T002-AC-003; P02-S02-T002-AC-004 | No invented evidence or required FAIL/NOT RUN removed |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S02-T001](#p02-s02-t001) | Entry before consuming produced interface | Verify the actual S01 handoff and UI/settings execution context | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| Actual scope/source and exact safe run/app target | Before every applicable data/browser/process/cleanup action | Authorized task/worktree/profile plus independently held target/run/worker/app ownership, installed constraints and synthetic identities | NONE RECORDED | No normal private/demo target fallback or new operational authorization from a filename | Use actual guarded tests/normal available services; revalidate resource ownership before cleanup |
| Later keyed/domain/public/host integration | Downstream before corresponding first action/promotion | P04 accepted-key/marker/lookup before keyed dispatch; actual domain/service and P11/P13 qualification | UNBOUND later atomic associations; NOT RUN | A component/helper/mock cannot pass complete posting/history/browser/host behavior | Keep explicit bounded task/handoff scope; no unsafe temporary service or false whole-AS/V completion |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/styles/tokens.css; styles/index.css; actual style imports/theme aliases | PLANNED; reuse P01 bootstrap | Exact finite colors/status/type/spacing/layout/breakpoints/layers/focus/motion and D26 aliases | No copied palette, dark theme toggle, remote fonts or competing token package |
| Actual selected primitive source styles and frontend tests | PLANNED | Review acquired defaults/opacity/ring/border/disabled semantics and compiled variable consumption | No component-gallery production route or literal-only test for every token |
| frontend/tests/ and tests/e2e/ scoped style consumption checks | PLANNED | Independent computed style/contrast/focus/forced-color/reduced-motion representatives | Source token ratios alone are not browser/accessibility certification |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement all D26 values once in tokens.css, import through index.css with selected Tailwind4 @theme inline/semantic aliases and literal breakpoint definitions. Do not use old HSL fragments or Tailwind3 scaffolding.
2. Map shadcn background/foreground/control/border/ring/sidebar/radius roles to exact canonical semantics; review actual acquired source rather than accepting default palette/opacity.
3. Preserve required focus stroke/gap, control targets/minimum growth, readable disabled/read-only/invalid/selected/busy states and status labels independent of color.
4. Implement supported light scheme while preserving forced-color system adjustment/reduced motion/text-spacing/zoom; no unrequested dark theme, remote font or animation asset.
6. Record exact source/build/browser context and hand real semantic utilities to shared controls/layouts/forms; final composed responsive/keyboard/AT proof remains T013.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S02-T002-AC-001 | Styles built/imported | One complete canonical D26 token/alias path consumed in actual built web assets, no unresolved HSL/duplicate scale/default palette | AS-018-C01; D26 section 11 | P02-S02-T002-VERIFY-001 |
| P02-S02-T002-AC-002 | Actual state/color/focus consumed | Required contrast/visible focus/status/disabled/read-only boundaries work on used surfaces without opacity/clipping shortcuts | AS-017-C07/C09/C10; D26 sections 3-4 | P02-S02-T002-VERIFY-002 |
| P02-S02-T002-AC-003 | Density/reflow/motion/user settings applied | Minimum targets/growing content and forced-colors/reduced-motion/text-resilience preserve meaning | NFR-006; D26 sections 5-10 | P02-S02-T002-VERIFY-003 |
| P02-S02-T002-AC-004 | Scope/style authority inspected | No extra theme/font/gallery/dependency/token package; later screens reuse same canonical roles | NFR-011; D26 section 13 | P02-S02-T002-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S03-T016](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t016). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P02-S02-T003

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement typed HTTP transport and scoped query/mutation policies**

- [x] P02-S02-T003 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Execution/evidence | Evidence/P02/P02-S02-T013/20261208T063624Z-r01; desktop Firefox/NVDA NOT RUN |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S03-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t017) |

#### 1. Objective and scope

Implement the single typed frontend API/problem decoder and finite read/command policies consumed by auth/settings. Keep request lifecycle distinct from business outcome and prohibit generic automatic mutation replay.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-002/004/008/014; AS-010-C05; AS-017-C07; AS-018-C01 | D07 sections 4-5/8-11; D12 sections 7-9; D13 sections 6/9/11; D30 sections 2-7/14; D04 frontend lib ownership | Concrete independent assertions below refine existing branches | P02-S02-T003-AC-001; P02-S02-T003-AC-002; P02-S02-T003-AC-003; P02-S02-T003-AC-004; P02-S02-T003-AC-005 | Later domain/public/host scope in section 9 stays open |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/result/context and owning records agree | P02-S02-T003-AC-001; P02-S02-T003-AC-002; P02-S02-T003-AC-003; P02-S02-T003-AC-004; P02-S02-T003-AC-005 | No invented evidence or required FAIL/NOT RUN removed |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S02-T001](#p02-s02-t001) | Entry before consuming produced interface | Verify the actual S01 handoff and UI/settings execution context | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| Actual scope/source and exact safe run/app target | Before every applicable data/browser/process/cleanup action | Authorized task/worktree/profile plus independently held target/run/worker/app ownership, installed constraints and synthetic identities | NONE RECORDED | No normal private/demo target fallback or new operational authorization from a filename | Use actual guarded tests/normal available services; revalidate resource ownership before cleanup |
| Later keyed/domain/public/host integration | Downstream before corresponding first action/promotion | P04 accepted-key/marker/lookup before keyed dispatch; actual domain/service and P11/P13 qualification | UNBOUND later atomic associations; NOT RUN | A component/helper/mock cannot pass complete posting/history/browser/host behavior | Keep explicit bounded task/handoff scope; no unsafe temporary service or false whole-AS/V completion |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/lib/api/ transport/decoder/problem/security subset and lib/query/ policy factories | PLANNED | Exact compiled DTO/problem parsing, credentials/security/header/deadline handling and native Fetch signals | No server env/raw BSON/token URL/persistent cache or universal retry-post helper |
| frontend/tests/ independent transport/query/outcome tests | PLANNED | Exact HTTP/media/204/decode/rate/offline/abort/epoch-consumer contract vectors | Controlled network cases labeled; real S01/settings API integration later tasks |
| Actual frontend package imports/public contracts graph | PLANNED P01 continuation | Browser-safe declared contracts exports and no backend/secret/test code | No copied Zod schemas or alternative entity store |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume built D30 public schemas and exact media/status/header/problem contracts through one native Fetch boundary, including bodyless logout204 and safe malformed/unexpected response handling.
2. Attach same-origin credentials and in-memory current-session security transport supplied by T004 provider; never put CSRF/session/password/operation keys in URLs/logs/persistent request metadata.
3. Configure D07 operational staleTime0/gcTime300000, eligible read retry at most2 with 1s/2s delays, no auth/permission/validation/not-found/conflict automatic retry, no default polling/cross-query placeholder.
4. Set mutation retry:false and networkMode:always with explicit pre-dispatch known-offline refusal; no persisted/paused/resume/reconnect queue or hidden serialization queue. Once dispatch possible, abort/timeout/decode loss is not definite no-effect.
5. Return typed current-scope read/problem/outcome information and captured-scope callbacks for T004/T010; do not independently redirect on401 or turn plan/CSRF403 into logout.
7. Record query/transport contract and later per-feature invalidation/accepted keyed recovery boundaries; no new endpoint or payment/download engine.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S02-T003-AC-001 | HTTP result decoded | Exact JSON/problem/meta/204/media semantics and strict DTO parsing; no raw unsafe object accepted as authority | NFR-004; D30 sections 2-7/14 | P02-S02-T003-VERIFY-001 |
| P02-S02-T003-AC-002 | Read policy/signal exercised | Only eligible reads retry within exact limits, signals passed, unavailable is not zero/empty and no cross-key placeholder | D07 sections 4-5; AS-017-C07 | P02-S02-T003-VERIFY-002 |
| P02-S02-T003-AC-003 | Command offline/dispatched fails | Known unsent stays unsent; possible dispatch remains unknown, no automatic queue/retry/resume/rebase | NFR-008; D07 section 8 | P02-S02-T003-VERIFY-003 |
| P02-S02-T003-AC-004 | Security/error/401 context propagated | In-memory token only, safe redaction and captured scope; transport cannot retire newer access or misclassify plan denial | AS-010-C05; NFR-002/014 | P02-S02-T003-VERIFY-004 |
| P02-S02-T003-AC-005 | Browser/runtime boundaries verified | Actual public contracts compile/resolve without backend/env/Node/test/secret imports | AS-018-C01; D04 | P02-S02-T003-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S03-T017](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t017). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P02-S02-T004

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement server-resolved access epochs, query boundaries and auth transitions**

- [x] P02-S02-T004 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Execution/evidence | Evidence/P02/P02-S02-T013/20261208T063624Z-r01; desktop Firefox/NVDA NOT RUN |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S03-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t018) |

#### 1. Objective and scope

Provide the application-level current-access/security/query lifetime controller used by login/shell/settings. It must mask and retire old private state before destination queries, with explicit pending logout and no client-granted authority.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-ACC-004; NFR-001/003/008/014; AS-010-C03/C05/C06; AS-005-C07 supporting; P02-EXIT-016 | D07 sections 3-5/8-10; D12 sections 7-8; D13 section 9; D28 section 3/7; D30 section 7 | Concrete independent assertions below refine existing branches | P02-S02-T004-AC-001; P02-S02-T004-AC-002; P02-S02-T004-AC-003; P02-S02-T004-AC-004; P02-S02-T004-AC-005; P02-S02-T004-AC-006 | Later domain/public/host scope in section 9 stays open |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/result/context and owning records agree | P02-S02-T004-AC-001; P02-S02-T004-AC-002; P02-S02-T004-AC-003; P02-S02-T004-AC-004; P02-S02-T004-AC-005; P02-S02-T004-AC-006 | No invented evidence or required FAIL/NOT RUN removed |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S02-T003](#p02-s02-t003) | Entry before consuming produced interface | Implement typed HTTP transport and scoped query/mutation policies | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| Actual scope/source and exact safe run/app target | Before every applicable data/browser/process/cleanup action | Authorized task/worktree/profile plus independently held target/run/worker/app ownership, installed constraints and synthetic identities | NONE RECORDED | No normal private/demo target fallback or new operational authorization from a filename | Use actual guarded tests/normal available services; revalidate resource ownership before cleanup |
| Later keyed/domain/public/host integration | Downstream before corresponding first action/promotion | P04 accepted-key/marker/lookup before keyed dispatch; actual domain/service and P11/P13 qualification | UNBOUND later atomic associations; NOT RUN | A component/helper/mock cannot pass complete posting/history/browser/host behavior | Keep explicit bounded task/handoff scope; no unsafe temporary service or false whole-AS/V completion |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/app/providers/ access/security/query composition; lib/query/ scope/key helpers | PLANNED | Confirmed server Me/context before queries, fresh private epoch/QueryClient, distinct demo boundary and typed transition ownership | No copied mutable owner/plan store, per-render client or browser bearer credential |
| frontend/src/features/auth/ queries/actions/state and cross-tab hint helpers | PLANNED | Bootstrap token memory, login/logout current-access reconciliation, focus/reconnect/pageshow and safe notification fallback | No private DTO/token/password in storage/BroadcastChannel; no automatic sign-in/business replay |
| frontend/tests/ provider/transition/privacy cases | PLANNED | Late response/401/mutation/toast/navigation guards and pending-logout component tests | Full actual browser/multitab wiring T006/T012; no fake published demo |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Resolve authoritative bootstrap/Me before creating enabled private scope; include API version/mode/principal/workspace/accessEpoch in keys and separate unresolved bootstrap cache.
2. Own QueryClient at access boundary, fresh after changed login/lifetime; demo distinct even with private cookie. Derive displayed owner/workspace/plan from authoritative queries, not a separately editable store.
3. On logout/invalidation/identity/mode transition stop commands/rendering, advance epoch, cancel/detach reads/observers, clear private query/mutation/form/token/selection/transient data and resolve destination before enabling.
4. Require captured scope checks for every response/cache write/mutation completion/debounce/toast/navigation/old401. Abort alone is not privacy or server cancellation proof; plan/CSRF403 is not automatic logout.
5. Prepare logout request with captured security context before retiring token memory. Keep private content masked on unconfirmed logout even if /me still briefly active; recheck/retry is deliberate, not focus-triggered reopening.
6. Implement minimal nonsecret BroadcastChannel hint, dedicated ephemeral localStorage-event fallback then focus/reconnect/pageshow fallback. Hints cannot authenticate and carry no identity/session/token/operation reference.
7. Expose route-lived current-access/nonphysical action interfaces to consumers without actual keyed stock dispatch. Existing future unresolved stock markers stay original-scope hidden under D07/D13; full journal/lookup wiring P04.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S02-T004-AC-001 | Current context resolves/changes | Only server-confirmed scope enables queries; fresh private QueryClient/epoch and distinct demo keys, no guessed actor/workspace/plan | FR-ACC-004; AS-010-C03/C05 | P02-S02-T004-VERIFY-001 |
| P02-S02-T004-AC-002 | Old work completes after retirement | No old cache/DTO/form/token/toast/navigation/401 affects new context, even if abort did not stop request | AS-010-C05; D07 section 3 | P02-S02-T004-VERIFY-002 |
| P02-S02-T004-AC-003 | Logout unconfirmed | Captured protected request can send, local private data hidden and remains masked until deliberate reconciliation/new access | AS-014-C03; D12 section 7.4 | P02-S02-T004-VERIFY-003 |
| P02-S02-T004-AC-004 | Hint or restored-page/fallback event | Nonsecret hints retire/re-resolve, cannot grant access; missing channels follow explicit fallback with no stored private data | D12 section 8; NFR-014 | P02-S02-T004-VERIFY-004 |
| P02-S02-T004-AC-005 | Current plan/error/outcome separated | 403 plan/CSRF not logout; earlier unknown not declared rejected by later error and no queued command crosses epoch | AS-005-C07 supporting; D07/D13 | P02-S02-T004-VERIFY-005 |
| P02-S02-T004-AC-006 | Provider dependency/privacy reviewed | No production fake owner/demo/API or persisted DTO/form/query cache/new global entity store | NFR-003/008/014 | P02-S02-T004-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S03-T018](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t018). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P02-S02-T005

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement accessible shared controls, overlays and read feedback**

- [x] P02-S02-T005 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Execution/evidence | Evidence/P02/P02-S02-T013/20261208T063624Z-r01; desktop Firefox/NVDA NOT RUN |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S03-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t019) |

#### 1. Objective and scope

Implement reviewed actually consumed primitives and semantic feedback/modal/navigation surfaces used by login/settings/shared infrastructure. Shared presentation must not own authentication, fetches or stock business decisions.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-006/007/011; AS-014-C06; AS-017-C07/C09/C10; FR-APP-002/003 supporting | D26; D27 sections 3-4/8-9/11-12; D08 sections 7/9-10; D34 section 13 | Concrete independent assertions below refine existing branches | P02-S02-T005-AC-001; P02-S02-T005-AC-002; P02-S02-T005-AC-003; P02-S02-T005-AC-004; P02-S02-T005-AC-005 | Later domain/public/host scope in section 9 stays open |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/result/context and owning records agree | P02-S02-T005-AC-001; P02-S02-T005-AC-002; P02-S02-T005-AC-003; P02-S02-T005-AC-004; P02-S02-T005-AC-005 | No invented evidence or required FAIL/NOT RUN removed |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S02-T002](#p02-s02-t002) | Entry before consuming produced interface | Implement the canonical semantic token and style integration | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| Actual scope/source and exact safe run/app target | Before every applicable data/browser/process/cleanup action | Authorized task/worktree/profile plus independently held target/run/worker/app ownership, installed constraints and synthetic identities | NONE RECORDED | No normal private/demo target fallback or new operational authorization from a filename | Use actual guarded tests/normal available services; revalidate resource ownership before cleanup |
| Later keyed/domain/public/host integration | Downstream before corresponding first action/promotion | P04 accepted-key/marker/lookup before keyed dispatch; actual domain/service and P11/P13 qualification | UNBOUND later atomic associations; NOT RUN | A component/helper/mock cannot pass complete posting/history/browser/host behavior | Keep explicit bounded task/handoff scope; no unsafe temporary service or false whole-AS/V completion |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/components/ui/; components/forms/ basic field/error/password composition; components/feedback/ | PLANNED | Buttons/links/fields/cards/status/AsyncContent/error/notice/blocker/live region actually needed by consumers | No all-library install/gallery route/domain controller or universal Retry-post action |
| frontend/src/app/ reusable overlay/menu/Sheet composition and component tests | PLANNED | One parent-aware Radix focus/portal/dismiss strategy with reachable close and semantic refs/labels | No z-index-only fix, inaccessible busy lock or tooltip-only restriction |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Review installed selected primitive source and replace default palette/opacity/ring with T002 semantic tokens. Implement native Button type=button default, busy/disabled single activation, real links/IconButton accessible names and legible read-only states.
2. Implement FormField/basic Text/Password/error-summary bindings with stable label/description/error IDs and correct RHF ref/onChange handling, without double registration or secret retention.
3. Implement mutually exclusive gated/loading/paused/failed/success-with-current/refreshing/stale read states. Empty follows validated success; known0 is data and background error is not empty.
4. Implement InlineNotice/BlockerList/ErrorPanel/status and one coordinated live announcement path; preserve all authorized blocker categories and persistent in-context uncertainty/error. Toast is supplemental and epoch-retired, never sole record.
5. Implement actually needed dialog/Sheet/menu/popover/tooltip/tabs surfaces with semantic name/focus containment/background inert/child-first Escape/reachable Close view/focus restoration and minimum-growing viewport sizing.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S02-T005-AC-001 | Control activated/labeled/busy | Correct native semantics/ref/label/target/state and one explicit activation; link/new-tab behavior retained | AS-014-C06; D27 section 4 | P02-S02-T005-VERIFY-001 |
| P02-S02-T005-AC-002 | Read/feedback state rendered | No fabricated0/empty; same-scope stale retained with warning; persistent error/blockers and one announcement | AS-017-C07/C09; D27 section 8 | P02-S02-T005-VERIFY-002 |
| P02-S02-T005-AC-003 | Overlay nested/dismissed | Correct trap/inert/child Escape/close/focus restore; pending Close view stays available and no server cancellation claim | AS-017-C09; D27 section 9 | P02-S02-T005-VERIFY-003 |
| P02-S02-T005-AC-004 | Field/error/password composed | Stable associations/RHF handler-ref behavior, summary targets and password manager/paste support without retention | NFR-006/014; D27 section 5 | P02-S02-T005-VERIFY-004 |
| P02-S02-T005-AC-005 | Presentation dependency checked | No authentication/query/domain decision/stock key in primitive; only needed reviewed components and canonical tokens | NFR-011; D27 sections 3/11 | P02-S02-T005-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S03-T019](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t019). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P02-S02-T006

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement the real login flow, private shell and safe route navigation**

- [x] P02-S02-T006 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Execution/evidence | Evidence/P02/P02-S02-T013/20261208T063624Z-r01; desktop Firefox/NVDA NOT RUN |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S03-T020](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t020) |

#### 1. Objective and scope

Wire usable /login, /app shell and protected routing to actual S01 endpoints and T004 access lifecycle. Future module screens remain explicitly unavailable until their owning implementation; no fake dashboard or operational data.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-ACC-002/004; FR-APP-001; NFR-006/007/008; AS-014-C03/C06; AS-017-C01/C09 | D12 sections 7-8/12; D28 sections 3-4/7/13; D27 section 11; D07 section 3; D34 section 13 | Concrete independent assertions below refine existing branches | P02-S02-T006-AC-001; P02-S02-T006-AC-002; P02-S02-T006-AC-003; P02-S02-T006-AC-004; P02-S02-T006-AC-005 | Later domain/public/host scope in section 9 stays open |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/result/context and owning records agree | P02-S02-T006-AC-001; P02-S02-T006-AC-002; P02-S02-T006-AC-003; P02-S02-T006-AC-004; P02-S02-T006-AC-005 | No invented evidence or required FAIL/NOT RUN removed |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S02-T003](#p02-s02-t003) | Entry before consuming produced interface | Implement typed HTTP transport and scoped query/mutation policies | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T004](#p02-s02-t004) | Entry before consuming produced interface | Implement server-resolved access epochs, query boundaries and auth transitions | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T005](#p02-s02-t005) | Entry before consuming produced interface | Implement accessible shared controls, overlays and read feedback | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| Actual scope/source and exact safe run/app target | Before every applicable data/browser/process/cleanup action | Authorized task/worktree/profile plus independently held target/run/worker/app ownership, installed constraints and synthetic identities | NONE RECORDED | No normal private/demo target fallback or new operational authorization from a filename | Use actual guarded tests/normal available services; revalidate resource ownership before cleanup |
| Later keyed/domain/public/host integration | Downstream before corresponding first action/promotion | P04 accepted-key/marker/lookup before keyed dispatch; actual domain/service and P11/P13 qualification | UNBOUND later atomic associations; NOT RUN | A component/helper/mock cannot pass complete posting/history/browser/host behavior | Keep explicit bounded task/handoff scope; no unsafe temporary service or false whole-AS/V completion |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/auth/ login/sign-out UI and app/layouts/PublicLayout/WorkspaceShell; providers/router | PLANNED | Real labeled login/error/throttle/security flow, shell context/navigation/skip/focus and exact returnTo | No signup/reset/role/workspace/theme/notification feature or fake owner/metrics |
| frontend/tests/ auth/router/navigation; tests/e2e/ real login/shell cases | PLANNED | Actual isolated provision/login/logout/current access with keyboard and malicious-return/direct-route cases | No mocked authenticated success credited as real login |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement labeled email/password/security-bootstrap states, deliberate submit, accessible reveal if used, paste/autocomplete/password-manager support and clear password after completion/retirement.
2. Use real S01 bootstrap/login/me/logout via T003/T004; no private query before confirmed current context, no automatic retry/offline login queue. Handle generic401,503,429 Retry-After and uncertain delivery through current access.
3. After confirmed login/new epoch navigate /app or exact D28 returnTo: decode once, allowlisted same-application private read route/query only, action/edit/new map to source/list; reject absolute/protocol-relative/backslash/control/nested destinations.
4. Implement current-owner/workspace/plan header, exact Dashboard/Products/Contacts/Inventory/Purchasing/Sales/Reports/Settings grouping, semantic links/breadcrumbs/skip/route focus and narrow navigation drawer.
5. Distinguish unknown/foreign/not implemented/unavailable/Starter restriction from missing access. Preserve known future paths without advertising completed features; /app shell has no invented dashboard stock/KPI.
6. Implement deliberate sign-out request capture then immediate private masking/pending recheck path. Mode/public navigation retires client state but does not destroy private session merely for demo browsing; demo remains unavailable until verified P11.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S02-T006-AC-001 | Actual login submitted | Real persisted backend success establishes fresh private epoch and correct safe navigation; password cleared, duplicate/offline replay prevented | AS-014-C02/C06; D12 section 7 | P02-S02-T006-VERIFY-001 |
| P02-S02-T006-AC-002 | Login denied/unavailable/throttled/uncertain | Safe actionable generic feedback and deliberate access check, no fabricated login or automatic resubmission | NFR-007/008; D28 section 7.2 | P02-S02-T006-VERIFY-002 |
| P02-S02-T006-AC-003 | returnTo/direct path supplied | Only allowlisted read destination/query; invalid input falls /app and no old action/edit command automatically resumes | FR-APP-001; D28 section 7.2 | P02-S02-T006-VERIFY-003 |
| P02-S02-T006-AC-004 | Shell navigated at narrow/desktop | Correct grouping/semantic links/skip/focus/drawer/context; no fake dashboard or false completed future screen | AS-017-C01/C09; D27/D28 | P02-S02-T006-VERIFY-004 |
| P02-S02-T006-AC-005 | Sign-out/mode boundary requested | Private content hidden immediately, captured protected logout sent, uncertain remains masked with explicit recheck; no private fallback demo | AS-014-C03; AS-010-C05 | P02-S02-T006-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S03-T020](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t020). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P02-S02-T007

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement reusable validated form fields and stable dirty baselines**

- [x] P02-S02-T007 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Execution/evidence | Evidence/P02/P02-S02-T013/20261208T063624Z-r01; desktop Firefox/NVDA NOT RUN |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S03-T021](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t021) |

#### 1. Objective and scope

Provide needed form/validation/baseline primitives for settings and finite tested future field interfaces. Do not create domain forms, redefine stock rules or persist private drafts to handle navigation.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-APP-003 supporting; NFR-004/006/007/008; AS-017-C08/C09; AS-015-C04 supporting | D07 section 7; D27 section 5; D28 section 6; D29/D30 exact scalars/null/identity; D08 section 7 | Concrete independent assertions below refine existing branches | P02-S02-T007-AC-001; P02-S02-T007-AC-002; P02-S02-T007-AC-003; P02-S02-T007-AC-004; P02-S02-T007-AC-005 | Later domain/public/host scope in section 9 stays open |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/result/context and owning records agree | P02-S02-T007-AC-001; P02-S02-T007-AC-002; P02-S02-T007-AC-003; P02-S02-T007-AC-004; P02-S02-T007-AC-005 | No invented evidence or required FAIL/NOT RUN removed |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S02-T003](#p02-s02-t003) | Entry before consuming produced interface | Implement typed HTTP transport and scoped query/mutation policies | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T004](#p02-s02-t004) | Entry before consuming produced interface | Implement server-resolved access epochs, query boundaries and auth transitions | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T005](#p02-s02-t005) | Entry before consuming produced interface | Implement accessible shared controls, overlays and read feedback | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| Actual scope/source and exact safe run/app target | Before every applicable data/browser/process/cleanup action | Authorized task/worktree/profile plus independently held target/run/worker/app ownership, installed constraints and synthetic identities | NONE RECORDED | No normal private/demo target fallback or new operational authorization from a filename | Use actual guarded tests/normal available services; revalidate resource ownership before cleanup |
| Later keyed/domain/public/host integration | Downstream before corresponding first action/promotion | P04 accepted-key/marker/lookup before keyed dispatch; actual domain/service and P11/P13 qualification | UNBOUND later atomic associations; NOT RUN | A component/helper/mock cannot pass complete posting/history/browser/host behavior | Keep explicit bounded task/handoff scope; no unsafe temporary service or false whole-AS/V completion |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/components/forms/ field/summary/FormActions and actual numeric/date/field-array compositions | PLANNED | RHF/Zod/DTO baselines, raw editing, exact validation/error target and stable identity interfaces | No universal stock form, silent casting/repricing/availability clamp or unsupported calendar package |
| frontend/src/lib/formatters/ and shared parsing adapters to compiled contracts | PLANNED | Checked whole-unit/minor-unit/date-only/explicit currency-timezone presentation | No binary float money, sample-derived defaults or raw persisted BSON |
| frontend/tests/ form/baseline/field-array/formatting component corpus | PLANNED | Independent blank/0/bounds/JPY/Unicode/date/error/ref/stale identity vectors | Controlled component fixture is not actual PO/count/receipt service proof |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Initialize edit state from authoritative DTO/original public revision, capture baseline once and reset only from known accepted values or deliberate user reload. Dirty refetch must not overwrite values or advance revision.
2. Implement correct field/error-summary/FormActions/ref binding and validated raw text editing. Blank differs from0; quantities/money use exact source representation/range, explicit minor-unit metadata includingJPY0, no float multiply/round.
3. Keep DateField as date-only/blank semantics and default native date input; instant formatting takes explicit workspace timezone. Names/text follow owning normalization, not ad hoc global transformations.
4. Implement finite stable field-array/parent-selection contracts where actually required: local RHF row key distinct from server line/address/allocation IDs; removals/error links/focus preserve identity and visible invalid children.
5. Preserve useful input and mapped/unmapped server errors, stale409 and explicit review/reload. No optimistic settings or new key from form submit.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S02-T007-AC-001 | DTO refetched while dirty | Input and original baseline retained; stale visible; only explicit reload/accepted save resets | AS-017-C08; D07 section 7 | P02-S02-T007-VERIFY-001 |
| P02-S02-T007-AC-002 | Numeric/date/currency text edited | Exact raw blank/0/sign/range/JPY/decimal/date-only rules without rounding/clamping/timezone shift | NFR-004; AS-015-C04 supporting | P02-S02-T007-VERIFY-002 |
| P02-S02-T007-AC-003 | Field errors/arrays/parent change | Stable identity and current error/focus target, no silently reused IDs or forbidden selection restoration | AS-017-C08/C09; D27 section 5 | P02-S02-T007-VERIFY-003 |
| P02-S02-T007-AC-004 | Form submitted/rejected/accepted | Whole selected intent validated, useful input retained on rejection, no optimistic facts or automatically advanced revision | FR-APP-003 supporting; D28 section 6 | P02-S02-T007-VERIFY-004 |
| P02-S02-T007-AC-005 | Privacy/scope consumed | No persisted private form/password/DTO or universal stock decision; current form clears on access retirement | NFR-008/014; D13 section 9 | P02-S02-T007-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S03-T021](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t021). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P02-S02-T008

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement server-driven tables, selectors and canonical URL adapters**

- [x] P02-S02-T008 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Execution/evidence | Evidence/P02/P02-S02-T013/20261208T063624Z-r01; desktop Firefox/NVDA NOT RUN |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S03-T022](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t022) |

#### 1. Objective and scope

Implement reusable searchable table/selector/URL infrastructure with independent finite page/identity/state proof. This does not implement later domain lists/reports/CSV or install a production demonstration gallery.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-APP-002; NFR-004/006/007/008; AS-013-C02/C03 supporting; AS-017-C07/C09 | D07 sections 4-6; D27 sections 6-8; D28 section 5; D30 exact query/page/meta; D34 independent26row fixture | Concrete independent assertions below refine existing branches | P02-S02-T008-AC-001; P02-S02-T008-AC-002; P02-S02-T008-AC-003; P02-S02-T008-AC-004; P02-S02-T008-AC-005 | Later domain/public/host scope in section 9 stays open |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/result/context and owning records agree | P02-S02-T008-AC-001; P02-S02-T008-AC-002; P02-S02-T008-AC-003; P02-S02-T008-AC-004; P02-S02-T008-AC-005 | No invented evidence or required FAIL/NOT RUN removed |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S02-T003](#p02-s02-t003) | Entry before consuming produced interface | Implement typed HTTP transport and scoped query/mutation policies | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T004](#p02-s02-t004) | Entry before consuming produced interface | Implement server-resolved access epochs, query boundaries and auth transitions | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T005](#p02-s02-t005) | Entry before consuming produced interface | Implement accessible shared controls, overlays and read feedback | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T007](#p02-s02-t007) | Entry before consuming produced interface | Implement reusable validated form fields and stable dirty baselines | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| Actual scope/source and exact safe run/app target | Before every applicable data/browser/process/cleanup action | Authorized task/worktree/profile plus independently held target/run/worker/app ownership, installed constraints and synthetic identities | NONE RECORDED | No normal private/demo target fallback or new operational authorization from a filename | Use actual guarded tests/normal available services; revalidate resource ownership before cleanup |
| Later keyed/domain/public/host integration | Downstream before corresponding first action/promotion | P04 accepted-key/marker/lookup before keyed dispatch; actual domain/service and P11/P13 qualification | UNBOUND later atomic associations; NOT RUN | A component/helper/mock cannot pass complete posting/history/browser/host behavior | Keep explicit bounded task/handoff scope; no unsafe temporary service or false whole-AS/V completion |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/components/tables/ DataTable/TableToolbar/Pagination/RowActions/display cells | PLANNED | Manual server pagination/filter/sort and semantic labeled rows/actions/full counts | No client second pagination/fetch-all/grid/virtualization/cross-page bulk feature |
| components/forms/SearchableSelect and lib/query/URL adapter helpers | PLANNED | Stable selected ID/label,300ms debounce/IME/epoch cancellation and finite canonical query mapping | No free text record creation, invalid-filter-as-unfiltered, full catalog download or global workspace selector |
| frontend/tests/ and root test-only UI fixtures if needed | PLANNED | Independent26row25+1/count26, selector/page URL/lifecycle/empty/known0/error cases | Synthetic shared-component fixture, not actual report/backend coverage; no public fixture route |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement controlled DataTable inputs from authorized server page/meta: row IDs/caption/sort/page/pageSize/total and state; native table semantics, accessible sort/buttons/action names and labeled local scroll.
2. Translate TanStack zero-based index to API1-based exactly once. Use25/50/100 controls/max 100, truthful totals/beyond-range empty, no second client slicing/sort/filter or rows.length-as-total.
3. Implement finite URL parser/feature adapter contract: applied filters/sort/page state matches query/key, invalid/unknown/repeated singleton does not broaden scope, one canonical navigation/resetpage1 per result change.
4. Apply300ms search replace navigation after composition; explicit apply/clear cancels debounce and creates deliberate history. Back/forward reconstructs controls/query, no state-object mutation-only navigation.
5. Implement discrete identity combobox: typing searches, deliberate select commits ID, current label retained during query, clear only if allowed; parent/query/access change cancels/ignores stale options. IME Enter/Escape/Tab/arrows and load-more semantics correct.
6. Display gated/loading/paused/failed/empty/no-match/known0/stale/more distinctly; no hidden options failure as empty or cross-scope placeholder. Shared components don't choose domain filter policy or CSV matching rows.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S02-T008-AC-001 | Finite server pages displayed | Exactly25 then1 from26 matching IDs, truthful totals/max 100/beyond-page empty and one index conversion | FR-APP-002; D27 section 7 | P02-S02-T008-VERIFY-001 |
| P02-S02-T008-AC-002 | URL/filter/search changed | Finite validated canonical state; resetpage1 once,300ms IME-safe debounce, explicit history and back/forward restoration | NFR-004/008; D28 section 5 | P02-S02-T008-VERIFY-002 |
| P02-S02-T008-AC-003 | Selector used/parent/access retired | Only deliberate stable ID selection, label retained, old options cannot restore forbidden selection; keyboard/IME/load-more usable | AS-017-C09; D27 section 6 | P02-S02-T008-VERIFY-003 |
| P02-S02-T008-AC-004 | Read/page state failed/empty/stale | Known0 distinct, failure not empty, same-query stale warning and no cross-dataset placeholder/hidden full download | AS-017-C07; D27 section 8 | P02-S02-T008-VERIFY-004 |
| P02-S02-T008-AC-005 | Boundary/semantics reviewed | Native table/name/focus/local scroll, no domain fetch/controller/CSV or bulk feature in primitive | NFR-006/011; D27 sections 7/11 | P02-S02-T008-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S03-T022](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t022). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P02-S02-T009

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement transactional profile and workspace settings APIs with currency guards**

- [x] P02-S02-T009 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Execution/evidence | Evidence/P02/P02-S02-T013/20261208T063624Z-r01; desktop Firefox/NVDA NOT RUN |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S03-T023](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t023) |

#### 1. Objective and scope

Implement exact profile/workspace/options read/save APIs on real S01 security and controls, with whole-card atomicity, checked revisions and currency/data guards. Actual monetary admission/first-posting consumer races remain later owning modules.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-ACC-003/004; BR-005/022; NFR-003/004/005; AS-015-C01/C02/C06; V34-04 | D12 sections 9-10; D29 sections 2-5/16; D30 section 7; D31 sections 4/6/14.2/15-16; S01 T005/T006 control/current access | Concrete independent assertions below refine existing branches | P02-S02-T009-AC-001; P02-S02-T009-AC-002; P02-S02-T009-AC-003; P02-S02-T009-AC-004; P02-S02-T009-AC-005; P02-S02-T009-AC-006 | Later domain/public/host scope in section 9 stays open |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/result/context and owning records agree | P02-S02-T009-AC-001; P02-S02-T009-AC-002; P02-S02-T009-AC-003; P02-S02-T009-AC-004; P02-S02-T009-AC-005; P02-S02-T009-AC-006 | No invented evidence or required FAIL/NOT RUN removed |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S02-T001](#p02-s02-t001) | Entry before consuming produced interface | Verify the actual S01 handoff and UI/settings execution context | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T003](#p02-s02-t003) | Entry before consuming produced interface | Implement typed HTTP transport and scoped query/mutation policies | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| Actual scope/source and exact safe run/app target | Before every applicable data/browser/process/cleanup action | Authorized task/worktree/profile plus independently held target/run/worker/app ownership, installed constraints and synthetic identities | NONE RECORDED | No normal private/demo target fallback or new operational authorization from a filename | Use actual guarded tests/normal available services; revalidate resource ownership before cleanup |
| Later keyed/domain/public/host integration | Downstream before corresponding first action/promotion | P04 accepted-key/marker/lookup before keyed dispatch; actual domain/service and P11/P13 qualification | UNBOUND later atomic associations; NOT RUN | A component/helper/mock cannot pass complete posting/history/browser/host behavior | Keep explicit bounded task/handoff scope; no unsafe temporary service or false whole-AS/V completion |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/auth/ profile public service/route/mapper; modules/workspaces/ settings/options/currency public operations | PLANNED; reuse S01 models/context/controls | PATCH /me; GET/PATCH /workspace; GET /workspace/options exactD30 scope and same-session saves | No email/password/status/membership/plan editor, currency conversion/unlock or new collection |
| packages/contracts exact profile/workspace/options schemas if actual consumer needs refinement | Existing selected ownership; runtime implementation absent now | Reuse D30 public contracts; explicit DTO/BSON conversions/unknown/null semantics | No competing fields/enums or unsafe casts |
| backend/tests/unit/ currency/metadata; integration/ actual settings/security/control/fault cases | PLANNED | Real isolated APIs and independent full before/after state; coherent monetary metadata fixtures | No fabricated accepted lock/history; real first-posting race proof P04/domain |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use actual S01 current-owner/CSRF/strict HTTP context and genuine user->workspace/required currency control methods. Implement exact D30 endpoints/DTOs/options and safe no-store/method errors.
2. Owner profile permits name only; workspace permits one or more name/timezone/currency plus original expectedRevision. Reject privileged/unknown/null/unsupported fields before material change; keep separate profile/workspace/plan revisions.
3. Implement options from exact D29 currency/country pairs and sorted bounded runtime-supported IANA list includingUTC/current valid timezone; no OS/sample-city/default exponent inference.
4. Validate whole selected workspace save; revalidate authoritative session, expected revision/current predicates inside bounded same-session transaction, advance material revision/timestamps only for material save, current fresh same-value changed:false while internal genuine controls may advance.
5. Effective currency change acquires genuine currency control then checks no permanent lock and no canonical currency-bearing product/PO/SO data, including0 and archived/cancelled records; return safe full blockers and preserve whole card on rejection. Unchanged currency remains allowed under lock.
6. Preserve historical values/UTC instants/date-only fields, authVersion/membership/credentials/plan and monotonic lock; no implicit conversion/repricing or half name/timezone save. Expose same canonical currency ports for later monetary/first-posting consumers.
8. Return known committed safe result; response loss remains non-keyed inspect-current-state/revision, no automatic rebase/stock ledger. Bind exact local source/DB/control/assertion evidence for T011/S02.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S02-T009-AC-001 | Permitted profile/workspace save | Exact allowed fields persist atomically with current expectedRevision and safe DTO; unrelated identity/plan/history unchanged | FR-ACC-003/004; AS-015-C01 | P02-S02-T009-VERIFY-001 |
| P02-S02-T009-AC-002 | Privileged/null/unsupported/stale input | Exact safe validation/conflict and no partial material update; original baseline not silently rebased | NFR-003/004; D30 section 7 | P02-S02-T009-VERIFY-002 |
| P02-S02-T009-AC-003 | Current same-value/unchanged locked currency | changed:false preserves public material revision/time; genuine internal controls truthful and allowed unchanged currency not blanket rejected | D12 section 9-10; D31 section 6 | P02-S02-T009-VERIFY-003 |
| P02-S02-T009-AC-004 | Options/currency/data predicates read | Exact metadata/runtime list and no effective currency edit with lock/any monetary blocker including0/archive/draft; whole card preserved | BR-005; AS-015-C02/C06 | P02-S02-T009-VERIFY-004 |
| P02-S02-T009-AC-005 | Mutable control or failure overlaps | Genuine current user/workspace/currency ordering, original review and full abort, no no-op fence/unsafe fallback | BR-022; NFR-005; D31 | P02-S02-T009-VERIFY-005 |
| P02-S02-T009-AC-006 | Response lost/refresh later fails | Known committed save remains accepted; uncertain inspected through current-authorized state/revision without ledger/retry/conversion | D12 section 9.2; NFR-008 supporting | P02-S02-T009-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S03-T023](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t023). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P02-S02-T010

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement route-lived review, dirty navigation and nonphysical outcomes**

- [x] P02-S02-T010 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Execution/evidence | Evidence/P02/P02-S02-T013/20261208T063624Z-r01; desktop Firefox/NVDA NOT RUN |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S03-T024](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t024) |

#### 1. Objective and scope

Implement shared review/outcome presentation and an access-scoped in-memory coordinator above route/dialog components for actual non-keyed settings saves. Do not introduce a stock dispatcher, durable-key protocol or persistent private form journal.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-APP-003; NFR-006/007/008/014; AS-017-C07/C08/C09; AS-005-C07 supporting | D07 sections 7-11; D12 section 9.2; D13 section 9; D27 sections 9-10; D28 section 6; D31 outcome limits | Concrete independent assertions below refine existing branches | P02-S02-T010-AC-001; P02-S02-T010-AC-002; P02-S02-T010-AC-003; P02-S02-T010-AC-004; P02-S02-T010-AC-005 | Later domain/public/host scope in section 9 stays open |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/result/context and owning records agree | P02-S02-T010-AC-001; P02-S02-T010-AC-002; P02-S02-T010-AC-003; P02-S02-T010-AC-004; P02-S02-T010-AC-005 | No invented evidence or required FAIL/NOT RUN removed |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S02-T003](#p02-s02-t003) | Entry before consuming produced interface | Implement typed HTTP transport and scoped query/mutation policies | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T004](#p02-s02-t004) | Entry before consuming produced interface | Implement server-resolved access epochs, query boundaries and auth transitions | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T005](#p02-s02-t005) | Entry before consuming produced interface | Implement accessible shared controls, overlays and read feedback | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T007](#p02-s02-t007) | Entry before consuming produced interface | Implement reusable validated form fields and stable dirty baselines | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| Actual scope/source and exact safe run/app target | Before every applicable data/browser/process/cleanup action | Authorized task/worktree/profile plus independently held target/run/worker/app ownership, installed constraints and synthetic identities | NONE RECORDED | No normal private/demo target fallback or new operational authorization from a filename | Use actual guarded tests/normal available services; revalidate resource ownership before cleanup |
| Later keyed/domain/public/host integration | Downstream before corresponding first action/promotion | P04 accepted-key/marker/lookup before keyed dispatch; actual domain/service and P11/P13 qualification | UNBOUND later atomic associations; NOT RUN | A component/helper/mock cannot pass complete posting/history/browser/host behavior | Keep explicit bounded task/handoff scope; no unsafe temporary service or false whole-AS/V completion |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/components/feedback/OperationOutcomePanel and actual review/dialog compositions | PLANNED | Explicit editing/review/submitting/accepted/rejected/unknown/reconciling and separate refresh state | Panel cannot generate a key/post/reconstruct intent or own domain lifecycle |
| frontend/src/app/providers/ or canonical lib/api/query/ nonphysical coordinator and dirty-navigation boundary | PLANNED | One in-flight intent per target/action, correct epoch, route-lived result/uncertainty and Stay/Leave decisions | No paused mutation queue, body persistence, router-mode switch or private history patch |
| frontend/tests/ review/outcome/dirty-navigation seams; tests/e2e/ applicable integration later | PLANNED | Independent accepted-refresh/unknown/unmount/dirty/modal/routing cases | Mocked panel status is component proof only; actual persisted save outcomes T011/T012 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement controlled complete review/outcome presentation with explicit labels, accessible consequences/summary and no offscreen line truncation; current real consumer is nonphysical currency/settings review.
2. Own request/result/refresh state above component routes within active access lifetime. Freeze validated current non-keyed input/revision in memory, prevent repeated target submission without queuing and record known acceptance before dependent refresh.
3. Keep accepted plus refresh warning distinct from rejected/unknown. Possible dispatch/decode/abort/timeout cannot be declared no-effect; non-keyed recovery uses authoritative current context/state/revision and deliberate review, never stock journal or automatic rebase.
4. Guard all coordinator callbacks by captured epoch. Route/modal close does not cancel server work; access retirement hides/clears ordinary private payload/DTO state and never transfers a pending command to new identity/demo.
5. Implement application-controlled Back/Cancel/link/mode/dialog dirty Stay/Leave behavior with supported selected router APIs. Native SPA/history/unload warnings separately tested; no guaranteed custom warning text, private history interception or persistence workaround.
6. Keep Close view reachable while pending/uncertain; label Back to editing versus domain cancellation distinctly, restore focus correctly and retain application-level outcome after unmount.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S02-T010-AC-001 | Known acceptance then refresh fails | Accepted outcome/link recorded first and survives unmount; separate refresh warning, no offered duplicate save/post | AS-017-C07/C08; D07 section 9 | P02-S02-T010-VERIFY-001 |
| P02-S02-T010-AC-002 | Dispatch uncertain or later error | Original outcome stays unresolved until proper current-state inspection, no new key/automatic queue/rebase/no-effect inference | AS-005-C07 supporting; D12 section 9.2 | P02-S02-T010-VERIFY-002 |
| P02-S02-T010-AC-003 | Dirty app navigation/dismiss | Stay preserves input/revision, Leave discards only local unsaved values; pending Close view reachable, server outcome independent | AS-017-C08/C09; D28 section 6 | P02-S02-T010-VERIFY-003 |
| P02-S02-T010-AC-004 | Old scope retires | No old private payload/result/toast/navigation/queued mutation crosses epoch; no persistent settings/credential/DTO journal | NFR-008/014; D13 section 9 | P02-S02-T010-VERIFY-004 |
| P02-S02-T010-AC-005 | Boundary/compatibility declared | Shared presentation/coordinator does not implement durable keyed stock or claim native-warning/browser cancellation guarantees | FR-APP-003 supporting; SG-04 | P02-S02-T010-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S03-T024](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t024). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P02-S02-T011

Implementation update (2026-12-10): Scoped implementation reviewed against existing source and completion commits through 223edd6, integrated by d9de288; prior lint/typecheck/build results retained. Qualification remains with the linked P14 owner.

**Implement usable profile and workspace settings with truthful currency feedback**

- [x] P02-S02-T011 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Execution/evidence | Evidence/P02/P02-S02-T013/20261208T063624Z-r01; desktop Firefox/NVDA NOT RUN |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |
| Qualification owner | [P14-S03-T025](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t025) |

#### 1. Objective and scope

Complete /app/settings with separate usable profile/workspace cards on actual authenticated APIs, exact editable/read-only fields, atomic currency review and clear stale/blocked/uncertain/accepted-refresh behavior.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-ACC-003/004; BR-005; NFR-006/007/008; AS-015-C01/C02/C06; AS-017-C07/C08/C13 | D12 sections 9-10/12; D28 section 7.3; D27 forms/feedback/review; D07 query invalidation/baselines; D30 section 7 | Concrete independent assertions below refine existing branches | P02-S02-T011-AC-001; P02-S02-T011-AC-002; P02-S02-T011-AC-003; P02-S02-T011-AC-004; P02-S02-T011-AC-005; P02-S02-T011-AC-006 | Later domain/public/host scope in section 9 stays open |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/result/context and owning records agree | P02-S02-T011-AC-001; P02-S02-T011-AC-002; P02-S02-T011-AC-003; P02-S02-T011-AC-004; P02-S02-T011-AC-005; P02-S02-T011-AC-006 | No invented evidence or required FAIL/NOT RUN removed |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S02-T004](#p02-s02-t004) | Entry before consuming produced interface | Implement server-resolved access epochs, query boundaries and auth transitions | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T005](#p02-s02-t005) | Entry before consuming produced interface | Implement accessible shared controls, overlays and read feedback | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T006](#p02-s02-t006) | Entry before consuming produced interface | Implement the real login flow, private shell and safe route navigation | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T007](#p02-s02-t007) | Entry before consuming produced interface | Implement reusable validated form fields and stable dirty baselines | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T008](#p02-s02-t008) | Entry before consuming produced interface | Implement server-driven tables, selectors and canonical URL adapters | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T009](#p02-s02-t009) | Entry before consuming produced interface | Implement transactional profile and workspace settings APIs with currency guards | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T010](#p02-s02-t010) | Entry before consuming produced interface | Implement route-lived review, dirty navigation and nonphysical outcomes | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| Actual scope/source and exact safe run/app target | Before every applicable data/browser/process/cleanup action | Authorized task/worktree/profile plus independently held target/run/worker/app ownership, installed constraints and synthetic identities | NONE RECORDED | No normal private/demo target fallback or new operational authorization from a filename | Use actual guarded tests/normal available services; revalidate resource ownership before cleanup |
| Later keyed/domain/public/host integration | Downstream before corresponding first action/promotion | P04 accepted-key/marker/lookup before keyed dispatch; actual domain/service and P11/P13 qualification | UNBOUND later atomic associations; NOT RUN | A component/helper/mock cannot pass complete posting/history/browser/host behavior | Keep explicit bounded task/handoff scope; no unsafe temporary service or false whole-AS/V completion |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/auth/ profile; frontend/src/features/workspace/ settings; frontend/src/pages/settings/ route wrapper | PLANNED | Real DTO/options queries, separate revision/save cards, read-only protected facts and no-conversion review | No email/password/role/status/membership/plan edit or false combined save/billing completion |
| Actual feature query keys/hooks/formatters and shared outcome/form consumers | PLANNED | Current scoped invalidation and shell/context update without dirty input overwrite | No optimistic facts, global clear-on-every-save, old response overwriting newer revision |
| frontend/tests/ and tests/e2e/ actual settings API/browser journeys | PLANNED | Real saves/security/conflict/response-loss/refresh/error/currency metadata and state checks | Actual first-posting/money history/races later; no fake stock workflow |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Read real current Me/WorkspaceSettings/WorkspaceOptions before initialization. Render permitted name/email/role/status/profile and workspace name/timezone/currency/plan/mode facts safely; protected fields read-only/no hidden privilege submission.
2. Use separate forms/revisions/actions for owner name and whole workspace card. Resolve options from server, preserve original dirty baselines and show stale/conflict with deliberate reload/review rather than background reset.
3. Render currency eligibility distinction: permanent posting lock versus existing monetary data. Effective change requires explicit old/new no-conversion review; unchanged locked currency does not block unrelated valid name/timezone save.
4. Submit exact validated current non-keyed intent through T010 coordinator and T009 APIs. Rejection preserves useful input/whole-card feedback; accepted resets only its own card to accepted values and updates matching current DTO/context.
5. Invalidate only relevant owner/workspace/formatting/date-dependent query families inside current scope. Accepted save remains accepted if refresh fails; avoid old revision replay overwriting fresh context or synthetic history rewrite.
6. On response loss keep visible unresolved save and inspect authoritative current settings/revision before deliberate resubmission. No auto retry/offline queue/stock marker; separate profile/workspace outcomes never look atomic together.
7. Expose truthful current plan/read-only simulation context and approved billing link; complete billing comparison/review/usage/history remains P11 on same S01 service. No card/payment/reset/account selector.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S02-T011-AC-001 | Settings loads/saves permitted values | Actual APIs and separate cards reflect accepted owner/workspace/options/revision, shell updates and no unauthorized field | FR-ACC-003/004; AS-015-C01 | P02-S02-T011-VERIFY-001 |
| P02-S02-T011-AC-002 | Dirty refetch/stale/invalid card | Input/original revision preserved, useful field/summary/blocker feedback and no partial workspace name/timezone on currency rejection | AS-017-C08/C13; D12 section 9 | P02-S02-T011-VERIFY-002 |
| P02-S02-T011-AC-003 | Currency review/lock/data state displayed | Explicit old/new no-conversion meaning, distinct lock/data reasons and authorized bounded links; unchanged value allowed | BR-005; AS-015-C02/C06 supporting | P02-S02-T011-VERIFY-003 |
| P02-S02-T011-AC-004 | Accepted/no-op then read refresh fails | Correct card reset/material change/no-op semantics and matching context invalidation, acceptance retained with read warning | AS-017-C07; D07/D12 | P02-S02-T011-VERIFY-004 |
| P02-S02-T011-AC-005 | Save response lost/navigation occurs | Route-lived unresolved/accepted outcome honest; current-state inspection before deliberate retry, no optimistic/persistent/offline action | NFR-008; D12 section 9.2 | P02-S02-T011-VERIFY-005 |
| P02-S02-T011-AC-006 | Screen/edit scope inspected | Protected identities/credentials/plan/status not editable; no fake full billing UI or first-posting/currency conversion feature | AS-017-C13; D28 section 7.3 | P02-S02-T011-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S03-T025](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t025). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P02-S02-T012

**Qualify actual access transitions, dirty navigation and route-lived outcomes — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S03-T026](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t026) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P02-S02-T013

**Qualify composed UI, settings concurrency and accessibility on the required matrix — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S03-T027](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t027) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P02-S02-T014

**Reconcile S02 and P02 acceptance with precise feature handoffs — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S03-T028](../Phase_14_Verification_Testing_and_Reconciliation/P14-S03_P02_Qualification.md#p14-s03-t028) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.


## 8. Sprint implementation completion

All active implementation tasks must be DONE with their scoped consumers and buildability intact. Migrated routing entries are excluded. Pending P14 checks do not block this sprint. Briefly record source changes, real implementation blockers and the exact next action; regenerate progress.

## Legacy section anchors

<a id="p02-s02---design-system-navigation-and-workspace-settings"></a>
<a id="1-sprint-objective-outcomes-and-scope"></a>
<a id="2-authority-and-exact-contract-reading"></a>
<a id="3-requirement-and-acceptance-contribution"></a>
<a id="31-exact-implementation-and-consumer-boundaries"></a>
<a id="32-independent-proof-and-fixture-ownership"></a>
<a id="33-client-and-verification-invariants"></a>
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

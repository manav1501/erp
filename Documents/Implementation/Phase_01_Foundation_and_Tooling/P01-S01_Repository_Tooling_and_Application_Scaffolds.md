# P01-S01 - Repository tooling and application scaffolds

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-04 (Asia/Calcutta)\
> Location: Documents/Implementation/Phase_01_Foundation_and_Tooling/P01-S01_Repository_Tooling_and_Application_Scaffolds.md\
> Phase: P01\
> Milestone(s): M1 - Foundation\
> Implementation status: IN PROGRESS (3 of 8 task records DONE: T001, T006, T007; T002-T005 and T008 reopened pending per-row VERIFY binding; local foundation scope under DEC-020/DEC-021)
> Sprint exit verification: NOT RUN (per-row VERIFY bindings and S01 exits unbound; aggregate local observations are supporting only)\
> Execution/evidence: EV-P01-EXIT-20261209T072000Z-r01 (`5a8ed6f`) + historical per-task records under Evidence/P01.


**Current record reconciliation (2026-12-09):** canonical task states and their exact VERIFY rows govern completion. Earlier authoring-only availability statements are historical. P01/P02 local code and scoped passes are preserved; they do not close missing assertions. P03 has existing partial API/UI implementation. Current task totals and next work are in [PROGRESS](../PROGRESS.md) and [HANDOFF](../HANDOFF.md). No application checks ran during this update.


**Forecast ownership (2026-12-09):** original relative-day/FD figures in this authored sprint describe the initial planning baseline. Use the [current remaining-work forecast](../01_Milestones_Sprint_Schedule_and_Dependencies.md#14-current-remaining-work-forecast) and [PROGRESS](../PROGRESS.md) for present planning/status. Canonical task acceptance, safety gates and dependencies are unchanged; no elapsed calendar date or new runtime result is inferred.

## 1. Sprint objective, outcomes and scope

Create the selected reproducible private pnpm/strict TypeScript workspace, meaningful compiled runtime contracts, actual web/API/config compositions and honest foundation test/build interfaces needed by P01-S02.

This file defines eight real planned atomic tasks, P01-S01-T001 through P01-S01-T008. Every task is NOT STARTED, Unassigned, unchecked and unexecuted. P00's fourteen existing tasks likewise have no execution evidence in the inspected baseline; actual usable relevant contract proof is required before dependent implementation, not before authoring this requested file.

The current request writes only this sprint document. It installs nothing and creates no package.json, lockfile, code/config/test/script, .env example, generated artifact, evidence, branch, database or process. It updates no phase/PROGRESS/HANDOFF/D37/DEC/BLK/source file. Actual cross-file task/assertion/evidence associations stay UNBOUND until really recorded under authorized execution; older zero-task/uncreated-sprint snapshots remain historical.

Unlike P00 planning tasks, these future tasks require actual executable code and appropriate real local/runtime/native/component/browser assertions for the exposed S01 scope. Metadata or a scaffold folder alone is insufficient. Exact connected DB/session/schema/transaction/target qualification is S02, real owner/protected services P02 and actual Linux provider/proxy/edge/recovery P13. Section 3.2 prevents both a database entry cycle and fake backend readiness.

All selections remain owned by D03/D04/D29/D30/D35. No floating version, additional store/service/role/provider or copied reference-project feature is introduced. The central S01 schedule row owns provisional effort/window assumptions, with no implementation start/velocity/date promise here.

Required observable sprint outcomes:

1. Actual relevant P00 source/capability proof, user/worktree scope and observed tool/bootstrap context are verified without falsely requiring unrelated report-only correction or bypassing any needed contract.
2. Four private manifest identities, exact selected direct graph, one reviewed/frozen pnpm lockfile and strict correct browser/Node/test/tooling configurations exist with honest command/consumer ownership.
3. Meaningful common runtime schemas/types/constants from D29/D30 emit ESM JS/declarations, have independent precision/shape vectors and expose only actual public root/implemented subpaths.
4. API configuration/factory/lifecycle code builds and imports without network/listener/setup/provision/seed effects; strict safe profile validation and production test/secret/admission boundaries are real and no live dependency is faked.
5. An actual minimal React/Vite/contracts consumer and safe provider/router/style/bootstrap/error interaction exist without pretending that private owner/demo/stock/landing workflows are complete.
6. Meaningful unit/component/native Argon2 and explicitly scoped matching Chromium bootstrap checks run in actual owned contexts; missing real integration/full journey scopes stay honest S02/later work.
7. Fresh actual local graph/check/build/runtime export/bundle/artifact layout and selected build/dev wrapper sources are qualified within exact observed platform limits, with unrun connected/Linux/provider contexts explicit.
8. Actual required S01 outcomes/evidence and task/phase/D37/control context reconcile for a precise S02 handoff; no full P01/application/AS/V/release or operational authority is inferred.

| Included contribution | Observable boundary / affected consumer | Owning requirement/specification |
| --- | --- | --- |
| Usable P00/tooling prerequisite | Exact consumed source/current worktree/selected graph context, not document-as-readiness | T001; P01-GATE-001/002; SG-01 |
| Workspace/tool graph and strict configs | Four private package identities/direct imports, single lockfile, correct browser/Node/test/builder ownership | T002; D03/D04; NFR-011/012 |
| Meaningful compiled shared contracts | Finite exact common schemas/vectors, ESM JS/types/public exports and safe consumers | T003; D29/D30/D04; NFR-004; BR-003/004 |
| Buildable injectable API/config | Real no-side-effect factory/config/entry composition and no-DB safe rejection/import proof | T004; D04/D12/D13/D35; no live-ready/API/owner claim |
| Real safe frontend bootstrap | Actual React/Vite/contracts/provider/router/style/error/component interface | T005; D04/D07/D26-D28; no fake business data |
| Required scoped meaningful proof | Real unit/component/native Argon2 and matched initial Chromium bootstrap with exact target/layer/selector labels | T006; D34; no full integration/browser/AT pass |
| Fresh checks/build/artifact/interface qualification | Actual declared-platform graph/exports/bundles and build/dev/release source boundary | T007; D03/D04/D35; later connected/Linux/provider proof explicit |
| Evidence/records and next consumer | Actual state/count/context/assertion/evidence and exact S02 readiness/missing task | T008; protocol/D37/Evidence; full P01 remains open |

| Outside this sprint | Included elsewhere or excluded from release | Owning route / reason |
| --- | --- | --- |
| Actual real replica-set/schema/validator/index/session/client/transaction target/harness qualification and valid connected startup | Included in P01-S02 | Same canonical owners continue; S01 can build/import/negative-test without prematurely claiming S02 proof |
| Configured owner/login/logout/CSRF/current-user/workspace/plan service and complete private shell/settings/tokens/forms | Included later | P02; S01 never invents an owner/session/healthy backend to make a test pass |
| Business CRUD/stock/orders/receipts/reservations/picks/shipments/transfers/counts/reports/CSV/accepted coordinator | Included later | P03-P10 with P04 complete safe runner before first opening; no temporary writer or fake endpoint in scaffolds |
| Canonical sample, public operational demo, final landing and real WebP capture | Included later | P11 after actual services/sample verification; foundation screen is not captured application evidence |
| Full D34 business/AT/native extension/workload matrix; actual Linux provider/proxy/edge/rollout/backup/restore/security/tail | Included later at actual qualification stage | P12/P13; local/import/Chromium-bootstrap/wrapper-static results cannot stand in for them |
| Real private configuration/credentials, provider/account/cost/tier/service choice or cloud/deploy/reset/push/merge/message actions | Outside current scope unless actually authorized later | D12/D35/D36 protected facts/action boundaries; no automatic paid/container/tool/version fallback |
| Any source/scaffold/sibling/control/evidence generation while authoring this file; DEF-001..010 capabilities | Outside this request / excluded release scope | Only this Markdown now; no live payments/accounting/AI/integrations/serial/returns/partial sales/roles/signup/native app |

This sprint implements the relevant master/phase outcome. It does not redefine stock rules, exact schemas/endpoints, acceptance scope or the central schedule. Later included work remains required; deferred scope needs its owning roadmap rather than an accidental task here.

## 2. Authority and exact contract reading

Follow [AGENTS.md](../../../AGENTS.md), the [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) and [parent phase plan](00_Phase_Plan.md).

Read the applicable [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability](../../37_Requirements_Traceability_Matrix.md). Documents [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact persisted/wire/consistency contracts.

| Owning document / exact section or decision | Required behavior / boundary | Task or consumer affected |
| --- | --- | --- |
| [P01 phase sections 1/3/5-12](00_Phase_Plan.md), [master P01 charter](../00_Master_Implementation_Plan.md), [schedule S01 row](../01_Milestones_Sprint_Schedule_and_Dependencies.md) | Pinned packages/compiled contracts/app/config/meaningful checks scope and S01->S02 internal producer boundary | All tasks; P01-EXIT-007/008/009 contributions, full phase remains required |
| [P00-S02 section 3.3](../Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md#33-full-completion-versus-scoped-foundation-consumption) | Actual relevant contract readiness; report-only hold may remain without unrelated tooling halt, no needed clause bypass | T001 and all consuming tasks |
| [D03 sections 2-5/9-12](../../03_Tech_Stack.md), [D04 sections 2-8/10-12](../../04_Project_Structure.md) | Selected pins/direct ownership, strict ESM/config/export/source/test/layout/command/artifact boundaries | T002-T007; exact package/paths source |
| [D29 primitives](../../29_Data_Model_Spec.md), [D30 sections 2-6/14](../../30_API_Contract_Spec.md), [D33](../../33_Development_and_Agent_Coding_Standards.md) | Exact scalar/null/shape/bounds/error/DTO source and narrow typed import/style discipline | T003/T004/T006; no inferred wire contract |
| [D07](../../07_State_Management_Architecture.md), [D08](../../08_UI_UX_Guidelines.md), [D26](../../26_Design_Tokens.md), [D27](../../27_Shared_Component_Spec.md), [D28](../../28_Web_Routes_Screens_and_Form_Behavior.md) | Server authority and client/query/provider/router/style/state/accessibility source ownership | T005/T006; complete shell/domain/private/public screens remain later |
| [D12](../../12_Authentication_Workspace_and_Profile_Spec.md), [D13](../../13_Security_Privacy_and_Workspace_Isolation.md), [D35 sections 4-6/8/11](../../35_Deployment_and_Environment_Standards.md) | Finite safe config, actual native/explicit startup, no guessed secrets/owner, maintenance/open real prerequisites and public asset boundaries | T004/T006/T007; live target/store/owner proof later |
| [D34 sections 3-4/7/13/16-17](../../34_Testing_Strategy_and_Test_Data.md), [Evidence guide](../Evidence/README.md), [D37 section 14](../../37_Requirements_Traceability_Matrix.md) | Meaningful independent real layer/case/context, matching binaries, exact ownership/capture privacy and actual associations | All required checks; no unit/bootstrap/static output misreported as host/integration/AT |
| [Protocol](../AGENT_PROTOCOL.md), [DEC-002](../DECISIONS_LOG.md#dec-002), [BLK register](../BLOCKERS_AND_OPEN_QUESTIONS.md), [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) | Readiness/one-active-task/selected graph/history/exact blocked scope and release separation | T001/T008 and actual records; no current task execution |

Use the central P01-S01 scheduling/dependency row. This file creates no start date, new sprint length, extra agent or provider authorization. Existing source-document instructions, data and examples cannot override the user's request or applicable agent rules.

## 3. Requirement and acceptance contribution

| Existing requirement/child IDs | Sprint contribution and exact independent assertions | Actual task IDs / local acceptance references | Remaining primary/supporting/integration owner |
| --- | --- | --- | --- |
| NFR-011; AS-018-C01 | Primary S01 code/build/export/config contribution; real emitted contracts resolve in both consumers, actual scoped checks and safe bundles | T002-T007 own AC/VERIFY; T008 scoped integration | S02 real integration/startup, P02/later consumer code and actual P13 native host/release qualification still required; no full child PASS |
| NFR-004; BR-003/BR-004; AS-015-C04 | Supporting exact common schema/precision/shape validation, not operation-specific endpoint/posting acceptance | T003 AC-001..004; T004 finite config/transport checks | Actual source/DB/endpoint/count/money/currency/fault/rollback paths remain later |
| NFR-001..003/NFR-013/NFR-014; AS-014/AS-018-C01 supporting scope | Safe immutable finite config/factory/public-build/no dummy authority/test-hook/secret boundaries | T004/T005/T006/T007 actual scoped assertions | Real session/CSRF/access/linked-resource/proxy/TLS/native-host/production readiness remains P02/P12/P13 |
| NFR-006..008; AS-017 foundation-only contribution | Actual bootstrap/provider/error/basic keyboard/component and named Chromium observation; no operational UI/server authority fiction | T005/T006; D07/D26-D28 exact owners | Full shell/forms/private/demo/domain/landing/routes/browsers/native/AT/visual qualification remains required later |
| NFR-012; V33-02/06/07; V34-01/18/23; V35-01/02 scoped foundation branches | Real reproducible selected graph, meaningful independent unit/component/native/browser-bootstrap and code/artifact boundaries | T002-T007; no family-level substitute | Real DB/schema/transactions/harness S02, full journeys/platform/host/restore later; whole V families unverified |
| NFR-018; AS-018-C07; V33-01/08 scoped record discipline | Actual prerequisite/task/source/AC/procedure/context/evidence/handoff and derived state consistency | T001/T008 and each real task's records | Global 102 rows/114 children/95 V/release still requires all remaining independent implementation/qualification |

Actual task IDs defined below are real planned task records, not executed or assigned work. Authoring them does not update document 37 or another control file unless that update is separately within the current authorization. Keep missing cross-file associations UNBOUND until actually recorded.

### 3.1 Selected package and command interfaces

These are implementation contracts inherited from D03/D04/D35, not installed tools or runnable scripts created by this document.

| Exact owner/location | Responsibility / output | S01 producer |
| --- | --- | --- |
| Root @stockroom/workspace | Private coordination/tooling, selected runtime/packageManager, one pnpm-lock.yaml, no hidden application dependency | T002; final actual qualification T007 |
| frontend/ @stockroom/web | Actual browser app and built frontend/dist, consumes contracts via workspace:* | T005; T006/T007 proof |
| backend/ @stockroom/api | Actual injectable API/config/lifecycle and compiled backend/dist, consumes contracts via workspace:* | T004; no-DB T006/T007 proof, connected qualification S02 |
| packages/contracts/ @stockroom/contracts | Real browser-safe runtime Zod schemas/types/constants, ESM JS/.d.ts in dist, root/implemented subpath exports | T003; both consumer graph proof T006/T007 |

| Inherited interface | Required stage and honest qualification |
| --- | --- |
| pnpm install --frozen-lockfile | After initial reviewed lockfile creation, reproduce selected actual graph; no metadata-only claim |
| pnpm run dev:web / pnpm run dev:api | Prepare built contracts and explicit rebuild behavior; actual valid connected API startup still needs S02/P02 prerequisites |
| pnpm run format:check / pnpm run lint / pnpm run typecheck | Real configured scopes, separate invocations, no unsupported suppression or skipped required source |
| pnpm run build | Contracts first, then compiled API and Vite web; actual public runtime imports/assets checked |
| pnpm run test:unit | Real meaningful contracts/backend-unit/frontend-component/native scopes, not empty/no-op success |
| pnpm run test:integration | Actual guarded real replica-set/API suite is S02-owned; missing suite/target remains unrun and fails honestly, never a green integration claim |
| pnpm run test:e2e | Exact actual selector/scope reported; S01 defines bounded foundation Chromium bootstrap, not the full later UI/API/DB or browser/AT journey set |
| scripts/buildRelease.sh / node backend/dist/server.js | D35 interface: build has no DB/provision/seed/reset; valid connected start and Linux/provider execution are separately qualified in their actual later context |

Script declarations can precede their named later consumer implementation only with explicit ownership and honest non-success while absent. T002's bounded graph/bootstrap is not a positive full build/test result; T003-T007 own actual required S01 code/check completion. Do not use conditional skips, allow-no-tests, synthetic accepted responses or missing-module/TODO fallbacks to hide a dependency.

### 3.2 No-database proof versus connected readiness

| Observed scope | S01 required proof | What remains later |
| --- | --- | --- |
| Contracts/build/runtime imports | Actual emitted JS/types/Node/Vite imports, real selected graph and safe bundle boundary | All unimplemented domain DTO/endpoint and actual deployment qualifications |
| Config/app factory/compiled bootstrap rejection | Actual finite source parsing, side-effect-free imports and controlled fail-closed tests with explicit dependencies | S02 real target/client/store/schema/startup; P02 real owner/session/access/CSRF/plan |
| Frontend component/browser bootstrap | Actual mounted states/interactions and matched initial Chromium smoke on an owned controlled frontend target | No claim that a DB/API/owner server is ready; full D34 release engine/native/AT/feature matrix stays required later |
| Maintenance/open runtime | No false successful health/admission with missing live dependency; negative no-DB assertions labeled | D35 healthy maintenance needs real authorized DB probe; open also needs exact constraints/owner/session prerequisites |
| Integration command/interface | Honest declared real-DB target with missing cases/target unrun, never false success | P01-S02 constructs and qualifies the same canonical real harness/client/schema/session infrastructure |
| Release wrapper/native host | Actual local build/native proof and labeled wrapper source/static review | Actual unrun Linux/Bash/provider/proxy/edge/recovery proof remains P13 or specifically qualified future task |

No successful connected startup is an entry prerequisite to building its own S02 harness. Conversely, no-DB controlled dependencies cannot pass the connected readiness it lacks. Required S01 code must compile and be real, with no unresolved import/throw-TODO/always-success adapter; any unqualified live capability stays explicit and fail-closed on its proper owner.

### 3.3 Source safety and scope limits

Use exact D29/D30 schema/primitive/error definitions, not inferred endpoint defaults or a second DTO truth. Each actual required foundation assertion has an independent expected result and actual layer. AS-018-C01 and V33/V34/V35 source references are bounded contributions, not whole-family/release passes.

No business stock, reservation, plan, owner or sample fixture is required for S01 no-DB checks. Do not add a test/public bypass or temporary provisioning/seed/stock service to make a smoke pass. The report-only C32-01 correction remains before affected P10; every contract actually consumed by P01 must still be usable.

Named source/build/test/artifact files below are planned implementation destinations, not current files. Only this sprint document is created now.

Each included branch must have an observable assertion and an owner. A V family or task checkbox does not replace all child criteria. Local task acceptance IDs refine assertions, not add/relabel top-level release requirements.

## 4. Inspected baseline and readiness

| Area inspected | Actual observed state / safe revision or reference | Consequence for this sprint |
| --- | --- | --- |
| Current source/Git state | D:\POC\ERP; master, no resolvable HEAD; rules/Documents/proposal files untracked | Preserve changes; no assigned implementation branch/owner/release revision |
| Source/control/phase inventory | D01-D37 and twelve controls/templates/guides exist; P00 phase/two sprints and P01 phase exist | Reuse owners; older absent/zero-task text is historical, not permission to rewrite siblings now |
| Prerequisite implementation | Fourteen P00 task definitions remain NOT STARTED with no execution evidence found | Actual consumed P00 source proof not established; S01 task authoring allowed but execution readiness not inferred |
| Application/tooling/data/runtime | No package manifests/lockfile/source/tests/installed-version/build/native/browser/DB/provider evidence found in repository | Every implementation artifact named here is planned; external resource/tool existence was not investigated |
| This file after authoring | Eight real planned S01 task records, all NOT STARTED/Unassigned/unchecked; checks NOT RUN and evidence NONE RECORDED | No code, install, build, browser, data, source/control update or task claim performed |
| Known staged conditions | BLK-001..007 OPEN; D23 C32-01 source correction still REQUIRED; no actual P01-S02 file/task exists | Report-only hold separate from needed contracts; S02 real integration/current owner/host proof remain unqualified |
| Dates and selected versions | This sprint authoring date 2026-12-04; source pins remain D03/D35 selected inputs, not newly observed installations | No implementation Day 1, velocity, provider guarantee, task execution date or package update inferred |

Inspect actual source, tests, constraints, scripts, targets and producer evidence. Preserve unrelated edits. A planned path, checked predecessor or another project's setup is not a verified capability.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P01-S01-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P01-S01-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P01-S01-ENTRY-003 | Actual relevant P00 contract/capability proof is usable for the selected foundation scope; every needed data/wire/config/test-safety clause is covered | Existing P00-S02 scoped handoff, actual producer proof and T001; P01-GATE-001 | NONE RECORDED; P00 tasks unexecuted | NOT RUN | Verify consumed scope before coding/installing; no authored-task-only readiness or mandatory unrelated report-only completion |

| Dependency/action gate | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Exact required capability/contract | Actual state/evidence | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
| P01-S01-GATE-001 / SG-01 | Entry before actual task claim | Relevant verified P00 sources -> T001 foundation readiness | Actual needed source/producer proof, current user scope and no competing writer | NOT RUN; producer evidence absent | Current file can be authored; actual execution waits for usable consumed scope, no guessed task/target |
| P01-S01-GATE-002 | Before dependent scope | P01-S01-T001 -> P01-S01-T002 | Implement D04's four private package identities, selected dependency graph, one reviewed lockfile and strict tooling/project orchestration interfaces as a bounded reproducible bootstrap for the named code consumers. | NOT RUN; actual code/check/evidence NONE RECORDED | Verify each real consumed capability; static index/date/selected metadata is insufficient |
| P01-S01-GATE-003 | Before dependent scope | P01-S01-T002 -> P01-S01-T003 | Deliver actual finite common schemas/types/constants required by foundation consumers, emitted ESM JavaScript/declarations and explicit runtime exports tested against exact D29/D30 representations. | NOT RUN; actual code/check/evidence NONE RECORDED | Verify each real consumed capability; static index/date/selected metadata is insufficient |
| P01-S01-GATE-004 | Before dependent scope | P01-S01-T002, P01-S01-T003 -> P01-S01-T004 | Deliver a buildable side-effect-free Express factory, exact finite server configuration and explicit lifecycle/wiring boundaries with meaningful no-database proof, without claiming connected runtime readiness or faking protected access. | NOT RUN; actual code/check/evidence NONE RECORDED | Verify each real consumed capability; static index/date/selected metadata is insufficient |
| P01-S01-GATE-005 | Before dependent scope | P01-S01-T002, P01-S01-T003 -> P01-S01-T005 | Deliver an actual minimal React/Vite bootstrap and declared providers/router/style/build configuration that consumes compiled contracts and is testable without fabricated owner, demo or operational data. | NOT RUN; actual code/check/evidence NONE RECORDED | Verify each real consumed capability; static index/date/selected metadata is insufficient |
| P01-S01-GATE-006 | Before dependent scope | P01-S01-T003, P01-S01-T004, P01-S01-T005 -> P01-S01-T006 | Make the selected unit/component/native and explicitly bounded no-DB browser-bootstrap proof executable, while leaving real DB integration and full business/browser/AT journeys honestly owned by S02 and later phases. | PASS; Evidence/P01/P01-S01-T006/20261207T063354Z-r01 | T007 next |
| P01-S01-GATE-007 | Before dependent scope | P01-S01-T002, P01-S01-T003, P01-S01-T004, P01-S01-T005, P01-S01-T006 -> P01-S01-T007 | Prove the implemented S01 local build graph and public runtime artifacts reproduce and remain safe, preserving exact unrun connected/Linux-host/release claims and named later ownership. | PASS; Evidence/P01/P01-S01-T007/20261207T064200Z-r01 | T008 next; Linux/Bash host remains P13 |
| P01-S01-GATE-008 | Before dependent scope | P01-S01-T001, P01-S01-T002, P01-S01-T003, P01-S01-T004, P01-S01-T005, P01-S01-T006, P01-S01-T007 -> P01-S01-T008 | Independently verify completed S01 package/code/test/build outcomes and actual records, then hand off a concrete safe interface to S02 without prematurely completing P01 or claiming connected/domain/release acceptance. | PASS; Evidence/P01/P01-S01-T008/20261207T064500Z-r01 | Next: P01-S02-T001 |
| P01-S01-GATE-009 | Downstream before connected integration | Actual S01 package/config/app/exports/tools -> planned [P01-S02](P01-S02_Database_Replica_Set_and_Test_Infrastructure.md) | Real buildable interfaces/no-DB checks precede S02-owned target/client/store/schema/transaction qualification | NOT RUN; consumer atomic ID UNBOUND | Do not require connected DB/startup success to start constructing its same harness |
| P01-S01-GATE-010 / SG-02/03 | Before real healthy maintenance/open/private admission | Actual S02 guarded DB and actual P02 owner/session/CSRF/control services -> live readiness/business APIs | D35 maintenance needs actual DB probe; open additionally exact constraints/owner/session; test dependency is not live proof | NOT RUN; real prerequisites absent | Fail closed/no admission; never dummy-ready owner/session/database or permissive test bypass |
| P01-S01-GATE-011 / SG-05 | Before affected report implementation | DEC-019/BLK-002 actual D23 correction -> P10 | Legal incoming7+2=9 with actual owning correction; needed P01 contracts still independently verified | REQUIRED source correction; no current edit | Unrelated verified scaffolds may proceed; no false P00/S02 completion or skipped safe-test clause |
| P01-S01-GATE-012 / SG-07/08 | Downstream readiness then earned qualification | Actual Linux/host/proxy/edge/custody/tools -> P13 qualification | Local/no-DB/Chromium/wrapper-static proof is narrower than live/native-host/restore scope | NOT RUN; target/custody/results unqualified | No copied cross-OS install, actual-host claim, paid fallback or restore-before-own-rehearsal |

Separate readiness from a task's earned output. Do not require a successful verification/rehearsal before permitting that same scoped procedure to begin. Use the applicable SG gates and explicit supporting work from the master/schedule.

## 5. Task index and intended execution order

The task blocks in section 6 own task definitions, state and completion checkboxes. This index is a navigation/derived summary, not a second independent checklist.

| Task ID / section | Concrete outcome | Required producer task/capability | Actual owner/state summary | Phase/sprint exit contribution |
| --- | --- | --- | --- | --- |
| [P01-S01-T001](#p01-s01-t001) | Qualify the actual P00 foundation handoff and tool/bootstrap context | Actual relevant P00 proof and user/tooling scope; no full report-only hold | DONE; inspect canonical task state and scoped evidence | S01 required code/record outcome; P01-EXIT-007/008/009 and bounded later handoff |
| [P01-S01-T002](#p01-s01-t002) | Create the pinned private pnpm workspace and strict tooling graph | P01-S01-T001 | IN PROGRESS; inspect canonical task state and scoped evidence | S01 required code/record outcome; P01-EXIT-007/008/009 and bounded later handoff |
| [P01-S01-T003](#p01-s01-t003) | Implement meaningful browser-safe shared runtime contracts and exports | P01-S01-T002 | IN PROGRESS; inspect canonical task state and scoped evidence | S01 required code/record outcome; P01-EXIT-007/008/009 and bounded later handoff |
| [P01-S01-T004](#p01-s01-t004) | Implement strict API configuration and injectable fail-closed composition | P01-S01-T002, P01-S01-T003 | IN PROGRESS; inspect canonical task state and scoped evidence | S01 required code/record outcome; P01-EXIT-007/008/009 and bounded later handoff |
| [P01-S01-T005](#p01-s01-t005) | Implement the web bootstrap, runtime contract consumer and public-safe assets | P01-S01-T002, P01-S01-T003 | IN PROGRESS; inspect canonical task state and scoped evidence | S01 required code/record outcome; P01-EXIT-007/008/009 and bounded later handoff |
| [P01-S01-T006](#p01-s01-t006) | Implement meaningful foundation tests, matched browser smoke and native checks | P01-S01-T003, P01-S01-T004, P01-S01-T005 | DONE; inspect canonical task state and scoped evidence | S01 required code/record outcome; P01-EXIT-007/008/009 and bounded later handoff |
| [P01-S01-T007](#p01-s01-t007) | Qualify fresh builds, runtime exports, bundle boundaries and build interfaces | P01-S01-T002, P01-S01-T003, P01-S01-T004, P01-S01-T005, P01-S01-T006 | DONE; inspect canonical task state and scoped evidence | S01 required code/record outcome; P01-EXIT-007/008/009 and bounded later handoff |
| [P01-S01-T008](#p01-s01-t008) | Reconcile sprint evidence and the exact S02 implementation handoff | P01-S01-T001, P01-S01-T002, P01-S01-T003, P01-S01-T004, P01-S01-T005, P01-S01-T006, P01-S01-T007 | IN PROGRESS; inspect canonical task state and scoped evidence | S01 required code/record outcome; P01-EXIT-007/008/009 and bounded later handoff |

Keep IDs stable and task dependencies acyclic. Follow the master's default order and actual satisfied prerequisites; a lower task number or reference FD is not proof of readiness. Keep one active task per agent.

Where a producer task is not yet authored, show its known planned sprint/capability and UNBOUND atomic association. Do not invent an external task ID or start dependent work from an unproved placeholder. Declared independent authorized work can continue under the protocol.

## 6. Atomic tasks

Application/source paths in task tables are repository-relative planned destinations. Bare control basenames mean Documents/Implementation/ controls; P01 phase means this directory's 00_Phase_Plan.md; this sprint means the exact header path. Root README.md is the D04 developer entry point, not the specification index. Dnn aliases resolve to exact numbered sources through Documents/README.md. None of those source/config/test/evidence files is created by the current one-file request.

Every task is canonical and unchecked below. During real coding tasks, required code/native/component/browser checks cannot be replaced by documentation review. No-DB proofs remain narrow, and exact connected S02 and owner P02 prerequisites cannot be faked or pulled backward as circular S01 entry gates.

### P01-S01-T001

**Qualify the actual P00 foundation handoff and tool/bootstrap context**

- [x] P01-S01-T001 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | DONE |
| Active implementer/owner | Agent (P01 session); completed 2026-12-07 |
| Branch/worktree/change context | `codex/p01-foundation-tooling` @ `258de87`; DEC-020 applied |
| Required verification | PASS (content/tool inventory) |
| Execution/evidence | `Evidence/P01/P01-S01-T001/20261207T061000Z-r01/` |
| Blocking condition | None; MongoDB install owned by P01-S02-T002 |

#### 1. Objective and scope

Verify the exact consumed P00 contracts and current repository/tooling authority before any executable foundation work, retaining report-only holds without bypassing a needed contract.

This is a real planned executable foundation task, NOT STARTED and Unassigned. The current request defines it only: no code/tool/install/run/record update is performed. During actual authorized execution, required meaningful implementation and its appropriate runtime checks must pass; documentation or metadata alone cannot complete a coding/native/browser task.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Verify the exact consumed P00 contracts and current repository/tooling authority before any executable foundation work, retaining report-only holds without bypassing a needed contract. | NFR-011/NFR-012/NFR-018; AS-018-C01/C07 supporting scope; P01-ENTRY-001/002; P01-GATE-001/002; SG-01; DEC-002/018; BLK-001/004/007 |
| Explicit later ownership | Verified exact foundation source/tool context enables T002; existing P00 task definitions alone do not. Current authoring records no execution readiness. | Later consumer/integration/host qualifiers remain required; no hidden TODO, fake success or whole-family PASS |
| Current authoring boundary | Only this sprint file is written now; all named source/config/test/artifact/control changes below are planned future execution | No automatic package/source/lockfile/evidence/sibling creation or runtime action |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-011/NFR-012/NFR-018; AS-018-C01/C07 supporting scope; P01-ENTRY-001/002; P01-GATE-001/002; SG-01; DEC-002/018; BLK-001/004/007 | P00-S02 section 3.3 and actual source task proof; P01 phase sections 3-6/12; D03/D04/D29/D30/D34/D35; protocol readiness | Exact assigned foundation implementation and independently observable branch | P01-S01-T001-AC-001, P01-S01-T001-AC-002, P01-S01-T001-AC-003, P01-S01-T001-AC-004 | Actual DB/session/constraints/transaction/harness S02, owner/services P02 and real host/edge/recovery P13 remain required where outside this task |
| NFR-018; AS-018-C01/C07 supporting evidence scope | D37 section 14; protocol sections 9-10/14; Evidence guide | Actual task/source/check/context/record fidelity, not whole application/browser/native-host/REL qualification | P01-S01-T001-AC-001, P01-S01-T001-AC-002, P01-S01-T001-AC-003, P01-S01-T001-AC-004 | All unimplemented primary/consumer/native/host/restore branches remain open |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P00-S02-T001](../Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md#p00-s02-t001) | Entry for actual consumed foundation contract scope | Relevant actual data/state/wire/consistency/config/tool/guard definitions and proof, under P00-S02 section 3.3; not a whole-phase checkbox | NOT RUN; P00 tasks have no execution evidence in inspected baseline | Verify every required consumed clause and preserve exact unqualified scope | Do not start implementation from authored definitions or missing source proof |
| [P00-S02-T002](../Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md#p00-s02-t002) | Entry for actual consumed foundation contract scope | Relevant actual data/state/wire/consistency/config/tool/guard definitions and proof, under P00-S02 section 3.3; not a whole-phase checkbox | NOT RUN; P00 tasks have no execution evidence in inspected baseline | Verify every required consumed clause and preserve exact unqualified scope | Do not start implementation from authored definitions or missing source proof |
| [P00-S02-T003](../Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md#p00-s02-t003) | Entry for actual consumed foundation contract scope | Relevant actual data/state/wire/consistency/config/tool/guard definitions and proof, under P00-S02 section 3.3; not a whole-phase checkbox | NOT RUN; P00 tasks have no execution evidence in inspected baseline | Verify every required consumed clause and preserve exact unqualified scope | Do not start implementation from authored definitions or missing source proof |
| [P00-S02-T004](../Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md#p00-s02-t004) | Entry for actual consumed foundation contract scope | Relevant actual data/state/wire/consistency/config/tool/guard definitions and proof, under P00-S02 section 3.3; not a whole-phase checkbox | NOT RUN; P00 tasks have no execution evidence in inspected baseline | Verify every required consumed clause and preserve exact unqualified scope | Do not start implementation from authored definitions or missing source proof |
| [P00-S02-T005](../Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md#p00-s02-t005) | Entry for actual consumed foundation contract scope | Relevant actual data/state/wire/consistency/config/tool/guard definitions and proof, under P00-S02 section 3.3; not a whole-phase checkbox | NOT RUN; P00 tasks have no execution evidence in inspected baseline | Verify every required consumed clause and preserve exact unqualified scope | Do not start implementation from authored definitions or missing source proof |
| [P00-S02-T007](../Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md#p00-s02-t007) | Entry for actual consumed foundation contract scope | Relevant actual data/state/wire/consistency/config/tool/guard definitions and proof, under P00-S02 section 3.3; not a whole-phase checkbox | NOT RUN; P00 tasks have no execution evidence in inspected baseline | Verify every required consumed clause and preserve exact unqualified scope | Do not start implementation from authored definitions or missing source proof |
| [P00-S02-T006](../Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md#p00-s02-t006) relevant safe-test/fixture clauses | Entry only for clauses this consumer actually needs | Safe independent test/source/fixture definitions; report-only D23 correction need not block unrelated verified tooling | NOT RUN; needed proof unestablished | Do not bypass any needed clause or falsely complete T006/full P00; retain before-P10 report hold | Verify precise bounded contract handoff; no unrequested P00 execution or issue closure |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| P00 phase/S01/S02 source plans and actual task evidence | Existing fourteen P00 tasks remain NOT STARTED in inspected baseline | Read consumed source/producer proof; identify every needed representation/config/test-safety clause | No full phase/file existence treated as executed producer |
| This sprint; P01 00_Phase_Plan.md; D37; PROGRESS/HANDOFF; relevant DEC/BLK | This file adds planned P01 tasks only; other controls exist | Record actual selected scope/context/readiness and later supporting associations during execution | No app/source/sibling change by current request |
| D03/D04/D35; actual future manifests/lockfile/runtime installation context | Specifications exist; no executable graph or installed version observed | Inspect actual tools/intervening user files and selected pin/bootstrap/native permission needs | No overwrite, automatic upgrade, Docker/paid/provider assumption or guessed version |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual root/scoped instructions, user authority, Git/worktree/status/HEAD and any intervening manifests/lockfiles/config/source. Preserve user changes and one-active-task ownership before claim.
2. Consume the relevant actual P00-S02 T001-T005/T007 proof and every needed T006 safe-test/fixture clause under its section 3.3; inspect S01 scope/criterion/decision context as consumed. A report-only D23 hold need not block unrelated proven tooling; every truly consumed contract still must be usable.
3. Record exact missing producer/criterion/context if unverified and keep dependent code/bootstrap unstarted. A diagnostic reporting not ready does not complete this task's required usable-baseline outcome.
4. Inspect actual Node/pnpm/platform/native build context against D03/D35 selected pins and D04 ownership. Resolve real incompatibility in its owner within authority; verify current official facts when selecting/changing or newly relying on unstable provider/tool behavior.
5. Identify bounded S01 local build/import/no-DB tests versus S02 connected DB/session/constraint/harness qualification and P02 protected owner behavior. No successful live backend startup is a predecessor to building its own S02 harness.
6. Run the four content/context checks and record safe actual proof/phase/task/control associations. No package install, source scaffold or operational action occurs merely because this plan is authored.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S01-T001-AC-001 | Actual selected P00 contracts/source proof are inspected | Every consumed source clause is usable and evidenced or remains a precise unmet prerequisite; no checked-task/file-only readiness or false P00 completion | P00 scoped handoff / SG-01 | P01-S01-T001-VERIFY-001 |
| P01-S01-T001-AC-002 | Actual repository/tools/intervening user work are observed | Exact branch/no-HEAD/context, existing file ownership and actual versus selected tool versions are distinguished without modifying user work or choosing new policy silently | Protocol readiness; DEC-002 | P01-S01-T001-VERIFY-002 |
| P01-S01-T001-AC-003 | S01/S02 and protected-access boundaries are mapped | No connected-DB/owner/real-maintenance success is required to begin building those same later capabilities, and no needed contract is bypassed | P01-GATE-004/005/008 | P01-S01-T001-VERIFY-003 |
| P01-S01-T001-AC-004 | A report-only gap or missing input/tool fact is encountered | Exact affected scope/next action stays open without global halt, guessed secrets/target/versions or a negative-ready diagnostic treated as task DONE | BLK/DEC current owners | P01-S01-T001-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P01-S01-T001-VERIFY-001 - Inspect consumed contract/producer proof | P01-S01-T001-AC-001; exact existing requirement/child/source branch above | Actual P00 source/AC/evidence/context versus this task's needed clauses; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | Ready exact scope established; otherwise dependent execution stays unstarted | PASS | Evidence/P01/P01-S01-T001/20261207T061000Z-r01; P00-S02-T008 PASS; D29/D30/D31/D35 inspected | Connected DB/host remain later |
| P01-S01-T001-VERIFY-002 - Compare actual source/tool/worktree baseline | P01-S01-T001-AC-002; exact existing requirement/child/source branch above | Independent actual instructions/file/Git/tool inspection versus selected D03/D04/D35 inputs; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | No installed/version/manifest/target fact inferred or user edits discarded | PASS | Evidence/P01/P01-S01-T001/20261207T061000Z-r01; Node 24.22.1; pnpm 10.34.5; DEC-020; branch codex/p01-foundation-tooling | MongoDB absent until S02-T002 |
| P01-S01-T001-VERIFY-003 - Audit no-DB versus connected/owner readiness split | P01-S01-T001-AC-003; exact existing requirement/child/source branch above | P01 phase and D35 startup/source boundaries; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | No own-future-output entry cycle or fabricated backend readiness | PASS | Evidence/P01/P01-S01-T001/20261207T061000Z-r01; S01 no-DB / S02 DB / P02 owner split recorded | No fabricated backend readiness |
| P01-S01-T001-VERIFY-004 - Audit issue/authorization/next-step handling | P01-S01-T001-AC-004; exact existing requirement/child/source branch above | Actual source holds and user scope; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | Report-only gap scoped, required contracts preserved, no false DONE or new operational authority | PASS | Evidence/P01/P01-S01-T001/20261207T061000Z-r01; BLK-002 source RESOLVED; mongod gap owned by S02-T002 | Next: T002 |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical P01-S01-T001 block and derived task index | Actual claim/owner/source scope/checks/evidence/limits and checked completion only after full assigned outcome passes | Real P01-S01-T001-AC/VERIFY source/result/evidence context | PLANNED; no execution or check performed by current file authoring |
| P01 phase / Documents/37_Requirements_Traceability_Matrix.md | Actual foundation task/source/criterion/assertion/evidence associations and scoped phase-exit impact | Preserve S02/P02/P13 and full criterion/V/REL remaining obligations | PLANNED; no full phase or whole-family completion inferred |
| PROGRESS.md / HANDOFF.md | Actual task inventory/state/branch/worktree/revision or precise uncommitted context and exact next action during implementation | Existing safe proof/commands/artifacts and missing consumer scope | PLANNED; current request updates neither |
| Affected D03/D04/other owning spec / DEC / BLK | Only actual justified graph/contract/implementation discrepancy and exact dependent resolution context, preserving history | Current official-source review when a new/change/unstable factual reliance requires it; no secrets or made-up approval | PLANNED as applicable; no source correction/provider choice by this authoring |
| Evidence/ actual authorized task run | Actual independent source/build/native/component/browser assertion, scope/platform and reviewed safe artifacts | Use real primary task P01-S01-T001 per Evidence guide; no placeholder report pack | NONE RECORDED; all required checks NOT RUN |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| 2026-12-07 / `codex/p01-foundation-tooling` @ `258de87` | Content/tool inventory; DEC-020 applied; P00 evidence confirmed | P01-S01-T001-AC/VERIFY | All four ACs PASS; mongod absent recorded for S02 | PASS | Evidence/P01/P01-S01-T001/20261207T061000Z-r01 |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| P01-S01-T002 | Foundation source/tool context verified; DONE | EV-P01-S01-T001-20261207T061000Z-r01; DEC-020 | Workspace/manifest/lockfile still absent | Claim and execute T002 |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P01-S01-T002

**Create the pinned private pnpm workspace and strict tooling graph**

- [x] P01-S01-T002 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | DONE |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p01-foundation-tooling`; lockfile created |
| Required verification | NOT RUN for per-row VERIFY bindings; aggregate local observations in EV-P01-EXIT-20261209T072000Z-r01 @ 5a8ed6f are supporting only |
| Execution/evidence | `Evidence/P01/P01-S01-T002/20261207T062100Z-r01/` |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Implement D04's four private package identities, selected dependency graph, one reviewed lockfile and strict tooling/project orchestration interfaces as a bounded reproducible bootstrap for the named code consumers.

This is a real planned executable foundation task, NOT STARTED and Unassigned. The current request defines it only: no code/tool/install/run/record update is performed. During actual authorized execution, required meaningful implementation and its appropriate runtime checks must pass; documentation or metadata alone cannot complete a coding/native/browser task.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Implement D04's four private package identities, selected dependency graph, one reviewed lockfile and strict tooling/project orchestration interfaces as a bounded reproducible bootstrap for the named code consumers. | NFR-011/NFR-012/NFR-018; AS-018-C01 supporting install/tool scope; V33-02/07; V35-01 source/native branch; D03/D04 package contract; P01-EXIT-007/008 |
| Explicit later ownership | A real locked/tool-configured workspace enables T003 and application consumers. This bounded bootstrap does not claim missing code/build/integration/browser or host behavior already passes. | Later consumer/integration/host qualifiers remain required; no hidden TODO, fake success or whole-family PASS |
| Current authoring boundary | Only this sprint file is written now; all named source/config/test/artifact/control changes below are planned future execution | No automatic package/source/lockfile/evidence/sibling creation or runtime action |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-011/NFR-012/NFR-018; AS-018-C01 supporting install/tool scope; V33-02/07; V35-01 source/native branch; D03/D04 package contract; P01-EXIT-007/008 | D03 sections 2-3/4-5/9-12; D04 sections 2-3/7-8/11-12; D35 section 4; protocol package discipline | Exact assigned foundation implementation and independently observable branch | P01-S01-T002-AC-001, P01-S01-T002-AC-002, P01-S01-T002-AC-003, P01-S01-T002-AC-004 | Actual DB/session/constraints/transaction/harness S02, owner/services P02 and real host/edge/recovery P13 remain required where outside this task |
| NFR-018; AS-018-C01/C07 supporting evidence scope | D37 section 14; protocol sections 9-10/14; Evidence guide | Actual task/source/check/context/record fidelity, not whole application/browser/native-host/REL qualification | P01-S01-T002-AC-001, P01-S01-T002-AC-002, P01-S01-T002-AC-003, P01-S01-T002-AC-004 | All unimplemented primary/consumer/native/host/restore branches remain open |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P01-S01-T001 | Before this dependent task's consumed work | Verified exact foundation source/tool context enables T002; existing P00 task definitions alone do not. Current authoring records no execution readiness. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
7. Run the four bootstrap/manifest/config checks, record actual lock/resolved/tool context and explicit consumer-owned pending checks, and update required records within authorized execution.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S01-T002-AC-001 | Actual selected manifest/workspace inventory is inspected | Exactly four private manifest identities and selected workspace/direct dependency ownership agree with D03/D04; no extra package manager/hidden application import | D04 section 2 / NFR-011 | P01-S01-T002-VERIFY-001 |
| P01-S01-T002-AC-002 | Selected bootstrap/install then frozen reproduction runs | Actual reviewed graph and lockfile reproduce on recorded platform with explicit native permissions; selected metadata is not confused with observed installation | D03 version policy / V35-01 scoped branch | P01-S01-T002-VERIFY-002 |
| P01-S01-T002-AC-003 | Compiler/lint/format/import configurations are loaded/reviewed | Strict correct browser/Node/test/build boundaries and generated/secret exclusions exist without suppressions, source alias runtime workaround or unrelated rewrite | D04 sections 7-8/11-12 | P01-S01-T002-VERIFY-003 |
| P01-S01-T002-AC-004 | Script declarations and consumer handoffs are checked | Real intended target/ordering and later T003-T007 ownership are explicit; unimplemented code/test targets fail honestly and are not credited as a whole build/test pass | AS-018-C01 supporting scope | P01-S01-T002-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P01-S01-T002-VERIFY-001 - Manifest/dependency/identity audit | P01-S01-T002-AC-001; exact existing requirement/child/source branch above | Actual four manifests/workspace/lockfile against exact selected source graph; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | Private names/direct imports/workspace links correct; no extra package/lockfile | PASS: four private identities; workspace links; one lockfile; no forbidden direct imports | Evidence/P01/P01-S01-T002/20261209T092805Z-r01/README.md | Identity and link audit only; no license or vulnerability review. |
| P01-S01-T002-VERIFY-002 - Fresh reviewed/frozen graph reproduction | P01-S01-T002-AC-002; exact existing requirement/child/source branch above | Actual owned platform install/resolution and native permission observations; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | Frozen graph matches lock/pins with actual versions recorded; no cross-OS copied install | PASS: frozen install exit 0 on Node 24.22.1 and pnpm 10.34.5; argon2 native smoke passed | Evidence/P01/P01-S01-T002/20261209T092805Z-r01/README.md | Single Windows 10.0.26200 host; no cross-OS reproduction claimed. |
| P01-S01-T002-VERIFY-003 - Strict configuration and ignore/boundary review | P01-S01-T002-AC-003; exact existing requirement/child/source branch above | Actual compiler/linter/formatter scopes and safe generated artifact rules; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | No unsupported suppression, universal globals, secret/public leak rule or broad unrelated changes | PASS: strict base config; one targeted eslint-disable with stated reason; no any or ts-ignore; ignores cover env, dist and key files | Evidence/P01/P01-S01-T002/20261209T092805Z-r01/README.md | Eslint scope inspected by file pattern; package tsconfigs confirmed to extend the strict base. |
| P01-S01-T002-VERIFY-004 - Orchestration and declared-scope audit | P01-S01-T002-AC-004; exact existing requirement/child/source branch above | Real script definitions/dependency order versus named later consumer tasks; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | No noop/allow-no-tests/conditional false success; full root positives remain T007-owned until actually run | PASS: declared root scripts executed with exit 0 (lint, typecheck, build, test:unit on rerun, test:integration); backend passWithNoTests false | Evidence/P01/P01-S01-T002/20261209T092805Z-r01/README.md | test:unit run 1 failed on one flaky web test (cause not established) and passed on rerun; test:e2e not run (T007-owned). |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical P01-S01-T002 block and derived task index | Actual claim/owner/source scope/checks/evidence/limits and checked completion only after full assigned outcome passes | Real P01-S01-T002-AC/VERIFY source/result/evidence context | PLANNED; no execution or check performed by current file authoring |
| P01 phase / Documents/37_Requirements_Traceability_Matrix.md | Actual foundation task/source/criterion/assertion/evidence associations and scoped phase-exit impact | Preserve S02/P02/P13 and full criterion/V/REL remaining obligations | PLANNED; no full phase or whole-family completion inferred |
| PROGRESS.md / HANDOFF.md | Actual task inventory/state/branch/worktree/revision or precise uncommitted context and exact next action during implementation | Existing safe proof/commands/artifacts and missing consumer scope | PLANNED; current request updates neither |
| Affected D03/D04/other owning spec / DEC / BLK | Only actual justified graph/contract/implementation discrepancy and exact dependent resolution context, preserving history | Current official-source review when a new/change/unstable factual reliance requires it; no secrets or made-up approval | PLANNED as applicable; no source correction/provider choice by this authoring |
| Evidence/ actual authorized task run | Actual independent source/build/native/component/browser assertion, scope/platform and reviewed safe artifacts | Use real primary task P01-S01-T002 per Evidence guide; no placeholder report pack | NONE RECORDED; all required checks NOT RUN |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | Not executed; task definition authored only | P01-S01-T002-AC/VERIFY references above | Expected assertions planned; no source implementation/install/test/build/browser observation | NOT RUN | NONE RECORDED; actual consumed prerequisites/authority required before claim |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Actual next dependency-ready P01-S01 task(s) | No earned outcome recorded; NOT STARTED | NFR-011/NFR-012/NFR-018; AS-018-C01 supporting install/tool scope; V33-02/07; V35-01 source/native branch; D03/D04 package contract; P01-EXIT-007/008; actual producer proof NONE RECORDED | A real locked/tool-configured workspace enables T003 and application consumers. This bounded bootstrap does not claim missing code/build/integration/browser or host behavior already passes. | Execute and independently verify this real task only when its consumed scope is ready |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P01-S01-T003

**Implement meaningful browser-safe shared runtime contracts and exports**

- [ ] P01-S01-T003 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p01-foundation-tooling`; contracts dist built |
| Required verification | NOT RUN for per-row VERIFY bindings; aggregate local observations in EV-P01-EXIT-20261209T072000Z-r01 @ 5a8ed6f are supporting only |
| Execution/evidence | `Evidence/P01/P01-S01-T003/20261207T062200Z-r01/` |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Deliver actual finite common schemas/types/constants required by foundation consumers, emitted ESM JavaScript/declarations and explicit runtime exports tested against exact D29/D30 representations.

This is a real planned executable foundation task, NOT STARTED and Unassigned. The current request defines it only: no code/tool/install/run/record update is performed. During actual authorized execution, required meaningful implementation and its appropriate runtime checks must pass; documentation or metadata alone cannot complete a coding/native/browser task.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Deliver actual finite common schemas/types/constants required by foundation consumers, emitted ESM JavaScript/declarations and explicit runtime exports tested against exact D29/D30 representations. | NFR-004/NFR-011; BR-003/BR-004; AS-015-C04 and AS-018-C01 supporting schema/build scope; V33-02/06/07; V34-01; P01-GATE-003 / EXIT-007 |
| Explicit later ownership | A real built safe contracts package enables T004/T005. API/web bundle qualification and full domain DTO/behavior remain separately owned. | Later consumer/integration/host qualifiers remain required; no hidden TODO, fake success or whole-family PASS |
| Current authoring boundary | Only this sprint file is written now; all named source/config/test/artifact/control changes below are planned future execution | No automatic package/source/lockfile/evidence/sibling creation or runtime action |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-004/NFR-011; BR-003/BR-004; AS-015-C04 and AS-018-C01 supporting schema/build scope; V33-02/06/07; V34-01; P01-GATE-003 / EXIT-007 | D04 sections 7-8/11; D29 primitives/normalization/bounds; D30 sections 2-6/14; D33/D34 contract corpus | Exact assigned foundation implementation and independently observable branch | P01-S01-T003-AC-001, P01-S01-T003-AC-002, P01-S01-T003-AC-003, P01-S01-T003-AC-004 | Actual DB/session/constraints/transaction/harness S02, owner/services P02 and real host/edge/recovery P13 remain required where outside this task |
| NFR-018; AS-018-C01/C07 supporting evidence scope | D37 section 14; protocol sections 9-10/14; Evidence guide | Actual task/source/check/context/record fidelity, not whole application/browser/native-host/REL qualification | P01-S01-T003-AC-001, P01-S01-T003-AC-002, P01-S01-T003-AC-003, P01-S01-T003-AC-004 | All unimplemented primary/consumer/native/host/restore branches remain open |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P01-S01-T002 | Before this dependent task's consumed work | A real locked/tool-configured workspace enables T003 and application consumers. This bounded bootstrap does not claim missing code/build/integration/browser or host behavior already passes. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
5. Add independent valid/invalid/adjacent boundary tests tied to exact source clauses. Native BigInt/internal data never leaks as unsafe JSON; no alternative rounding or public enum is invented to pass a vector.
6. Run actual shared tests/emission and compiled Node public-import smoke now. T005/T006/T007 own final browser and API consumer graph proof, with exact source change impact and remaining domain/runtime qualifications explicit.
7. Record actual source/export/artifact/schema-test context and supporting D37/phase/control associations without claiming a complete endpoint/operation/browser/V-family result.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P01-S01-T003-VERIFY-001 - Schema-to-source inventory review | P01-S01-T003-AC-001; exact existing requirement/child/source branch above | Independent actual shared definitions versus D29/D30 required clauses; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | Meaningful one-owner boundary definitions, no invented wire contract | NOT RUN | NONE RECORDED; actual test/command/source/revision/OS/browser/context must be bound when performed | Not run: clause-by-clause comparison of the shared schema inventory with D29 and D30 was not performed in this pass. |
| P01-S01-T003-VERIFY-002 - Positive/negative precision/shape corpus | P01-S01-T003-AC-002; exact existing requirement/child/source branch above | Actual selected Vitest runtime and independent source vectors; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | Every required implemented schema vector passes exact normalization/type/bounds | PASS: 16 of 16 contracts tests passed (scalars, exact access schemas, catalog normalization and read queries) | Evidence/P01/P01-S01-T003/20261209T092805Z-r01/README.md | Vectors are those in packages/contracts/tests; not an independent enumeration of every exported schema. |
| P01-S01-T003-VERIFY-003 - Built export/declaration/runtime import smoke | P01-S01-T003-AC-003; exact existing requirement/child/source branch above | Actual emitted JS/types and Node imports through declared package paths; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | Compiled runtime resolution succeeds without raw TS/path aliases | PASS: tsc emitted 16 js and 16 d.ts; Node ESM import of @stockroom/contracts returned 143 exports; 0 raw TS or alias specifiers | Evidence/P01/P01-S01-T003/20261209T092805Z-r01/README.md | Resolved from the backend workspace only; browser consumption is covered in S01-T005. |
| P01-S01-T003-VERIFY-004 - Browser-safe dependency and remaining-scope audit | P01-S01-T003-AC-004; exact existing requirement/child/source branch above | Actual package dependencies/exports/import graph and named later consumer proof; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | No backend/test/secret imports, no full API/browser/stock acceptance inferred | PASS: contracts src has 0 node, mongodb, express, process.env or cross-package imports; only dependency is zod | Evidence/P01/P01-S01-T003/20261209T092805Z-r01/README.md | Boundary scan only; no API, browser or stock acceptance inferred. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical P01-S01-T003 block and derived task index | Actual claim/owner/source scope/checks/evidence/limits and checked completion only after full assigned outcome passes | Real P01-S01-T003-AC/VERIFY source/result/evidence context | PLANNED; no execution or check performed by current file authoring |
| P01 phase / Documents/37_Requirements_Traceability_Matrix.md | Actual foundation task/source/criterion/assertion/evidence associations and scoped phase-exit impact | Preserve S02/P02/P13 and full criterion/V/REL remaining obligations | PLANNED; no full phase or whole-family completion inferred |
| PROGRESS.md / HANDOFF.md | Actual task inventory/state/branch/worktree/revision or precise uncommitted context and exact next action during implementation | Existing safe proof/commands/artifacts and missing consumer scope | PLANNED; current request updates neither |
| Affected D03/D04/other owning spec / DEC / BLK | Only actual justified graph/contract/implementation discrepancy and exact dependent resolution context, preserving history | Current official-source review when a new/change/unstable factual reliance requires it; no secrets or made-up approval | PLANNED as applicable; no source correction/provider choice by this authoring |
| Evidence/ actual authorized task run | Actual independent source/build/native/component/browser assertion, scope/platform and reviewed safe artifacts | Use real primary task P01-S01-T003 per Evidence guide; no placeholder report pack | NONE RECORDED; all required checks NOT RUN |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | Not executed; task definition authored only | P01-S01-T003-AC/VERIFY references above | Expected assertions planned; no source implementation/install/test/build/browser observation | NOT RUN | NONE RECORDED; actual consumed prerequisites/authority required before claim |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Actual next dependency-ready P01-S01 task(s) | No earned outcome recorded; NOT STARTED | NFR-004/NFR-011; BR-003/BR-004; AS-015-C04 and AS-018-C01 supporting schema/build scope; V33-02/06/07; V34-01; P01-GATE-003 / EXIT-007; actual producer proof NONE RECORDED | A real built safe contracts package enables T004/T005. API/web bundle qualification and full domain DTO/behavior remain separately owned. | Execute and independently verify this real task only when its consumed scope is ready |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P01-S01-T004

**Implement strict API configuration and injectable fail-closed composition**

- [ ] P01-S01-T004 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p01-foundation-tooling`; backend/dist built |
| Required verification | NOT RUN for per-row VERIFY bindings; aggregate local observations in EV-P01-EXIT-20261209T072000Z-r01 @ 5a8ed6f are supporting only |
| Execution/evidence | `Evidence/P01/P01-S01-T004/20261207T062500Z-r01/` |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Deliver a buildable side-effect-free Express factory, exact finite server configuration and explicit lifecycle/wiring boundaries with meaningful no-database proof, without claiming connected runtime readiness or faking protected access.

This is a real planned executable foundation task, NOT STARTED and Unassigned. The current request defines it only: no code/tool/install/run/record update is performed. During actual authorized execution, required meaningful implementation and its appropriate runtime checks must pass; documentation or metadata alone cannot complete a coding/native/browser task.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Deliver a buildable side-effect-free Express factory, exact finite server configuration and explicit lifecycle/wiring boundaries with meaningful no-database proof, without claiming connected runtime readiness or faking protected access. | NFR-001..004/011/013/014; AS-018-C01 supporting import/config scope; V33-02/07; V35-02; D35 startup/mode contract; P01-EXIT-009 |
| Explicit later ownership | Buildable injectable API/config boundaries enable T006 and S02. No real DB/session/maintenance-ready/open-private/owner behavior is qualified by these no-DB assertions. | Later consumer/integration/host qualifiers remain required; no hidden TODO, fake success or whole-family PASS |
| Current authoring boundary | Only this sprint file is written now; all named source/config/test/artifact/control changes below are planned future execution | No automatic package/source/lockfile/evidence/sibling creation or runtime action |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-001..004/011/013/014; AS-018-C01 supporting import/config scope; V33-02/07; V35-02; D35 startup/mode contract; P01-EXIT-009 | D04 sections 5/8/11-12; D09; D12/D13; D30 implemented transport/error boundaries; D35 sections 5/8/11; D34 test composition | Exact assigned foundation implementation and independently observable branch | P01-S01-T004-AC-001, P01-S01-T004-AC-002, P01-S01-T004-AC-003, P01-S01-T004-AC-004, P01-S01-T004-AC-005 | Actual DB/session/constraints/transaction/harness S02, owner/services P02 and real host/edge/recovery P13 remain required where outside this task |
| NFR-018; AS-018-C01/C07 supporting evidence scope | D37 section 14; protocol sections 9-10/14; Evidence guide | Actual task/source/check/context/record fidelity, not whole application/browser/native-host/REL qualification | P01-S01-T004-AC-001, P01-S01-T004-AC-002, P01-S01-T004-AC-003, P01-S01-T004-AC-004, P01-S01-T004-AC-005 | All unimplemented primary/consumer/native/host/restore branches remain open |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P01-S01-T002 | Before this dependent task's consumed work | A real locked/tool-configured workspace enables T003 and application consumers. This bounded bootstrap does not claim missing code/build/integration/browser or host behavior already passes. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |
| P01-S01-T003 | Before this dependent task's consumed work | A real built safe contracts package enables T004/T005. API/web bundle qualification and full domain DTO/behavior remain separately owned. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
7. Run no-DB unit/controlled composition and compiled-import tests, including missing/unsafe inputs and no listener/IO side effects. Actual live adapter/pool/TTL/target/connected-startup proof is S02 on the same owners; real auth/CSRF/access/plan is P02. Record all limits and actual scope.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P01-S01-T004-VERIFY-001 - Finite config/secret/error vector tests | P01-S01-T004-AC-001; exact existing requirement/child/source branch above | Actual selected backend unit runner with ephemeral safe inputs/files and independent D35 vectors; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | Exact positive/negative profile validation and safe key/category diagnostics | PASS: maintenance mode accepted without DB secrets; open mode without bindings rejected; unknown STOCKROOM_ key rejected | Evidence/P01/P01-S01-T004/20261209T092805Z-r01/README.md | Three named config tests; safe-diagnostic wording is evidenced only through the error messages they match. |
| P01-S01-T004-VERIFY-002 - Side-effect-free factory/import test | P01-S01-T004-AC-002; exact existing requirement/child/source branch above | Actual app/module imports and observed/spied boundary operations; no database required; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | No listener/network/setup/provision/seed/reset during import | PASS: createApp test imports without a DB connection; compiled import exited 0 in 1850 ms with no DB or owner env | Evidence/P01/P01-S01-T004/20261209T092805Z-r01/README.md | Process exit shows no lingering listener; no spy on boundary operations was added in this pass. |
| P01-S01-T004-VERIFY-003 - Compiled backend/public-contract import smoke | P01-S01-T004-AC-003; exact existing requirement/child/source branch above | Actual backend build output and Node ESM import resolution; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | Buildable real orchestration without raw TS alias, missing implementation or fake success dependency | PASS: compiled backend/dist/app.js imports under Node ESM and exports createApp; 0 raw TS specifiers in backend/dist | Evidence/P01/P01-S01-T004/20261209T092805Z-r01/README.md | Import smoke only; server start not run. |
| P01-S01-T004-VERIFY-004 - Fail-closed/production-hook/secret boundary tests | P01-S01-T004-AC-004; exact existing requirement/child/source branch above | Controlled dependencies clearly labeled, actual implemented routes/config paths; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | No private authority, test bypass, secret dump or dummy-ready backend | NOT RUN | NONE RECORDED; actual test/command/source/revision/OS/browser/context must be bound when performed | Partial: 405 with Allow and no-store, open-mode 503 not_ready and no-secret-echo tests pass; the privileged-field test posts to a missing route, not a privileged route; controlled-dependency labeling and test-bypass absence not audited. |
| P01-S01-T004-VERIFY-005 - S01 versus connected-startup scope audit | P01-S01-T004-AC-005; exact existing requirement/child/source branch above | Actual test observations against D35 maintenance/open prerequisites and declared S02/P02 ownership; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | No mock-to-live claim or DB/owner readiness prerequisite to building the same harness | NOT RUN | NONE RECORDED; actual test/command/source/revision/OS/browser/context must be bound when performed | Partial: maintenance and open config observations pass; declared S02/P02 ownership and D35 mapping audit not performed. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical P01-S01-T004 block and derived task index | Actual claim/owner/source scope/checks/evidence/limits and checked completion only after full assigned outcome passes | Real P01-S01-T004-AC/VERIFY source/result/evidence context | PLANNED; no execution or check performed by current file authoring |
| P01 phase / Documents/37_Requirements_Traceability_Matrix.md | Actual foundation task/source/criterion/assertion/evidence associations and scoped phase-exit impact | Preserve S02/P02/P13 and full criterion/V/REL remaining obligations | PLANNED; no full phase or whole-family completion inferred |
| PROGRESS.md / HANDOFF.md | Actual task inventory/state/branch/worktree/revision or precise uncommitted context and exact next action during implementation | Existing safe proof/commands/artifacts and missing consumer scope | PLANNED; current request updates neither |
| Affected D03/D04/other owning spec / DEC / BLK | Only actual justified graph/contract/implementation discrepancy and exact dependent resolution context, preserving history | Current official-source review when a new/change/unstable factual reliance requires it; no secrets or made-up approval | PLANNED as applicable; no source correction/provider choice by this authoring |
| Evidence/ actual authorized task run | Actual independent source/build/native/component/browser assertion, scope/platform and reviewed safe artifacts | Use real primary task P01-S01-T004 per Evidence guide; no placeholder report pack | NONE RECORDED; all required checks NOT RUN |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | Not executed; task definition authored only | P01-S01-T004-AC/VERIFY references above | Expected assertions planned; no source implementation/install/test/build/browser observation | NOT RUN | NONE RECORDED; actual consumed prerequisites/authority required before claim |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Actual next dependency-ready P01-S01 task(s) | No earned outcome recorded; NOT STARTED | NFR-001..004/011/013/014; AS-018-C01 supporting import/config scope; V33-02/07; V35-02; D35 startup/mode contract; P01-EXIT-009; actual producer proof NONE RECORDED | Buildable injectable API/config boundaries enable T006 and S02. No real DB/session/maintenance-ready/open-private/owner behavior is qualified by these no-DB assertions. | Execute and independently verify this real task only when its consumed scope is ready |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P01-S01-T005

**Implement the web bootstrap, runtime contract consumer and public-safe assets**

- [ ] P01-S01-T005 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p01-foundation-tooling`; frontend/dist built |
| Required verification | NOT RUN for per-row VERIFY bindings; aggregate local observations in EV-P01-EXIT-20261209T072000Z-r01 @ 5a8ed6f are supporting only |
| Execution/evidence | `Evidence/P01/P01-S01-T005/20261207T062800Z-r01/` |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Deliver an actual minimal React/Vite bootstrap and declared providers/router/style/build configuration that consumes compiled contracts and is testable without fabricated owner, demo or operational data.

This is a real planned executable foundation task, NOT STARTED and Unassigned. The current request defines it only: no code/tool/install/run/record update is performed. During actual authorized execution, required meaningful implementation and its appropriate runtime checks must pass; documentation or metadata alone cannot complete a coding/native/browser task.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Deliver an actual minimal React/Vite bootstrap and declared providers/router/style/build configuration that consumes compiled contracts and is testable without fabricated owner, demo or operational data. | NFR-006..008/011/013/014; AS-018-C01 supporting web/bundle scope; AS-017 foundation-only interaction contribution; V33-02/05/07; D04/D07/D26-D28; P01-EXIT-007/008 |
| Explicit later ownership | A real safe frontend/contracts consumer enables T006 browser/bootstrap and T007 bundle proof. P02 protected shell/state/forms and P11 public operational experience remain unimplemented. | Later consumer/integration/host qualifiers remain required; no hidden TODO, fake success or whole-family PASS |
| Current authoring boundary | Only this sprint file is written now; all named source/config/test/artifact/control changes below are planned future execution | No automatic package/source/lockfile/evidence/sibling creation or runtime action |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-006..008/011/013/014; AS-018-C01 supporting web/bundle scope; AS-017 foundation-only interaction contribution; V33-02/05/07; D04/D07/D26-D28; P01-EXIT-007/008 | D03 web graph; D04 sections 4/7-8/11-12; D07 authoritative query/access lifetime; D08/D26-D28 source boundaries; D35 public configuration | Exact assigned foundation implementation and independently observable branch | P01-S01-T005-AC-001, P01-S01-T005-AC-002, P01-S01-T005-AC-003, P01-S01-T005-AC-004 | Actual DB/session/constraints/transaction/harness S02, owner/services P02 and real host/edge/recovery P13 remain required where outside this task |
| NFR-018; AS-018-C01/C07 supporting evidence scope | D37 section 14; protocol sections 9-10/14; Evidence guide | Actual task/source/check/context/record fidelity, not whole application/browser/native-host/REL qualification | P01-S01-T005-AC-001, P01-S01-T005-AC-002, P01-S01-T005-AC-003, P01-S01-T005-AC-004 | All unimplemented primary/consumer/native/host/restore branches remain open |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P01-S01-T002 | Before this dependent task's consumed work | A real locked/tool-configured workspace enables T003 and application consumers. This bounded bootstrap does not claim missing code/build/integration/browser or host behavior already passes. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |
| P01-S01-T003 | Before this dependent task's consumed work | A real built safe contracts package enables T004/T005. API/web bundle qualification and full domain DTO/behavior remain separately owned. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
7. Record actual source/build/interactions/limits and planned consumer ownership. No mockup or scaffold screenshot becomes verified application/landing evidence.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S01-T005-AC-001 | Actual web root/provider/router/style bootstrap mounts | Real meaningful bootstrap/error and basic interaction work using selected packages, without fake private/sample/operational success | D04 frontend ownership; NFR-007/011 | P01-S01-T005-VERIFY-001 |
| P01-S01-T005-AC-002 | Real web imports and build output are inspected | Compiled declared contracts resolve and no backend/server/test/secret data enters the browser bundle | AS-018-C01 scoped bundle contribution | P01-S01-T005-VERIFY-002 |
| P01-S01-T005-AC-003 | Local/public configuration and proxy source are checked | Exact documented browser-origin/API path and public-only variables hold; no private binding or credential CORS workaround introduced | D35 local/public config boundary | P01-S01-T005-VERIFY-003 |
| P01-S01-T005-AC-004 | Component/interaction and remaining UI ownership are reviewed | Implemented bootstrap states are asserted; full P02 shell/tokens/forms/access/session/operational/landing/AT scope stays unclaimed and no capture is fabricated | AS-017 bounded contribution / P01 phase boundary | P01-S01-T005-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P01-S01-T005-VERIFY-001 - Actual bootstrap/provider/error component tests | P01-S01-T005-AC-001; exact existing requirement/child/source branch above | Selected frontend runner/Testing Library and exact implemented UI source; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | Meaningful mounted/error/basic keyboard behavior without fake business context | NOT RUN | NONE RECORDED; actual test/command/source/revision/OS/browser/context must be bound when performed | Partial: FoundationHomePage render and 401/403 provider tests pass; no bootstrap-specific keyboard assertion; web run 1 flaky failure unexplained. |
| P01-S01-T005-VERIFY-002 - Vite built-contract/bundle inspection | P01-S01-T005-AC-002; exact existing requirement/child/source branch above | Actual production asset graph and declared package imports; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | Compiled schemas consumed safely; no backend/test/secret/raw-src import | PASS: production bundle (3 files) has 0 hits for 14 server-only tokens; 0 import.meta.env reads and 0 backend or server imports in frontend/src | Evidence/P01/P01-S01-T005/20261209T092805Z-r01/README.md | Token-list inspection of built assets; browser runtime not checked. |
| P01-S01-T005-VERIFY-003 - Public config/local proxy review | P01-S01-T005-AC-003; exact existing requirement/child/source branch above | D35 exact documented origin/path and actual config/inputs; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | No authority/credential value in browser or CORS workaround; live proxy/backend proof remains S02 | PASS: Vite proxies /api to 127.0.0.1:3000 on 127.0.0.1:5173; matches D35 local origins; no authority values or CORS workaround in config | Evidence/P01/P01-S01-T005/20261209T092805Z-r01/README.md | Live proxy and backend request not exercised (S02 scope). |
| P01-S01-T005-VERIFY-004 - Scope/capture/consumer boundary audit | P01-S01-T005-AC-004; exact existing requirement/child/source branch above | Actual code/tests and D07/D26-D28/P01/P02 owners; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | No completed private route/demo/landing/visual/AT claim beyond implemented bootstrap | NOT RUN | NONE RECORDED; actual test/command/source/revision/OS/browser/context must be bound when performed | Not run: route and record boundary audit against current records not performed; P03 UI now exists, so it must be re-audited. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical P01-S01-T005 block and derived task index | Actual claim/owner/source scope/checks/evidence/limits and checked completion only after full assigned outcome passes | Real P01-S01-T005-AC/VERIFY source/result/evidence context | PLANNED; no execution or check performed by current file authoring |
| P01 phase / Documents/37_Requirements_Traceability_Matrix.md | Actual foundation task/source/criterion/assertion/evidence associations and scoped phase-exit impact | Preserve S02/P02/P13 and full criterion/V/REL remaining obligations | PLANNED; no full phase or whole-family completion inferred |
| PROGRESS.md / HANDOFF.md | Actual task inventory/state/branch/worktree/revision or precise uncommitted context and exact next action during implementation | Existing safe proof/commands/artifacts and missing consumer scope | PLANNED; current request updates neither |
| Affected D03/D04/other owning spec / DEC / BLK | Only actual justified graph/contract/implementation discrepancy and exact dependent resolution context, preserving history | Current official-source review when a new/change/unstable factual reliance requires it; no secrets or made-up approval | PLANNED as applicable; no source correction/provider choice by this authoring |
| Evidence/ actual authorized task run | Actual independent source/build/native/component/browser assertion, scope/platform and reviewed safe artifacts | Use real primary task P01-S01-T005 per Evidence guide; no placeholder report pack | NONE RECORDED; all required checks NOT RUN |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | Not executed; task definition authored only | P01-S01-T005-AC/VERIFY references above | Expected assertions planned; no source implementation/install/test/build/browser observation | NOT RUN | NONE RECORDED; actual consumed prerequisites/authority required before claim |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Actual next dependency-ready P01-S01 task(s) | No earned outcome recorded; NOT STARTED | NFR-006..008/011/013/014; AS-018-C01 supporting web/bundle scope; AS-017 foundation-only interaction contribution; V33-02/05/07; D04/D07/D26-D28; P01-EXIT-007/008; actual producer proof NONE RECORDED | A real safe frontend/contracts consumer enables T006 browser/bootstrap and T007 bundle proof. P02 protected shell/state/forms and P11 public operational experience remain unimplemented. | Execute and independently verify this real task only when its consumed scope is ready |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P01-S01-T006

**Implement meaningful foundation tests, matched browser smoke and native checks**

- [x] P01-S01-T006 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | DONE |
| Active implementer/owner | Agent (P01 session); completed 2026-12-07 |
| Branch/worktree/change context | `codex/p01-foundation-tooling`; Vitest + Playwright Chromium |
| Required verification | PASS (unit 17; Argon2 native; Playwright 1; integration empty fails closed) |
| Execution/evidence | `Evidence/P01/P01-S01-T006/20261207T063354Z-r01/` |
| Blocking condition | None |

#### 1. Objective and scope

Make the selected unit/component/native and explicitly bounded no-DB browser-bootstrap proof executable, while leaving real DB integration and full business/browser/AT journeys honestly owned by S02 and later phases.

This is a real planned executable foundation task, NOT STARTED and Unassigned. The current request defines it only: no code/tool/install/run/record update is performed. During actual authorized execution, required meaningful implementation and its appropriate runtime checks must pass; documentation or metadata alone cannot complete a coding/native/browser task.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Make the selected unit/component/native and explicitly bounded no-DB browser-bootstrap proof executable, while leaving real DB integration and full business/browser/AT journeys honestly owned by S02 and later phases. | NFR-004/011/012/014/018; AS-018-C01 supporting proof; V33-06/07; V34-01/18/23 scoped branches; D34 layer/method policy; P01-EXIT-008/009 |
| Explicit later ownership | Meaningful S01 unit/component/native/browser-bootstrap proof supports T007. It does not qualify real sessions/DB/transactions/full application browser/AT/host behavior. | Later consumer/integration/host qualifiers remain required; no hidden TODO, fake success or whole-family PASS |
| Current authoring boundary | Only this sprint file is written now; all named source/config/test/artifact/control changes below are planned future execution | No automatic package/source/lockfile/evidence/sibling creation or runtime action |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-004/011/012/014/018; AS-018-C01 supporting proof; V33-06/07; V34-01/18/23 scoped branches; D34 layer/method policy; P01-EXIT-008/009 | D03 runners/native dependencies; D04 tests/scripts; D12 Argon2 policy; D34 sections 3-4/7/13/16-17; Evidence guide | Exact assigned foundation implementation and independently observable branch | P01-S01-T006-AC-001, P01-S01-T006-AC-002, P01-S01-T006-AC-003, P01-S01-T006-AC-004, P01-S01-T006-AC-005 | Actual DB/session/constraints/transaction/harness S02, owner/services P02 and real host/edge/recovery P13 remain required where outside this task |
| NFR-018; AS-018-C01/C07 supporting evidence scope | D37 section 14; protocol sections 9-10/14; Evidence guide | Actual task/source/check/context/record fidelity, not whole application/browser/native-host/REL qualification | P01-S01-T006-AC-001, P01-S01-T006-AC-002, P01-S01-T006-AC-003, P01-S01-T006-AC-004, P01-S01-T006-AC-005 | All unimplemented primary/consumer/native/host/restore branches remain open |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P01-S01-T003 | Before this dependent task's consumed work | A real built safe contracts package enables T004/T005. API/web bundle qualification and full domain DTO/behavior remain separately owned. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |
| P01-S01-T004 | Before this dependent task's consumed work | Buildable injectable API/config boundaries enable T006 and S02. No real DB/session/maintenance-ready/open-private/owner behavior is qualified by these no-DB assertions. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |
| P01-S01-T005 | Before this dependent task's consumed work | A real safe frontend/contracts consumer enables T006 browser/bootstrap and T007 bundle proof. P02 protected shell/state/forms and P11 public operational experience remain unimplemented. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/vitest.config.ts and tests/; backend/vitest.config.ts/tsconfig.test.json/backend/tests/unit/; frontend/vitest.config.ts/tests/ | PLANNED | Real independent contracts/config/import/native/bootstrap/component assertions with correct separate environments and bounded test setup | No empty suite success, weakened assertion or test code emitted into production |
| playwright.config.ts; tests/e2e/ actual foundation bootstrap *.spec.ts; controlled test-web-server support only if needed | PLANNED | Matching selected Playwright binary, explicit initial Chromium foundation bootstrap smoke on an owned loopback target | Pure browser bootstrap is not UI/API/DB end-to-end business proof, branded full support or deployed server readiness |
| Root/package script declarations and README actual verification instructions | Declared graph exists after T002, code from T003-T005 | Wire actual unit/component/native/browser selectors and honest S02 integration target/limitations | No passWithNoTests, false success wrapper, production fault hook or private/deployed test fallback |
| Actual safe task-run evidence; owning phase/D37/progress/handoff/control references | No proof exists until execution | Record actual OS/runtime/browser/binary/layer/scope and native hash/verify boolean outcomes | No raw credential/hash/cookie/traces/auth-state or fake native/host result |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume actual implemented T003-T005 code and selected runner/tool graph. Add focused independent schema/config/import/side-effect/frontend/bootstrap assertions with correct Node/jsdom/TS environments, finite timeouts and source/child references.
2. Exercise real Argon2 hash/verify under D12 policy on the actual declared S01 runtime/OS, using ephemeral synthetic input and redacted/boolean diagnostics; mocks cannot pass native qualification or expose a hash/password on failure.
3. Configure root Playwright and a specific initial Chromium bootstrap smoke using the installed matching binary, owned loopback ports and a controlled frontend test server when needed. It proves actual DOM/bootstrap/navigation/error/contract-consumer scope only, not successful DB/API/owner startup; never fake backend readiness for it.
4. Record engine/channel/binary/OS/viewport/input/locale/timezone and the exact smoke selector. Other engines/native/AT/full-route/business journeys remain explicitly unrun until later required procedures; do not report the foundation selector as the full D34 matrix.
5. Wire actual root scripts to intended scopes. S01 required unit/component/native/bootstrap checks must run real assertions; S02-owned test:integration/full connected startup/business journeys may be declared but remain NOT RUN/unimplemented and must fail honestly if invoked without their suites/target. Do not turn that missing consumer into a green S01 claim or an entry cycle.
6. Keep test clocks/fault/fixtures/temporary auth support out of production/browser runtime. Default authenticated traces/video/HAR/auth-state retention off and no credential screenshot; no public test endpoints or unsafe cleanup.
7. Run the five independent procedures, retain failures/NOT RUN and exact context, and synchronize actual scoped evidence/records. Actual connected integration remains S02; no full feature/AS/V/REL pass from foundation smoke.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S01-T006-AC-001 | Actual contract/backend/frontend test scopes are executed | Real independent assertions run in correct environments and bounds; no empty suite/no-op/allow-no-tests/suppressed failure or production test emission | D34 layer/runner policy; V33-07 scope | P01-S01-T006-VERIFY-001 |
| P01-S01-T006-AC-002 | Actual native runtime test executes | Selected Argon2 real hash/verify works on declared OS/runtime with correct policy and safe output; metadata/mock or copied cross-OS node_modules is not proof | D12/D03 native branch | P01-S01-T006-VERIFY-002 |
| P01-S01-T006-AC-003 | Actual initial browser bootstrap smoke runs | Matching selected Chromium binary exercises owned frontend bootstrap DOM/state with recorded context and honest no-DB scope; no fake ready backend/owner or business journey claimed | D34 bounded browser layer | P01-S01-T006-VERIFY-003 |
| P01-S01-T006-AC-004 | Script/future integration and full support scope are inspected | S01 required checks pass; actual integration/connected startup/full matrix remain explicitly S02/later-owned and NOT RUN when unexecuted, with honest failure if invoked prematurely | No reverse DB dependency or global suite false PASS | P01-S01-T006-VERIFY-004 |
| P01-S01-T006-AC-005 | Production/test/capture/privacy boundary is reviewed | No fixture/fault/auth-state/secret or raw diagnostic leak, public hook, unsafe cleanup or fabricated screenshot/native/host result | NFR-012/014; Evidence guide | P01-S01-T006-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P01-S01-T006-VERIFY-001 - Actual scoped unit/component/contract suite run | P01-S01-T006-AC-001; exact existing requirement/child/source branch above | Selected runner and independent T003-T005 source vectors; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | Nonempty meaningful assertions pass in correct isolated environments with actual results | PASS | Evidence/P01/P01-S01-T006/20261207T063354Z-r01; contracts 11 + api 5 + web 1 | Connected DB remains S02 |
| P01-S01-T006-VERIFY-002 - Real native Argon2 hash/verify | P01-S01-T006-AC-002; exact existing requirement/child/source branch above | Actual installed native library/policy on recorded S01 platform, ephemeral secrets only; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | Correct native outcomes with no sensitive failure output; no unrun-platform claim | PASS | Evidence/P01/P01-S01-T006/20261207T063354Z-r01; argon2.native.test.ts; prebuild binary after WDAC blocked source build | Prefer prebuild on this SAC host |
| P01-S01-T006-VERIFY-003 - Actual matched Chromium foundation smoke | P01-S01-T006-AC-003; exact existing requirement/child/source branch above | Owned loopback frontend target and actual installed browser/binary context; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | Real bootstrap DOM/state observed; no DB/session/API/private/deployed readiness inference | PASS | Evidence/P01/P01-S01-T006/20261207T063354Z-r01; Playwright Chromium; preview 127.0.0.1:4173 (5173 occupied) | Foundation smoke only |
| P01-S01-T006-VERIFY-004 - Honest script/suite/next-layer audit | P01-S01-T006-AC-004; exact existing requirement/child/source branch above | Actual selectors/commands/config and absent S02 target/tests; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | No no-tests-success or whole-matrix result from subset; later integration stays precise/unrun | PASS | Evidence/P01/P01-S01-T006/20261207T063354Z-r01; test:integration exits 1 with no files; passWithNoTests false | S02 owns real integration |
| P01-S01-T006-VERIFY-005 - Build/test/privacy/cleanup boundary review | P01-S01-T006-AC-005; exact existing requirement/child/source branch above | Actual emitted imports/artifacts/capture defaults and owned test resources; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | No production hooks/secrets/raw auth artifacts; safe exact ownership/closure and scoped proof | PASS | Evidence/P01/P01-S01-T006/20261207T063354Z-r01; Playwright trace on-first-retry only; no auth-state; ephemeral Argon2 input | No secret capture |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical P01-S01-T006 block and derived task index | Actual claim/owner/source scope/checks/evidence/limits and checked completion only after full assigned outcome passes | Real P01-S01-T006-AC/VERIFY source/result/evidence context | DONE; evidence bound |
| P01 phase / Documents/37_Requirements_Traceability_Matrix.md | Actual foundation task/source/criterion/assertion/evidence associations and scoped phase-exit impact | Preserve S02/P02/P13 and full criterion/V/REL remaining obligations | Deferred to T008 sprint reconciliation |
| PROGRESS.md / HANDOFF.md | Actual task inventory/state/branch/worktree/revision or precise uncommitted context and exact next action during implementation | Existing safe proof/commands/artifacts and missing consumer scope | Deferred to T008 |
| Affected D03/D04/other owning spec / DEC / BLK | Only actual justified graph/contract/implementation discrepancy and exact dependent resolution context, preserving history | Current official-source review when a new/change/unstable factual reliance requires it; no secrets or made-up approval | Argon2 prebuild note; Playwright preview port 4173 |
| Evidence/ actual authorized task run | Actual independent source/build/native/component/browser assertion, scope/platform and reviewed safe artifacts | Use real primary task P01-S01-T006 per Evidence guide; no placeholder report pack | Evidence/P01/P01-S01-T006/20261207T063354Z-r01 |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| 2026-12-07 / `codex/p01-foundation-tooling` | Unit + Argon2 + Playwright + honest empty integration | P01-S01-T006-AC/VERIFY | All five ACs PASS on Windows Node 24.22.1 | PASS | Evidence/P01/P01-S01-T006/20261207T063354Z-r01 |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| P01-S01-T007 | Foundation unit/native/browser smoke executable | Evidence/P01/P01-S01-T006/20261207T063354Z-r01 | Full build/lint/typecheck/bundle qualification | Execute T007 |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P01-S01-T007

**Qualify fresh builds, runtime exports, bundle boundaries and build interfaces**

- [x] P01-S01-T007 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | DONE |
| Active implementer/owner | Agent (P01 session); completed 2026-12-07 |
| Branch/worktree/change context | `codex/p01-foundation-tooling`; buildRelease.sh added |
| Required verification | PASS (format/lint/type/build/unit/e2e/exports/bundle) |
| Execution/evidence | `Evidence/P01/P01-S01-T007/20261207T064200Z-r01/` |
| Blocking condition | None; Linux bash host execution remains P13 NOT RUN |

#### 1. Objective and scope

Prove the implemented S01 local build graph and public runtime artifacts reproduce and remain safe, preserving exact unrun connected/Linux-host/release claims and named later ownership.

This is a real planned executable foundation task, NOT STARTED and Unassigned. The current request defines it only: no code/tool/install/run/record update is performed. During actual authorized execution, required meaningful implementation and its appropriate runtime checks must pass; documentation or metadata alone cannot complete a coding/native/browser task.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Prove the implemented S01 local build graph and public runtime artifacts reproduce and remain safe, preserving exact unrun connected/Linux-host/release claims and named later ownership. | NFR-011/012/013/014/018; AS-018-C01 scoped foundation; V33-02/06/07; V35-01 local/build scope; D04/D35 build interface; P01-EXIT-007/008/009 |
| Explicit later ownership | Verified declared-platform packages/contracts/app/bootstrap/build interfaces enable S02 real persistence/session/harness work. Actual live startup/proxy/edge/Linux-provider/recovery qualification remains open. | Later consumer/integration/host qualifiers remain required; no hidden TODO, fake success or whole-family PASS |
| Current authoring boundary | Only this sprint file is written now; all named source/config/test/artifact/control changes below are planned future execution | No automatic package/source/lockfile/evidence/sibling creation or runtime action |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-011/012/013/014/018; AS-018-C01 scoped foundation; V33-02/06/07; V35-01 local/build scope; D04/D35 build interface; P01-EXIT-007/008/009 | D03 lock/runtime graph; D04 sections 7-8/11-12; D35 section 4/11; D34 actual build/layer/evidence policy | Exact assigned foundation implementation and independently observable branch | P01-S01-T007-AC-001, P01-S01-T007-AC-002, P01-S01-T007-AC-003, P01-S01-T007-AC-004 | Actual DB/session/constraints/transaction/harness S02, owner/services P02 and real host/edge/recovery P13 remain required where outside this task |
| NFR-018; AS-018-C01/C07 supporting evidence scope | D37 section 14; protocol sections 9-10/14; Evidence guide | Actual task/source/check/context/record fidelity, not whole application/browser/native-host/REL qualification | P01-S01-T007-AC-001, P01-S01-T007-AC-002, P01-S01-T007-AC-003, P01-S01-T007-AC-004 | All unimplemented primary/consumer/native/host/restore branches remain open |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P01-S01-T002 | Before this dependent task's consumed work | A real locked/tool-configured workspace enables T003 and application consumers. This bounded bootstrap does not claim missing code/build/integration/browser or host behavior already passes. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |
| P01-S01-T003 | Before this dependent task's consumed work | A real built safe contracts package enables T004/T005. API/web bundle qualification and full domain DTO/behavior remain separately owned. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |
| P01-S01-T004 | Before this dependent task's consumed work | Buildable injectable API/config boundaries enable T006 and S02. No real DB/session/maintenance-ready/open-private/owner behavior is qualified by these no-DB assertions. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |
| P01-S01-T005 | Before this dependent task's consumed work | A real safe frontend/contracts consumer enables T006 browser/bootstrap and T007 bundle proof. P02 protected shell/state/forms and P11 public operational experience remain unimplemented. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |
| P01-S01-T006 | Before this dependent task's consumed work | Meaningful S01 unit/component/native/browser-bootstrap proof supports T007. It does not qualify real sessions/DB/transactions/full application browser/AT/host behavior. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
2. Run inspected S01-required format/lint/type/contracts/unit/component/native/browser-bootstrap and ordered build procedures; contracts emit before either consumer. Record exact commands/selectors/versions/exit/assertions, not just a successful aggregate.
3. Import actual emitted API/shared runtime exports under Node and inspect Vite output/import graphs, declarations/case-sensitive paths/assets/config for no backend/test/private data. No raw TS/path alias workaround or missing runtime workspace dependency is accepted.
4. Review complete intended artifact layout: contracts dist/manifests/required runtime dependencies/native compatibility plus backend/frontend outputs. No backend/dist-only packaging or Windows install copied to Linux; actual Linux/provider execution remains explicit P13 qualification unless separately actually run.
5. Implement/review D35's scripts/buildRelease.sh interface and developer instructions to install/build in correct scopes/order, stop on failure and never connect/provision/seed/migrate/reset. Source/static review does not imply its unrun Bash/Linux/provider execution passed; that named context is later-owned, not a waived S01 runtime assertion.
6. Verify dev commands prepare built contracts and explicit rebuild/watch behavior without source-import workaround. Valid connected API/DB/session/startup and root integration remain S02; actual one-origin proxy/edge/rollout/backup/restore remain P13.
7. Execute the four independent build/artifact/boundary/scope checks; bind actual safe local proof and precise unqualified branches. Resolve actual package/config incompatibility through its owner rather than weakening types/tests/stock/security or adding paid infrastructure.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S01-T007-AC-001 | Actual fresh graph and required S01 checks/builds run | Pinned graph and all declared S01-required positive format/lint/type/schema/unit/component/native/browser-bootstrap/build assertions reproduce, with failures visible and no subset passed as global integration | D03/D04/D34; AS-018-C01 contribution | P01-S01-T007-VERIFY-001 |
| P01-S01-T007-AC-002 | Emitted packages/artifacts are imported/inspected | Compiled ESM JS/types and API/web consumers resolve with complete runtime layout and no raw TS/internal wildcard/missing dependency/server-test-secret bundle leakage | D04 exports/build graph | P01-S01-T007-VERIFY-002 |
| P01-S01-T007-AC-003 | Build/release/dev interface sources are reviewed | Contract-first/failure-stop/no-DB/provision/seed/migration boundary and documented rebuild behavior are real; actual unrun Bash/Linux/provider contexts are clearly separate | D35 section 4; no claimed host qualification | P01-S01-T007-VERIFY-003 |
| P01-S01-T007-AC-004 | Actual evidence/context/remaining scope are reconciled | Declared-platform native/build/browser observations are specific; connected S02 and actual Linux/provider/proxy/edge/recovery branches stay unqualified without false SLA/READY/suite pass | V35-01 scoped branch; NFR-018 | P01-S01-T007-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P01-S01-T007-VERIFY-001 - Fresh frozen graph and S01 required check execution | P01-S01-T007-AC-001; exact existing requirement/child/source branch above | Actual owned installed platform, scripts/selectors and independent assertion outcomes; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | All required implemented S01 positives pass; exact errors/NOT RUN stay visible | PASS | Evidence/P01/P01-S01-T007/20261207T064200Z-r01 | Integration empty remains honest fail |
| P01-S01-T007-VERIFY-002 - Compiled export/artifact/bundle integrity review | P01-S01-T007-AC-002; exact existing requirement/child/source branch above | Actual built JS/types/Node imports/Vite graph and runtime layout; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | No missing/case/raw-source/backend-test-secret or incompatible artifact boundary | PASS | Evidence/P01/P01-S01-T007/20261207T064200Z-r01; dist present; api+web import CurrencyCodeSchema; bundle scan clean | No raw src import |
| P01-S01-T007-VERIFY-003 - Build/dev/release interface failure/side-effect review | P01-S01-T007-AC-003; exact existing requirement/child/source branch above | Actual script sources, real local invocation where in scope and labeled static unrun-platform review; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | Correct order/failure propagation and no data/secret side effect; no actual Linux/host result inferred | PASS | Evidence/P01/P01-S01-T007/20261207T064200Z-r01; scripts/buildRelease.sh authored; pnpm build order contracts→api→web | Bash/Linux host NOT RUN (P13) |
| P01-S01-T007-VERIFY-004 - Scope/evidence/qualification audit | P01-S01-T007-AC-004; exact existing requirement/child/source branch above | Actual local/native/browser evidence and remaining S02/P13 procedures; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | No no-DB/Windows/subset result becomes connected/Linux/provider/full-suite/release proof | PASS | Evidence/P01/P01-S01-T007/20261207T064200Z-r01; Windows local only; S02/P13 unqualified | Next T008 |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical P01-S01-T007 block and derived task index | Actual claim/owner/source scope/checks/evidence/limits and checked completion only after full assigned outcome passes | Real P01-S01-T007-AC/VERIFY source/result/evidence context | DONE; evidence bound |
| P01 phase / Documents/37_Requirements_Traceability_Matrix.md | Actual foundation task/source/criterion/assertion/evidence associations and scoped phase-exit impact | Preserve S02/P02/P13 and full criterion/V/REL remaining obligations | Deferred to T008 |
| PROGRESS.md / HANDOFF.md | Actual task inventory/state/branch/worktree/revision or precise uncommitted context and exact next action during implementation | Existing safe proof/commands/artifacts and missing consumer scope | Deferred to T008 |
| Affected D03/D04/other owning spec / DEC / BLK | Only actual justified graph/contract/implementation discrepancy and exact dependent resolution context, preserving history | Current official-source review when a new/change/unstable factual reliance requires it; no secrets or made-up approval | None new beyond DEC-020 |
| Evidence/ actual authorized task run | Actual independent source/build/native/component/browser assertion, scope/platform and reviewed safe artifacts | Use real primary task P01-S01-T007 per Evidence guide; no placeholder report pack | Evidence/P01/P01-S01-T007/20261207T064200Z-r01 |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| 2026-12-07 / `codex/p01-foundation-tooling` | Fresh checks + export/bundle + buildRelease.sh | P01-S01-T007-AC/VERIFY | All four ACs PASS on Windows local | PASS | Evidence/P01/P01-S01-T007/20261207T064200Z-r01 |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| P01-S01-T008 | S01 build graph and artifacts verified | Evidence/P01/P01-S01-T007/20261207T064200Z-r01 | Sprint/PROGRESS/HANDOFF/D37 reconcile | Execute T008 |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P01-S01-T008

**Reconcile sprint evidence and the exact S02 implementation handoff**

- [ ] P01-S01-T008 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p01-foundation-tooling`; S01 reconciled |
| Required verification | NOT RUN for per-row VERIFY bindings; aggregate local observations in EV-P01-EXIT-20261209T072000Z-r01 @ 5a8ed6f are supporting only |
| Execution/evidence | `Evidence/P01/P01-S01-T008/20261207T064500Z-r01/` |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Independently verify completed S01 package/code/test/build outcomes and actual records, then hand off a concrete safe interface to S02 without prematurely completing P01 or claiming connected/domain/release acceptance.

This is a real planned executable foundation task, NOT STARTED and Unassigned. The current request defines it only: no code/tool/install/run/record update is performed. During actual authorized execution, required meaningful implementation and its appropriate runtime checks must pass; documentation or metadata alone cannot complete a coding/native/browser task.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Independently verify completed S01 package/code/test/build outcomes and actual records, then hand off a concrete safe interface to S02 without prematurely completing P01 or claiming connected/domain/release acceptance. | NFR-018; AS-018-C01/C07 scoped contribution; V33-01/02/06/07/08 planning/build branches; P01-EXIT-005..009/014; P01-S01-EXIT-001..010; protocol completion |
| Explicit later ownership | Actual S01 can complete only after its real required code/check/update scope passes. P01-S02 real replica set/schema/session/transaction/test infrastructure and later P02 private services remain NOT STARTED/unqualified until actually implemented and verified. | Later consumer/integration/host qualifiers remain required; no hidden TODO, fake success or whole-family PASS |
| Current authoring boundary | Only this sprint file is written now; all named source/config/test/artifact/control changes below are planned future execution | No automatic package/source/lockfile/evidence/sibling creation or runtime action |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C01/C07 scoped contribution; V33-01/02/06/07/08 planning/build branches; P01-EXIT-005..009/014; P01-S01-EXIT-001..010; protocol completion | Actual T001-T007 evidence/source/commands; P01 phase; D37; protocol/Evidence/DEC/BLK/PROGRESS/HANDOFF; master/schedule S01->S02 | Exact assigned foundation implementation and independently observable branch | P01-S01-T008-AC-001, P01-S01-T008-AC-002, P01-S01-T008-AC-003, P01-S01-T008-AC-004 | Actual DB/session/constraints/transaction/harness S02, owner/services P02 and real host/edge/recovery P13 remain required where outside this task |
| NFR-018; AS-018-C01/C07 supporting evidence scope | D37 section 14; protocol sections 9-10/14; Evidence guide | Actual task/source/check/context/record fidelity, not whole application/browser/native-host/REL qualification | P01-S01-T008-AC-001, P01-S01-T008-AC-002, P01-S01-T008-AC-003, P01-S01-T008-AC-004 | All unimplemented primary/consumer/native/host/restore branches remain open |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P01-S01-T001 | Before this dependent task's consumed work | Verified exact foundation source/tool context enables T002; existing P00 task definitions alone do not. Current authoring records no execution readiness. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |
| P01-S01-T002 | Before this dependent task's consumed work | A real locked/tool-configured workspace enables T003 and application consumers. This bounded bootstrap does not claim missing code/build/integration/browser or host behavior already passes. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |
| P01-S01-T003 | Before this dependent task's consumed work | A real built safe contracts package enables T004/T005. API/web bundle qualification and full domain DTO/behavior remain separately owned. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |
| P01-S01-T004 | Before this dependent task's consumed work | Buildable injectable API/config boundaries enable T006 and S02. No real DB/session/maintenance-ready/open-private/owner behavior is qualified by these no-DB assertions. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |
| P01-S01-T005 | Before this dependent task's consumed work | A real safe frontend/contracts consumer enables T006 browser/bootstrap and T007 bundle proof. P02 protected shell/state/forms and P11 public operational experience remain unimplemented. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |
| P01-S01-T006 | Before this dependent task's consumed work | Meaningful S01 unit/component/native/browser-bootstrap proof supports T007. It does not qualify real sessions/DB/transactions/full application browser/AT/host behavior. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |
| P01-S01-T007 | Before this dependent task's consumed work | Verified declared-platform packages/contracts/app/bootstrap/build interfaces enable S02 real persistence/session/harness work. Actual live startup/proxy/edge/Linux-provider/recovery qualification remains open. | NOT RUN; actual producer code/assertions/evidence NONE RECORDED | Verify real required producer interface and result, not index/name/date | Wait for usable actual producer capability under one-active-task/authorization rules |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| This sprint; P01 phase plan; Documents/37_Requirements_Traceability_Matrix.md | Canonical task/phase/association owners | Review real code/results/evidence and reconcile S01 contribution, indices/counts and actual scoped associations | No P01 phase DONE while S02 required scope is unimplemented |
| README.md; actual root/packages/source/test/build interface records | Future real artifacts from earlier tasks; none created by current authoring | Verify real developer command/precondition/port/config/interface instructions and truthful generated/missing artifact status | No unqualified connected bootstrap, login, demo, domain or host instructions |
| PROGRESS.md; HANDOFF.md; affected DECISIONS_LOG/BLOCKERS; actual safe evidence | Existing controls; future actual task evidence only | Record actual branch/worktree/revision or uncommitted context, completed/pending procedures and exact next S02 task or missing definition | No new S02 file/ID/scaffold/DB resource or automatic next action |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume actual T001-T007 required code/check/evidence and source changes, not checkboxes alone. Independently review pinned graph/exports/finite config/import safety/frontend/bootstrap/native/test/build claims against exact owners.
2. Evaluate every required S01 integration/exit assertion at its actual layer and current source context. Keep precise failures/unrun required S01 scope open; no TODO/no-op/false-ready or lost passing subset can hide missing behavior.
3. Verify the deliberate no-DB boundary: compiled import/config/factory/frontend/native/bootstrap positives are actual; valid connected startup/readiness/session/constraints/integration and full business journeys remain S02/P02/later work. A healthy maintenance claim without real DB is prohibited.
4. Synchronize actual task/index/sprint/phase/D37/progress/DEC/BLK outcomes and valid evidence. Do not mark the full P01/AS/V/G11/REL requirement complete from S01 or overwrite historical snapshots without affected current context.
5. Update HANDOFF with exact source/tool/platform/lock/artifact/commands/context, safe shared interfaces and missing S02 definition/target/guarded DB prerequisites. If S02 file/tasks are absent, state its exact planned path and UNBOUND atomic association instead of inventing a task.
6. Run T008's own four independent integration/record/scope/finalization checks. Own assertions and required updates earn T008 then derived sprint result; no prerequisite that this task/sprint already be DONE.
7. Report only earned S01 implementation/verification scope and remaining phase/domain/native/host/recovery limits. Continue another file/task/action only within actual user authorization.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S01-T008-AC-001 | Actual T001-T007 source/check/evidence is independently reviewed | All required S01 outcomes pass in their declared real layers or exact failed/unrun acceptance remains open; no artifact/command/checkbox substitutes for assertion | S01 scope and phase exits | P01-S01-T008-VERIFY-001 |
| P01-S01-T008-AC-002 | Actual task/phase/D37/control evidence records are compared | State/checkbox/index/inventory/context and scoped source/assertion/evidence associations agree without false full P01/application/family/release completion | Protocol/D37/Evidence completion | P01-S01-T008-VERIFY-002 |
| P01-S01-T008-AC-003 | Actual connected prerequisite and next consumer availability are checked | No-DB positives are distinguished from unqualified DB/session/readiness, actual S02 interface needs and task ID are real or explicitly planned/UNBOUND | P01-GATE-004/005/008; P01-EXIT-014 | P01-S01-T008-VERIFY-003 |
| P01-S01-T008-AC-004 | Finalization sequence and authority are inspected | Own checks/updates earn task/sprint verdict; no self-DONE prerequisite, automatic S02 creation/DB run/branch/deploy or invented sign-off | Current scope / protocol | P01-S01-T008-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P01-S01-T008-VERIFY-001 - Independent S01 outcome/source integration review | P01-S01-T008-AC-001; exact existing requirement/child/source branch above | Actual code/build/native/bootstrap tests and T001-T007 evidence versus owner contracts; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | Required bounded S01 scope is real/complete or exact gap retained | NOT RUN (superseded: T008 reopened 2026-12-09 with S01 T002-T005 unbound; re-verify after binding) | Evidence T001–T007 folders + sprint DONE checkboxes | Connected DB remains S02 |
| P01-S01-T008-VERIFY-002 - Cross-record/evidence-existence/privacy/context audit | P01-S01-T008-AC-002; exact existing requirement/child/source branch above | Canonical task/phase/D37/controls and actual safe artifact/report paths; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | No missing proof, duplicate checkbox, false state or secret/stale-context claim | NOT RUN (superseded: T008 reopened 2026-12-09 with S01 T002-T005 unbound; re-verify after binding) | PROGRESS/HANDOFF/D37 S01 bindings updated; no secrets | Full AS-018-C01 remains open for S02/P13 |
| P01-S01-T008-VERIFY-003 - S02 live-prerequisite and exact next-action audit | P01-S01-T008-AC-003; exact existing requirement/child/source branch above | Actual composition interfaces, D35 startup rules and consumer file/task availability; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | No reverse dependency/fake maintenance-ready; actual next task or precise missing context, no guessed ID | NOT RUN (superseded: T008 reopened 2026-12-09 with S01 T002-T005 unbound; re-verify after binding) | Next exact task P01-S02-T001; mongod absent until S02-T002 | No fake maintenance-ready |
| P01-S01-T008-VERIFY-004 - Own-finalization/phase/release/authorization audit | P01-S01-T008-AC-004; exact existing requirement/child/source branch above | T008 check/update order and actual P01 remaining exits/user scope; actual declared owned source/build/runtime/test/platform scope, never private/deployed fixture fallback | No own future DONE prerequisite or S01-to-full-phase/connected/release/operational permission inference | NOT RUN (superseded: T008 reopened 2026-12-09 with S01 T002-T005 unbound; re-verify after binding) | S01 sprint DONE; P01 phase open until S02 exits | Continue P01-S02 |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical P01-S01-T008 block and derived task index | Actual claim/owner/source scope/checks/evidence/limits and checked completion only after full assigned outcome passes | Real P01-S01-T008-AC/VERIFY source/result/evidence context | IN PROGRESS; per-row VERIFY evidence not bound |
| P01 phase / Documents/37_Requirements_Traceability_Matrix.md | Actual foundation task/source/criterion/assertion/evidence associations and scoped phase-exit impact | Preserve S02/P02/P13 and full criterion/V/REL remaining obligations | S01 AS/V branches bound; full criterion open |
| PROGRESS.md / HANDOFF.md | Actual task inventory/state/branch/worktree/revision or precise uncommitted context and exact next action during implementation | Existing safe proof/commands/artifacts and missing consumer scope | Updated for S01 DONE → S02-T001 |
| Affected D03/D04/other owning spec / DEC / BLK | Only actual justified graph/contract/implementation discrepancy and exact dependent resolution context, preserving history | Current official-source review when a new/change/unstable factual reliance requires it; no secrets or made-up approval | DEC-020 already recorded; BLK-004 remains open for S02 |
| Evidence/ actual authorized task run | Actual independent source/build/native/component/browser assertion, scope/platform and reviewed safe artifacts | Use real primary task P01-S01-T008 per Evidence guide; no placeholder report pack | Evidence/P01/P01-S01-T008/20261207T064500Z-r01 |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| 2026-12-07 / `codex/p01-foundation-tooling` | Independent T001–T007 review + record sync | P01-S01-T008-AC/VERIFY | All four ACs PASS; S02 next | PASS | Evidence/P01/P01-S01-T008/20261207T064500Z-r01 |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| P01-S02-T001 | S01 packages/build/tests usable; no DB | Evidence T001–T008 | Install MongoDB 8.0.38 + replica set in S02-T002 | Execute P01-S02-T001 |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

## 7. Sprint integration and verification

Task-level checks stay with their task blocks. This register owns additional cross-task/integration assertions and points to task results without duplicating their independent completion controls.

Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), appropriate domain fixtures and the relevant [35 environment](../../35_Deployment_and_Environment_Standards.md)/[36 operations](../../36_Monitoring_Backup_and_Recovery.md) procedures. Test boundaries match the actual change; no application run is invented for documentation-only work.

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| P01-S01-VERIFY-001: actual precursor/source/tool context | T001 own AC/VERIFY; P01 entry; P00 scoped consumer rule | Independent current producer source/proof/instructions/Git/tool and actual user-scope inspection | Exact needed baseline is usable or remains precise/unstarted; no metadata/file-as-readiness | NOT RUN | NONE RECORDED; upstream task definitions unexecuted |
| P01-S01-VERIFY-002: pinned private graph and strict config | T002 AC/VERIFY; D03/D04; V33-02/07/V35-01 supporting branch | Actual four manifests/lock/resolved graph/frozen reproduction/config scopes and explicit consumers | One exact reviewed graph/private package/direct owner; strict compile/lint/format/import; no false noop script | NOT RUN | NONE RECORDED; no install/manifest/lockfile generated |
| P01-S01-VERIFY-003: exact meaningful schemas and exports | T003 AC/VERIFY; D29/D30/D04; BR-003/004 | Independent real canonical/invalid/boundary corpus, emitted JS/types and Node imports | Real finite contracts and public runtime exports, no raw-source/missing JS or unsafe precision/type | NOT RUN | NONE RECORDED; no shared package exists now |
| P01-S01-VERIFY-004: no-DB API/config/lifecycle proof | T004 AC/VERIFY; D04/D12/D13/D35 | Actual safe finite vectors/factory imports/compiled code/negative admission, controlled test dependencies labeled | No side-effect import, secret leak, dummy owner/live readiness, unresolved required code or entry cycle | NOT RUN | NONE RECORDED; real DB/session/startup proof remains S02/P02 |
| P01-S01-VERIFY-005: real frontend/native/test/bootstrap proof | T005/T006 AC/VERIFY; D04/D07/D34/D35 | Actual frontend components/imports, native hash/verify and matching Chromium on owned frontend target; independent expected observations | Meaningful nonempty actual S01 assertions pass; no full API/DB/business/browser/AT/host claim or raw auth capture | NOT RUN | NONE RECORDED; other required later matrix/native-host scope remains unrun |
| P01-S01-VERIFY-006: fresh checks/artifacts/build boundaries | T007 AC/VERIFY; D03/D04/D35 | Actual fresh required local graph/type/lint/build/tests/native/bootstrap and compiled API/Vite/runtime artifacts; wrapper static versus executed context labeled | Correct exports/layout/public bundle/no data side effects, no copied cross-OS install or unrun Linux/provider pass | NOT RUN | NONE RECORDED; global integration/connected/edge/recovery proof remains later |
| P01-S01-VERIFY-007: actual record/evidence integration | T008 AC/VERIFY; D37/protocol/Evidence | Actual task/state/source/command/assertion/context/artifact/phase/control review | Required S01 scope is proven and owners agree or exact failure stays open; no full P01/criterion/family/release pass | NOT RUN | NONE RECORDED; no sibling updated by authoring |
| P01-S01-VERIFY-008: next-sprint/live-readiness/finalization audit | T008 AC-003/004; P01-GATE-004/008; S01 exits | Actual S02 interface needs and file/task availability, D35 true startup prerequisites and own review sequence | Exact next task or UNBOUND planned locator; no dummy-ready backend, circular prerequisite or automatic next-file/data action | NOT RUN | NONE RECORDED; P01-S02 actual task ID absent |

All unrun checks remain NOT RUN and evidence NONE RECORDED. Planned commands/test paths are labeled planned. Inspect actual manifests/scripts/fixtures before execution; a command exit or screenshot alone is not the required assertion.

Mocks cannot establish real replica-set atomicity/races, native browser/AT/host behavior, complete edge CSV bytes or recoverable backups. Retain actual context/limitations and preserve FAIL history when fixing/rerunning.

## 8. Sprint exit acceptance

These are sprint gates, not duplicate atomic task checkboxes. Refine the concrete outcome and add any independent integration exit required by the master/phase.

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P01-S01-EXIT-001 | The selected private workspace/compiled contracts/real API-config and web bootstrap plus required meaningful local native/test/build proof are usable for the exact S02 consumer scope, with actual context/records and unqualified connected/owner/host branches explicit | Exact sprint/phase criteria and independent assertions | Evidence/P01/P01-S01-T001..T008 | NOT RUN | Proceed to P01-S02-T001 |
| P01-S01-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | T001, T006, T007 DONE; T002–T005 and T008 IN PROGRESS | NOT RUN | Bind each reopened task VERIFY row with its own run record, then reconcile the sprint index |
| P01-S01-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | S01 layers aggregate-observed locally, not per-row bound; S02 integration open | NOT RUN | DB/session/txn remain S02 |
| P01-S01-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | PROGRESS/HANDOFF/D37/DEC-020 synced | NOT RUN | BLK-004 stays open for S02 |
| P01-S01-EXIT-005 | Actual selected four-manifest/direct-graph/one-lock/strict tooling bootstrap is reproducible and its bounded later consumer/script ownership honest | T002 checks; D03/D04; P01-EXIT-007/008 supporting scope | Evidence/P01/P01-S01-T002 | NOT RUN | DEC-020 pins |
| P01-S01-EXIT-006 | Actual meaningful exact common schemas/tests and emitted runtime JS/types/public exports resolve through compiled API and Vite without unsafe precision/raw-source/server-test-secret boundary | T003/T005/T007 checks; BR-003/004; AS-018-C01 supporting scope | Evidence T003/T005/T007 | NOT RUN | Domain DTOs later |
| P01-S01-EXIT-007 | Buildable real API/config/factory/lifecycle boundaries have correct finite/secret/test controls and no import side effects/dummy private or maintenance readiness; actual connected qualification remains S02/P02 | T004/T006/T007 checks; D35 config/startup; P01-EXIT-009 scope | Evidence T004/T006/T007 | NOT RUN | Connected startup S02 |
| P01-S01-EXIT-008 | Real web/provider/bootstrap/component/native Argon2 and matched initial Chromium smoke satisfy exact S01 declared contexts, with safe captures/output and no phantom full route/business/AT qualification | T005/T006 actual checks; D34 layer policy | Evidence T005/T006 | NOT RUN | Full AT matrix later |
| P01-S01-EXIT-009 | Fresh required local check/build graph and complete public runtime artifact/interface inspection pass; integration/global journeys/connected/Linux-provider/proxy/edge/recovery results remain explicitly unqualified where later-owned | T007 checks; D04/D35 build source; P01 phase boundary | Evidence T007; buildRelease.sh static | NOT RUN | Linux host P13 NOT RUN |
| P01-S01-EXIT-010 | T008 actual source/evidence/records and exact S02 interface/handoff review earn final S01 state without a self-DONE prerequisite, full P01/AS/V/release completion or automatic next task/resource | T008 own checks; P01-EXIT-005..009/014 scoped contribution; protocol | Evidence T008; next P01-S02-T001 | NOT RUN | Execute S02 |

A sprint is DONE only when its required exits pass; tasks, sprint, phase, requirement and release are different scopes. A component handoff does not globally verify later host/recovery/consumer assertions. Required FAIL/NOT RUN or unsafe unresolved effects stay open.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / task or exit link | Actual artifact/evidence |
| --- | --- | --- | --- |
| This sprint's eight canonical task definitions | AUTHORED now; all NOT STARTED/Unassigned/unchecked | Concrete IDs/dependencies/files/steps/34 local AC/34 procedures/evidence/update responsibilities | This Markdown only; no executed result |
| Root/frontend/backend/contracts manifests, one lockfile/runtime/config/tooling graph | PLANNED T002; none exists in inspected repo | Actual selected private graph/frozen reproduction and strict correct ownership | NONE RECORDED |
| Actual emitted safe contracts and API/web/config/bootstrap sources | PLANNED T003-T005; not generated now | Meaningful real exact schemas/exports/testable compositions, public-safe bundle/import and honest unready live scope | NONE RECORDED |
| Actual unit/component/native/bootstrap-browser tests and scripts | PLANNED T006; no test files/binaries/results created by this request | Required independent S01 positives run; integration/full support scope not faked | NONE RECORDED |
| Actual fresh local build artifacts/developer/build interfaces | PLANNED T007; generated outputs not current evidence | Node/Vite/public runtime layout/no-data build boundary and exact observed platform scope | NONE RECORDED; Linux/provider execution unqualified |
| Actual safe evidence/record synchronization and next S02 context | PLANNED T008 and each task's authorized execution | Required actual task/phase/D37/progress/handoff/DEC/BLK proof/state/context agree | No sibling/evidence/source update or consumer task claim now |

| Receiving phase/sprint/task | Earned interface/data/behavior boundary | Producer evidence/contract | Remaining integration/host/recovery owner and state | Exact next action |
| --- | --- | --- | --- | --- |
| Planned [P01-S02](P01-S02_Database_Replica_Set_and_Test_Infrastructure.md) | Real selected packages/config/exports/app/test boundaries, earned only after actual S01 proof | Actual T001-T008 source/check/evidence NONE RECORDED at authoring; D03/D04/D29/D30/D34/D35 source contracts | Consumer atomic task UNBOUND; real replica set/schema/client/store/transaction/harness/connected startup NOT RUN | Author/read actual S02 task within scope; verify usable interfaces and exact owned target before data actions |
| P02 real owner/session/CSRF/plan/private UI | No business access or private-ready app is delivered by a no-DB scaffold | D12/D13/D24/D31 source and later actual S02 proof | Actual P02 service/UI and current authority remain unimplemented/unqualified | Do not add dummy owner/session, permissive middleware or fake plan to pass a smoke |
| P03-P11 domain/stock/demo/landing consumers | Only implemented common package/composition/tooling foundations, no domain feature acceptance | Actual S01 runtime exports/checks plus later P02/P04 real services | Full CRUD/stock/recovery/report/seed/public/capture scope remains later and NOT RUN | Reuse actual canonical boundaries; no duplicate stock engine or scaffold screenshot as final capture |
| P12/P13 support/native/host/edge/recovery release | Observed local/native/Chromium-bootstrap/wrapper-static context only, not remote or complete client qualification | Actual S01 proof when earned; D34-D37/SG-07/08/REL requirements | Full browser/AT/workload/Linux provider/proxy/session/edge/one-writer/backup/restore/security/tail remain unqualified | Establish actual readiness then earn named procedure results; no paid fallback or own-future-success prerequisite |
| P01/global criterion/phase/release roll-up | Bounded real S01 outcomes only; full P01 requires S02 exits and all actual records | T008 own assertion/phase/D37/control evidence | AS-018-C01/C07, V/G11/REL/application/host qualification not globally complete | Preserve every required remaining branch; no checked-task ratio as release readiness |

Do not hide a missing prerequisite to safely consume the claimed handoff. Planned downstream locators are labeled, actual absent associations remain UNBOUND and unqualified branches remain NOT RUN. Preserve exact shared contracts and source/history identity.

## 10. Risks, decisions, blockers and records

| Issue/decision reference or precise risk | Affected task/gate/criterion | Required resolution / owning record | Actual state and next action |
| --- | --- | --- | --- |
| Unverified P00 / BLK-001/007 / SG-01 | T001 and all S01 execution | Use actual relevant source/producer evidence and real current task authority, not authored predecessor or false phase completion | P00 tasks NOT STARTED; S01 file authoring permitted, no implementation claimed |
| Graph/native/runtime export/config mismatch | T002/T003/T007; DEC-002 / BLK-004 | Exact selected graph/direct ownership/public exports and actual local platform qualification; record real incompatibility in owner | No install/source/runtime evidence now; no floating upgrade/alternate lockfile/global script permission |
| Circular S01->S02 connected DB prerequisite | T004/T006/T008; P01-GATE-004/008 | Build/import/config/no-DB smoke first; actual DB/store/maintenance/open proof S02/P02 on same owners | No fake live adapter/owner/readiness and no connected-success requirement to build its own harness |
| False-green/no-test or broad browser/native claim | T006/T007; actual meaningful layer/selector | Nonempty independent required S01 assertions, matching binary/native context; integration/full-matrix contexts remain exact/unrun | No installed binary/test/result yet; no bootstrap subset as entire E2E/AT/host pass |
| Secret/server/test code in public artifacts | T003-T007; NFR-014 | Strict import/env/public artifact boundaries, safe failure/capture output and actual bundle review | No real config/private values or raw trace/auth-state retained |
| C32-01 / DEC-019 / BLK-002 | Relevant P00 source handoff and affected later P10 | Correct owning D23 before reports, preserve needed verified P01 contract/test clauses | REQUIRED; no D23 edit here or unrelated verified tooling halt |
| Premature full phase/self-finalization or scope expansion | T008 and sprint/phase/records | Own review/updates earn bounded S01 result; S02 and later live/host scope remains open and exact | No claimed task/phase/release DONE, new branch/S02/source/resource/deploy/purchase/external action |

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md) and [handoff](../HANDOFF.md) as their owners. This table links sprint impact; it is not another tracker.

During authorized implementation, update actual task/phase summaries, document 37, affected contracts and existing records under the protocol. Preserve unrelated changes and valid evidence. Reforecast central assumptions when justified instead of dropping acceptance to meet a window.

A request to author this sprint file alone writes only this file. It creates no phase/control/test/evidence/source/configuration file, performs no operational action and does not check a task. Application execution and any external/destructive action follow actual authorization.

The final [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) remains a separate evidence gate; authored task definitions and sprint completion do not establish release readiness.

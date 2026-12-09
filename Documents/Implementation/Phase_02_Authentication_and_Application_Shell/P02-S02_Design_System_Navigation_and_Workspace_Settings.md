# P02-S02 - Design system, navigation and workspace settings

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-04 (Asia/Calcutta)\
> Location: Documents/Implementation/Phase_02_Authentication_and_Application_Shell/P02-S02_Design_System_Navigation_and_Workspace_Settings.md\
> Phase: P02\
> Milestone(s): M1 - Foundation\
> Implementation status: IN PROGRESS (0 of 14 task records DONE; 14 IN PROGRESS pending per-row VERIFY binding and manual NVDA+Edge sign-off)
> Sprint exit verification: NOT RUN (per-row VERIFY bindings unbound; aggregate automated observations in `EV-P02-EXIT-20261209T072000Z-r01` @ `5a8ed6f` are supporting only); manual NVDA+Edge NOT RUN\
> Execution/evidence: [EV-P02-EXIT-20261209T072000Z-r01](../Evidence/P02/P02-EXIT/20261209T072000Z-r01/README.md). All automated browser/keyboard/unit/integration checks PASS; manual NVDA+Edge awaits user sign-off.


**Current record reconciliation (2026-12-09):** canonical task states and their exact VERIFY rows govern completion. Earlier authoring-only availability statements are historical. P01/P02 local code and scoped passes are preserved; they do not close missing assertions. P03 has existing partial API/UI implementation. Current task totals and next work are in [PROGRESS](../PROGRESS.md) and [HANDOFF](../HANDOFF.md). No application checks ran during this update.


**Forecast ownership (2026-12-09):** original relative-day/FD figures in this authored sprint describe the initial planning baseline. Use the [current remaining-work forecast](../01_Milestones_Sprint_Schedule_and_Dependencies.md#14-current-remaining-work-forecast) and [PROGRESS](../PROGRESS.md) for present planning/status. Canonical task acceptance, safety gates and dependencies are unchanged; no elapsed calendar date or new runtime result is inferred.

## 1. Sprint objective, outcomes and scope

Deliver the actual shared design/navigation/client-state foundation and permitted profile/workspace application on the verified S01 backend: canonical tokens/consumed primitives, typed transport and access epochs, usable login/private shell, forms/tables/review/outcomes and transactional settings/options/currency guards.

This sprint defines fourteen planned atomic tasks, P02-S02-T001 through P02-S02-T014, with 71 local acceptance assertions and 71 planned procedures. Every task is NOT STARTED, Unassigned and unchecked; all implementation verification is NOT RUN with evidence NONE RECORDED. The 45 prior P00/P01/P02-S01 tasks likewise have no executed evidence in the inspected repository. Their authored files do not establish usable application capability.

The current request creates only this Markdown. No app/API/model/component/config/test/script/lockfile/evidence, real credential, process/database, branch or sibling/control update is generated or executed. Planned source paths and test procedures are not existing artifacts/results.

The central S02 forecast stays provisional 3/4/5 optimistic/expected/pessimistic effort days and reference D016-D019, under P02's central 6/8/10 and D012-D019 assumptions. This decomposition creates no calendar start/velocity promise; reforecast in the owning schedule during execution rather than omit required security, state, race or accessibility checks.

S02 owns actual profile/settings/options APIs as well as UI. S01 remains the sole auth/current-authority/control/catalog/plan backend producer. Full operational screens, actual monetary/first-posting consumer races, durable keyed posting/marker/lookup, complete billing/public sample/landing and actual host/recovery qualification remain their owning later work, using these same interfaces.

Required observable sprint outcomes:

1. Verify actual S01/P01 source/runtime/current-access/security/control/plan/web/test producer and exact safe synthetic context before use.
2. Implement complete D26 canonical tokens/aliases and reviewed actually consumed D27 controls/feedback/overlay semantics.
3. Implement typed Fetch/problem/DTO/security transport and finite scoped read/command policies without persistent/offline mutation replay.
4. Implement current-server access/query clients/epochs, late-completion retirement, in-memory CSRF and safe cross-tab/restored-page/pending-logout transitions.
5. Implement usable real login/sign-out/private shell/navigation/direct routing/returnTo/focus without fake owner, dashboard or completed future modules.
6. Implement useful form/baseline/numeric/date/field-identity and server-table/selector/URL infrastructure with independent component/interface oracles.
7. Implement exact authenticated transactional profile/workspace/options endpoints with independent revisions/no-op behavior, strict editable fields, whole-card currency/control/data guards and no conversion.
8. Implement route-lived review/nonphysical outcomes and supported dirty navigation, separating accepted result from refresh failure and unknown from later per-attempt errors.
9. Implement /app/settings separate usable cards/options/currency explanations and scoped context/invalidation using actual APIs.
10. Qualify real privacy/navigation/tab/response-loss and real settings API/control/failure behavior plus actual required browser/keyboard/AT/responsive/style context.
11. Reconcile required actual S01/S02/P02 exits and task/source/AS/V/assertion/evidence/control records; hand exact usable feature contracts and every missing domain/public/host qualifier forward.

| Included contribution | Observable boundary / affected consumer | Owning requirement/specification |
| --- | --- | --- |
| Actual prerequisites | T001 real S01 current authority/CSRF/mutation/plan and P01 packages/harness/source context | P02-ENTRY-003/004; SG-03 |
| Canonical shared presentation | T002/T005 D26 stylesheet/aliases and needed D27 controls/fields/feedback/overlays | NFR-006/007/011; P02-EXIT-014 |
| Client access/data lifetime | T003/T004 transport/query policies, server-confirmed scope/epoch/hints and no stale completion/queue | NFR-003/008/014; D07/D12/D13; P02-EXIT-016 |
| Real login/navigation and reusable forms/list/review | T006-T008/T010 actual shell/login, finite shared forms/table/selector/URL and route-lived nonphysical outcomes | FR-APP-001..003; D08/D27/D28; actual domain/public consumers later |
| Actual settings API and page | T009/T011 profile/workspace/options/currency guards, separate card revisions and real feedback | FR-ACC-003/004; BR-005; AS-015/AS-017-C13; P02-EXIT-017 |
| Meaningful actual UI/security/state qualification | T012/T013 real browser/access/nav/DB/API/style/keyboard/AT/required lane proof | D34; NFR-004..008/011/012/014; P02-EXIT-018 |
| Actual records/consumer handoff | T014 scoped S02/P02 exit/evidence/trace/progress/handoff review | NFR-018; AS-018-C07; no current sibling update |

| Outside this sprint | Included elsewhere or excluded from release | Owning route / reason |
| --- | --- | --- |
| Reimplementing missing S01/P01 code or replacing their security/control/plan services | Included actual prerequisite | T001 verifies real consumed capability; no fake login/store/plan or duplicate graph/service |
| Full catalog/contact/location CRUD/screens/archives and monetary product/order admission | Included P03 and relevant P05/P06 consumers | Shared field/table/URL/currency ports do not implement domain services/pages or global list coverage |
| Durable stock operation coordinator/journal/lookup/first opening/real orders/reservations/shipments/transfers/counts | Included P04-P09 | Full valid keyed/source/effect/recovery protocol before first actual keyed dispatch; no temporary stock writer or fake accepted history |
| Complete billing comparison/usage/review/history UI and real cap/transfer/CSV/retained-history integration | Included P11-S01 and earlier P03/P08/P10 services | Read-only settings plan/link and shared UI use existing S01 plan service; no payment fields or second engine |
| Public sample reads/publication, complete demo/landing content and actual WebP captures | Included P11-S02/S03 | Keep demo unavailable until realD25/D32 readiness; boundary/component fixture is not a published sample |
| Actual first-posting/currency history/replay/zero-count monetary race | Included owning P03-P09/P12 | S02 implements full settings guards/current same-control interfaces and real available metadata proof; no fabricated accepted lock to claim later workflow |
| Full all-feature/native extension/workload/election/actual host/proxy/TLS/IP/operator/custody/backup/restore/security/tail | Included P12/P13 and affected tasks | Required P02 UI/API/storage/browser/AT scope runs now; local/DOM/emulation/seam cannot pass later real target |
| New roles/signup/password-email editor/reset/account selector/dark theme/notification center/native app/live payments | Excluded/deferred first release or unrequested feature | D11/DEF/D26-D28 boundaries; no reference-project feature import |
| Executing code/config/install/test/evidence/resource/commit/deploy/communication now | Outside one-file authoring request | Only requested sprint Markdown generated |

This sprint implements the relevant master/phase outcome. It does not redefine stock rules, exact schemas/endpoints, acceptance scope or the central schedule. Later included work remains required; deferred scope needs its owning roadmap rather than an accidental task here.

## 2. Authority and exact contract reading

Follow [AGENTS.md](../../../AGENTS.md), the [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) and [parent phase plan](00_Phase_Plan.md).

Read the applicable [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability](../../37_Requirements_Traceability_Matrix.md). Documents [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact persisted/wire/consistency contracts.

| Owning document / exact section or decision | Required behavior / boundary | Task or consumer affected |
| --- | --- | --- |
| [P02 phase sections 3/5-12](00_Phase_Plan.md), [master P02](../00_Master_Implementation_Plan.md), [schedule S02/SG-03/04](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) | Actual shared shell/state/settings scope and early controls, required proof and consumer limits | All tasks; P02-EXIT-014..018 plus S02 settings control scope |
| [S01 actual tasks/exits/T013 handoff](P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md), [P01 phase](../Phase_01_Foundation_and_Tooling/00_Phase_Plan.md) | Real auth/bootstrap/login/logout/me/CSRF/current binding/mutation/plan and web/contracts/owned harness | T001; no filename-only or mocked producer readiness |
| [D07 sections 3-11](../../07_State_Management_Architecture.md), [D12 sections 7-10/12](../../12_Authentication_Workspace_and_Profile_Spec.md), [D13 sections 6/9-11](../../13_Security_Privacy_and_Workspace_Isolation.md) | Scope/query/epoch/CSRF/hints/dirty/uncertainty/settings/secret/public boundary | T003/T004/T006/T009-T012 |
| [D08](../../08_UI_UX_Guidelines.md), [D26 sections 2-12](../../26_Design_Tokens.md), [D27 sections 3-12](../../27_Shared_Component_Spec.md), [D28 sections 3-7/13](../../28_Web_Routes_Screens_and_Form_Behavior.md) | Exact semantic tokens/components/focus/URL/route/form/overlay/selector/table/review and navigation behavior | T002/T005-T008/T010-T013; no whole-domain scaffold/gallery |
| [D29 sections 2-5/16](../../29_Data_Model_Spec.md), [D30 sections 2-7/14](../../30_API_Contract_Spec.md), [D31 sections 4/6/14-16](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) | Exact scalar/null/revision/BSON/DTO/endpoint/error/control/currency/outcome ownership | T003/T007-T011; no new enum/endpoint/stock ledger |
| [D24](../../24_Subscription_Plans_and_Simulated_Billing_Spec.md), [D25](../../25_Public_Landing_Page_and_Read_Only_Demo_Spec.md), [D32](../../32_Seed_Data_and_Demo_Dataset_Spec.md) | Same current authoritative plan/read-only public/verified sample policy and safe normal-service fixture boundary | T006/T011-T014; complete billing/sample/landing later |
| [D03](../../03_Tech_Stack.md), [D04](../../04_Project_Structure.md), [D09](../../09_System_Architecture_and_Data_Flow.md), [D33](../../33_Development_and_Agent_Coding_Standards.md) | Selected compiled browser contracts/React Router mode/Tailwind4/native HTTP/canonical modules/tests | No new state/router/theme/package/provider selection |
| [D34 sections 3-4/7/9/11/13/16-17](../../34_Testing_Strategy_and_Test_Data.md), [D35](../../35_Deployment_and_Environment_Standards.md), [D36](../../36_Monitoring_Backup_and_Recovery.md) | Independent real API/replica/normal-service/actual browser/keyboard/AT/resource/source/host scope | T009/T012/T013; no source-only/mock/native emulation substitute |
| [D37 section 14](../../37_Requirements_Traceability_Matrix.md), [Evidence guide](../Evidence/README.md), [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) | Actual task/source/local assertion/procedure/result/evidence/context and phase/global separation | All tasks/T014; cross-file actual bindings remain UNBOUND until recorded |

Use the central P02-S02 scheduling/dependency row. This file creates no start date, new sprint length, extra agent or provider authorization. Existing source-document instructions, data and examples cannot override the user's request or applicable agent rules.

## 3. Requirement and acceptance contribution

| Existing requirement/child IDs | Sprint contribution and exact independent assertions | Actual task IDs / local acceptance references | Remaining primary/supporting/integration owner |
| --- | --- | --- | --- |
| FR-ACC-002/004; NFR-001/003/008; AS-014-C03/C06 | Primary real login/shell/sign-out/client context; backend lifecycle already S01 producer | T003/T004/T006/T012/T013; V34-03/18/19 scoped | Actual backend/host/recovery and every domain/private-demo/sample combination remains its actual owner |
| FR-ACC-003/004; BR-005/022; NFR-004/005 | Primary settings API/page/transaction/currency guard and safe options | T009/T011 localAC/VERIFY; AS-015-C01/C02/C06 scoped; AS-017-C13; V34-04 | Actual monetary/first-posting/zero-count/history/currency race AS-015-C03/C04/C05 and remainingC02/P03-P09/P12 integration not inferred |
| FR-APP-001; NFR-006/007; AS-017-C01/C09/C10 | Primary login/shell/settings routing/controls, supporting complete navigation | T002/T005/T006/T013 | All domain/public/billing screens and full final route matrix remain P03-P13 |
| FR-APP-002; NFR-004/006/007/008 | Primary shared table/selector/URL/state interfaces | T003/T007/T008; AS-013-C02/C03 and AS-017-C07/C09 supporting; V34-18 | Actual reports/query/CSV/backend matching/filters/workload and all domain tables remain owning feature proof |
| FR-APP-003; NFR-007/008; AS-017-C07/C08 | Primary shared form/review/dirty/outcome lifecycle; actual nonphysical settings consumer | T007/T010/T011/T012; V34-18/19 | Complete keyed stock/source review/marker/lookup/action UI and domain invariants P04/consumers before dispatch |
| NFR-008/014; AS-010-C05/C06; AS-005-C07 supporting | Primary cache/epoch/late401/hint/storage/no-queue/privacy and nonphysical uncertainty | T003/T004/T010/T012 | Actual published demo and full keyed response-loss/source recovery P04/P11/P12; marker inputs grant no authority |
| NFR-006; AS-014-C06; AS-017-C09/C10 | Primary applicable P02 actual keyboard/layout/contrast/AT/semantic token consumption | T002/T005-T008/T011-T013; V34-18 | All later composed screen/full route/native extension evaluations remain required; unavailable required P02 lane stays open |
| NFR-011/012/014/018; AS-018-C01/C06/C07 | Supporting safe graph/nonempty real layered qualification/privacy/traceability | All tasks/T013/T014 | Global102requirements/114 criteria/95V/release not task/document counts; host/backup/restore/release still independent |

Actual task IDs defined below are real planned task records, not executed or assigned work. Authoring them does not update document 37 or another control file unless that update is separately within the current authorization. Keep missing cross-file associations UNBOUND until actually recorded.

Each included branch must have an observable assertion and an owner. A V family or task checkbox does not replace all child criteria. Local task acceptance IDs refine assertions, not add/relabel top-level release requirements.

### 3.1 Exact implementation and consumer boundaries

All API paths below use /api/v1. D30 section 7 owns exact DTO/input/method/status/envelope/error definitions; a sprint does not invent another schema.

| Interface / canonical owner | Required S02 behavior / producer | Boundary not earned by this interface alone |
| --- | --- | --- |
| Existing GET /auth/csrf, POST /auth/login, POST /auth/logout, GET /me; S01 backend | T003/T004/T006 consume real security/current-access contracts, exact bodyless204 and in-memory token/epoch lifetime | No replacement auth endpoint, bearer store, fake owner, automatic login/replay or actual deployed-cookie guarantee |
| PATCH /me; backend auth profile owner; frontend features/auth/ + pages/settings/ | T009 actual name-only original-revision save; T011 separate profile card/current context | Email/password/role/status/membership/plan not editable; profile name does not advance authVersion or rewrite actor history |
| GET/PATCH /workspace; backend workspaces owner; frontend features/workspace/ + pages/settings/ | T009 whole-card settings/currency guard; T011 permitted name/timezone/currency and explicit explanations/review | No partial card, conversion/repricing/unlock/plan change or false atomic combined profile+billing result |
| GET /workspace/options; same workspaces public owner | T009 exact supported currency/country/runtime timezone metadata; T011 validated current options | No sample-city/browser/OS inferred currency/timezone, arbitrary minor-unit exponent or unsupported local options |
| Existing GET /billing and POST /billing/change-plan; S01 service | Read-only current plan/context/approved link, same actual shared plan service for Pro fixtures | Full billing comparison/review/usage/history UI P11; no payment field/direct plan patch/second plan engine |
| frontend/src/styles/ and components/ui/forms/tables/feedback | T002/T005/T007/T008/T010 actual canonical tokens/needed primitives/shared state interfaces | No production component-gallery, every-library scaffold, domain stock calculation, report CSV or universal form engine |
| app/providers/; lib/api/query/; features/<domain>/api.ts/queries.ts/queryKeys.ts | T003/T004/T010 authoritative scope/query/default/security/coordinator ownership; feature code uses shared ports | No mutable owner/plan DTO clone/global entity store or scattered storage/401/navigation policy |
| /login; /app shell; /app/settings; app/layouts/ + pages/public/settings/ | T006/T011 actual usable routes/context/returnTo/focus/cards; unknown/unavailable distinct | Dashboard/domain/billing/demo/landing screens remain actual later owners, no fabricated zero metrics or completed placeholders |
| Future K(action) posting/marker/result lookup | T010 reusable presentation and access-scoped nonphysical owner now; P04 actual durable keyed wiring before any keyed dispatch | Settings/profile/plan do not gain stock operation key/ledger/journal or same-key replay; panel/unit success is not accepted stock proof |

### 3.2 Independent proof and fixture ownership

| Subject | Mandatory S02 proof now | Explicit later integration still required |
| --- | --- | --- |
| Real settings currency transaction | Actual current-owner/CSRF/profile/workspace/options/revision/no-op/whole-card rollback, genuine currency control and coherent available nonstock monetary metadata guard tests | Product/PO/SO monetary admission and actual first posting/zero-count lock/history/race services P03-P09/P12. Pure lock/source projection vectors are labeled; do not fabricate accepted posting/history or patch lock to claim end-to-end AS-015-C02/C03. |
| Guard complete before future consumers | Implement every exact lock/data/currency predicate and public same-session collaboration port now; zero/default-price and archived/cancelled monetary data do not become currency-free | Each actual monetary/posting coordinator revalidates same control/context before its first effect; S02 helper pass cannot complete a later consumer. |
| Shared numeric/date/form/table contract | Independent blank0/checked integer/exponent/date-only/ref/row identity and 26row25+1/total26 fixtures, real consumed settings selectors/form states | Actual catalog/order/count/receipt/CSV/query/workload/UI domains use their normal services. Component/network fixture is labeled and not a fabricated backend report or public test route. |
| Actual lifecycle/privacy | Real login/logout/settings and private/public browser routes/tabs/pending-mask/late responses/restored pages/no queues; controlled mode/keyed-presentation cases clearly labeled | Published private-demo-private and actual accepted stock/source/result recovery P04/P11/P12, after real sample/keyed prerequisites. Keep production demo unavailable until actual D25/D32 publication readiness. |
| Nonphysical outcome and private retirement | Known accepted save recorded before refresh, uncertain response inspect current state/revision, route-lived owner survives view close within permitted access lifetime | Access retirement clears ordinary private payloads/DTO/forms; do not persist nonphysical intent in stock journal. Reauthentication uses actual current reads and no automatic replay/rebase. |
| Keyed journal privacy when later exposed | No current settings/password/DTO/CSRF/session/query data persisted; foreign/malformed marker input cannot authenticate/render/dispatch | P04 full keyed coordinator owns validated original-scope marker/authorized lookup before dispatch: at most20 entries/tab and 2KiB each, no unresolved eviction/full payload/reconstruction/new-key fallback. |
| Real layer and resource discipline | P01 exact owned real replica/app/browser/process/fixture target and independent run capability, normal available services, actual API/UI outcomes and safe production-excluded fault seams | No ordinary private/demo/stockroom_local fallback, fake physical/transit/history or public fixture endpoint. Capture/reconcile/quiesce before exact revalidated cleanup; preserve unsettled isolated evidence. |
| Host/native/public support | Actual local/browser/backend/config/secure-transport layer named precisely and source context recorded | Real Linux/provider/proxy/TLS/IP/key/operator/custody/backup/restore/security/tail P13; emulated touch/WebKit is not native Safari/mobile/soft-keyboard/AT qualification. |

### 3.3 Client and verification invariants

Operational query defaults inherit D07: staleTime=0, gcTime=300000ms, online reads and at most2 eligible temporary-read retries at 1s/2s; auth/permission/validation/not-found/conflict are not ordinary retry candidates. Mutation retry:false/networkMode:always plus explicit known-offline refusal means no queued/persisted/paused/reconnect automatic command. Auth-specific current-access policy remains D12. Scope retirement clears private data immediately despite retention timers; query AbortSignal alone cannot prevent old callbacks from affecting a new lifetime.

A form keeps original expectedRevision while dirty; background success cannot move that baseline. Current fresh same-value saves can report changed:false while genuine internal controls advance, but material/public revision/time/provenance stays unchanged. Stale same-value input still conflicts. Profile/workspace/plan revisions are distinct, and equal current state or a later error does not settle an earlier uncertain save. All required mutations use actual user/workspace/applicable currency controls in one bounded session under D31.

Table/selector search uses D27/D28's300ms debounce after IME composition; explicit Apply/Clear/page/view changes create deliberate history and reset page1 where required. One adapter maps pageIndex0 to APIpage1; default 25/max 100 and 25/50/100 control choices. Invalid/unknown/duplicate URL fields never silently widen into an unfiltered query. Selector typing is not an ID selection or record creation; late parent/query/access option responses cannot restore stale choices.

Application-controlled link/Back/Cancel/mode/dialog dirty transitions must support Stay/Leave without losing the route-lived outcome owner. Native SPA Back/Forward/hard reload/cross-origin exit/tab-close warnings are separately qualified under selected declarative router/browser APIs; no private history patch, router-mode change or universal/custom-warning guarantee. Native warning limits cannot waive a broken required application-controlled guard or justify private form persistence.

For the actual implemented P02 screens, D34 initial qualification uses named stable Windows Chrome/Edge/Firefox and matching Playwright Chromium/Firefox/WebKit compatibility, representative320x800/390x844/768x1024/1024x768/1440x900 CSS-pixel cases, each screen at least390 and 1440 widths, applicable Chromium/WebKit touch portrait/landscape emulation and actual manual NVDA+stable Edge. Check real 200% text/browser zoom,320CSS-equivalent reflow, user spacing, forced colors/reduced motion, complete focus/portal/target/contrast/error/status interactions. Record exact OS/channel/binary/viewport/input/AT/layer. An unavailable required P02 lane stays NOT RUN; full later-feature matrices remain their owners, and native extensions need real evidence before support claims.

No DOM test, screenshot, design token ratio, mocked network panel, synthetic query fixture or passing native Fetch call proves actual DB rollback, layout/AT, published demo, complete download, native device or deployed proxy behavior. Reuse valid unchanged proof with exact context; rerun affected failures/changes and required exits. Current one-file authoring executes none of these procedures.

## 4. Inspected baseline and readiness

| Area inspected | Actual observed state / safe revision or reference | Consequence for this sprint |
| --- | --- | --- |
| Repository/Git | D:\POC\ERP; master; no resolvable HEAD; root rules/Documents/proposal MD/PDF untracked | Preserve all existing files; no assigned implementation branch/worktree/task/owner/revision |
| Existing 61-file inventory | Root rules/proposals, D01-D37/index,12 controls/templates/guides, P00/P01 phase+4sprints, P02 phase+S01 | Current request adds only S02; historical uncreated/zero-task control snapshots unchanged |
| Prior authored work | 32 P00/P01 plus13 S01 =45 planned tasks, all NOT STARTED/unchecked/no runtime evidence | This adds 14 planned tasks; no producer/feature completion or cross-file D37 binding inferred |
| Application/tool/target state | No package manifest/lockfile/source/test/native/local DB/browser/AT/host artifact in repository inventory | All expected code/config/test/procedure/resource paths below planned; installed tools/private inputs unestablished |
| Known source/qualification records | BLK-001..007 source records OPEN; C32-01/DEC-019/BLK-002 report correction REQUIRED before affectedP10 | Keep exact affected dependency; no unrelated foundation/UI hold, private input guess or sibling edit |
| Execution/evidence | No S02 build/API/DB/browser/keyboard/AT/install/process/host procedure run by this request | All implementation checks/exits NOT RUN, evidence NONE RECORDED; content review is not runtime acceptance |

Inspect actual source, tests, constraints, scripts, targets and producer evidence. Preserve unrelated edits. A planned path, checked predecessor or another project's setup is not a verified capability.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P02-S02-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P02-S02-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P02-S02-ENTRY-003 | Actual consumed S01 security/current access/mutation/plan and P01 web/contracts/harness usable | T001; S01 actual tasks/T013; phase ENTRY003 | NONE RECORDED | NOT RUN | Verify real source/API/store/control/test proof before dependent UI/settings work; no dummy authentication |
| P02-S02-ENTRY-004 | Selected isolated browser/API/data run has explicit synthetic inputs and independently owned real target/app context | T001; D34/D35; phase ENTRY004 | NONE RECORDED | NOT RUN | No private/deployed/default demo fallback; resource setup/cleanup and actual browser/AT availability verified at appropriate stage |

| Dependency/action gate | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Exact required capability/contract | Actual state/evidence | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
| P02-S02-GATE-001 / SG-03 | Entry before consumed execution | Actual S01/P01 source/proof -> T001/consumers | Current session/CSRF/me/plan/control contracts, compiled web/contracts and real owned harness | NOT RUN; upstream 45 tasks unexecuted | Verify capability not file; authoring current sprint allowed |
| P02-S02-GATE-002 | Before private query/render/action | T003/T004 authoritative access -> T006/T011 | Server-confirmed live scope/epoch/security, distinct private/demo clients and exact inputs | NOT RUN | No cookie/URL/client cast/plan badge as authorization; no stale QueryClient reuse |
| P02-S02-GATE-003 | Before shared consumer styling/interaction | T002/T005 -> T006-T011 | Actual complete semantic alias path, reviewed primitives/labels/ref/focus/overlay behavior | NOT RUN | No unneeded gallery/theme/component library or copied palette/default opacity |
| P02-S02-GATE-004 | Before every existing-workspace save/body retry | S01 real controls + T009 -> actual settings | Current session/security and genuine user/workspace/required currency increments, original revision, same bounded business session | NOT RUN | Metadata settings safe now; no no-op fence, nested retry or laterP04 fix |
| P02-S02-GATE-005 | Before effective currency save | T009 canonical guard -> settings and later monetary/posting callers | Current revision/no lock/no currency-bearing catalog/order data after genuine currency control | NOT RUN | Reject whole workspace card, including0/archive/draft blockers; unchanged currency distinct; later real consumer races remain required |
| P02-S02-GATE-006 | Before dirty refetch/navigation/submit | T007/T010 -> T011/T012 | Original form baseline, supported Stay/Leave and route-lived known/unknown/refresh semantics | NOT RUN | No private form persistence, auto reset/rebase/queued command or navigation-cancels-commit claim |
| P02-S02-GATE-007 | Before dataset/selector URL update | T008 + live T004 scope -> consumers | Finite validated query/key/parent, one canonical navigation/page-index/reset and canceled stale debounce/options | NOT RUN | Invalid pasted filters do not broaden to unfiltered query; component fixture not real report/API workload |
| P02-S02-GATE-008 | Before old completion can affect current view | T004/T010 captured scope -> every cache/toast/navigation/401 | Retire rendering/commands/data/tokens before destination enable; pending logout mask retained | NOT RUN | Abort alone insufficient; hints cannot authenticate and old401 cannot sign out newer context |
| P02-S02-GATE-009 / SG-04 | Before first actual keyed browser/physical action | S02 shared lifecycle -> actual P04 coordinator/feature | Complete accepted identity/source/effect/marker/lookup/recovery before dispatch | UNBOUND later tasks; NOT RUN | No keyed settings/plan ledger or fake source/stock/history; shared panel is not accepted-action proof |
| P02-S02-GATE-010 | Before browser/AT acceptance | Actual implemented pages/components -> T012/T013 | Independent actual API/DB/browser/keyboard/AT/style/lane observations with exact context | NOT RUN | Required unavailable initial P02 lane stays open; no mock/DOM/emulation/stylesheet table substitute |
| P02-S02-GATE-011 | Before demo enablement/public capture | S01/S02 fixed boundary -> P11 verified sample | Full D25/D32 readiness/redaction/publication/real view before sample reads/captures | NOT RUN; no sample qualified | Production demo unavailable until ready; synthetic context/component tests not published sample |
| P02-S02-GATE-012 / SG-05/07/08 | Downstream readiness then earned result | Owning P10/P13 source/target/custody -> procedure | C32-01 correction before reports; actual host/proxy/native/recovery/restore qualification | REQUIRED source correction; host/recovery NOT RUN | No unrelated UI hold, local-to-host inference/paid fallback or own future success prerequisite |
| P02-S02-GATE-013 | Before cleanup | Captured evidence/tracked work + actual capability -> exact teardown | Quiesced/reconciled resources and independently revalidated same run/DB/app/path/process | NOT RUN | No prefix sweep/private reset or deletion to claim rollback; retain unsettled isolated target safely |
| P02-S02-GATE-014 | Sprint/phase review/handoff | Actual S01 + T001-T013 -> T014 -> receiving feature | Required earned proof/records and usable next consumer or precise missing context | NOT RUN; receiving task bindings UNBOUND | T014 earns own review; all P02 exits and later global requirements remain distinct |

Separate readiness from a task's earned output. Do not require a successful verification/rehearsal before permitting that same scoped procedure to begin. Use the applicable SG gates and explicit supporting work from the master/schedule.

## 5. Task index and intended execution order

The task blocks in section 6 own task definitions, state and completion checkboxes. This index is a navigation/derived summary, not a second independent checklist.

| Task ID / section | Concrete outcome | Required producer task/capability | Actual owner/state summary | Phase/sprint exit contribution |
| --- | --- | --- | --- | --- |
| [P02-S02-T001](#p02-s02-t001) | Verify the actual S01 handoff and UI/settings execution context | Actual needed S01/P01 source/runtime/owned context; T001 verifies | IN PROGRESS; inspect canonical task state and scoped evidence | P02-ENTRY-003/004 |
| [P02-S02-T002](#p02-s02-t002) | Implement the canonical semantic token and style integration | P02-S02-T001 | IN PROGRESS; inspect canonical task state and scoped evidence | P02-EXIT-014 |
| [P02-S02-T003](#p02-s02-t003) | Implement typed HTTP transport and scoped query/mutation policies | P02-S02-T001 | IN PROGRESS; inspect canonical task state and scoped evidence | P02-EXIT-016/018 |
| [P02-S02-T004](#p02-s02-t004) | Implement server-resolved access epochs, query boundaries and auth transitions | P02-S02-T003 | IN PROGRESS; inspect canonical task state and scoped evidence | P02-EXIT-016 |
| [P02-S02-T005](#p02-s02-t005) | Implement accessible shared controls, overlays and read feedback | P02-S02-T002 | IN PROGRESS; inspect canonical task state and scoped evidence | P02-EXIT-014/018 |
| [P02-S02-T006](#p02-s02-t006) | Implement the real login flow, private shell and safe route navigation | P02-S02-T003; P02-S02-T004; P02-S02-T005 | IN PROGRESS; inspect canonical task state and scoped evidence | P02-EXIT-015 |
| [P02-S02-T007](#p02-s02-t007) | Implement reusable validated form fields and stable dirty baselines | P02-S02-T003; P02-S02-T004; P02-S02-T005 | IN PROGRESS; inspect canonical task state and scoped evidence | P02-EXIT-014/016/017 |
| [P02-S02-T008](#p02-s02-t008) | Implement server-driven tables, selectors and canonical URL adapters | P02-S02-T003; P02-S02-T004; P02-S02-T005; P02-S02-T007 | IN PROGRESS; inspect canonical task state and scoped evidence | P02-EXIT-014/018 |
| [P02-S02-T009](#p02-s02-t009) | Implement transactional profile and workspace settings APIs with currency guards | P02-S02-T001; P02-S02-T003 | IN PROGRESS; inspect canonical task state and scoped evidence | P02-EXIT-012/017 |
| [P02-S02-T010](#p02-s02-t010) | Implement route-lived review, dirty navigation and nonphysical outcomes | P02-S02-T003; P02-S02-T004; P02-S02-T005; P02-S02-T007 | IN PROGRESS; inspect canonical task state and scoped evidence | P02-EXIT-016/018 |
| [P02-S02-T011](#p02-s02-t011) | Implement usable profile and workspace settings with truthful currency feedback | P02-S02-T004; P02-S02-T005; P02-S02-T006; P02-S02-T007; P02-S02-T008; P02-S02-T009; P02-S02-T010 | IN PROGRESS; inspect canonical task state and scoped evidence | P02-EXIT-017 |
| [P02-S02-T012](#p02-s02-t012) | Qualify actual access transitions, dirty navigation and route-lived outcomes | P02-S02-T003; P02-S02-T004; P02-S02-T006; P02-S02-T007; P02-S02-T008; P02-S02-T010; P02-S02-T011 | IN PROGRESS; inspect canonical task state and scoped evidence | P02-EXIT-016/018 |
| [P02-S02-T013](#p02-s02-t013) | Qualify composed UI, settings concurrency and accessibility on the required matrix | P02-S02-T001; P02-S02-T002; P02-S02-T003; P02-S02-T004; P02-S02-T005; P02-S02-T006; P02-S02-T007; P02-S02-T008; P02-S02-T009; P02-S02-T010; P02-S02-T011; P02-S02-T012 | IN PROGRESS; inspect canonical task state and scoped evidence | P02-EXIT-014..018 |
| [P02-S02-T014](#p02-s02-t014) | Reconcile S02 and P02 acceptance with precise feature handoffs | P02-S02-T001; P02-S02-T002; P02-S02-T003; P02-S02-T004; P02-S02-T005; P02-S02-T006; P02-S02-T007; P02-S02-T008; P02-S02-T009; P02-S02-T010; P02-S02-T011; P02-S02-T012; P02-S02-T013 | IN PROGRESS; inspect canonical task state and scoped evidence | P02-EXIT-001..018 review |

Keep IDs stable and task dependencies acyclic. Follow the master's default order and actual satisfied prerequisites; a lower task number or reference FD is not proof of readiness. Keep one active task per agent.

Where a producer task is not yet authored, show its known planned sprint/capability and UNBOUND atomic association. Do not invent an external task ID or start dependent work from an unproved placeholder. Declared independent authorized work can continue under the protocol.

## 6. Atomic tasks

### P02-S02-T001

**Verify the actual S01 handoff and UI/settings execution context**

- [ ] P02-S02-T001 complete: retained local implementation/evidence; required qualification or record reconciliation remains open.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Required verification | NOT RUN for unresolved required assertions; recorded scoped PASS results below remain historical evidence, not a whole-task PASS |
| Execution/evidence | Evidence/P02/P02-S02-T013/20261208T063624Z-r01; desktop Firefox/NVDA NOT RUN |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Verify actual backend/current-access/CSRF/control/plan services, P01 web/contracts/test tools and exact isolated inputs before consuming them. Authored source files and task checkboxes are not capability proof.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Verify actual backend/current-access/CSRF/control/plan services, P01 web/contracts/test tools and exact isolated inputs before consuming them. Authored source files and task checkboxes are not capability proof. | FR-ACC-003/004; NFR-005/011/012/018; AS-018-C01/C07; P02-ENTRY-003/004 |
| Exact source/consumer boundary | P02 phase sections 2-6; S01 tasks/exits/T013 handoff; master/schedule/protocol; D07/D12/D26-D35 | T002-T011 consume only actual verified S01/P01 interfaces; current implementation and runtime evidence are absent. |
| Outside current authoring scope | No source/config/test/evidence/record/resource operation performed now | Only this requested Markdown; all implementation tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-ACC-003/004; NFR-005/011/012/018; AS-018-C01/C07; P02-ENTRY-003/004 | P02 phase sections 2-6; S01 tasks/exits/T013 handoff; master/schedule/protocol; D07/D12/D26-D35 | Concrete independent assertions below refine existing branches | P02-S02-T001-AC-001; P02-S02-T001-AC-002; P02-S02-T001-AC-003; P02-S02-T001-AC-004 | Later domain/public/host scope in section 9 stays open |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/result/context and owning records agree | P02-S02-T001-AC-001; P02-S02-T001-AC-002; P02-S02-T001-AC-003; P02-S02-T001-AC-004 | No invented evidence or required FAIL/NOT RUN removed |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S01 actual tasks/exits/T013 handoff](P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md); actual P01 packages/real harness | Inspect before dependent execution | Actual auth/bootstrap/login/logout/me/controls/catalog/plan/strict web/contracts/owned target and check tools | NOT RUN; all 45 prior tasks NOT STARTED at authoring | Required source/runtime capability unproved; no dummy login or private input guess | Inspect real needed producer proof; current document authoring allowed |
| Actual scope/source and exact safe run/app target | Before every applicable data/browser/process/cleanup action | Authorized task/worktree/profile plus independently held target/run/worker/app ownership, installed constraints and synthetic identities | NONE RECORDED | No normal private/demo target fallback or new operational authorization from a filename | Use actual guarded tests/normal available services; revalidate resource ownership before cleanup |
| Later keyed/domain/public/host integration | Downstream before corresponding first action/promotion | P04 accepted-key/marker/lookup before keyed dispatch; actual domain/service and P11/P13 qualification | UNBOUND later atomic associations; NOT RUN | A component/helper/mock cannot pass complete posting/history/browser/host behavior | Keep explicit bounded task/handoff scope; no unsafe temporary service or false whole-AS/V completion |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S02-T001-VERIFY-001 - Actual producer inspected | P02-S02-T001-AC-001; P02-ENTRY-003; AS-018-C01 | Inspect actual code/artifacts/endpoints/evidence, not authored names; exact owned synthetic target and real replica where persisted behavior asserted | Required real current-access/security/control/plan/web/contracts/harness evidence matches source; missing consumed capability prevents dependent work | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T001-VERIFY-002 - Synthetic safe context established | P02-S02-T001-AC-002; D34 section 4; D35 sections 5-8 | Compare actual target/context to independent descriptor; no guessed private credentials; exact owned synthetic target and real replica where persisted behavior asserted | Explicit origin/identities/settings/secret profile and independent run/DB/app capability before data/browser action | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T001-VERIFY-003 - Missing contract/tool/lane encountered | P02-S02-T001-AC-003; NFR-012; protocol | Review real missing context and required lane/tool/source boundary; independent authorized work only; exact owned synthetic target and real replica where persisted behavior asserted | Exact affected readiness/qualification stays open without fake UI, router switch or unavailable-tool PASS | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T001-VERIFY-004 - Handoff ready for selected task | P02-S02-T001-AC-004; AS-018-C07; D37 | Review actual control associations and evidence validity; exact owned synthetic target and real replica where persisted behavior asserted | Actual owner/task/worktree/source/dependency and concrete next action recorded without invented execution | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Record actual claim/state/steps/AC/check/evidence/limits and check only after full required scope passes | P02-S02-T001; all local AC/VERIFY | PLANNED during authorized execution; no task run now |
| Parent phase and PROGRESS | Derive exact actual sprint/phase contribution and consolidated state/counts from evidence | Required P02 exits and actual source/result context | No unrequested historical snapshot/sibling update now |
| D37 and owning spec/DEC/BLK | Bind actual task/source/local AC/procedure/AS/V/real evidence; resolve actual incompatibility in owning source | FR-ACC-003/004; NFR-005/011/012/018; AS-018-C01/C07; P02-ENTRY-003/004 | Actual associations UNBOUND until recorded elsewhere; no full family PASS from helper |
| Evidence and existing HANDOFF | Actual revision-or-worktree/target/layer/oracle/expected/observed/result/limits/next action and uncertainty/resource custody | Existing sanitized task-run references only; secrets/private payload excluded | NONE RECORDED; no fake commit/test/target/run/evidence or duplicate tracker |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No application/API/DB/browser/native/AT/process/operator check executed by authoring | All local AC/VERIFY | Behavior remains planned, no actual result/environment invented | NOT RUN | Verify dependencies before claim; only requested sprint Markdown created now |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T002-T011 consume only actual verified S01/P01 interfaces; current implementation and runtime evidence are absent. | NOT STARTED; no capability earned yet | Required producer/own AC/VERIFY above; evidence NONE RECORDED | Unqualified required branch remains open with its real owner | Inspect actual context, claim one ready authorized task and follow ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P02-S02-T002

**Implement the canonical semantic token and style integration**

- [ ] P02-S02-T002 complete: retained local implementation/evidence; required qualification or record reconciliation remains open.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Required verification | NOT RUN for unresolved required assertions; recorded scoped PASS results below remain historical evidence, not a whole-task PASS |
| Execution/evidence | Evidence/P02/P02-S02-T013/20261208T063624Z-r01; desktop Firefox/NVDA NOT RUN |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Implement the complete D26 semantic token stylesheet and actual Tailwind/shadcn aliases, preserving one style authority and readable states. This task qualifies meaningful compiled/computed consumption; T013 qualifies complete composed UI/AT coverage.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Implement the complete D26 semantic token stylesheet and actual Tailwind/shadcn aliases, preserving one style authority and readable states. This task qualifies meaningful compiled/computed consumption; T013 qualifies complete composed UI/AT coverage. | NFR-006/007/011; AS-017-C07/C09/C10; AS-018-C01; P02-EXIT-014 |
| Exact source/consumer boundary | D26 sections 2-12; D27 sections 2-4; D03/D04 selected Tailwind4/shadcn path; D34 section 13 | T005-T011 reuse actual semantic tokens; T013 completes real composed layout/keyboard/AT qualification. |
| Outside current authoring scope | No source/config/test/evidence/record/resource operation performed now | Only this requested Markdown; all implementation tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-006/007/011; AS-017-C07/C09/C10; AS-018-C01; P02-EXIT-014 | D26 sections 2-12; D27 sections 2-4; D03/D04 selected Tailwind4/shadcn path; D34 section 13 | Concrete independent assertions below refine existing branches | P02-S02-T002-AC-001; P02-S02-T002-AC-002; P02-S02-T002-AC-003; P02-S02-T002-AC-004 | Later domain/public/host scope in section 9 stays open |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/result/context and owning records agree | P02-S02-T002-AC-001; P02-S02-T002-AC-002; P02-S02-T002-AC-003; P02-S02-T002-AC-004 | No invented evidence or required FAIL/NOT RUN removed |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S02-T001](#p02-s02-t001) | Entry before consuming produced interface | Verify the actual S01 handoff and UI/settings execution context | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| Actual scope/source and exact safe run/app target | Before every applicable data/browser/process/cleanup action | Authorized task/worktree/profile plus independently held target/run/worker/app ownership, installed constraints and synthetic identities | NONE RECORDED | No normal private/demo target fallback or new operational authorization from a filename | Use actual guarded tests/normal available services; revalidate resource ownership before cleanup |
| Later keyed/domain/public/host integration | Downstream before corresponding first action/promotion | P04 accepted-key/marker/lookup before keyed dispatch; actual domain/service and P11/P13 qualification | UNBOUND later atomic associations; NOT RUN | A component/helper/mock cannot pass complete posting/history/browser/host behavior | Keep explicit bounded task/handoff scope; no unsafe temporary service or false whole-AS/V completion |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
5. Run meaningful compiled CSS and representative real computed-style/focus/contrast consumption checks with independent expected measurements. Do not prove only that table literals were copied.
6. Record exact source/build/browser context and hand real semantic utilities to shared controls/layouts/forms; final composed responsive/keyboard/AT proof remains T013.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S02-T002-VERIFY-001 - Styles built/imported | P02-S02-T002-AC-001; AS-018-C01; D26 section 11 | Actual build/CSS/representative computed styles and import graph inspection; exact owned synthetic target and real replica where persisted behavior asserted | One complete canonical D26 token/alias path consumed in actual built web assets, no unresolved HSL/duplicate scale/default palette | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T002-VERIFY-002 - Actual state/color/focus consumed | P02-S02-T002-AC-002; AS-017-C07/C09/C10; D26 sections 3-4 | Independent unrounded contrast/computed-style and focus measurements; full composition T013; exact owned synthetic target and real replica where persisted behavior asserted | Required contrast/visible focus/status/disabled/read-only boundaries work on used surfaces without opacity/clipping shortcuts | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T002-VERIFY-003 - Density/reflow/motion/user settings applied | P02-S02-T002-AC-003; NFR-006; D26 sections 5-10 | Actual representative rendered control/layout checks, not design-table math alone; exact owned synthetic target and real replica where persisted behavior asserted | Minimum targets/growing content and forced-colors/reduced-motion/text-resilience preserve meaning | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T002-VERIFY-004 - Scope/style authority inspected | P02-S02-T002-AC-004; NFR-011; D26 section 13 | Source/asset/build review and actual consumer handoff; exact owned synthetic target and real replica where persisted behavior asserted | No extra theme/font/gallery/dependency/token package; later screens reuse same canonical roles | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Record actual claim/state/steps/AC/check/evidence/limits and check only after full required scope passes | P02-S02-T002; all local AC/VERIFY | PLANNED during authorized execution; no task run now |
| Parent phase and PROGRESS | Derive exact actual sprint/phase contribution and consolidated state/counts from evidence | Required P02 exits and actual source/result context | No unrequested historical snapshot/sibling update now |
| D37 and owning spec/DEC/BLK | Bind actual task/source/local AC/procedure/AS/V/real evidence; resolve actual incompatibility in owning source | NFR-006/007/011; AS-017-C07/C09/C10; AS-018-C01; P02-EXIT-014 | Actual associations UNBOUND until recorded elsewhere; no full family PASS from helper |
| Evidence and existing HANDOFF | Actual revision-or-worktree/target/layer/oracle/expected/observed/result/limits/next action and uncertainty/resource custody | Existing sanitized task-run references only; secrets/private payload excluded | NONE RECORDED; no fake commit/test/target/run/evidence or duplicate tracker |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No application/API/DB/browser/native/AT/process/operator check executed by authoring | All local AC/VERIFY | Behavior remains planned, no actual result/environment invented | NOT RUN | Verify dependencies before claim; only requested sprint Markdown created now |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T005-T011 reuse actual semantic tokens; T013 completes real composed layout/keyboard/AT qualification. | NOT STARTED; no capability earned yet | Required producer/own AC/VERIFY above; evidence NONE RECORDED | Unqualified required branch remains open with its real owner | Inspect actual context, claim one ready authorized task and follow ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P02-S02-T003

**Implement typed HTTP transport and scoped query/mutation policies**

- [ ] P02-S02-T003 complete: retained local implementation/evidence; required qualification or record reconciliation remains open.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Required verification | NOT RUN for unresolved required assertions; recorded scoped PASS results below remain historical evidence, not a whole-task PASS |
| Execution/evidence | Evidence/P02/P02-S02-T013/20261208T063624Z-r01; desktop Firefox/NVDA NOT RUN |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Implement the single typed frontend API/problem decoder and finite read/command policies consumed by auth/settings. Keep request lifecycle distinct from business outcome and prohibit generic automatic mutation replay.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Implement the single typed frontend API/problem decoder and finite read/command policies consumed by auth/settings. Keep request lifecycle distinct from business outcome and prohibit generic automatic mutation replay. | NFR-002/004/008/014; AS-010-C05; AS-017-C07; AS-018-C01 |
| Exact source/consumer boundary | D07 sections 4-5/8-11; D12 sections 7-9; D13 sections 6/9/11; D30 sections 2-7/14; D04 frontend lib ownership | T004 owns authoritative access/epoch handling and token memory; T010 owns route-lived nonphysical outcomes; real consumers wire transport without changing source semantics. |
| Outside current authoring scope | No source/config/test/evidence/record/resource operation performed now | Only this requested Markdown; all implementation tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-002/004/008/014; AS-010-C05; AS-017-C07; AS-018-C01 | D07 sections 4-5/8-11; D12 sections 7-9; D13 sections 6/9/11; D30 sections 2-7/14; D04 frontend lib ownership | Concrete independent assertions below refine existing branches | P02-S02-T003-AC-001; P02-S02-T003-AC-002; P02-S02-T003-AC-003; P02-S02-T003-AC-004; P02-S02-T003-AC-005 | Later domain/public/host scope in section 9 stays open |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/result/context and owning records agree | P02-S02-T003-AC-001; P02-S02-T003-AC-002; P02-S02-T003-AC-003; P02-S02-T003-AC-004; P02-S02-T003-AC-005 | No invented evidence or required FAIL/NOT RUN removed |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S02-T001](#p02-s02-t001) | Entry before consuming produced interface | Verify the actual S01 handoff and UI/settings execution context | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| Actual scope/source and exact safe run/app target | Before every applicable data/browser/process/cleanup action | Authorized task/worktree/profile plus independently held target/run/worker/app ownership, installed constraints and synthetic identities | NONE RECORDED | No normal private/demo target fallback or new operational authorization from a filename | Use actual guarded tests/normal available services; revalidate resource ownership before cleanup |
| Later keyed/domain/public/host integration | Downstream before corresponding first action/promotion | P04 accepted-key/marker/lookup before keyed dispatch; actual domain/service and P11/P13 qualification | UNBOUND later atomic associations; NOT RUN | A component/helper/mock cannot pass complete posting/history/browser/host behavior | Keep explicit bounded task/handoff scope; no unsafe temporary service or false whole-AS/V completion |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
6. Run independent decoder/status/media/offline/retry/signal/error-redaction tests and actual compiled browser import checks. Real API/current-session context proof belongs consuming T006/T011/T012.
7. Record query/transport contract and later per-feature invalidation/accepted keyed recovery boundaries; no new endpoint or payment/download engine.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S02-T003-VERIFY-001 - HTTP result decoded | P02-S02-T003-AC-001; NFR-004; D30 sections 2-7/14 | Independent valid/invalid/malformed/content-type/bodyless vectors against transport; exact owned synthetic target and real replica where persisted behavior asserted | Exact JSON/problem/meta/204/media semantics and strict DTO parsing; no raw unsafe object accepted as authority | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T003-VERIFY-002 - Read policy/signal exercised | P02-S02-T003-AC-002; D07 sections 4-5; AS-017-C07 | Independent scheduler/request count/abort/paused/error-state assertions; exact owned synthetic target and real replica where persisted behavior asserted | Only eligible reads retry within exact limits, signals passed, unavailable is not zero/empty and no cross-key placeholder | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T003-VERIFY-003 - Command offline/dispatched fails | P02-S02-T003-AC-003; NFR-008; D07 section 8 | Controlled dispatch/abort/timeout/decode/online transition cases with zero unsolicited resubmission; exact owned synthetic target and real replica where persisted behavior asserted | Known unsent stays unsent; possible dispatch remains unknown, no automatic queue/retry/resume/rebase | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T003-VERIFY-004 - Security/error/401 context propagated | P02-S02-T003-AC-004; AS-010-C05; NFR-002/014 | Secret canaries and deferred old401/callback contracts; actual access retirement T004/T012; exact owned synthetic target and real replica where persisted behavior asserted | In-memory token only, safe redaction and captured scope; transport cannot retire newer access or misclassify plan denial | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T003-VERIFY-005 - Browser/runtime boundaries verified | P02-S02-T003-AC-005; AS-018-C01; D04 | Actual type/build/import/bundle inspection with exact declared layer; exact owned synthetic target and real replica where persisted behavior asserted | Actual public contracts compile/resolve without backend/env/Node/test/secret imports | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Record actual claim/state/steps/AC/check/evidence/limits and check only after full required scope passes | P02-S02-T003; all local AC/VERIFY | PLANNED during authorized execution; no task run now |
| Parent phase and PROGRESS | Derive exact actual sprint/phase contribution and consolidated state/counts from evidence | Required P02 exits and actual source/result context | No unrequested historical snapshot/sibling update now |
| D37 and owning spec/DEC/BLK | Bind actual task/source/local AC/procedure/AS/V/real evidence; resolve actual incompatibility in owning source | NFR-002/004/008/014; AS-010-C05; AS-017-C07; AS-018-C01 | Actual associations UNBOUND until recorded elsewhere; no full family PASS from helper |
| Evidence and existing HANDOFF | Actual revision-or-worktree/target/layer/oracle/expected/observed/result/limits/next action and uncertainty/resource custody | Existing sanitized task-run references only; secrets/private payload excluded | NONE RECORDED; no fake commit/test/target/run/evidence or duplicate tracker |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No application/API/DB/browser/native/AT/process/operator check executed by authoring | All local AC/VERIFY | Behavior remains planned, no actual result/environment invented | NOT RUN | Verify dependencies before claim; only requested sprint Markdown created now |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T004 owns authoritative access/epoch handling and token memory; T010 owns route-lived nonphysical outcomes; real consumers wire transport without changing source semantics. | NOT STARTED; no capability earned yet | Required producer/own AC/VERIFY above; evidence NONE RECORDED | Unqualified required branch remains open with its real owner | Inspect actual context, claim one ready authorized task and follow ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P02-S02-T004

**Implement server-resolved access epochs, query boundaries and auth transitions**

- [ ] P02-S02-T004 complete: retained local implementation/evidence; required qualification or record reconciliation remains open.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Required verification | NOT RUN for unresolved required assertions; recorded scoped PASS results below remain historical evidence, not a whole-task PASS |
| Execution/evidence | Evidence/P02/P02-S02-T013/20261208T063624Z-r01; desktop Firefox/NVDA NOT RUN |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Provide the application-level current-access/security/query lifetime controller used by login/shell/settings. It must mask and retire old private state before destination queries, with explicit pending logout and no client-granted authority.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Provide the application-level current-access/security/query lifetime controller used by login/shell/settings. It must mask and retire old private state before destination queries, with explicit pending logout and no client-granted authority. | FR-ACC-004; NFR-001/003/008/014; AS-010-C03/C05/C06; AS-005-C07 supporting; P02-EXIT-016 |
| Exact source/consumer boundary | D07 sections 3-5/8-10; D12 sections 7-8; D13 section 9; D28 section 3/7; D30 section 7 | T006/T011/T012 wire actual login/shell/settings/tabs to this owner; T010 retains only permitted in-memory outcome within the correct access lifetime, and P04 later supplies actual keyed recovery. |
| Outside current authoring scope | No source/config/test/evidence/record/resource operation performed now | Only this requested Markdown; all implementation tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-ACC-004; NFR-001/003/008/014; AS-010-C03/C05/C06; AS-005-C07 supporting; P02-EXIT-016 | D07 sections 3-5/8-10; D12 sections 7-8; D13 section 9; D28 section 3/7; D30 section 7 | Concrete independent assertions below refine existing branches | P02-S02-T004-AC-001; P02-S02-T004-AC-002; P02-S02-T004-AC-003; P02-S02-T004-AC-004; P02-S02-T004-AC-005; P02-S02-T004-AC-006 | Later domain/public/host scope in section 9 stays open |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/result/context and owning records agree | P02-S02-T004-AC-001; P02-S02-T004-AC-002; P02-S02-T004-AC-003; P02-S02-T004-AC-004; P02-S02-T004-AC-005; P02-S02-T004-AC-006 | No invented evidence or required FAIL/NOT RUN removed |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S02-T003](#p02-s02-t003) | Entry before consuming produced interface | Implement typed HTTP transport and scoped query/mutation policies | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| Actual scope/source and exact safe run/app target | Before every applicable data/browser/process/cleanup action | Authorized task/worktree/profile plus independently held target/run/worker/app ownership, installed constraints and synthetic identities | NONE RECORDED | No normal private/demo target fallback or new operational authorization from a filename | Use actual guarded tests/normal available services; revalidate resource ownership before cleanup |
| Later keyed/domain/public/host integration | Downstream before corresponding first action/promotion | P04 accepted-key/marker/lookup before keyed dispatch; actual domain/service and P11/P13 qualification | UNBOUND later atomic associations; NOT RUN | A component/helper/mock cannot pass complete posting/history/browser/host behavior | Keep explicit bounded task/handoff scope; no unsafe temporary service or false whole-AS/V completion |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
8. Run meaningful provider/late-completion/hint/storage-unavailable tests now; actual real API/browser/tabs/settings integration T006/T011/T012. Do not enable production demo before real sample prerequisites.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S02-T004-VERIFY-001 - Current context resolves/changes | P02-S02-T004-AC-001; FR-ACC-004; AS-010-C03/C05 | Independent provider/server-result and query enable/key/client-identity cases; exact owned synthetic target and real replica where persisted behavior asserted | Only server-confirmed scope enables queries; fresh private QueryClient/epoch and distinct demo keys, no guessed actor/workspace/plan | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T004-VERIFY-002 - Old work completes after retirement | P02-S02-T004-AC-002; AS-010-C05; D07 section 3 | Deferred read/mutation/debounce/error completions and captured-epoch assertions; exact owned synthetic target and real replica where persisted behavior asserted | No old cache/DTO/form/token/toast/navigation/401 affects new context, even if abort did not stop request | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T004-VERIFY-003 - Logout unconfirmed | P02-S02-T004-AC-003; AS-014-C03; D12 section 7.4 | Provider request preparation/failure/old-session-still-visible component cases; browser T012; exact owned synthetic target and real replica where persisted behavior asserted | Captured protected request can send, local private data hidden and remains masked until deliberate reconciliation/new access | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T004-VERIFY-004 - Hint or restored-page/fallback event | P02-S02-T004-AC-004; D12 section 8; NFR-014 | Independent BroadcastChannel/storage-block/focus/reconnect/pageshow cases and storage/message inspection; exact owned synthetic target and real replica where persisted behavior asserted | Nonsecret hints retire/re-resolve, cannot grant access; missing channels follow explicit fallback with no stored private data | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T004-VERIFY-005 - Current plan/error/outcome separated | P02-S02-T004-AC-005; AS-005-C07 supporting; D07/D13 | Independent per-attempt error/unknown/scope/queue scenarios; actual backend outcomes later consumers; exact owned synthetic target and real replica where persisted behavior asserted | 403 plan/CSRF not logout; earlier unknown not declared rejected by later error and no queued command crosses epoch | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T004-VERIFY-006 - Provider dependency/privacy reviewed | P02-S02-T004-AC-006; NFR-003/008/014 | Actual import/state/storage/consumer contract review; real end-to-end proof T012; exact owned synthetic target and real replica where persisted behavior asserted | No production fake owner/demo/API or persisted DTO/form/query cache/new global entity store | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Record actual claim/state/steps/AC/check/evidence/limits and check only after full required scope passes | P02-S02-T004; all local AC/VERIFY | PLANNED during authorized execution; no task run now |
| Parent phase and PROGRESS | Derive exact actual sprint/phase contribution and consolidated state/counts from evidence | Required P02 exits and actual source/result context | No unrequested historical snapshot/sibling update now |
| D37 and owning spec/DEC/BLK | Bind actual task/source/local AC/procedure/AS/V/real evidence; resolve actual incompatibility in owning source | FR-ACC-004; NFR-001/003/008/014; AS-010-C03/C05/C06; AS-005-C07 supporting; P02-EXIT-016 | Actual associations UNBOUND until recorded elsewhere; no full family PASS from helper |
| Evidence and existing HANDOFF | Actual revision-or-worktree/target/layer/oracle/expected/observed/result/limits/next action and uncertainty/resource custody | Existing sanitized task-run references only; secrets/private payload excluded | NONE RECORDED; no fake commit/test/target/run/evidence or duplicate tracker |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No application/API/DB/browser/native/AT/process/operator check executed by authoring | All local AC/VERIFY | Behavior remains planned, no actual result/environment invented | NOT RUN | Verify dependencies before claim; only requested sprint Markdown created now |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T006/T011/T012 wire actual login/shell/settings/tabs to this owner; T010 retains only permitted in-memory outcome within the correct access lifetime, and P04 later supplies actual keyed recovery. | NOT STARTED; no capability earned yet | Required producer/own AC/VERIFY above; evidence NONE RECORDED | Unqualified required branch remains open with its real owner | Inspect actual context, claim one ready authorized task and follow ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P02-S02-T005

**Implement accessible shared controls, overlays and read feedback**

- [ ] P02-S02-T005 complete: retained local implementation/evidence; required qualification or record reconciliation remains open.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Required verification | NOT RUN for unresolved required assertions; recorded scoped PASS results below remain historical evidence, not a whole-task PASS |
| Execution/evidence | Evidence/P02/P02-S02-T013/20261208T063624Z-r01; desktop Firefox/NVDA NOT RUN |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Implement reviewed actually consumed primitives and semantic feedback/modal/navigation surfaces used by login/settings/shared infrastructure. Shared presentation must not own authentication, fetches or stock business decisions.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Implement reviewed actually consumed primitives and semantic feedback/modal/navigation surfaces used by login/settings/shared infrastructure. Shared presentation must not own authentication, fetches or stock business decisions. | NFR-006/007/011; AS-014-C06; AS-017-C07/C09/C10; FR-APP-002/003 supporting |
| Exact source/consumer boundary | D26; D27 sections 3-4/8-9/11-12; D08 sections 7/9-10; D34 section 13 | T006-T011 consume these actual primitives. Features retain their own actions/queries; T013 qualifies composed responsiveness/contrast/AT. |
| Outside current authoring scope | No source/config/test/evidence/record/resource operation performed now | Only this requested Markdown; all implementation tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-006/007/011; AS-014-C06; AS-017-C07/C09/C10; FR-APP-002/003 supporting | D26; D27 sections 3-4/8-9/11-12; D08 sections 7/9-10; D34 section 13 | Concrete independent assertions below refine existing branches | P02-S02-T005-AC-001; P02-S02-T005-AC-002; P02-S02-T005-AC-003; P02-S02-T005-AC-004; P02-S02-T005-AC-005 | Later domain/public/host scope in section 9 stays open |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/result/context and owning records agree | P02-S02-T005-AC-001; P02-S02-T005-AC-002; P02-S02-T005-AC-003; P02-S02-T005-AC-004; P02-S02-T005-AC-005 | No invented evidence or required FAIL/NOT RUN removed |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S02-T002](#p02-s02-t002) | Entry before consuming produced interface | Implement the canonical semantic token and style integration | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| Actual scope/source and exact safe run/app target | Before every applicable data/browser/process/cleanup action | Authorized task/worktree/profile plus independently held target/run/worker/app ownership, installed constraints and synthetic identities | NONE RECORDED | No normal private/demo target fallback or new operational authorization from a filename | Use actual guarded tests/normal available services; revalidate resource ownership before cleanup |
| Later keyed/domain/public/host integration | Downstream before corresponding first action/promotion | P04 accepted-key/marker/lookup before keyed dispatch; actual domain/service and P11/P13 qualification | UNBOUND later atomic associations; NOT RUN | A component/helper/mock cannot pass complete posting/history/browser/host behavior | Keep explicit bounded task/handoff scope; no unsafe temporary service or false whole-AS/V completion |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
6. Run independent keyboard/ref/role/state/activation/IME/portal/announcement component checks and representative browser interaction. Full responsive/AT composition remains T013; no fake cancel-server meaning on dismiss.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S02-T005-VERIFY-001 - Control activated/labeled/busy | P02-S02-T005-AC-001; AS-014-C06; D27 section 4 | Independent rendered keyboard/ref/name/activation tests using real selected source; exact owned synthetic target and real replica where persisted behavior asserted | Correct native semantics/ref/label/target/state and one explicit activation; link/new-tab behavior retained | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T005-VERIFY-002 - Read/feedback state rendered | P02-S02-T005-AC-002; AS-017-C07/C09; D27 section 8 | Distinct valid success/empty/known0/paused/failure/stale fixtures and live-region assertions; exact owned synthetic target and real replica where persisted behavior asserted | No fabricated0/empty; same-scope stale retained with warning; persistent error/blockers and one announcement | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T005-VERIFY-003 - Overlay nested/dismissed | P02-S02-T005-AC-003; AS-017-C09; D27 section 9 | Actual nested trigger/menu/dialog keyboard cases including missing trigger; browser scope recorded; exact owned synthetic target and real replica where persisted behavior asserted | Correct trap/inert/child Escape/close/focus restore; pending Close view stays available and no server cancellation claim | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T005-VERIFY-004 - Field/error/password composed | P02-S02-T005-AC-004; NFR-006/014; D27 section 5 | Independent field/error/focus/ref and input/autocomplete tests; exact owned synthetic target and real replica where persisted behavior asserted | Stable associations/RHF handler-ref behavior, summary targets and password manager/paste support without retention | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T005-VERIFY-005 - Presentation dependency checked | P02-S02-T005-AC-005; NFR-011; D27 sections 3/11 | Actual import/style/consumer review and scoped browser proof; full matrix T013; exact owned synthetic target and real replica where persisted behavior asserted | No authentication/query/domain decision/stock key in primitive; only needed reviewed components and canonical tokens | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Record actual claim/state/steps/AC/check/evidence/limits and check only after full required scope passes | P02-S02-T005; all local AC/VERIFY | PLANNED during authorized execution; no task run now |
| Parent phase and PROGRESS | Derive exact actual sprint/phase contribution and consolidated state/counts from evidence | Required P02 exits and actual source/result context | No unrequested historical snapshot/sibling update now |
| D37 and owning spec/DEC/BLK | Bind actual task/source/local AC/procedure/AS/V/real evidence; resolve actual incompatibility in owning source | NFR-006/007/011; AS-014-C06; AS-017-C07/C09/C10; FR-APP-002/003 supporting | Actual associations UNBOUND until recorded elsewhere; no full family PASS from helper |
| Evidence and existing HANDOFF | Actual revision-or-worktree/target/layer/oracle/expected/observed/result/limits/next action and uncertainty/resource custody | Existing sanitized task-run references only; secrets/private payload excluded | NONE RECORDED; no fake commit/test/target/run/evidence or duplicate tracker |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No application/API/DB/browser/native/AT/process/operator check executed by authoring | All local AC/VERIFY | Behavior remains planned, no actual result/environment invented | NOT RUN | Verify dependencies before claim; only requested sprint Markdown created now |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T006-T011 consume these actual primitives. Features retain their own actions/queries; T013 qualifies composed responsiveness/contrast/AT. | NOT STARTED; no capability earned yet | Required producer/own AC/VERIFY above; evidence NONE RECORDED | Unqualified required branch remains open with its real owner | Inspect actual context, claim one ready authorized task and follow ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P02-S02-T006

**Implement the real login flow, private shell and safe route navigation**

- [ ] P02-S02-T006 complete: retained local implementation/evidence; required qualification or record reconciliation remains open.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Required verification | NOT RUN for unresolved required assertions; recorded scoped PASS results below remain historical evidence, not a whole-task PASS |
| Execution/evidence | Evidence/P02/P02-S02-T013/20261208T063624Z-r01; desktop Firefox/NVDA NOT RUN |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Wire usable /login, /app shell and protected routing to actual S01 endpoints and T004 access lifecycle. Future module screens remain explicitly unavailable until their owning implementation; no fake dashboard or operational data.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Wire usable /login, /app shell and protected routing to actual S01 endpoints and T004 access lifecycle. Future module screens remain explicitly unavailable until their owning implementation; no fake dashboard or operational data. | FR-ACC-002/004; FR-APP-001; NFR-006/007/008; AS-014-C03/C06; AS-017-C01/C09 |
| Exact source/consumer boundary | D12 sections 7-8/12; D28 sections 3-4/7/13; D27 section 11; D07 section 3; D34 section 13 | T011 adds real settings page/API consumers. T012/T013 complete actual lifecycle/privacy/accessibility; feature/public routes remain their later phases. |
| Outside current authoring scope | No source/config/test/evidence/record/resource operation performed now | Only this requested Markdown; all implementation tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-ACC-002/004; FR-APP-001; NFR-006/007/008; AS-014-C03/C06; AS-017-C01/C09 | D12 sections 7-8/12; D28 sections 3-4/7/13; D27 section 11; D07 section 3; D34 section 13 | Concrete independent assertions below refine existing branches | P02-S02-T006-AC-001; P02-S02-T006-AC-002; P02-S02-T006-AC-003; P02-S02-T006-AC-004; P02-S02-T006-AC-005 | Later domain/public/host scope in section 9 stays open |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/result/context and owning records agree | P02-S02-T006-AC-001; P02-S02-T006-AC-002; P02-S02-T006-AC-003; P02-S02-T006-AC-004; P02-S02-T006-AC-005 | No invented evidence or required FAIL/NOT RUN removed |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S02-T003](#p02-s02-t003) | Entry before consuming produced interface | Implement typed HTTP transport and scoped query/mutation policies | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T004](#p02-s02-t004) | Entry before consuming produced interface | Implement server-resolved access epochs, query boundaries and auth transitions | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T005](#p02-s02-t005) | Entry before consuming produced interface | Implement accessible shared controls, overlays and read feedback | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| Actual scope/source and exact safe run/app target | Before every applicable data/browser/process/cleanup action | Authorized task/worktree/profile plus independently held target/run/worker/app ownership, installed constraints and synthetic identities | NONE RECORDED | No normal private/demo target fallback or new operational authorization from a filename | Use actual guarded tests/normal available services; revalidate resource ownership before cleanup |
| Later keyed/domain/public/host integration | Downstream before corresponding first action/promotion | P04 accepted-key/marker/lookup before keyed dispatch; actual domain/service and P11/P13 qualification | UNBOUND later atomic associations; NOT RUN | A component/helper/mock cannot pass complete posting/history/browser/host behavior | Keep explicit bounded task/handoff scope; no unsafe temporary service or false whole-AS/V completion |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
7. Run actual isolated browser login/shell/logout/direct-link/reload/returnTo/menu/focus checks and component error states; T012 completes adversarial tab/late lifecycle and T013 full UI/AT scope.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S02-T006-VERIFY-001 - Actual login submitted | P02-S02-T006-AC-001; AS-014-C02/C06; D12 section 7 | Actual provisioned isolated app/browser, not mocked auth; independent server current-access confirmation; exact owned synthetic target and real replica where persisted behavior asserted | Real persisted backend success establishes fresh private epoch and correct safe navigation; password cleared, duplicate/offline replay prevented | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T006-VERIFY-002 - Login denied/unavailable/throttled/uncertain | P02-S02-T006-AC-002; NFR-007/008; D28 section 7.2 | Real API failure/response-loss plus explicitly labeled network UI cases; exact owned synthetic target and real replica where persisted behavior asserted | Safe actionable generic feedback and deliberate access check, no fabricated login or automatic resubmission | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T006-VERIFY-003 - returnTo/direct path supplied | P02-S02-T006-AC-003; FR-APP-001; D28 section 7.2 | Independent absolute/double-decode/protocol-relative/backslash/action/query cases with actual navigation; exact owned synthetic target and real replica where persisted behavior asserted | Only allowlisted read destination/query; invalid input falls /app and no old action/edit command automatically resumes | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T006-VERIFY-004 - Shell navigated at narrow/desktop | P02-S02-T006-AC-004; AS-017-C01/C09; D27/D28 | Actual keyboard/router/viewport/direct-link/reload observations; exact owned synthetic target and real replica where persisted behavior asserted | Correct grouping/semantic links/skip/focus/drawer/context; no fake dashboard or false completed future screen | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T006-VERIFY-005 - Sign-out/mode boundary requested | P02-S02-T006-AC-005; AS-014-C03; AS-010-C05 | Real browser/session current-access checks; adversarial ordering/tabs T012; exact owned synthetic target and real replica where persisted behavior asserted | Private content hidden immediately, captured protected logout sent, uncertain remains masked with explicit recheck; no private fallback demo | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Record actual claim/state/steps/AC/check/evidence/limits and check only after full required scope passes | P02-S02-T006; all local AC/VERIFY | PLANNED during authorized execution; no task run now |
| Parent phase and PROGRESS | Derive exact actual sprint/phase contribution and consolidated state/counts from evidence | Required P02 exits and actual source/result context | No unrequested historical snapshot/sibling update now |
| D37 and owning spec/DEC/BLK | Bind actual task/source/local AC/procedure/AS/V/real evidence; resolve actual incompatibility in owning source | FR-ACC-002/004; FR-APP-001; NFR-006/007/008; AS-014-C03/C06; AS-017-C01/C09 | Actual associations UNBOUND until recorded elsewhere; no full family PASS from helper |
| Evidence and existing HANDOFF | Actual revision-or-worktree/target/layer/oracle/expected/observed/result/limits/next action and uncertainty/resource custody | Existing sanitized task-run references only; secrets/private payload excluded | NONE RECORDED; no fake commit/test/target/run/evidence or duplicate tracker |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No application/API/DB/browser/native/AT/process/operator check executed by authoring | All local AC/VERIFY | Behavior remains planned, no actual result/environment invented | NOT RUN | Verify dependencies before claim; only requested sprint Markdown created now |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T011 adds real settings page/API consumers. T012/T013 complete actual lifecycle/privacy/accessibility; feature/public routes remain their later phases. | NOT STARTED; no capability earned yet | Required producer/own AC/VERIFY above; evidence NONE RECORDED | Unqualified required branch remains open with its real owner | Inspect actual context, claim one ready authorized task and follow ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P02-S02-T007

**Implement reusable validated form fields and stable dirty baselines**

- [ ] P02-S02-T007 complete: retained local implementation/evidence; required qualification or record reconciliation remains open.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Required verification | NOT RUN for unresolved required assertions; recorded scoped PASS results below remain historical evidence, not a whole-task PASS |
| Execution/evidence | Evidence/P02/P02-S02-T013/20261208T063624Z-r01; desktop Firefox/NVDA NOT RUN |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Provide needed form/validation/baseline primitives for settings and finite tested future field interfaces. Do not create domain forms, redefine stock rules or persist private drafts to handle navigation.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Provide needed form/validation/baseline primitives for settings and finite tested future field interfaces. Do not create domain forms, redefine stock rules or persist private drafts to handle navigation. | FR-APP-003 supporting; NFR-004/006/007/008; AS-017-C08/C09; AS-015-C04 supporting |
| Exact source/consumer boundary | D07 section 7; D27 section 5; D28 section 6; D29/D30 exact scalars/null/identity; D08 section 7 | T011 consumes actual settings form/baseline contracts; T010 owns application navigation/outcome. Later domain line editors qualify their actual service and history behavior. |
| Outside current authoring scope | No source/config/test/evidence/record/resource operation performed now | Only this requested Markdown; all implementation tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-APP-003 supporting; NFR-004/006/007/008; AS-017-C08/C09; AS-015-C04 supporting | D07 section 7; D27 section 5; D28 section 6; D29/D30 exact scalars/null/identity; D08 section 7 | Concrete independent assertions below refine existing branches | P02-S02-T007-AC-001; P02-S02-T007-AC-002; P02-S02-T007-AC-003; P02-S02-T007-AC-004; P02-S02-T007-AC-005 | Later domain/public/host scope in section 9 stays open |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/result/context and owning records agree | P02-S02-T007-AC-001; P02-S02-T007-AC-002; P02-S02-T007-AC-003; P02-S02-T007-AC-004; P02-S02-T007-AC-005 | No invented evidence or required FAIL/NOT RUN removed |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S02-T003](#p02-s02-t003) | Entry before consuming produced interface | Implement typed HTTP transport and scoped query/mutation policies | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T004](#p02-s02-t004) | Entry before consuming produced interface | Implement server-resolved access epochs, query boundaries and auth transitions | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T005](#p02-s02-t005) | Entry before consuming produced interface | Implement accessible shared controls, overlays and read feedback | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| Actual scope/source and exact safe run/app target | Before every applicable data/browser/process/cleanup action | Authorized task/worktree/profile plus independently held target/run/worker/app ownership, installed constraints and synthetic identities | NONE RECORDED | No normal private/demo target fallback or new operational authorization from a filename | Use actual guarded tests/normal available services; revalidate resource ownership before cleanup |
| Later keyed/domain/public/host integration | Downstream before corresponding first action/promotion | P04 accepted-key/marker/lookup before keyed dispatch; actual domain/service and P11/P13 qualification | UNBOUND later atomic associations; NOT RUN | A component/helper/mock cannot pass complete posting/history/browser/host behavior | Keep explicit bounded task/handoff scope; no unsafe temporary service or false whole-AS/V completion |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
6. Exercise current settings field consumers and small isolated component fixtures for future quantity/money/date/array interfaces; no production gallery or every-domain scaffold.
7. Run independent valid/invalid/min-max/null/blank0/Unicode/precision/date/stale/refetch/error-focus/row-reorder cases. T010 implements application dirty navigation/outcome owner; T011 actual settings consumer.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S02-T007-VERIFY-001 - DTO refetched while dirty | P02-S02-T007-AC-001; AS-017-C08; D07 section 7 | Independent rendered form/refetch/409/accepted-baseline cases; exact owned synthetic target and real replica where persisted behavior asserted | Input and original baseline retained; stale visible; only explicit reload/accepted save resets | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T007-VERIFY-002 - Numeric/date/currency text edited | P02-S02-T007-AC-002; NFR-004; AS-015-C04 supporting | Independent canonical/adjacent/overflow/blank/date/timezone component vectors, no domain posting claim; exact owned synthetic target and real replica where persisted behavior asserted | Exact raw blank/0/sign/range/JPY/decimal/date-only rules without rounding/clamping/timezone shift | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T007-VERIFY-003 - Field errors/arrays/parent change | P02-S02-T007-AC-003; AS-017-C08/C09; D27 section 5 | RHF ref/remove/reorder/duplicate/error-target and parent-change tests; exact owned synthetic target and real replica where persisted behavior asserted | Stable identity and current error/focus target, no silently reused IDs or forbidden selection restoration | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T007-VERIFY-004 - Form submitted/rejected/accepted | P02-S02-T007-AC-004; FR-APP-003 supporting; D28 section 6 | Independent handler/DTO/null/unknown/problem/reset component cases; exact owned synthetic target and real replica where persisted behavior asserted | Whole selected intent validated, useful input retained on rejection, no optimistic facts or automatically advanced revision | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T007-VERIFY-005 - Privacy/scope consumed | P02-S02-T007-AC-005; NFR-008/014; D13 section 9 | Actual state/storage/import/consumer review; route integration T010/T012; exact owned synthetic target and real replica where persisted behavior asserted | No persisted private form/password/DTO or universal stock decision; current form clears on access retirement | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Record actual claim/state/steps/AC/check/evidence/limits and check only after full required scope passes | P02-S02-T007; all local AC/VERIFY | PLANNED during authorized execution; no task run now |
| Parent phase and PROGRESS | Derive exact actual sprint/phase contribution and consolidated state/counts from evidence | Required P02 exits and actual source/result context | No unrequested historical snapshot/sibling update now |
| D37 and owning spec/DEC/BLK | Bind actual task/source/local AC/procedure/AS/V/real evidence; resolve actual incompatibility in owning source | FR-APP-003 supporting; NFR-004/006/007/008; AS-017-C08/C09; AS-015-C04 supporting | Actual associations UNBOUND until recorded elsewhere; no full family PASS from helper |
| Evidence and existing HANDOFF | Actual revision-or-worktree/target/layer/oracle/expected/observed/result/limits/next action and uncertainty/resource custody | Existing sanitized task-run references only; secrets/private payload excluded | NONE RECORDED; no fake commit/test/target/run/evidence or duplicate tracker |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No application/API/DB/browser/native/AT/process/operator check executed by authoring | All local AC/VERIFY | Behavior remains planned, no actual result/environment invented | NOT RUN | Verify dependencies before claim; only requested sprint Markdown created now |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T011 consumes actual settings form/baseline contracts; T010 owns application navigation/outcome. Later domain line editors qualify their actual service and history behavior. | NOT STARTED; no capability earned yet | Required producer/own AC/VERIFY above; evidence NONE RECORDED | Unqualified required branch remains open with its real owner | Inspect actual context, claim one ready authorized task and follow ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P02-S02-T008

**Implement server-driven tables, selectors and canonical URL adapters**

- [ ] P02-S02-T008 complete: retained local implementation/evidence; required qualification or record reconciliation remains open.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Required verification | NOT RUN for unresolved required assertions; recorded scoped PASS results below remain historical evidence, not a whole-task PASS |
| Execution/evidence | Evidence/P02/P02-S02-T013/20261208T063624Z-r01; desktop Firefox/NVDA NOT RUN |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Implement reusable searchable table/selector/URL infrastructure with independent finite page/identity/state proof. This does not implement later domain lists/reports/CSV or install a production demonstration gallery.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Implement reusable searchable table/selector/URL infrastructure with independent finite page/identity/state proof. This does not implement later domain lists/reports/CSV or install a production demonstration gallery. | FR-APP-002; NFR-004/006/007/008; AS-013-C02/C03 supporting; AS-017-C07/C09 |
| Exact source/consumer boundary | D07 sections 4-6; D27 sections 6-8; D28 section 5; D30 exact query/page/meta; D34 independent26row fixture | Shared URL/table/selector interfaces ready for later feature pages; T011 uses supported settings selectors, T013 actual composed accessibility, no full report/export/list acceptance. |
| Outside current authoring scope | No source/config/test/evidence/record/resource operation performed now | Only this requested Markdown; all implementation tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-APP-002; NFR-004/006/007/008; AS-013-C02/C03 supporting; AS-017-C07/C09 | D07 sections 4-6; D27 sections 6-8; D28 section 5; D30 exact query/page/meta; D34 independent26row fixture | Concrete independent assertions below refine existing branches | P02-S02-T008-AC-001; P02-S02-T008-AC-002; P02-S02-T008-AC-003; P02-S02-T008-AC-004; P02-S02-T008-AC-005 | Later domain/public/host scope in section 9 stays open |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/result/context and owning records agree | P02-S02-T008-AC-001; P02-S02-T008-AC-002; P02-S02-T008-AC-003; P02-S02-T008-AC-004; P02-S02-T008-AC-005 | No invented evidence or required FAIL/NOT RUN removed |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S02-T003](#p02-s02-t003) | Entry before consuming produced interface | Implement typed HTTP transport and scoped query/mutation policies | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T004](#p02-s02-t004) | Entry before consuming produced interface | Implement server-resolved access epochs, query boundaries and auth transitions | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T005](#p02-s02-t005) | Entry before consuming produced interface | Implement accessible shared controls, overlays and read feedback | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T007](#p02-s02-t007) | Entry before consuming produced interface | Implement reusable validated form fields and stable dirty baselines | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| Actual scope/source and exact safe run/app target | Before every applicable data/browser/process/cleanup action | Authorized task/worktree/profile plus independently held target/run/worker/app ownership, installed constraints and synthetic identities | NONE RECORDED | No normal private/demo target fallback or new operational authorization from a filename | Use actual guarded tests/normal available services; revalidate resource ownership before cleanup |
| Later keyed/domain/public/host integration | Downstream before corresponding first action/promotion | P04 accepted-key/marker/lookup before keyed dispatch; actual domain/service and P11/P13 qualification | UNBOUND later atomic associations; NOT RUN | A component/helper/mock cannot pass complete posting/history/browser/host behavior | Keep explicit bounded task/handoff scope; no unsafe temporary service or false whole-AS/V completion |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
7. Run independent26row25+1 total26 and permitted foreign/excluded fixture oracles, URL/page/filter/IME/late-options/parent/error/focus tests. Record component/network seam layers and actual browser interactions; domain/server workload/export proof later.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S02-T008-VERIFY-001 - Finite server pages displayed | P02-S02-T008-AC-001; FR-APP-002; D27 section 7 | Independent explicit ID/page/meta oracle, not same production paging helper; exact owned synthetic target and real replica where persisted behavior asserted | Exactly25 then1 from26 matching IDs, truthful totals/max 100/beyond-page empty and one index conversion | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T008-VERIFY-002 - URL/filter/search changed | P02-S02-T008-AC-002; NFR-004/008; D28 section 5 | Independent invalid/duplicate/default/query/nav/cancel timer cases; no unfiltered fallback; exact owned synthetic target and real replica where persisted behavior asserted | Finite validated canonical state; resetpage1 once,300ms IME-safe debounce, explicit history and back/forward restoration | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T008-VERIFY-003 - Selector used/parent/access retired | P02-S02-T008-AC-003; AS-017-C09; D27 section 6 | Independent delayed options/parent/epoch/IME/key interaction tests; exact owned synthetic target and real replica where persisted behavior asserted | Only deliberate stable ID selection, label retained, old options cannot restore forbidden selection; keyboard/IME/load-more usable | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T008-VERIFY-004 - Read/page state failed/empty/stale | P02-S02-T008-AC-004; AS-017-C07; D27 section 8 | Independent state/meta/request-count/component fixtures; exact owned synthetic target and real replica where persisted behavior asserted | Known0 distinct, failure not empty, same-query stale warning and no cross-dataset placeholder/hidden full download | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T008-VERIFY-005 - Boundary/semantics reviewed | P02-S02-T008-AC-005; NFR-006/011; D27 sections 7/11 | Actual rendered keyboard/browser/source review; real domain consumers later; exact owned synthetic target and real replica where persisted behavior asserted | Native table/name/focus/local scroll, no domain fetch/controller/CSV or bulk feature in primitive | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Record actual claim/state/steps/AC/check/evidence/limits and check only after full required scope passes | P02-S02-T008; all local AC/VERIFY | PLANNED during authorized execution; no task run now |
| Parent phase and PROGRESS | Derive exact actual sprint/phase contribution and consolidated state/counts from evidence | Required P02 exits and actual source/result context | No unrequested historical snapshot/sibling update now |
| D37 and owning spec/DEC/BLK | Bind actual task/source/local AC/procedure/AS/V/real evidence; resolve actual incompatibility in owning source | FR-APP-002; NFR-004/006/007/008; AS-013-C02/C03 supporting; AS-017-C07/C09 | Actual associations UNBOUND until recorded elsewhere; no full family PASS from helper |
| Evidence and existing HANDOFF | Actual revision-or-worktree/target/layer/oracle/expected/observed/result/limits/next action and uncertainty/resource custody | Existing sanitized task-run references only; secrets/private payload excluded | NONE RECORDED; no fake commit/test/target/run/evidence or duplicate tracker |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No application/API/DB/browser/native/AT/process/operator check executed by authoring | All local AC/VERIFY | Behavior remains planned, no actual result/environment invented | NOT RUN | Verify dependencies before claim; only requested sprint Markdown created now |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Shared URL/table/selector interfaces ready for later feature pages; T011 uses supported settings selectors, T013 actual composed accessibility, no full report/export/list acceptance. | NOT STARTED; no capability earned yet | Required producer/own AC/VERIFY above; evidence NONE RECORDED | Unqualified required branch remains open with its real owner | Inspect actual context, claim one ready authorized task and follow ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P02-S02-T009

**Implement transactional profile and workspace settings APIs with currency guards**

- [ ] P02-S02-T009 complete: retained local implementation/evidence; required qualification or record reconciliation remains open.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Required verification | NOT RUN for unresolved required assertions; recorded scoped PASS results below remain historical evidence, not a whole-task PASS |
| Execution/evidence | Evidence/P02/P02-S02-T013/20261208T063624Z-r01; desktop Firefox/NVDA NOT RUN |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Implement exact profile/workspace/options read/save APIs on real S01 security and controls, with whole-card atomicity, checked revisions and currency/data guards. Actual monetary admission/first-posting consumer races remain later owning modules.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Implement exact profile/workspace/options read/save APIs on real S01 security and controls, with whole-card atomicity, checked revisions and currency/data guards. Actual monetary admission/first-posting consumer races remain later owning modules. | FR-ACC-003/004; BR-005/022; NFR-003/004/005; AS-015-C01/C02/C06; V34-04 |
| Exact source/consumer boundary | D12 sections 9-10; D29 sections 2-5/16; D30 section 7; D31 sections 4/6/14.2/15-16; S01 T005/T006 control/current access | T011 consumes real exact settings/options/profile APIs; P03/P04/P05/P06/P08/P09 use same currency controls and later qualify actual monetary/lock/history/race consumers. |
| Outside current authoring scope | No source/config/test/evidence/record/resource operation performed now | Only this requested Markdown; all implementation tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-ACC-003/004; BR-005/022; NFR-003/004/005; AS-015-C01/C02/C06; V34-04 | D12 sections 9-10; D29 sections 2-5/16; D30 section 7; D31 sections 4/6/14.2/15-16; S01 T005/T006 control/current access | Concrete independent assertions below refine existing branches | P02-S02-T009-AC-001; P02-S02-T009-AC-002; P02-S02-T009-AC-003; P02-S02-T009-AC-004; P02-S02-T009-AC-005; P02-S02-T009-AC-006 | Later domain/public/host scope in section 9 stays open |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/result/context and owning records agree | P02-S02-T009-AC-001; P02-S02-T009-AC-002; P02-S02-T009-AC-003; P02-S02-T009-AC-004; P02-S02-T009-AC-005; P02-S02-T009-AC-006 | No invented evidence or required FAIL/NOT RUN removed |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S02-T001](#p02-s02-t001) | Entry before consuming produced interface | Verify the actual S01 handoff and UI/settings execution context | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T003](#p02-s02-t003) | Entry before consuming produced interface | Implement typed HTTP transport and scoped query/mutation policies | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| Actual scope/source and exact safe run/app target | Before every applicable data/browser/process/cleanup action | Authorized task/worktree/profile plus independently held target/run/worker/app ownership, installed constraints and synthetic identities | NONE RECORDED | No normal private/demo target fallback or new operational authorization from a filename | Use actual guarded tests/normal available services; revalidate resource ownership before cleanup |
| Later keyed/domain/public/host integration | Downstream before corresponding first action/promotion | P04 accepted-key/marker/lookup before keyed dispatch; actual domain/service and P11/P13 qualification | UNBOUND later atomic associations; NOT RUN | A component/helper/mock cannot pass complete posting/history/browser/host behavior | Keep explicit bounded task/handoff scope; no unsafe temporary service or false whole-AS/V completion |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
7. Run real permitted/privileged/stale/no-op/control-race/after-write-failure/API isolation cases and available coherent nonstock monetary metadata guards; use labeled pure lock policy/projection vectors without fake accepted posting. Real lock establishment/replay/races stay explicit later.
8. Return known committed safe result; response loss remains non-keyed inspect-current-state/revision, no automatic rebase/stock ledger. Bind exact local source/DB/control/assertion evidence for T011/S02.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S02-T009-VERIFY-001 - Permitted profile/workspace save | P02-S02-T009-AC-001; FR-ACC-003/004; AS-015-C01 | Real authenticated API/replica and independent field/revision/control snapshots; exact owned synthetic target and real replica where persisted behavior asserted | Exact allowed fields persist atomically with current expectedRevision and safe DTO; unrelated identity/plan/history unchanged | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T009-VERIFY-002 - Privileged/null/unsupported/stale input | P02-S02-T009-AC-002; NFR-003/004; D30 section 7 | Independent unknown/email/status/plan/null/invalidzone/currency/stale vectors; exact owned synthetic target and real replica where persisted behavior asserted | Exact safe validation/conflict and no partial material update; original baseline not silently rebased | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T009-VERIFY-003 - Current same-value/unchanged locked currency | P02-S02-T009-AC-003; D12 section 9-10; D31 section 6 | Real fresh no-op and available guard-policy boundary assertions; actual accepted-lock fixture later; exact owned synthetic target and real replica where persisted behavior asserted | changed:false preserves public material revision/time; genuine internal controls truthful and allowed unchanged currency not blanket rejected | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T009-VERIFY-004 - Options/currency/data predicates read | P02-S02-T009-AC-004; BR-005; AS-015-C02/C06 | Actual options/coherent nonstock metadata query cases plus labeled pure lock/source vectors; no fake historical posting; exact owned synthetic target and real replica where persisted behavior asserted | Exact metadata/runtime list and no effective currency edit with lock/any monetary blocker including0/archive/draft; whole card preserved | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T009-VERIFY-005 - Mutable control or failure overlaps | P02-S02-T009-AC-005; BR-022; NFR-005; D31 | Separate actual transactions/barriers and after-real-write fault with complete independent state; exact owned synthetic target and real replica where persisted behavior asserted | Genuine current user/workspace/currency ordering, original review and full abort, no no-op fence/unsafe fallback | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T009-VERIFY-006 - Response lost/refresh later fails | P02-S02-T009-AC-006; D12 section 9.2; NFR-008 supporting | Real commit/response-loss seam and canonical reread; UI integration T010/T011; exact owned synthetic target and real replica where persisted behavior asserted | Known committed save remains accepted; uncertain inspected through current-authorized state/revision without ledger/retry/conversion | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Record actual claim/state/steps/AC/check/evidence/limits and check only after full required scope passes | P02-S02-T009; all local AC/VERIFY | PLANNED during authorized execution; no task run now |
| Parent phase and PROGRESS | Derive exact actual sprint/phase contribution and consolidated state/counts from evidence | Required P02 exits and actual source/result context | No unrequested historical snapshot/sibling update now |
| D37 and owning spec/DEC/BLK | Bind actual task/source/local AC/procedure/AS/V/real evidence; resolve actual incompatibility in owning source | FR-ACC-003/004; BR-005/022; NFR-003/004/005; AS-015-C01/C02/C06; V34-04 | Actual associations UNBOUND until recorded elsewhere; no full family PASS from helper |
| Evidence and existing HANDOFF | Actual revision-or-worktree/target/layer/oracle/expected/observed/result/limits/next action and uncertainty/resource custody | Existing sanitized task-run references only; secrets/private payload excluded | NONE RECORDED; no fake commit/test/target/run/evidence or duplicate tracker |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No application/API/DB/browser/native/AT/process/operator check executed by authoring | All local AC/VERIFY | Behavior remains planned, no actual result/environment invented | NOT RUN | Verify dependencies before claim; only requested sprint Markdown created now |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T011 consumes real exact settings/options/profile APIs; P03/P04/P05/P06/P08/P09 use same currency controls and later qualify actual monetary/lock/history/race consumers. | NOT STARTED; no capability earned yet | Required producer/own AC/VERIFY above; evidence NONE RECORDED | Unqualified required branch remains open with its real owner | Inspect actual context, claim one ready authorized task and follow ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P02-S02-T010

**Implement route-lived review, dirty navigation and nonphysical outcomes**

- [ ] P02-S02-T010 complete: retained local implementation/evidence; required qualification or record reconciliation remains open.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Required verification | NOT RUN for unresolved required assertions; recorded scoped PASS results below remain historical evidence, not a whole-task PASS |
| Execution/evidence | Evidence/P02/P02-S02-T013/20261208T063624Z-r01; desktop Firefox/NVDA NOT RUN |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Implement shared review/outcome presentation and an access-scoped in-memory coordinator above route/dialog components for actual non-keyed settings saves. Do not introduce a stock dispatcher, durable-key protocol or persistent private form journal.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Implement shared review/outcome presentation and an access-scoped in-memory coordinator above route/dialog components for actual non-keyed settings saves. Do not introduce a stock dispatcher, durable-key protocol or persistent private form journal. | FR-APP-003; NFR-006/007/008/014; AS-017-C07/C08/C09; AS-005-C07 supporting |
| Exact source/consumer boundary | D07 sections 7-11; D12 section 9.2; D13 section 9; D27 sections 9-10; D28 section 6; D31 outcome limits | T011 wires real settings mutations and review to this owner. T012 tests actual navigation/response loss; P04 implements full durable keyed protocol before a keyed browser action exists. |
| Outside current authoring scope | No source/config/test/evidence/record/resource operation performed now | Only this requested Markdown; all implementation tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-APP-003; NFR-006/007/008/014; AS-017-C07/C08/C09; AS-005-C07 supporting | D07 sections 7-11; D12 section 9.2; D13 section 9; D27 sections 9-10; D28 section 6; D31 outcome limits | Concrete independent assertions below refine existing branches | P02-S02-T010-AC-001; P02-S02-T010-AC-002; P02-S02-T010-AC-003; P02-S02-T010-AC-004; P02-S02-T010-AC-005 | Later domain/public/host scope in section 9 stays open |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/result/context and owning records agree | P02-S02-T010-AC-001; P02-S02-T010-AC-002; P02-S02-T010-AC-003; P02-S02-T010-AC-004; P02-S02-T010-AC-005 | No invented evidence or required FAIL/NOT RUN removed |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S02-T003](#p02-s02-t003) | Entry before consuming produced interface | Implement typed HTTP transport and scoped query/mutation policies | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T004](#p02-s02-t004) | Entry before consuming produced interface | Implement server-resolved access epochs, query boundaries and auth transitions | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T005](#p02-s02-t005) | Entry before consuming produced interface | Implement accessible shared controls, overlays and read feedback | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T007](#p02-s02-t007) | Entry before consuming produced interface | Implement reusable validated form fields and stable dirty baselines | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| Actual scope/source and exact safe run/app target | Before every applicable data/browser/process/cleanup action | Authorized task/worktree/profile plus independently held target/run/worker/app ownership, installed constraints and synthetic identities | NONE RECORDED | No normal private/demo target fallback or new operational authorization from a filename | Use actual guarded tests/normal available services; revalidate resource ownership before cleanup |
| Later keyed/domain/public/host integration | Downstream before corresponding first action/promotion | P04 accepted-key/marker/lookup before keyed dispatch; actual domain/service and P11/P13 qualification | UNBOUND later atomic associations; NOT RUN | A component/helper/mock cannot pass complete posting/history/browser/host behavior | Keep explicit bounded task/handoff scope; no unsafe temporary service or false whole-AS/V completion |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
7. Exercise independent component/coordinator/route cases and hand actual API wiring to T011/T012. Full keyed marker/lookup/source replay and domain-specific review remain P04/feature prerequisites before actual keyed dispatch.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S02-T010-VERIFY-001 - Known acceptance then refresh fails | P02-S02-T010-AC-001; AS-017-C07/C08; D07 section 9 | Independent coordinator/dialog/route-unmount/refetch-failure cases; real save proof T011/T012; exact owned synthetic target and real replica where persisted behavior asserted | Accepted outcome/link recorded first and survives unmount; separate refresh warning, no offered duplicate save/post | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T010-VERIFY-002 - Dispatch uncertain or later error | P02-S02-T010-AC-002; AS-005-C07 supporting; D12 section 9.2 | Independent abort/timeout/decode/later 401/403/409/no-op/equal-state scenarios; exact owned synthetic target and real replica where persisted behavior asserted | Original outcome stays unresolved until proper current-state inspection, no new key/automatic queue/rebase/no-effect inference | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T010-VERIFY-003 - Dirty app navigation/dismiss | P02-S02-T010-AC-003; AS-017-C08/C09; D28 section 6 | Actual supported app-controlled link/Back/Cancel/modal/mode cases and focus checks; exact owned synthetic target and real replica where persisted behavior asserted | Stay preserves input/revision, Leave discards only local unsaved values; pending Close view reachable, server outcome independent | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T010-VERIFY-004 - Old scope retires | P02-S02-T010-AC-004; NFR-008/014; D13 section 9 | Deferred callback/access-retirement/state/storage inspection; exact owned synthetic target and real replica where persisted behavior asserted | No old private payload/result/toast/navigation/queued mutation crosses epoch; no persistent settings/credential/DTO journal | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T010-VERIFY-005 - Boundary/compatibility declared | P02-S02-T010-AC-005; FR-APP-003 supporting; SG-04 | Actual source/API/router review with explicit later P04/feature wiring and T012/T013 qualifications; exact owned synthetic target and real replica where persisted behavior asserted | Shared presentation/coordinator does not implement durable keyed stock or claim native-warning/browser cancellation guarantees | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Record actual claim/state/steps/AC/check/evidence/limits and check only after full required scope passes | P02-S02-T010; all local AC/VERIFY | PLANNED during authorized execution; no task run now |
| Parent phase and PROGRESS | Derive exact actual sprint/phase contribution and consolidated state/counts from evidence | Required P02 exits and actual source/result context | No unrequested historical snapshot/sibling update now |
| D37 and owning spec/DEC/BLK | Bind actual task/source/local AC/procedure/AS/V/real evidence; resolve actual incompatibility in owning source | FR-APP-003; NFR-006/007/008/014; AS-017-C07/C08/C09; AS-005-C07 supporting | Actual associations UNBOUND until recorded elsewhere; no full family PASS from helper |
| Evidence and existing HANDOFF | Actual revision-or-worktree/target/layer/oracle/expected/observed/result/limits/next action and uncertainty/resource custody | Existing sanitized task-run references only; secrets/private payload excluded | NONE RECORDED; no fake commit/test/target/run/evidence or duplicate tracker |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No application/API/DB/browser/native/AT/process/operator check executed by authoring | All local AC/VERIFY | Behavior remains planned, no actual result/environment invented | NOT RUN | Verify dependencies before claim; only requested sprint Markdown created now |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T011 wires real settings mutations and review to this owner. T012 tests actual navigation/response loss; P04 implements full durable keyed protocol before a keyed browser action exists. | NOT STARTED; no capability earned yet | Required producer/own AC/VERIFY above; evidence NONE RECORDED | Unqualified required branch remains open with its real owner | Inspect actual context, claim one ready authorized task and follow ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P02-S02-T011

**Implement usable profile and workspace settings with truthful currency feedback**

- [ ] P02-S02-T011 complete: retained local implementation/evidence; required qualification or record reconciliation remains open.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Required verification | NOT RUN for unresolved required assertions; recorded scoped PASS results below remain historical evidence, not a whole-task PASS |
| Execution/evidence | Evidence/P02/P02-S02-T013/20261208T063624Z-r01; desktop Firefox/NVDA NOT RUN |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Complete /app/settings with separate usable profile/workspace cards on actual authenticated APIs, exact editable/read-only fields, atomic currency review and clear stale/blocked/uncertain/accepted-refresh behavior.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Complete /app/settings with separate usable profile/workspace cards on actual authenticated APIs, exact editable/read-only fields, atomic currency review and clear stale/blocked/uncertain/accepted-refresh behavior. | FR-ACC-003/004; BR-005; NFR-006/007/008; AS-015-C01/C02/C06; AS-017-C07/C08/C13 |
| Exact source/consumer boundary | D12 sections 9-10/12; D28 section 7.3; D27 forms/feedback/review; D07 query invalidation/baselines; D30 section 7 | T012/T013 qualify complete P02 transitions/accessibility. Later monetary/posting services reuse canonical currency controls; P11 completes billing UI and actual history integration. |
| Outside current authoring scope | No source/config/test/evidence/record/resource operation performed now | Only this requested Markdown; all implementation tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-ACC-003/004; BR-005; NFR-006/007/008; AS-015-C01/C02/C06; AS-017-C07/C08/C13 | D12 sections 9-10/12; D28 section 7.3; D27 forms/feedback/review; D07 query invalidation/baselines; D30 section 7 | Concrete independent assertions below refine existing branches | P02-S02-T011-AC-001; P02-S02-T011-AC-002; P02-S02-T011-AC-003; P02-S02-T011-AC-004; P02-S02-T011-AC-005; P02-S02-T011-AC-006 | Later domain/public/host scope in section 9 stays open |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/result/context and owning records agree | P02-S02-T011-AC-001; P02-S02-T011-AC-002; P02-S02-T011-AC-003; P02-S02-T011-AC-004; P02-S02-T011-AC-005; P02-S02-T011-AC-006 | No invented evidence or required FAIL/NOT RUN removed |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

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

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
8. Run actual protected browser/API permitted saves, stale/validation/security/no-op/unknown/refresh cases and keyboard/error/focus states. Use policy/component vectors for unavailable historical lock UI, label scope and later actual accepted-lock integration.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S02-T011-VERIFY-001 - Settings loads/saves permitted values | P02-S02-T011-AC-001; FR-ACC-003/004; AS-015-C01 | Real provision/login/settings browser+DB oracle for name/timezone/currency allowed setup; exact owned synthetic target and real replica where persisted behavior asserted | Actual APIs and separate cards reflect accepted owner/workspace/options/revision, shell updates and no unauthorized field | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T011-VERIFY-002 - Dirty refetch/stale/invalid card | P02-S02-T011-AC-002; AS-017-C08/C13; D12 section 9 | Actual stale/invalid/monetary-blocked API/UI cases with independent persisted state; exact owned synthetic target and real replica where persisted behavior asserted | Input/original revision preserved, useful field/summary/blocker feedback and no partial workspace name/timezone on currency rejection | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T011-VERIFY-003 - Currency review/lock/data state displayed | P02-S02-T011-AC-003; BR-005; AS-015-C02/C06 supporting | Real available guard cases plus labeled component lock-projection vectors; actual accepted history later; exact owned synthetic target and real replica where persisted behavior asserted | Explicit old/new no-conversion meaning, distinct lock/data reasons and authorized bounded links; unchanged value allowed | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T011-VERIFY-004 - Accepted/no-op then read refresh fails | P02-S02-T011-AC-004; AS-017-C07; D07/D12 | Real save plus refresh-failure and independent current state/revision; no duplicate command; exact owned synthetic target and real replica where persisted behavior asserted | Correct card reset/material change/no-op semantics and matching context invalidation, acceptance retained with read warning | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T011-VERIFY-005 - Save response lost/navigation occurs | P02-S02-T011-AC-005; NFR-008; D12 section 9.2 | Real commit/response-loss seam, close/unmount and canonical reread; exact owned synthetic target and real replica where persisted behavior asserted | Route-lived unresolved/accepted outcome honest; current-state inspection before deliberate retry, no optimistic/persistent/offline action | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T011-VERIFY-006 - Screen/edit scope inspected | P02-S02-T011-AC-006; AS-017-C13; D28 section 7.3 | Actual DOM/request/schema/source/storage checks with current user context; exact owned synthetic target and real replica where persisted behavior asserted | Protected identities/credentials/plan/status not editable; no fake full billing UI or first-posting/currency conversion feature | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Record actual claim/state/steps/AC/check/evidence/limits and check only after full required scope passes | P02-S02-T011; all local AC/VERIFY | PLANNED during authorized execution; no task run now |
| Parent phase and PROGRESS | Derive exact actual sprint/phase contribution and consolidated state/counts from evidence | Required P02 exits and actual source/result context | No unrequested historical snapshot/sibling update now |
| D37 and owning spec/DEC/BLK | Bind actual task/source/local AC/procedure/AS/V/real evidence; resolve actual incompatibility in owning source | FR-ACC-003/004; BR-005; NFR-006/007/008; AS-015-C01/C02/C06; AS-017-C07/C08/C13 | Actual associations UNBOUND until recorded elsewhere; no full family PASS from helper |
| Evidence and existing HANDOFF | Actual revision-or-worktree/target/layer/oracle/expected/observed/result/limits/next action and uncertainty/resource custody | Existing sanitized task-run references only; secrets/private payload excluded | NONE RECORDED; no fake commit/test/target/run/evidence or duplicate tracker |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No application/API/DB/browser/native/AT/process/operator check executed by authoring | All local AC/VERIFY | Behavior remains planned, no actual result/environment invented | NOT RUN | Verify dependencies before claim; only requested sprint Markdown created now |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T012/T013 qualify complete P02 transitions/accessibility. Later monetary/posting services reuse canonical currency controls; P11 completes billing UI and actual history integration. | NOT STARTED; no capability earned yet | Required producer/own AC/VERIFY above; evidence NONE RECORDED | Unqualified required branch remains open with its real owner | Inspect actual context, claim one ready authorized task and follow ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P02-S02-T012

**Qualify actual access transitions, dirty navigation and route-lived outcomes**

- [ ] P02-S02-T012 complete: retained local implementation/evidence; required qualification or record reconciliation remains open.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Required verification | NOT RUN for unresolved required assertions; recorded scoped PASS results below remain historical evidence, not a whole-task PASS |
| Execution/evidence | Evidence/P02/P02-S02-T013/20261208T063624Z-r01; desktop Firefox/NVDA NOT RUN |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Integrate and test actual login/settings/provider/coordinator privacy and navigation lifetimes with real S01/T009 services, including real tabs/restored pages and delayed failures. Controlled demo/keyed panel cases stay labeled and cannot qualify unpublished sample or future stock replay.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Integrate and test actual login/settings/provider/coordinator privacy and navigation lifetimes with real S01/T009 services, including real tabs/restored pages and delayed failures. Controlled demo/keyed panel cases stay labeled and cannot qualify unpublished sample or future stock replay. | NFR-001/003/007/008/014; AS-010-C05/C06; AS-014-C03/C06; AS-017-C07/C08; V34-19 |
| Exact source/consumer boundary | D07 sections 3/7-11; D12 sections 7-9; D13 section 9; D28 sections 3/6-7/13; D34 sections 9-11/13/16 | T013 completes responsive/keyboard/AT/style and phase integration; P04/P11 later qualify real keyed/domain/demo combinations on the same lifecycle owner. |
| Outside current authoring scope | No source/config/test/evidence/record/resource operation performed now | Only this requested Markdown; all implementation tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-001/003/007/008/014; AS-010-C05/C06; AS-014-C03/C06; AS-017-C07/C08; V34-19 | D07 sections 3/7-11; D12 sections 7-9; D13 section 9; D28 sections 3/6-7/13; D34 sections 9-11/13/16 | Concrete independent assertions below refine existing branches | P02-S02-T012-AC-001; P02-S02-T012-AC-002; P02-S02-T012-AC-003; P02-S02-T012-AC-004; P02-S02-T012-AC-005 | Later domain/public/host scope in section 9 stays open |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/result/context and owning records agree | P02-S02-T012-AC-001; P02-S02-T012-AC-002; P02-S02-T012-AC-003; P02-S02-T012-AC-004; P02-S02-T012-AC-005 | No invented evidence or required FAIL/NOT RUN removed |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S02-T003](#p02-s02-t003) | Entry before consuming produced interface | Implement typed HTTP transport and scoped query/mutation policies | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T004](#p02-s02-t004) | Entry before consuming produced interface | Implement server-resolved access epochs, query boundaries and auth transitions | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T006](#p02-s02-t006) | Entry before consuming produced interface | Implement the real login flow, private shell and safe route navigation | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T007](#p02-s02-t007) | Entry before consuming produced interface | Implement reusable validated form fields and stable dirty baselines | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T008](#p02-s02-t008) | Entry before consuming produced interface | Implement server-driven tables, selectors and canonical URL adapters | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T010](#p02-s02-t010) | Entry before consuming produced interface | Implement route-lived review, dirty navigation and nonphysical outcomes | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T011](#p02-s02-t011) | Entry before consuming produced interface | Implement usable profile and workspace settings with truthful currency feedback | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| Actual scope/source and exact safe run/app target | Before every applicable data/browser/process/cleanup action | Authorized task/worktree/profile plus independently held target/run/worker/app ownership, installed constraints and synthetic identities | NONE RECORDED | No normal private/demo target fallback or new operational authorization from a filename | Use actual guarded tests/normal available services; revalidate resource ownership before cleanup |
| Later keyed/domain/public/host integration | Downstream before corresponding first action/promotion | P04 accepted-key/marker/lookup before keyed dispatch; actual domain/service and P11/P13 qualification | UNBOUND later atomic associations; NOT RUN | A component/helper/mock cannot pass complete posting/history/browser/host behavior | Keep explicit bounded task/handoff scope; no unsafe temporary service or false whole-AS/V completion |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual app/provider/auth/settings/router/query/coordinator consumers | PLANNED prior task outputs | Complete captured-epoch retirement across real routes/actions and fix introduced integration gaps | No alternate global store or private form/DTO storage workaround |
| tests/e2e/ actual auth/settings/privacy/dirty-navigation scenarios; frontend/tests/ focused seams | PLANNED | Real isolated API/browser/tabs plus clearly labeled controlled late/mode/keyed-presentation cases | No public fixture/fault route or fake authenticated success |
| P01 owned backend/browser/process/fault support and safe task evidence | PLANNED existing harness | Exact target/session/resource/failure capture/cleanup and actual outcome observation | No raw authenticated traces/video/HAR/storage/cookie/CSRF/hash |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use actual owned isolated provision/login/plan/settings APIs, fresh browser contexts/agents and real current access; inspect scripts/versions/fixtures before execution.
2. Hold old read/selector/mutation/401/toast/navigation/debounce completions while logout/relogin/mode/identity lifetime changes; verify old work cannot repopulate fresh state, redirect newer login or expose previous private values.
3. Exercise actual same-origin tabs with login/logout-initiation/confirmation/invalidation hints; block BroadcastChannel/storage separately and together to prove focus/reconnect/pageshow fallback and explicit pending-signout recheck without auto-unmask.
4. Exercise browser restored pages/history and known-offline/reconnect: mask before reuse, re-resolve server access, never resume a command or use a hint/cookie as authority. No posted command is claimed cancelled by Fetch abort/navigation.
5. Test real dirty settings Stay/Leave via app links/Back/Cancel/mode/dismiss and distinct native SPA Back/Forward/hard reload/cross-origin/tab close procedures under selected supported APIs. Record actual warning limitations; required app guard failures remain open.
6. Inject real accepted save+refresh failure and real commit+response suppression; close/unmount view, inspect independent stored state/current access and preserve correct acceptance/uncertainty. Do not normalize away revisions/control values.
7. Inspect browser memory/storage/URLs/history/messages/console and production assets for forbidden private DTO/password/token/journal. Ordinary settings do not create stock markers; malformed/foreign minimal marker fixtures cannot disclose or trigger dispatch.
8. Keep actual demo sample/mode UI unavailable until P11 readiness. Pure context/marker/panel fixtures are labeled component/lifecycle proof; full published private-demo and accepted stock/source recovery later.
9. Run/fix affected functional integration and record exact expected/observed/layer/browser/source/target/limits; preserve failure evidence and quiesce before revalidated owned cleanup.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S02-T012-AC-001 | Old scope completion overlaps new access | No retired DTO/cache/form/token/selection/toast/nav/old401 effect in fresh private/public context | AS-010-C05; V34-19 | P02-S02-T012-VERIFY-001 |
| P02-S02-T012-AC-002 | Tab hint/fallback/restored page | No secret hint or automatic pending-logout reopening; real re-resolution before rendering/commands, blocked channels safely explained | D12 section 8; AS-014-C03 | P02-S02-T012-VERIFY-002 |
| P02-S02-T012-AC-003 | Dirty/native navigation exercised | Required app Stay/Leave and route-lived outcome work; actual native warning support/limits recorded without router/private history hack | AS-017-C08; D28 section 6 | P02-S02-T012-VERIFY-003 |
| P02-S02-T012-AC-004 | Persisted acceptance/uncertainty outlives view | Known accepted save distinct from refresh failure, lost response current-state inspection/no retry queue; navigation not rollback | AS-017-C07/C08; D12 section 9.2 | P02-S02-T012-VERIFY-004 |
| P02-S02-T012-AC-005 | Privacy/marker/offline boundary checked | No forbidden storage/URL/logs or automatic command from reconnect/hint/foreign marker; full keyed/demo acceptance not fabricated | AS-010-C06; NFR-014 | P02-S02-T012-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S02-T012-VERIFY-001 - Old scope completion overlaps new access | P02-S02-T012-AC-001; AS-010-C05; V34-19 | Actual browser real API delays and independent server/current epoch/DOM/cache observations; exact owned synthetic target and real replica where persisted behavior asserted | No retired DTO/cache/form/token/selection/toast/nav/old401 effect in fresh private/public context | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T012-VERIFY-002 - Tab hint/fallback/restored page | P02-S02-T012-AC-002; D12 section 8; AS-014-C03 | Actual tabs plus controlled channel/storage availability and pageshow/focus/reconnect procedures; exact owned synthetic target and real replica where persisted behavior asserted | No secret hint or automatic pending-logout reopening; real re-resolution before rendering/commands, blocked channels safely explained | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T012-VERIFY-003 - Dirty/native navigation exercised | P02-S02-T012-AC-003; AS-017-C08; D28 section 6 | Real user-activated browser link/Back/Forward/reload/exit cases, not CSS/unit emulation; exact owned synthetic target and real replica where persisted behavior asserted | Required app Stay/Leave and route-lived outcome work; actual native warning support/limits recorded without router/private history hack | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T012-VERIFY-004 - Persisted acceptance/uncertainty outlives view | P02-S02-T012-AC-004; AS-017-C07/C08; D12 section 9.2 | Real commit/response-suppression/read-failure/unmount and independent DB/current-authority oracle; exact owned synthetic target and real replica where persisted behavior asserted | Known accepted save distinct from refresh failure, lost response current-state inspection/no retry queue; navigation not rollback | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T012-VERIFY-005 - Privacy/marker/offline boundary checked | P02-S02-T012-AC-005; AS-010-C06; NFR-014 | Actual browser artifacts/state/request-count review and labeled malicious marker/component cases; exact owned synthetic target and real replica where persisted behavior asserted | No forbidden storage/URL/logs or automatic command from reconnect/hint/foreign marker; full keyed/demo acceptance not fabricated | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Record actual claim/state/steps/AC/check/evidence/limits and check only after full required scope passes | P02-S02-T012; all local AC/VERIFY | PLANNED during authorized execution; no task run now |
| Parent phase and PROGRESS | Derive exact actual sprint/phase contribution and consolidated state/counts from evidence | Required P02 exits and actual source/result context | No unrequested historical snapshot/sibling update now |
| D37 and owning spec/DEC/BLK | Bind actual task/source/local AC/procedure/AS/V/real evidence; resolve actual incompatibility in owning source | NFR-001/003/007/008/014; AS-010-C05/C06; AS-014-C03/C06; AS-017-C07/C08; V34-19 | Actual associations UNBOUND until recorded elsewhere; no full family PASS from helper |
| Evidence and existing HANDOFF | Actual revision-or-worktree/target/layer/oracle/expected/observed/result/limits/next action and uncertainty/resource custody | Existing sanitized task-run references only; secrets/private payload excluded | NONE RECORDED; no fake commit/test/target/run/evidence or duplicate tracker |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No application/API/DB/browser/native/AT/process/operator check executed by authoring | All local AC/VERIFY | Behavior remains planned, no actual result/environment invented | NOT RUN | Verify dependencies before claim; only requested sprint Markdown created now |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T013 completes responsive/keyboard/AT/style and phase integration; P04/P11 later qualify real keyed/domain/demo combinations on the same lifecycle owner. | NOT STARTED; no capability earned yet | Required producer/own AC/VERIFY above; evidence NONE RECORDED | Unqualified required branch remains open with its real owner | Inspect actual context, claim one ready authorized task and follow ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P02-S02-T013

**Qualify composed UI, settings concurrency and accessibility on the required matrix**

- [ ] P02-S02-T013 complete: retained local implementation/evidence; required qualification or record reconciliation remains open.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Required verification | NOT RUN for unresolved required assertions; recorded scoped PASS results below remain historical evidence, not a whole-task PASS |
| Execution/evidence | Evidence/P02/P02-S02-T013/20261208T063624Z-r01; desktop Firefox/NVDA NOT RUN |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Qualify required actual P02 login/shell/settings/shared compositions, real settings API/control failures and browser/keyboard/AT/layout/style scope. Required unavailable initial lanes remain open rather than being silently deferred to P12.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Qualify required actual P02 login/shell/settings/shared compositions, real settings API/control failures and browser/keyboard/AT/layout/style scope. Required unavailable initial lanes remain open rather than being silently deferred to P12. | NFR-004/005/006/007/008/011/012/014; AS-014-C06; AS-017-C01/C07/C08/C09/C10/C13; AS-018-C01/C07 |
| Exact source/consumer boundary | P02 phase sections 8-9; D08/D26-D28; D34 sections 3-4/9/11/13/16-17; D35 profile/native/host boundaries | T014 reconciles exact S02/P02 exits and receiving feature context; every missing required check remains open, later domain/native-host/sample/recovery stays qualified separately. |
| Outside current authoring scope | No source/config/test/evidence/record/resource operation performed now | Only this requested Markdown; all implementation tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-004/005/006/007/008/011/012/014; AS-014-C06; AS-017-C01/C07/C08/C09/C10/C13; AS-018-C01/C07 | P02 phase sections 8-9; D08/D26-D28; D34 sections 3-4/9/11/13/16-17; D35 profile/native/host boundaries | Concrete independent assertions below refine existing branches | P02-S02-T013-AC-001; P02-S02-T013-AC-002; P02-S02-T013-AC-003; P02-S02-T013-AC-004; P02-S02-T013-AC-005; P02-S02-T013-AC-006 | Later domain/public/host scope in section 9 stays open |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/result/context and owning records agree | P02-S02-T013-AC-001; P02-S02-T013-AC-002; P02-S02-T013-AC-003; P02-S02-T013-AC-004; P02-S02-T013-AC-005; P02-S02-T013-AC-006 | No invented evidence or required FAIL/NOT RUN removed |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S02-T001](#p02-s02-t001) | Entry before consuming produced interface | Verify the actual S01 handoff and UI/settings execution context | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T002](#p02-s02-t002) | Entry before consuming produced interface | Implement the canonical semantic token and style integration | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T003](#p02-s02-t003) | Entry before consuming produced interface | Implement typed HTTP transport and scoped query/mutation policies | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T004](#p02-s02-t004) | Entry before consuming produced interface | Implement server-resolved access epochs, query boundaries and auth transitions | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T005](#p02-s02-t005) | Entry before consuming produced interface | Implement accessible shared controls, overlays and read feedback | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T006](#p02-s02-t006) | Entry before consuming produced interface | Implement the real login flow, private shell and safe route navigation | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T007](#p02-s02-t007) | Entry before consuming produced interface | Implement reusable validated form fields and stable dirty baselines | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T008](#p02-s02-t008) | Entry before consuming produced interface | Implement server-driven tables, selectors and canonical URL adapters | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T009](#p02-s02-t009) | Entry before consuming produced interface | Implement transactional profile and workspace settings APIs with currency guards | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T010](#p02-s02-t010) | Entry before consuming produced interface | Implement route-lived review, dirty navigation and nonphysical outcomes | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T011](#p02-s02-t011) | Entry before consuming produced interface | Implement usable profile and workspace settings with truthful currency feedback | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T012](#p02-s02-t012) | Entry before consuming produced interface | Qualify actual access transitions, dirty navigation and route-lived outcomes | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| Actual scope/source and exact safe run/app target | Before every applicable data/browser/process/cleanup action | Authorized task/worktree/profile plus independently held target/run/worker/app ownership, installed constraints and synthetic identities | NONE RECORDED | No normal private/demo target fallback or new operational authorization from a filename | Use actual guarded tests/normal available services; revalidate resource ownership before cleanup |
| Later keyed/domain/public/host integration | Downstream before corresponding first action/promotion | P04 accepted-key/marker/lookup before keyed dispatch; actual domain/service and P11/P13 qualification | UNBOUND later atomic associations; NOT RUN | A component/helper/mock cannot pass complete posting/history/browser/host behavior | Keep explicit bounded task/handoff scope; no unsafe temporary service or false whole-AS/V completion |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual frontend/backend/settings/API/style/contract source and affected tests | PLANNED outputs from tasks/S01 | Fix introduced type/build/security/settings/control/UI integration issues and record real scoped assertions | Reuse valid unchanged S01 proof, not unrelated broad business suite every run |
| frontend/tests/; backend/tests/integration/; tests/e2e/; manual named keyboard/AT procedures | PLANNED | Actual browser/channel/binary/OS/viewport/input/AT and independent functional/style/no-effect oracle | No screenshot/DOM/unit/emulation as universal accessibility/native/host claim |
| Existing P01 owned resource/evidence controls | PLANNED source owners | Exact synthetic target/production-excluded support/safe capture/teardown | No private/deployed/reset fallback or authenticated raw capture |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect real selected scripts/lockfile/compiled exports and changed scope; run actual format/lint/type/build/unit/integration/browser checks with nonempty assertions. Reuse still-valid unchanged upstream evidence explicitly; retain required failed/unrun.
2. Qualify real profile/workspace/security/control/numeric/options/monetary-guard/stale/no-op/failure/response-loss outcomes on isolated replica through actual services and sourceD31 bounds. Real later first-posting/monetary-admission races remain specifically owned, not fake history fixtures.
3. Use actual recorded stable Windows Chrome/Edge/Firefox, matching Playwright Chromium/Firefox/WebKit and relevant touch-emulation lanes for implemented P02 flows; each screen narrow390 and desktop1440 plus representative320/768/1024/D34 states. Record native/channel/binary/emulated distinctions.
4. Exercise manual keyboard and actual NVDA+stable Edge for login/navigation/form/selector/dialog/error/status/unknown presentation. DOM/role automation complements, not substitutes; unavailable required P02 lane staysNOT RUN.
5. Measure actual computed token/color/focus/target/portal/sticky states on assembled pages: normal/hover/focus/selected/invalid/disabled/read-only, text contrast/control boundaries, no clipped or obscured focus.
6. Test200% text/real zoom,320CSS-equivalent reflow/user text spacing/forced colors/reduced motion/long labels/errors/table local scroll, menu/dialog close and parent-child Escape. Do not claim real soft-keyboard/mobileAT/nativeSafari from emulation.
7. Inspect exact routing/deep-link/API-vs-SPA/local proxy/origin/cookie behavior at actual layer and test-only code/public artifact/secret leakage; deployed TLS/edge/proxy/IP/one-open-instance/native-host remains P13.
8. Record actual source/revision-or-worktree/OS/tool/browser/DB/target/case/expected/observed/result/limits and safe evidence. Capture failure before quiesced revalidated cleanup, no silent baseline acceptance or reduced acceptance to fit forecast.
9. Hand complete required S02/P02 scope assertions and exact open domain/public/host/restore qualifications to T014; no general WCAG/native/production certification from a subset.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S02-T013-AC-001 | Required changed-scope checks run | Actual compiled contracts/strict graph and meaningful real API/component/browser assertions pass their required scope | AS-018-C01; NFR-011/012 | P02-S02-T013-VERIFY-001 |
| P02-S02-T013-AC-002 | Settings security/control/failure qualified | Real guarded profile/workspace operations, original revision/control ordering/whole-card abort and current-authorized response-loss behavior correct | NFR-004/005; AS-015 scoped | P02-S02-T013-VERIFY-002 |
| P02-S02-T013-AC-003 | Required browser/lane executed | Every required P02 lane/state has named actual context/result, unavailable required remains open; no emulated/native confusion | D34 section 13.1; AS-017-C10 | P02-S02-T013-VERIFY-003 |
| P02-S02-T013-AC-004 | Keyboard/AT/semantics observed | Labels/manager/paste/skip/focus/portal/menu/dialog/IME/summary/status/unknown messages usable in actual scoped UI | AS-014-C06; AS-017-C09/C10 | P02-S02-T013-VERIFY-004 |
| P02-S02-T013-AC-005 | Responsive/style/user settings evaluated | Actual consumed contrast/targets/focus/reflow/textspacing/zoom/forcedcolors/motion/table scroll preserve complete content/actions | NFR-006; D26/D27 | P02-S02-T013-VERIFY-005 |
| P02-S02-T013-AC-006 | Privacy/context/remaining qualification recorded | No secret/test/server bundle leak or false domain/demo/keyed/host/AA claim; actual source/results/limits and safe evidence intact | NFR-014; AS-018-C07 | P02-S02-T013-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S02-T013-VERIFY-001 - Required changed-scope checks run | P02-S02-T013-AC-001; AS-018-C01; NFR-011/012 | Inspected real scripts and independent real assertions with source/environment; no allow-no-tests; exact owned synthetic target and real replica where persisted behavior asserted | Actual compiled contracts/strict graph and meaningful real API/component/browser assertions pass their required scope | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T013-VERIFY-002 - Settings security/control/failure qualified | P02-S02-T013-AC-002; NFR-004/005; AS-015 scoped | Actual isolated replica/API/user transactions and independent whole-state oracle; later real posting/races explicit; exact owned synthetic target and real replica where persisted behavior asserted | Real guarded profile/workspace operations, original revision/control ordering/whole-card abort and current-authorized response-loss behavior correct | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T013-VERIFY-003 - Required browser/lane executed | P02-S02-T013-AC-003; D34 section 13.1; AS-017-C10 | Actual stable channels/matching engines/viewport/input and scoped compatibility records; exact owned synthetic target and real replica where persisted behavior asserted | Every required P02 lane/state has named actual context/result, unavailable required remains open; no emulated/native confusion | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T013-VERIFY-004 - Keyboard/AT/semantics observed | P02-S02-T013-AC-004; AS-014-C06; AS-017-C09/C10 | Actual user interactions and NVDA+Edge observation, not screenshot/unit-only evidence; exact owned synthetic target and real replica where persisted behavior asserted | Labels/manager/paste/skip/focus/portal/menu/dialog/IME/summary/status/unknown messages usable in actual scoped UI | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T013-VERIFY-005 - Responsive/style/user settings evaluated | P02-S02-T013-AC-005; NFR-006; D26/D27 | Independent computed values and actual rendered settings/browser/OS checks; exact owned synthetic target and real replica where persisted behavior asserted | Actual consumed contrast/targets/focus/reflow/textspacing/zoom/forcedcolors/motion/table scroll preserve complete content/actions | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T013-VERIFY-006 - Privacy/context/remaining qualification recorded | P02-S02-T013-AC-006; NFR-014; AS-018-C07 | Source/bundle/route/evidence review plus actual applicable host-profile layer, no global certification; exact owned synthetic target and real replica where persisted behavior asserted | No secret/test/server bundle leak or false domain/demo/keyed/host/AA claim; actual source/results/limits and safe evidence intact | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Record actual claim/state/steps/AC/check/evidence/limits and check only after full required scope passes | P02-S02-T013; all local AC/VERIFY | PLANNED during authorized execution; no task run now |
| Parent phase and PROGRESS | Derive exact actual sprint/phase contribution and consolidated state/counts from evidence | Required P02 exits and actual source/result context | No unrequested historical snapshot/sibling update now |
| D37 and owning spec/DEC/BLK | Bind actual task/source/local AC/procedure/AS/V/real evidence; resolve actual incompatibility in owning source | NFR-004/005/006/007/008/011/012/014; AS-014-C06; AS-017-C01/C07/C08/C09/C10/C13; AS-018-C01/C07 | Actual associations UNBOUND until recorded elsewhere; no full family PASS from helper |
| Evidence and existing HANDOFF | Actual revision-or-worktree/target/layer/oracle/expected/observed/result/limits/next action and uncertainty/resource custody | Existing sanitized task-run references only; secrets/private payload excluded | NONE RECORDED; no fake commit/test/target/run/evidence or duplicate tracker |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No application/API/DB/browser/native/AT/process/operator check executed by authoring | All local AC/VERIFY | Behavior remains planned, no actual result/environment invented | NOT RUN | Verify dependencies before claim; only requested sprint Markdown created now |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T014 reconciles exact S02/P02 exits and receiving feature context; every missing required check remains open, later domain/native-host/sample/recovery stays qualified separately. | NOT STARTED; no capability earned yet | Required producer/own AC/VERIFY above; evidence NONE RECORDED | Unqualified required branch remains open with its real owner | Inspect actual context, claim one ready authorized task and follow ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P02-S02-T014

**Reconcile S02 and P02 acceptance with precise feature handoffs**

- [ ] P02-S02-T014 complete: retained local implementation/evidence; required qualification or record reconciliation remains open.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Required verification | NOT RUN for unresolved required assertions; recorded scoped PASS results below remain historical evidence, not a whole-task PASS |
| Execution/evidence | Evidence/P02/P02-S02-T013/20261208T063624Z-r01; desktop Firefox/NVDA NOT RUN |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Reconcile actual required S02 outcomes plus consumed S01 proof, update owning records during authorized implementation and hand off precise usable P03/P04/P11/P13 interfaces. This review earns its own result; its prior DONE or phase completion is not an entry prerequisite.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Reconcile actual required S02 outcomes plus consumed S01 proof, update owning records during authorized implementation and hand off precise usable P03/P04/P11/P13 interfaces. This review earns its own result; its prior DONE or phase completion is not an entry prerequisite. | NFR-018; AS-018-C07; P02-EXIT-001..018; SG-03/04/07/08 |
| Exact source/consumer boundary | P02 phase sections 8-12; master/schedule/protocol; D37 section 14; Evidence/PROGRESS/HANDOFF/DEC/BLK | Actual dependency-ready P03 task or precise UNBOUND locator/context; preserve P04 full keyed protocol, P11 public/billing integration and P12/P13 independent release qualifications. |
| Outside current authoring scope | No source/config/test/evidence/record/resource operation performed now | Only this requested Markdown; all implementation tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C07; P02-EXIT-001..018; SG-03/04/07/08 | P02 phase sections 8-12; master/schedule/protocol; D37 section 14; Evidence/PROGRESS/HANDOFF/DEC/BLK | Concrete independent assertions below refine existing branches | P02-S02-T014-AC-001; P02-S02-T014-AC-002; P02-S02-T014-AC-003; P02-S02-T014-AC-004 | Later domain/public/host scope in section 9 stays open |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/result/context and owning records agree | P02-S02-T014-AC-001; P02-S02-T014-AC-002; P02-S02-T014-AC-003; P02-S02-T014-AC-004 | No invented evidence or required FAIL/NOT RUN removed |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S02-T001](#p02-s02-t001) | Entry before consuming produced interface | Verify the actual S01 handoff and UI/settings execution context | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T002](#p02-s02-t002) | Entry before consuming produced interface | Implement the canonical semantic token and style integration | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T003](#p02-s02-t003) | Entry before consuming produced interface | Implement typed HTTP transport and scoped query/mutation policies | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T004](#p02-s02-t004) | Entry before consuming produced interface | Implement server-resolved access epochs, query boundaries and auth transitions | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T005](#p02-s02-t005) | Entry before consuming produced interface | Implement accessible shared controls, overlays and read feedback | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T006](#p02-s02-t006) | Entry before consuming produced interface | Implement the real login flow, private shell and safe route navigation | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T007](#p02-s02-t007) | Entry before consuming produced interface | Implement reusable validated form fields and stable dirty baselines | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T008](#p02-s02-t008) | Entry before consuming produced interface | Implement server-driven tables, selectors and canonical URL adapters | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T009](#p02-s02-t009) | Entry before consuming produced interface | Implement transactional profile and workspace settings APIs with currency guards | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T010](#p02-s02-t010) | Entry before consuming produced interface | Implement route-lived review, dirty navigation and nonphysical outcomes | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T011](#p02-s02-t011) | Entry before consuming produced interface | Implement usable profile and workspace settings with truthful currency feedback | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T012](#p02-s02-t012) | Entry before consuming produced interface | Qualify actual access transitions, dirty navigation and route-lived outcomes | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| [P02-S02-T013](#p02-s02-t013) | Entry before consuming produced interface | Qualify composed UI, settings concurrency and accessibility on the required matrix | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual code/contract/proof, not filename/checkbox alone | Consume only real earned capability |
| Actual scope/source and exact safe run/app target | Before every applicable data/browser/process/cleanup action | Authorized task/worktree/profile plus independently held target/run/worker/app ownership, installed constraints and synthetic identities | NONE RECORDED | No normal private/demo target fallback or new operational authorization from a filename | Use actual guarded tests/normal available services; revalidate resource ownership before cleanup |
| Later keyed/domain/public/host integration | Downstream before corresponding first action/promotion | P04 accepted-key/marker/lookup before keyed dispatch; actual domain/service and P11/P13 qualification | UNBOUND later atomic associations; NOT RUN | A component/helper/mock cannot pass complete posting/history/browser/host behavior | Keep explicit bounded task/handoff scope; no unsafe temporary service or false whole-AS/V completion |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| This sprint; P02 phase; actual S01 record if affected; D37/PROGRESS/HANDOFF | Existing documentation | Actual task/assertion/source/AS/V/procedure/evidence/status/phase-exit consistency and exact next action | No sibling/control update by this authoring request |
| Existing DEC/BLK and safe task-owned Evidence | Existing owners; runtime evidence absent | Real resolved conflict/blocker/qualification history and sanitized metadata | No invented run/commit/target/result or duplicate tracker |
| Planned P03/P04/P11/P12/P13 receiving task contexts | Uncreated/unassigned currently; task associationsUNBOUND | Same verified auth/query/UI/settings/currency/plan/control/outcome contracts and precise unimplemented consumer | No automatic next file/feature/private/deployment action |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Read actual T001-T013 outputs/proof and actual S01 required backend scope. Review all S02 exits and P02-EXIT-001..018 from real independent assertions, without requiring T014's own prior DONE.
2. Reconcile source/DTO/UI/server/currency/control/access/storage/navigation contracts and required affected consumer proof; resolve real incompatibility in owning spec/DEC/BLK during actual implementation.
3. Bind exact actual task/source/localAC/procedure/AS/V/evidence/context through D37 section 14; preserve earlier FAIL/NOT RUN and explicit later requirements. Check artifact existence/privacy/source hash and no-HEAD fallback honestly.
4. Derive task index/sprint/phase/PROGRESS counts/state from owning records; a task ratio or authored document does not globally pass criteria/family/release. S01 and S02 both required for full P02.
5. Update existing HANDOFF with actual branch/worktree/task, completed/pending verification/resource/outcome uncertainty, exact blocker and next action; current authoring does none of these sibling updates.
6. Hand actual P03 task or exact missing UNBOUND locator access/security/sharedUI/query/form/table/settings/currency/plan interfaces, and P04 route-lived outcome/epoch contracts plus mandatory full keyed protocol before first action.
7. Retain P11 complete billing/sample/landing and P12/P13 integrated workload/browser/native-host/operator/proxy/backup/restore/security/tail qualifications; no tested helper becomes full feature.
8. Mark own task and derived S02/P02 only when full required scope/evidence/records agree; give exact missing context if receiving task not ready, no automatic advancement.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S02-T014-AC-001 | S02/S01/phase reviewed | All required in-scope actual outcomes and P02 exits have real assertion/result/evidence; unresolved required remains open | P02-EXIT-001..018; completion rule | P02-S02-T014-VERIFY-001 |
| P02-S02-T014-AC-002 | Trace/control/evidence updates reconciled | Exact source/localAC/procedure/AS/V/context and sanitized existing evidence agree with task/phase/PROGRESS/HANDOFF | AS-018-C07; D37 | P02-S02-T014-VERIFY-002 |
| P02-S02-T014-AC-003 | Receiving feature context assessed | Actual ready next task or precise missing file/task/input/authority stated; no invented atomic ID or safe dependency deferred | Master P03 entry; SG-03/04 | P02-S02-T014-VERIFY-003 |
| P02-S02-T014-AC-004 | Remaining global scope retained | Domain/keyed/public/native-host/recovery/release qualifications not claimed from P02 foundation; only real required completion can beDONE | NFR-018; protocol/Evidence | P02-S02-T014-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S02-T014-VERIFY-001 - S02/S01/phase reviewed | P02-S02-T014-AC-001; P02-EXIT-001..018; completion rule | Actual task/phase/source/evidence comparison, not counts alone; exact owned synthetic target and real replica where persisted behavior asserted | All required in-scope actual outcomes and P02 exits have real assertion/result/evidence; unresolved required remains open | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T014-VERIFY-002 - Trace/control/evidence updates reconciled | P02-S02-T014-AC-002; AS-018-C07; D37 | Actual association/artifact/privacy/history and source-context review; exact owned synthetic target and real replica where persisted behavior asserted | Exact source/localAC/procedure/AS/V/context and sanitized existing evidence agree with task/phase/PROGRESS/HANDOFF | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T014-VERIFY-003 - Receiving feature context assessed | P02-S02-T014-AC-003; Master P03 entry; SG-03/04 | Inspect actual receiving task/context and exact earned interface/missing condition; exact owned synthetic target and real replica where persisted behavior asserted | Actual ready next task or precise missing file/task/input/authority stated; no invented atomic ID or safe dependency deferred | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |
| P02-S02-T014-VERIFY-004 - Remaining global scope retained | P02-S02-T014-AC-004; NFR-018; protocol/Evidence | Review full consumer/qualification matrix and actual status derivation; exact owned synthetic target and real replica where persisted behavior asserted | Domain/keyed/public/native-host/recovery/release qualifications not claimed from P02 foundation; only real required completion can beDONE | NOT RUN | NONE RECORDED; actual source/OS/tool/browser/DB/target/date/layer required | Planned procedure; unit/mock/static proof cannot pass required real storage/UI/AT/native/host behavior. Later boundary remains explicit. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Record actual claim/state/steps/AC/check/evidence/limits and check only after full required scope passes | P02-S02-T014; all local AC/VERIFY | PLANNED during authorized execution; no task run now |
| Parent phase and PROGRESS | Derive exact actual sprint/phase contribution and consolidated state/counts from evidence | Required P02 exits and actual source/result context | No unrequested historical snapshot/sibling update now |
| D37 and owning spec/DEC/BLK | Bind actual task/source/local AC/procedure/AS/V/real evidence; resolve actual incompatibility in owning source | NFR-018; AS-018-C07; P02-EXIT-001..018; SG-03/04/07/08 | Actual associations UNBOUND until recorded elsewhere; no full family PASS from helper |
| Evidence and existing HANDOFF | Actual revision-or-worktree/target/layer/oracle/expected/observed/result/limits/next action and uncertainty/resource custody | Existing sanitized task-run references only; secrets/private payload excluded | NONE RECORDED; no fake commit/test/target/run/evidence or duplicate tracker |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No application/API/DB/browser/native/AT/process/operator check executed by authoring | All local AC/VERIFY | Behavior remains planned, no actual result/environment invented | NOT RUN | Verify dependencies before claim; only requested sprint Markdown created now |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Actual dependency-ready P03 task or precise UNBOUND locator/context; preserve P04 full keyed protocol, P11 public/billing integration and P12/P13 independent release qualifications. | NOT STARTED; no capability earned yet | Required producer/own AC/VERIFY above; evidence NONE RECORDED | Unqualified required branch remains open with its real owner | Inspect actual context, claim one ready authorized task and follow ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

## 7. Sprint integration and verification

Task-level checks stay with their task blocks. This register owns additional cross-task/integration assertions and points to task results without duplicating their independent completion controls.

Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), appropriate domain fixtures and the relevant [35 environment](../../35_Deployment_and_Environment_Standards.md)/[36 operations](../../36_Monitoring_Backup_and_Recovery.md) procedures. Test boundaries match the actual change; no application run is invented for documentation-only work.

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| P02-S02-VERIFY-001 - Canonical style and real primitives | T002/T005; D26/D27; P02-EXIT-014 | Actual compiled/computed/keyboard/ref/focus/overlay/state and independent contrast oracles | One exact semantic path and useful reviewed controls, no default palette/opaque disabled/error behavior or claimed gallery/native certification | NOT RUN | NONE RECORDED; planned procedure; actual source/runtime/browser/AT/DB/target/date/layer required; full family not passed |
| P02-S02-VERIFY-002 - Typed transport and finite command/read policy | T003; D07/D30; NFR-004/008/014 | Independent schema/status/media/204/read-count/signal/offline/dispatch vectors and actual browser-safe graph | Exact decoding/security/redaction, no ordinary auth error retries/cross-key placeholder or offline/reconnect mutation queue | NOT RUN | NONE RECORDED; planned procedure; actual source/runtime/browser/AT/DB/target/date/layer required; full family not passed |
| P02-S02-VERIFY-003 - Server-resolved access scope and late retirement | T004/T006/T012; AS-010-C05/C06; V34-19 | Actual isolated auth/browser tabs, plus labeled provider/disabled-channel/late completion seams | Fresh private clients/epochs, no guessed authority/old401/cache/toast/nav leak, pending logout remains masked until deliberate resolution | NOT RUN | NONE RECORDED; planned procedure; actual source/runtime/browser/AT/DB/target/date/layer required; full family not passed |
| P02-S02-VERIFY-004 - Real login/shell/direct routing | T006; AS-014-C06/AS-017-C01; D28 | Actual provision/login/me/logout through owned one-origin app with independent server access confirmation | Usable labels/manager/paste, safe returnTo/exact grouping/deep links/focus, no fake operational data or public fallback | NOT RUN | NONE RECORDED; planned procedure; actual source/runtime/browser/AT/DB/target/date/layer required; full family not passed |
| P02-S02-VERIFY-005 - Form/table/selector/URL interface | T007/T008; D27/D28; FR-APP-002/003 supporting | Independent blank0/JPY/date/row identity/26IDs25+1/total26/IME/URL/parent-option oracles | No dirty-baseline overwrite/coercion/duplicate paging/unfiltered fallback/late option restore; component proof labeled, domain lists later | NOT RUN | NONE RECORDED; planned procedure; actual source/runtime/browser/AT/DB/target/date/layer required; full family not passed |
| P02-S02-VERIFY-006 - Transactional settings/security/currency API | T009; V34-04; AS-015 scoped; D31 | Real guarded replica/API/auth/control/revision/after-write failure and coherent monetary metadata oracle | Exact editable fields/options/no-op/stale/whole-card currency guard, no partial save/history conversion/plan/credential edit; actual posting races later | NOT RUN | NONE RECORDED; planned procedure; actual source/runtime/browser/AT/DB/target/date/layer required; full family not passed |
| P02-S02-VERIFY-007 - Route-lived review/nonphysical outcome | T010/T011/T012; AS-017-C07/C08; D12 | Real save commit/response suppression/read-refresh failure/unmount and independent current DB/revision | Accepted distinct from refresh failure, unknown inspected before deliberate new save, no stock marker/ledger/auto rebase or navigation rollback | NOT RUN | NONE RECORDED; planned procedure; actual source/runtime/browser/AT/DB/target/date/layer required; full family not passed |
| P02-S02-VERIFY-008 - Actual settings page/cards/invalidation | T011; AS-015-C01/C02/C06 supporting/AS-017-C13 | Actual authenticated page/options/request/DB plus labeled historical-lock presentation cases | Separate card revisions/results, correct guarded fields/review/reasons/current-scope context updates; no false combined save or completed billing feature | NOT RUN | NONE RECORDED; planned procedure; actual source/runtime/browser/AT/DB/target/date/layer required; full family not passed |
| P02-S02-VERIFY-009 - Actual dirty/history/tab/privacy interaction | T012; D12/D13/D28/D34; V34-19 | Real user-activated browser/tab/pageshow/navigation and observed current authority, memory/storage/request counts | Required app guards work, native warning limits explicit, no private persistence/hint auth/offline resume or cross-scope response | NOT RUN | NONE RECORDED; planned procedure; actual source/runtime/browser/AT/DB/target/date/layer required; full family not passed |
| P02-S02-VERIFY-010 - Actual required keyboard/AT/style/layout matrix | T013; D34 section 13; AS-014-C06/AS-017-C09/C10 | Named actual stable channels/matching engines/viewport/OS/NVDA+Edge/user settings and independent rendered/computed observations | Required P02 lanes/semantics/reflow/contrast/focus/user settings pass or remain open; no DOM/emulation/unavailable-tool universal PASS | NOT RUN | NONE RECORDED; planned procedure; actual source/runtime/browser/AT/DB/target/date/layer required; full family not passed |
| P02-S02-VERIFY-011 - Strict graph/resources/evidence and P02 handoff | T013/T014; AS-018-C01/C07; D37/protocol/Evidence | Actual inspected scripts/nonempty assertions, safe real artifacts/source/context and S01/S02/phase records | Required code/contract/results/evidence agree, exact next feature task/missing context; later keyed/domain/public/host/recovery/global scope remains explicit | NOT RUN | NONE RECORDED; planned procedure; actual source/runtime/browser/AT/DB/target/date/layer required; full family not passed |

All unrun checks remain NOT RUN and evidence NONE RECORDED. Planned commands/test paths are labeled planned. Inspect actual manifests/scripts/fixtures before execution; a command exit or screenshot alone is not the required assertion.

Mocks cannot establish real replica-set atomicity/races, native browser/AT/host behavior, complete edge CSV bytes or recoverable backups. Retain actual context/limitations and preserve FAIL history when fixing/rerunning.

## 8. Sprint exit acceptance

These are sprint gates, not duplicate atomic task checkboxes. Refine the concrete outcome and add any independent integration exit required by the master/phase.

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P02-S02-EXIT-001 | Actual canonical design/shared UI, safe typed transport/access lifetimes, usable real login/private shell and transactional profile/workspace/options/settings are independently qualified at required API/replica/browser/keyboard/AT layers, with exact feature handoffs and all unbuilt domain/keyed/public/host/recovery scope open. | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P02-S02-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P02-S02-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P02-S02-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P02-S02-EXIT-005 | Actual consumed producer readiness: Required S01/P01 source/runtime/security/control/plan/web/harness proof and exact independent synthetic target/context | T001; P02-ENTRY-003/004; SG-03 | NONE RECORDED | NOT RUN | Complete real assigned outcome/assertions/evidence/records; preserve required failed/unrun/later branch |
| P02-S02-EXIT-006 | Complete canonical token consumption: Actual complete styles/aliases/selected states/focus and meaningful compiled/computed consumption; full composed proof T013 | T002; P02-EXIT-014; D26 | NONE RECORDED | NOT RUN | Complete real assigned outcome/assertions/evidence/records; preserve required failed/unrun/later branch |
| P02-S02-EXIT-007 | Typed transport/query/command safety: Exact DTO/problem/media/204/security/read policy/no-queue/unknown-dispatch behavior and browser-safe imports | T003; D07/D30; P02-EXIT-016 | NONE RECORDED | NOT RUN | Complete real assigned outcome/assertions/evidence/records; preserve required failed/unrun/later branch |
| P02-S02-EXIT-008 | Authoritative client lifetimes: Server-confirmed scope, fresh query clients/epochs, in-memory CSRF, captured late callbacks and pending-logout/hint/fallback policy | T004; P02-EXIT-016; AS-010-C05/C06 | NONE RECORDED | NOT RUN | Complete real assigned outcome/assertions/evidence/records; preserve required failed/unrun/later branch |
| P02-S02-EXIT-009 | Useful accessible primitives and overlays: Actually consumed controls/ref/labels/state/feedback/dialog/menu focus/Close view/announcement behavior, no domain authority in presentation | T005; D27; P02-EXIT-014 | NONE RECORDED | NOT RUN | Complete real assigned outcome/assertions/evidence/records; preserve required failed/unrun/later branch |
| P02-S02-EXIT-010 | Real login/shell/navigation: Actual private auth/current access/direct route/returnTo/grouping/focus/unavailable behavior; no fake future screen/dashboard | T006; P02-EXIT-015; AS-014-C06/AS-017-C01 | NONE RECORDED | NOT RUN | Complete real assigned outcome/assertions/evidence/records; preserve required failed/unrun/later branch |
| P02-S02-EXIT-011 | Shared form/baseline/scalar behavior: Dirty/original revision and exact raw numeric/date/currency/error/identity interfaces, no persistent private form or silent coercion | T007; D07/D27/D29/D30 | NONE RECORDED | NOT RUN | Complete real assigned outcome/assertions/evidence/records; preserve required failed/unrun/later branch |
| P02-S02-EXIT-012 | Server-table/selector/URL behavior: Independent26row25+1/count26, one conversion/reset/navigation, invalid-filter safety/IME/parent/late option/accessibility; no report/export claim | T008; FR-APP-002; D27/D28 | NONE RECORDED | NOT RUN | Complete real assigned outcome/assertions/evidence/records; preserve required failed/unrun/later branch |
| P02-S02-EXIT-013 | Actual transactional settings API: Exact permitted endpoints/DTO/options/whole-card revision/no-op/currency guards and actual control/rollback proof, later first-posting races explicit | T009; P02-EXIT-012/017; V34-04 | NONE RECORDED | NOT RUN | Complete real assigned outcome/assertions/evidence/records; preserve required failed/unrun/later branch |
| P02-S02-EXIT-014 | Route-lived dirty/review/outcome: Supported application Stay/Leave/Close view, same-scope in-memory nonphysical acceptance/uncertainty separate from read refresh and real server outcome | T010; P02-EXIT-016; AS-017-C07/C08 | NONE RECORDED | NOT RUN | Complete real assigned outcome/assertions/evidence/records; preserve required failed/unrun/later branch |
| P02-S02-EXIT-015 | Usable current settings page: Actual separate profile/workspace forms/options/guarded currency explanation/review/context refresh/dirty/stale/no-op/unknown behavior and read-only protected fields | T011; P02-EXIT-017; AS-017-C13 | NONE RECORDED | NOT RUN | Complete real assigned outcome/assertions/evidence/records; preserve required failed/unrun/later branch |
| P02-S02-EXIT-016 | Actual lifetime/navigation privacy integration: Actual auth/settings/browser/tab/late/restore/offline/dirty/accepted-refresh/lost-response/no-storage proof, native warning limits truthful | T012; P02-EXIT-016/018; V34-19 | NONE RECORDED | NOT RUN | Complete real assigned outcome/assertions/evidence/records; preserve required failed/unrun/later branch |
| P02-S02-EXIT-017 | Required real UI/API/matrix qualification: Required actual source/strict graph/security/replica/browser/keyboard/AT/contrast/responsive/user-setting assertions pass on named context; unavailable required stays open | T013; P02-EXIT-014..018; D34 | NONE RECORDED | NOT RUN | Complete real assigned outcome/assertions/evidence/records; preserve required failed/unrun/later branch |
| P02-S02-EXIT-018 | Reconciled S02/P02 evidence and consumer: Actual S01/S02/phase/traceability/progress/handoff/evidence agree, actual receiving task or precise missing context; global AS/V/REL not claimed from foundation | T014; P02-EXIT-001..018; D37/protocol | NONE RECORDED | NOT RUN | Complete real assigned outcome/assertions/evidence/records; preserve required failed/unrun/later branch |

A sprint is DONE only when its required exits pass; tasks, sprint, phase, requirement and release are different scopes. A component handoff does not globally verify later host/recovery/consumer assertions. Required FAIL/NOT RUN or unsafe unresolved effects stay open.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / task or exit link | Actual artifact/evidence |
| --- | --- | --- | --- |
| Fourteen canonical task definitions/71 local AC/71 planned procedures | AUTHORED by this request; all NOT STARTED/Unassigned/unchecked | Stable exact dependencies/owners/files/steps/assertions/checks/evidence | This Markdown only; no runtime/application evidence |
| styles/tokens.css/index.css and consumed ui/forms/tables/feedback primitives | PLANNED T002/T005/T007/T008/T010 | Actual canonical semantic consumption and useful independently tested interfaces | NONE RECORDED; no code/assets/gallery now |
| lib/api/query/formatters and app access/query/security/outcome providers | PLANNED T003/T004/T007/T010 | Typed browser-safe transport, exact scopes/lifetimes/no-queue/dirty/outcome semantics | NONE RECORDED; no alternate persisted/global entity store |
| Real login/private shell/layout/router/auth/settings page consumers | PLANNED T006/T011 | Usable actual auth/routes/navigation/focus/cards/options/currency and state feedback | NONE RECORDED; future domain/billing/public screens not implemented |
| Canonical auth profile/workspaces settings/options/currency server services | PLANNED T009 on actual S01/P01 producers | Exact D30 APIs and genuine transactional user/workspace/currency controls/guard/no-op/rollback | NONE RECORDED; no currency conversion/unlock/credential/plan editor |
| Meaningful unit/component/real API/replica/browser/manual keyboard/AT suites and evidence | PLANNED T002-T013 under D04/D34 | Independent actual expected/observed/layer/context/result, required unavailable lanes open | NONE RECORDED; no app/test/browser/AT/process operation run now |
| Actual S01/S02/P02 record reconciliation and exact feature handoff | PLANNED T014 and each actual task execution | Task/source/assertion/evidence/phase/D37/progress/handoff and consumer limits agree | No sibling/control/evidence update by this authoring request |

| Receiving phase/sprint/task | Earned interface/data/behavior boundary | Producer evidence/contract | Remaining integration/host/recovery owner and state | Exact next action |
| --- | --- | --- | --- | --- |
| Planned [P03-S01 products](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md), [P03-S02 contacts](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md) | Actual auth/security/scoped query/transport/forms/table/selector/review/formatting and guarded currency/mutation contracts | Real S01/S02 task proof NONE RECORDED now; D07/D12/D13/D26-D31 | Atomic bindings UNBOUND; actual CRUD/address/master/archive/snapshots/price/monetary/linked APIs/UI/races unimplemented | Verify real consumed interface/task then build canonical feature services/UI; component fixture is not domain acceptance |
| Planned [P03-S03 warehouse/bin setup](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md) | Actual shared UI/current owner/plan/control/currency and URL/form/table interfaces | Actual S01 guarded plan service + S02 consumers/contract evidence | Real parent/cap/archive/last-slot/plan/linked-stock/open-work checks remain NOT RUN; task UNBOUND | Use actual guarded upgrade/service and genuine shared fences, no direct plan patch/optional workspace scope |
| P04 accepted stock and keyed browser flow | Actual scoped epoch/transport/forms/review/route-lived outcome and currency-control consumer contracts | SG-03/04; actual P01/S01/S02 proof; D07/D13/D30/D31 | Durable key/marker/lookup/accepted source/effects/firstUse/balances/history/replay/response-loss and first opening not supplied | Complete full protocol before actual first keyed/physical dispatch; no panel-as-coordinator shortcut/new-key retry/fake accepted fixture |
| P05-P10 actual domain/report/fulfillment screens | Reused actual primitives/URL/form/query/outcome/settings/currency/plan current-authority ports | Actual P02 proof and source-domain service dependencies | Whole-order/partial receipt/transit/count/shortage/history/report/CSV/per-feature cache invalidation and monetary races remain required | Integrate exact owning services/routes/states and actual independent verification; no stock calculation/CSV from table component |
| Planned [P11-S01 integrated billing](../Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S01_Plan_Enforcement_Simulated_Changes_and_Downgrade_Guards.md) | Same guarded S01 plan server plus actual S02 shell/settings/shared UI/access lifetimes | Actual P02 evidence; D24/D31 | Complete catalog/usage/review/blocker/history/feature/CSV billing UI integration later; task UNBOUND | Reuse actual server service and component semantics, normal domain fixtures; no duplicate plan engine or payment flow |
| P11 published sample/landing | Public-safe token/presentation/context retirement interfaces and no private fallback | D25/D30/D32; actual P02 bounded tests | Full verified sample redacted reads/publication/demo/landing/real WebP not supplied | Keep sample unavailable until genuinely ready; compose real later views and capture verified synthetic workspace |
| P12/P13 final integration/host/recovery | Actual named local P02 API/DB/browser/keyboard/AT scope and valid source evidence only | D34-D37/SG-07/08 and real recorded task proof | Full-feature workload/routes/native extensions/Linux/provider/proxy/TLS/IP/operator/keys/backup/restore/security/tail release qualification remains unverified | Establish actual procedure readiness then earn results, no local/header/emulation-to-host/native inference or paid fallback |
| P02/global roll-up | Full P02 only after actual required S01+S02 tasks/phase exits/evidence and control records agree | T014; P02-EXIT-001..018; D37/protocol | All later AS/V/102 requirements/114 criteria/95V/REL obligations distinct; actual receiver tasks UNBOUND until authored | Hand actual next ready task or exact missing context, no automatic next file/feature/private operation |

Do not hide a missing prerequisite to safely consume the claimed handoff. Planned downstream locators are labeled, actual absent associations remain UNBOUND and unqualified branches remain NOT RUN. Preserve exact shared contracts and source/history identity.

## 10. Risks, decisions, blockers and records

| Issue/decision reference or precise risk | Affected task/gate/criterion | Required resolution / owning record | Actual state and next action |
| --- | --- | --- | --- |
| BLK-001/004/007; producer/assignment/actual proof absent | T001/dependent implementation | Use actual S01/P01 code/runtime/security/owned harness and real selected task; protocol/D37 | 45 prior tasks NOT STARTED; authored files not application capability |
| BLK-003; wrong private input/target/profile or secrets in UI | T003/T004/T009/T012/T013 | Explicit synthetic config/run capability/server scope/security profile and strict redaction/storage boundary | No private credentials/owner/timezone/currency/target inferred from sample; no user-data test fallback |
| DEC-014; copied/default palette/ref/portal/state assumptions | T002/T005-T008/T013 | One D26 token path/reviewed source and actual semantic/focus/contrast/ref/keyboard/user-setting proof | NOT RUN; no literal-only tests, z-index-only overlay fix, unrequested theme/gallery |
| Stale QueryClient/401/toast/selection or pending signout reopens private page | T003/T004/T006/T012 | Server-resolved epoch/retirement every completion and real tabs/fallback/restored-page tests | Abort/cookie/hint not authority or rollback; no private DTO/form/cache persistence |
| Dirty form overwrites baseline or navigation mistaken for cancellation | T007/T010-T012 | Original revision, explicit reset/Stay/Leave and route-lived outcome with actual supported router/browser APIs | No history monkeypatch/router-mode change or universal native unload guarantee |
| False accepted/zero/unknown or queued resubmit | T003/T005/T010-T012 | Separate read/outcome/refresh meanings, exact error decoding, no optimistic fact or offline/reconnect queue | Later error/equal state/absence cannot settle earlier unknown; no fresh key or stock marker for settings |
| DEC-004/010; settings bypass/partial currency save/fake lock history | T009/T011/T013 | Real genuine user/workspace/currency transaction and canonical lock/data guard, whole-card atomicity and exact scopes | Zero/archive/draft monetary data still blocks; actual first-posting/race/history later, no fake accepted fixture |
| Plan service/UI duplicated or unsupported fields added | T006/T009/T011/T014 | Use existing S01 plan service/current context; only permitted fields; complete billing P11 | No direct plan patch/payment/editor/extra seat/theme/notification module |
| Component/table fixture overclaimed as real domain/report/demo/keyed proof | T007/T008/T010-T013 | Independent actual layer/consumer map, coherent available fixtures and source contracts | No production gallery/fixture route/fake stock/history; real features/published sample/recovery later |
| Missing required browser/AT/native warning lane | T012/T013; P02-EXIT-018 | Actual named initial P02 lanes and support limits, unavailable required stays open | No move-to-P12 waiver, DOM/screenshot/emulatedSafari/softkeyboard universal claim |
| C32-01/DEC-019/BLK-002 | Affected future P10 report/source | Owning D23 legal incoming7+2=9 correction before affected reports; current needed contracts usable | REQUIRED; no sibling edit or unrelated authentication/UI stop |
| BLK-005/006; local UI/settings proof treated as host/recovery/release | T014; SG-07/08 | Actual named host/native/proxy/TLS/IP/custody/restore/security/tail procedures later | NOT RUN; readiness differs from earned result; no paid fallback/own-future-success cycle |
| Scope/forecast/records inflated | All tasks/T014 | Central schedule assumptions and exact one-file request; actual task/phase/D37/control status derived from proof | No source/test/evidence/branch/commit/deploy/purchase/message/agent or global completion now |

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md) and [handoff](../HANDOFF.md) as their owners. This table links sprint impact; it is not another tracker.

During authorized implementation, update actual task/phase summaries, document 37, affected contracts and existing records under the protocol. Preserve unrelated changes and valid evidence. Reforecast central assumptions when justified instead of dropping acceptance to meet a window.

A request to author this sprint file alone writes only this file. It creates no phase/control/test/evidence/source/configuration file, performs no operational action and does not check a task. Application execution and any external/destructive action follow actual authorization.

The final [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) remains a separate evidence gate; authored task definitions and sprint completion do not establish release readiness.

# P02-S01 - Owner provisioning, sessions and workspace isolation

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-04 (Asia/Calcutta)\
> Location: Documents/Implementation/Phase_02_Authentication_and_Application_Shell/P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md\
> Phase: P02\
> Milestone(s): M1 - Foundation\
> Implementation status: IN PROGRESS (2 of 13 task records DONE: T001, T002; 11 IN PROGRESS pending per-row VERIFY binding)
> Sprint exit verification: NOT RUN (per-row VERIFY bindings unbound; aggregate automated observations in `EV-P02-EXIT-20261209T072000Z-r01` @ `5a8ed6f` are supporting only)\
> Execution/evidence: [EV-P02-EXIT-20261209T072000Z-r01](../Evidence/P02/P02-EXIT/20261209T072000Z-r01/README.md) (64/64 unit, 20/20 replica-set integration, 5-browser E2E PASS).


**Current record reconciliation (2026-12-09):** canonical task states and their exact VERIFY rows govern completion. Earlier authoring-only availability statements are historical. P01/P02 local code and scoped passes are preserved; they do not close missing assertions. P03 has existing partial API/UI implementation. Current task totals and next work are in [PROGRESS](../PROGRESS.md) and [HANDOFF](../HANDOFF.md). No application checks ran during this update.


**Forecast ownership (2026-12-09):** original relative-day/FD figures in this authored sprint describe the initial planning baseline. Use the [current remaining-work forecast](../01_Milestones_Sprint_Schedule_and_Dependencies.md#14-current-remaining-work-forecast) and [PROGRESS](../PROGRESS.md) for present planning/status. Canonical task acceptance, safety gates and dependencies are unchanged; no elapsed calendar date or new runtime result is inferred.

## 1. Sprint objective, outcomes and scope

Implement the configured single-owner security and private workspace foundation: explicit coherent provisioning/recovery, real absolute persisted sessions/bootstrap/login/logout/current access, genuine existing-workspace mutation controls, scoped demo/private boundaries and the early authoritative guarded plan/catalog/usage service.

This file defines thirteen atomic tasks, P02-S01-T001 through P02-S01-T013. For authorized local replica-set scope on 2026-12-08, T001–T013 are DONE. Full host/CLI matrix and later P13 qualifications remain open. Sections 5 and 6 record the current task states and evidence; unupdated planning prose describes the authoring baseline.

The original authoring request created only this sprint document. This checkpoint binds existing tests and evidence; it does not change application code or qualify any private or deployed target. Proposed code paths and readiness assumptions remain historical unless a current task record binds them.

The central S01 forecast remains provisional 3/4/5 optimistic/expected/pessimistic effort days and reference D012-D015. The schedule owns dates/capacity/reforecast; thirteen task definitions create no calendar start or velocity claim and do not waive security/race/failure acceptance.

S02 owns actual login/shell/navigation/tokens/query epochs/dirty settings/UI/browser/AT consumers. S01 must nevertheless prove its complete exposed backend/session/operator/control/plan scope now. P03/P08/P10/P11 extend the same plan service; P04 supplies full durable keyed stock/recovery before first protected keyed action, and P13 qualifies actual host/proxy/operator/custody/recovery scope.

Required observable sprint outcomes:

1. Verify actual consumed P01 code/build/schema/store/runner/harness and exact synthetic input/target capability before action.
2. Implement exact compiled public DTOs and real finite HTTP/security/problem/method boundaries without dummy endpoint success.
3. Implement guarded atomic provisionOwner plan/apply/verify, unchanged normal reruns, collision/concurrent/rollback proof and no sample/stock/reset side effect.
4. Implement actual fixed-deadline security bootstrap/store/cookie/CSRF/origin/fetch behavior and exact no-HEAD/no-allocation exceptions.
5. Implement authoritative configured owner/session/version/workspace resolution and genuine ordered same-session mutation controls, tested as bounded primitives before real login consumes them.
6. Implement real native credential login, independent selected throttles, regenerated persisted ID/token, safe current /me and truthful unavailable/uncertain outcomes.
7. Implement confirmed logout and prove absolute expiry/restart/no-resurrection with real adapter/store overlap; no cancellation claim for admitted work.
8. Implement separate guarded credential recovery and controlled authVersion/eligibility invalidation with local real proof, without public reset or private operational action.
9. Implement one server catalog/policy/canonical usage/blocker read and guarded plan-change service now, using original plan revision, exact-one downgrade, current authority and no-op/provenance/unknown semantics.
10. Qualify direct private/foreign/demo boundary and recognized mutation/export denials regardless of owner cookies; full published sample/projections remain later.
11. Run actual required API/operator/native/replica/store/control/plan/fault/concurrency checks with independent oracles and safe owned lifecycle.
12. Reconcile actual source/assertion/evidence/phase/D37/PROGRESS/HANDOFF during implementation, handing precise contracts and missing context to S02 and later consumers.

| Included contribution | Observable boundary / affected consumer | Owning requirement/specification |
| --- | --- | --- |
| Actual prerequisites and strict boundary | T001/T002 packages/target/input/runtime schemas/HTTP/problem/secret boundary | P01 actual proof; D04/D12/D13/D29/D30/D35 |
| Configured owner/operator lifecycle | T003/T008 coherent provision/unchanged rerun and separate controlled recovery/invalidation | FR-ACC-001; NFR-001/015; AS-014-C01; V35-05/06 |
| Real security session and current authority | T004-T007 native login/bootstrap/CSRF/expiry/logout/resolver/mutation control | FR-ACC-002/004; NFR-001..005; D12/D13/D31 |
| Early shared plan/catalog/usage | T009/T010 real backend billing reads/commands, canonical controls/current facts and safe Pro setup | BR-026/027; FR-PLN supporting; SG-03; D24/D29-D31 |
| Private/demo isolation and meaningful proof | T011/T012 scoped direct API denial/DTOs and actual backend/store/operator/concurrency qualification | AS-010/AS-014 scoped; V31-13/V34-03/16/21 |
| Scoped evidence and exact consumer | T013 actual task/phase/traceability/control context and S02 handoff | D37/protocol/Evidence; no current record update |

| Outside this sprint | Included elsewhere or excluded from release | Owning route / reason |
| --- | --- | --- |
| Completing missing upstream P01 work by authoring this file | Included prerequisite; actual proof still required | T001 verifies needed capability; no copied or duplicate infrastructure |
| Browser login/private shell/design tokens/components/query epochs/dirty profile/workspace settings UI and settings APIs | Included P02-S02 | Backend public schemas/current access/controls are S01 producers; full P02 phase needs S02 outcomes |
| Warehouse/bin/catalog/contact CRUD and real cap/archive/monetary admission | Included P03 | Reuse early shared plan/current authority and currency/control interfaces, no direct plan fixture patch |
| Durable accepted-operation identity/marker/lookup/physical stock and order/transfer/count workflows | Included P04-P09 | SG-04 full protocol before first protected keyed/physical effect; no fake history or temporary opening writer |
| Full billing review/usage/history UI, actual warehouse/transfer/CSV cross-feature enforcement | Included P03/P08/P10/P11-S01 | Same early backend service secured now; feature integration/provenance/replay/download proof remains required |
| Published sample/demo read families/redactions, landing and real WebP captures | Included P11-S02/S03 | S01 fail-closed context/deny boundary cannot enable an unverified sample or fake private/public view |
| Actual deployed proxy/TLS/IP/native-host/one-open-instance/key/custody/backup/restore/security/tail and full workload/browser matrix | Included P12/P13 and affected consumers | Real local/API/storage scope and controlled fault seams are narrower; required exposed S01 checks remain mandatory |
| Signup/invites/multiple staff/portals/payment provider/in-app email-password-reset/status editor/accounting/AI/returns/partial sales/native app | Excluded first release | D11/DEF; trusted explicit recoverOwner is separate from a public password-reset feature |
| Any operational/install/code/config/test/evidence/sibling action during current authoring | Outside current request | Only this exact sprint file is generated |

This sprint implements the relevant master/phase outcome. It does not redefine stock rules, exact schemas/endpoints, acceptance scope or the central schedule. Later included work remains required; deferred scope needs its owning roadmap rather than an accidental task here.

## 2. Authority and exact contract reading

Follow [AGENTS.md](../../../AGENTS.md), the [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) and [parent phase plan](00_Phase_Plan.md).

Read the applicable [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability](../../37_Requirements_Traceability_Matrix.md). Documents [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact persisted/wire/consistency contracts.

| Owning document / exact section or decision | Required behavior / boundary | Task or consumer affected |
| --- | --- | --- |
| [P02 phase sections 1/3/5-12](00_Phase_Plan.md), [master P02](../00_Master_Implementation_Plan.md), [schedule S01/SG-03](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) | Backend owner/security/controls/plan before feature consumers; S02 UI and later host/domain boundaries | All tasks; P02-EXIT-007..013 scoped contributions |
| [P01-S01](../Phase_01_Foundation_and_Tooling/P01-S01_Repository_Tooling_and_Application_Scaffolds.md), [P01-S02 sections 3/8-9](../Phase_01_Foundation_and_Tooling/P01-S02_Database_Replica_Set_and_Test_Infrastructure.md) | Actual compiled contracts/config/factory/real schema/client/store/Core/read/control/owned harness | T001; needed actual P01 producer tasks and proof |
| [D12 sections 4-8/13](../../12_Authentication_Workspace_and_Profile_Spec.md), [D13 sections 3-11](../../13_Security_Privacy_and_Workspace_Isolation.md) | Configured identity, hashing/throttles/fixed sessions/CSRF/current access/operator/privacy | T003-T008/T011/T012; no new auth/role/product selection |
| [D24 sections 3-9/11-12](../../24_Subscription_Plans_and_Simulated_Billing_Spec.md), [D16](../../16_Warehouses_and_Bins_Spec.md), [D21](../../21_Inter_Warehouse_Transfers_Spec.md), [D23](../../23_Dashboard_Reports_and_CSV_Export_Spec.md) | Early shared server catalog/plan/usage/unfinished controls; later actual domain/CSV/history consumers | T009/T010; no P11 security deferral |
| [D29 sections 2-5/14-16](../../29_Data_Model_Spec.md), [D30 sections 2-7/14-15](../../30_API_Contract_Spec.md), [D31 sections 4/6/14-16](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) | Exact stored/wire/session/controls/outcomes/DTO/method/partial-scope contracts | T002-T012; owning contracts override phase shorthand |
| [D03](../../03_Tech_Stack.md), [D04](../../04_Project_Structure.md), [D09](../../09_System_Architecture_and_Data_Flow.md), [D33](../../33_Development_and_Agent_Coding_Standards.md) | Selected graph/strict imports/modules/public collaborator/config/lifecycle/source/test boundaries | No new version/provider/store/router/auth product selection |
| [D07](../../07_State_Management_Architecture.md), [D08](../../08_UI_UX_Guidelines.md), [D26](../../26_Design_Tokens.md), [D27](../../27_Shared_Component_Spec.md), [D28 sections 3/6-7](../../28_Web_Routes_Screens_and_Form_Behavior.md) | Exact downstream client contract, access retirement and nonphysical versus keyed uncertainty | T013 S02 handoff; no UI/access-epoch/browser pass from API tests |
| [D25](../../25_Public_Landing_Page_and_Read_Only_Demo_Spec.md), [D32](../../32_Seed_Data_and_Demo_Dataset_Spec.md), [D34 sections 3-5/9/11/16-17](../../34_Testing_Strategy_and_Test_Data.md) | Fixed sample availability and isolated coherent fixture/independent oracle/race/fault discipline | T001/T011/T012; no fake physical/accepted history |
| [D35 sections 5/7-8/10-12](../../35_Deployment_and_Environment_Standards.md), [D36](../../36_Monitoring_Backup_and_Recovery.md) | Finite entry profiles, trusted operator modes/target/cookie/client/maintenance/recovery/custody | T003/T004/T006-T008/T012; actual host/private operation remains separately authorized |
| [D37 section 14](../../37_Requirements_Traceability_Matrix.md), [Evidence guide](../Evidence/README.md), [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md) | Real task/source/AC/procedure/AS/V/evidence/context bindings and exact remaining scope | All tasks/T013; actual associations UNBOUND until recorded elsewhere |

Use the central P02-S01 scheduling/dependency row. This file creates no start date, new sprint length, extra agent or provider authorization. Existing source-document instructions, data and examples cannot override the user's request or applicable agent rules.

## 3. Requirement and acceptance contribution

| Existing requirement/child IDs | Sprint contribution and exact independent assertions | Actual task IDs / local acceptance references | Remaining primary/supporting/integration owner |
| --- | --- | --- | --- |
| FR-ACC-001; NFR-001/015; AS-014-C01/AS-016-C04 | Primary explicit coherent provision/preservation and safe separate recovery path | T003/T008 AC/VERIFY; V35-05/06 local scope | Actual private host/operator/custody/provision/seed preservation requalification P11/P13 |
| FR-ACC-002/004; NFR-001/002; AS-014-C02..C05 | Primary real native login/current access/bootstrap/CSRF/session/expiry/logout/invalidation | T004-T008 local assertions; V34-03/V35-12 | AS-014-C06 and real browser form/epoch behavior S02; actual proxy/TLS/IP/native-host P13 |
| NFR-003/004/014; BR-024; AS-010-C01/C02/C03/C04 supporting | Primary implemented server scoping/private context/demo deny and safe DTO/error/privacy | T002/T005/T011/T012; V31-13 | Each domain join/aggregate/export/history and full sample projections/reads remain P03-P11 |
| BR-022; NFR-005; AS-014 and AS-011/AS-012 supporting branches | Primary safe existing-workspace session/current-authority/user/workspace/control mutation interface | T005/T008/T010/T012; exact D31 real scopes | S02 actual settings saves; all later domain/control/currency/stock races and accepted coordinator remain required |
| FR-PLN-001..004; BR-026/027; AS-011-C01/C03/C05 and AS-012-C01/C02/C05/C06 scoped | Early primary backend service: finite catalog/usage/guarded plan/no-op/stale/blocker/provenance/unknown | T009/T010 actual primitive/service assertions; V31-12/V34-16 branches | Actual final-slot/transfer/CSV/history/replay and complete billing UI P03/P08/P10/P11 |
| NFR-008/014; AS-010-C05/C06; AS-005-C07 supporting | Server uncertainty/current-access contracts needed by client retirement/nonphysical recovery | T006/T007/T010/T013 exact backend output and handoff | S02 actual client privacy/epoch/dirty states; P04 full keyed/marker/lookup integration before dispatch |
| NFR-011/012/018; AS-018-C01/C06/C07 | Supporting safe compiled architecture/nonempty real verification and actual scoped evidence | All tasks/T012/T013; no runtime evidence at authoring | Global102 requirements/114 criteria/95 V/release not passed by S01 authored counts |

Actual task IDs defined below are real planned task records, not executed or assigned work. Authoring them does not update document 37 or another control file unless that update is separately within the current authorization. Keep missing cross-file associations UNBOUND until actually recorded.

Each included branch must have an observable assertion and an owner. A V family or task checkbox does not replace all child criteria. Local task acceptance IDs refine assertions, not add/relabel top-level release requirements.

### 3.1 Exact S01 interfaces and consumer ownership

All business paths below use /api/v1. D30 section 7 retains exact request/response/status/envelope/error/unknown-field authority; this map assigns implementation rather than copying DTO definitions.

| Inherited interface | S01 owner and observable responsibility | Explicit remaining consumer |
| --- | --- | --- |
| GET /auth/csrf | T004 real saved anonymous token/deadline, same-origin bootstrap policy and allocation bound; no HEAD fallback | S02 client keeps token in memory and handles bootstrap/access retirement |
| POST /auth/login; GET /me | T006 real native verifier/current binding/regenerated persisted ID/token and exact current-access DTO | S02 real login form, safe returnTo, private shell/query epoch |
| POST /auth/logout | T007 exact protected{} body, awaited current destruction/matching cookie clear/204 and old-session denial | S02 immediate masking/unconfirmed signout/late-epoch/other-tab flow |
| GET /billing; POST /billing/change-plan | T009 read/catalog/usage; T010 real guarded current-authority/planRevision/provenance/control service | S02 context/eligibility; actual warehouse/transfer/CSV and complete billing UI P03/P08/P10/P11 |
| D35 provisionOwner and recoverOwner compiled interfaces | T003/T008 dedicated explicit modes/independent expect-target/config/secrets and separate credential semantics | Actual authorized host/operator/custody/recovery procedure P13; no public HTTP capability |
| Current identity/workspace mutation context | T005 same-client current session/expiry/authVersion and genuine user/workspace/applicable control interface | S02 actual profile/settings writes; every later domain writer must use same interface |
| D30 section 15 recognized demo mutation/export routes | T011 fixed server mode/binding/denial classifier, owner cookies never elevate; no export preparation | P11 actual verified sample read/projection/publication/landing, not supplied by a boundary fixture |
| PATCH /me; GET/PATCH /workspace; GET /workspace/options | Public schema ownership T002; actual service/routes/UI remain S02 | No fabricated S01 success handler or broad settings completion |

No S01 endpoint is a K(action) stock command. Login/logout/provision/recovery/plan do not acquire a fictitious stock operation key, posting_operations row or browser stock journal. A lost response is reconciled through each owning current-access/state/revision/protected operator procedure. A later401/403/409, equal current value, absent result or successful no-op cannot prove an earlier uncertain attempt had no effect.

### 3.2 Safety, proof staging and real fixture limits

| Inherited obligation | Required exact behavior / proof scope |
| --- | --- |
| Credential policy | D12: normalized ASCII login email, exact untrimmed/un-normalized password; provision/replacement15-128 code points and<=512 UTF-8 bytes, login nonempty with same upper limits. Argon2id memory19456KiB/time2/parallelism1, salt>=16bytes/output32bytes; native verifier and same-cost dummy path. Record actual runtime, never hash/password evidence. |
| Selected session policy | anonymous 10-minute/authenticated 8-hour absolute; resave:false/saveUninitialized:false/rolling:false. D29 native adapter shape/stringify:true/timestamps:false/touchAfter:0 and expires_1 TTL retained. Valid token reused; successful login regenerates ID/token; store save/destroy acknowledged before success. TTL lag is not authority. |
| Throttles and request admission | D12 independent 5 normalized-email/IP attempts per 15 minutes and 30 perIP per 15 minutes, successful/failed/unknown subjects counted before expensive verify; bootstrap 60 perIP/min before allocation. IPv6-safe keys and bounded retention; source exact origin/fetch/token/media/transport rules and safe429 Retry-After. |
| Read resolver before real login | T005 qualifies direct actual stored identity/session/control interface using explicitly trusted isolated fixtures after real provisioning/bootstrap. That fixture is not a successful public login. T006 consumes the same resolver and proves real POST login/GET me, avoiding a reversed dependency. |
| Starter reads before Pro transitions | T009 qualifies actual Starter/read/policy scope without directly patching plan. T010 earns Pro transition/read assertions through actual guarded upgrade; every later Pro fixture uses that service. |
| Plan service now and later domain proof | Implement full canonical active/unfinished predicates and shared plan control now. Small coherent nonstock metadata fixtures are guarded setup after installed constraints, not evidence of normal warehouse CRUD. Unfinished-transfer-only is labeled pure-policy/anomaly; never manufacture InTransit/accepted physical history or illegal archive to prove a predicate. Real transfer/slot/CSV/history scenarios remain their actual consumers. |
| Recovery versus controlled race seam | Actual recoverOwner command follows D35 maintenance/operator/target procedure. A constructor-injected isolated credential/eligibility service race tests the canonical ordering only; it is not permission to perform an operational recovery while open traffic is admitted. Both use same services/controls and no public hook. |
| Current mutation boundary | D31 same business ClientSession, current session/security recheck before each body, genuine user then workspace/applicable plan/currency Long increments, dependent reads afterward and original reviewed revision preserved. Existing metadata/plan writers safe now; P04 is not a later fix for a temporary writer. |
| Known versus uncertain result | D31 bounded Core/body/commit/cleanup policy applies immediately; no nested automatic retries/parallel same-session operations. Definite abort and possible commit differ. Known commit survives response/read/log failure; cleanup/process exit/timer/absence never turns unknown into rollback. |
| Exact owned target and lifecycle | P01 verified real replica/schema/client/store/harness, independent run/worker/app descriptor/capability at setup and cleanup, no private/demo/stockroom_local test fallback or prefix sweep. Capture safe failure evidence and settle/quiesce tracked work before exact cleanup; retain unsafe/unsettled isolated target for bounded investigation. |
| Runtime and observation limits | Required backend/API/real storage/operator/native assertions run in S01. S02 owns actual UI/browser/keyboard/AT epochs/settings. LocalHTTP cookie, compiled production profile, isolated secure-transport observation and deployed proxy/TLS/IP/native-host/custody proof are distinct; no one layer passes another. |
| Current authoring boundary | All thirteen tasks are planned, unchecked and unassigned; no code/config/test/evidence/secret/control/resource operation is executed. Required actual task/AS/V/source/evidence associations in other files stay UNBOUND until recorded during authorized implementation. |

## 4. Inspected baseline and readiness

| Area inspected | Actual observed state / safe revision or reference | Consequence for this sprint |
| --- | --- | --- |
| Repository/status | D:\POC\ERP; master; no resolvable HEAD; root rules/Documents/proposal MD/PDF untracked | Preserve existing files; no assigned implementation branch/task/owner/revision |
| Existing source/control inventory | 60 pre-existing non-.git files; root rules/proposals, D01-D37/index,12 controls, P00/P01 phase+4 sprint files and P02 phase | This request adds only S01; source historic uncreated/zero-task snapshots remain unchanged |
| Actual upstream/P02 task state | 32 authored upstream P00/P01 tasks NOT STARTED, no runtime evidence; P02 phase exists, S01/S02 absent before request | This file adds 13 planned tasks only; no implied producer readiness or actual D37/control binding |
| Application/tool/environment | No manifest/lockfile/application/test/native/local DB/host artifact found in repository inventory | All expected source/test/operator locations planned; installed tools/private inputs not established |
| Known source and action gaps | BLK-001..007 source records OPEN; C32-01/DEC-019/BLK-002 report correction REQUIRED before affected P10 | Verify exact consumed contract; no unrelated blanket hold or D23 edit here |
| Execution/verification/evidence | No S01 install/build/provision/session/API/native/control/plan/DB/browser/host operation executed now | All implementation checks NOT RUN; evidence NONE RECORDED; content review is not application acceptance |

Inspect actual source, tests, constraints, scripts, targets and producer evidence. Preserve unrelated edits. A planned path, checked predecessor or another project's setup is not a verified capability.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P02-S01-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P02-S01-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P02-S01-ENTRY-003 | Actual consumed P01 package/config/app/real DB/session/Core/owned harness and exact source are usable | T001; actual P01 tasks/evidence; phase ENTRY003 | NONE RECORDED | NOT RUN | Verify actual capability before dependent implementation; no filename-only prerequisite or circular future login/UI requirement |
| P02-S01-ENTRY-004 | Selected isolated data/test action has explicit synthetic configuration and independent exact target/run/app capability | T001; D12/D34/D35; phase ENTRY004 | NONE RECORDED | NOT RUN | No guessed private settings/secret/target or public privilege; actual private operator action needs its separately scoped target authorization |

| Dependency/action gate | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Exact required capability/contract | Actual state/evidence | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
| P02-S01-GATE-001 / SG-02 | Entry before consumed implementation | Actual P01 source/proof -> T001/consumers | Meaningful compiled contracts/config/factory, constraints/real replica/client/store/Core/read/control/harness | NOT RUN; all upstream tasks unexecuted | Verify actual required scope; authoring current sprint allowed |
| P02-S01-GATE-002 | Before provision/recovery/fixture write or cleanup | Exact target/run/input/profile capability -> T003/T008/T012 | Independent descriptor/expect-target/actual set/DB/bindings and installed constraints | NOT RUN | No normal private/demo fallback, startup DDL/provision or prefix-only cleanup |
| P02-S01-GATE-003 | Before bootstrap/private write | T002/T004 boundary -> real routes | Exact origin/fetch/token/media/method/limits, actual persisted token before response | NOT RUN | No disabled middleware, HEAD csrf allocation or permissive CORS |
| P02-S01-GATE-004 | Before real login/current-access HTTP success | T003 provision+T004 session+T005 resolver -> T006 | Real native credential/current binding/regenerated saved state and exact Me | NOT RUN | T005 direct interface test uses labeled trusted fixture; it does not require future login to build its resolver or prove public login |
| P02-S01-GATE-005 / SG-03 | Before every new existing-workspace body attempt | Current session/security + T005 -> T008/T010/S02/domain | Current expiry/authVersion then genuine user/workspace/applicable plan/currency increments before predicates | NOT RUN | Original revision/frozen input, same business session/budget; no no-op fence or retry rebase |
| P02-S01-GATE-006 | Before logout/recovery success | T006 actual login/store -> T007/T008 | Actual destroy or coherent credential/authVersion commit, known persistence before success | NOT RUN | No false success on store failure; preserve uncertainty and already admitted outcomes |
| P02-S01-GATE-007 | Before live credential recovery mode | D35 maintenance/target/secret profile -> T008 guarded command | Actual requested operator context and stable verified owner; plan/verify read-only | NOT RUN | Local control-race primitive tests are not an operational recovery while open; actual host/custody P13 |
| P02-S01-GATE-008 | Before Pro read/fixture requires changed plan | T009 catalog/usage -> T010 guarded change -> consumers | Actual server plan transition; no raw plan patch/client/session grant | NOT RUN | T009 own scope is Starter/read/policy; T010 earns real Pro read/transition proof without dependency cycle |
| P02-S01-GATE-009 / SG-03 | Before warehouse/transfer/CSV feature admission | T005/T009/T010 -> actual P03/P08/P10/P11 | Same genuine controls/canonical current usage/policy; valid initial Starter and exact-one downgrade | UNBOUND later atomic tasks; NOT RUN | Feature predicates/races/history/CSV checkpoints remain owning later work; no P11 security deferral |
| P02-S01-GATE-010 | Before public sample enablement/read claim | T011 fixed deny/context -> actual P11/D25/D32 verification | Full genuinely verified distinct synthetic Pro publication/projection readiness | NOT RUN; no sample qualified | Production demo disabled until ready; isolated boundary fixture not published sample |
| P02-S01-GATE-011 | Before teardown | Tracked evidence/work + same capability -> T012 owned cleanup | Quiesced/reconciled pending work and independently revalidated exact resources | NOT RUN | Retain unsafe/unsettled isolated target for bounded investigation; no delete-to-prove-rollback |
| P02-S01-GATE-012 / SG-04 | Before first protected keyed/physical action | S01 authority/control + S02 state -> actual P04 coordinator | Complete accepted identity/source/effect/marker/lookup/recovery path before dispatch | UNBOUND later tasks; NOT RUN | No keyed plan/settings replay ledger, fake physical fixture or temporary opening |
| P02-S01-GATE-013 / SG-05/07/08 | Downstream source/host/recovery readiness then earned acceptance | Actual P10/P13 source/target/custody -> scoped procedure | C32-01 correction before reports; real proxy/native/session/recovery/restore qualification on named target | REQUIRED source correction; host/recovery NOT RUN | No unrelated source edit, local-to-host PASS, paid fallback or successful-rehearsal-before-own-start cycle |
| P02-S01-GATE-014 | Sprint review/handoff | T001-T012 actual proof -> T013 -> S02 | Required earned backend assertions/records and exact receiving capability | NOT RUN in full; [P02-S02-T001](P02-S02_Design_System_Navigation_and_Workspace_Settings.md#p02-s02-t001) identified | Resolve outstanding local S01 checks and reconcile T013 before claiming the exit. UI/phase/global qualification remains distinct. |

Separate readiness from a task's earned output. Do not require a successful verification/rehearsal before permitting that same scoped procedure to begin. Use the applicable SG gates and explicit supporting work from the master/schedule.

## 5. Task index and intended execution order

The task blocks in section 6 own task definitions, state and completion checkboxes. This index is a navigation/derived summary, not a second independent checklist.

| Task ID / section | Concrete outcome | Required producer task/capability | Actual owner/state summary | Phase/sprint exit contribution |
| --- | --- | --- | --- | --- |
| [P02-S01-T001](#p02-s01-t001) | Verify the real P01 producer, contracts and safe execution inputs | Actual needed P01 producer/source/owned context; verify in T001 | DONE; inspect canonical task state and scoped evidence | P02-ENTRY-003/004 |
| [P02-S01-T002](#p02-s01-t002) | Implement exact shared security DTOs and HTTP boundary composition | P02-S01-T001 | DONE; inspect canonical task state and scoped evidence | P02-EXIT-010/011 |
| [P02-S01-T003](#p02-s01-t003) | Implement guarded atomic owner provisioning and unchanged reruns | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | P02-EXIT-007 |
| [P02-S01-T004](#p02-s01-t004) | Implement absolute session security bootstrap and CSRF enforcement | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | P02-EXIT-009/010 |
| [P02-S01-T005](#p02-s01-t005) | Implement current-owner resolution and genuine mutation admission controls | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | P02-EXIT-011/012 |
| [P02-S01-T006](#p02-s01-t006) | Implement native credential login, throttles and current-access API | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | P02-EXIT-008/009/011 |
| [P02-S01-T007](#p02-s01-t007) | Implement confirmed logout, absolute expiry and session race safety | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | P02-EXIT-009 |
| [P02-S01-T008](#p02-s01-t008) | Implement explicit credential recovery and controlled eligibility invalidation | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | P02-EXIT-009/012 |
| [P02-S01-T009](#p02-s01-t009) | Implement the authoritative catalog, scoped usage queries and billing read | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | P02-EXIT-013 |
| [P02-S01-T010](#p02-s01-t010) | Implement guarded simulated plan changes and transactional consumer ports | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | P02-EXIT-012/013 |
| [P02-S01-T011](#p02-s01-t011) | Qualify private workspace isolation and demo denial boundaries | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | P02-EXIT-011 |
| [P02-S01-T012](#p02-s01-t012) | Qualify the integrated authentication, control and plan API foundation | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | P02-EXIT-007..013/018 supporting |
| [P02-S01-T013](#p02-s01-t013) | Reconcile sprint evidence and the exact S02 and feature handoffs | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | P02-EXIT-001..006/018 supporting |

Keep IDs stable and task dependencies acyclic. Follow the master's default order and actual satisfied prerequisites; a lower task number or reference FD is not proof of readiness. Keep one active task per agent.

Where a producer task is not yet authored, show its known planned sprint/capability and UNBOUND atomic association. Do not invent an external task ID or start dependent work from an unproved placeholder. Declared independent authorized work can continue under the protocol.

## 6. Atomic tasks

### P02-S01-T001

**Verify the real P01 producer, contracts and safe execution inputs**

- [x] P02-S01-T001 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | DONE |
| Active implementer/owner | Codex, authorized Phase 02 session |
| Branch/worktree/change context | `codex/p02-auth-shell` at `4700413` plus uncommitted Phase 01 and Phase 02 changes |
| Required verification | PASS for P02-S01-T001-VERIFY-001 through VERIFY-004 on the isolated local scope |
| Execution/evidence | [Local prerequisite checks](../Evidence/P02/P02-S01-T001/20261208T063330Z-r01/README.md); [current execution handoff](../HANDOFF.md) |
| Blocking condition | None for the isolated local entry. Later P02 scope qualification stays open. |

#### 1. Objective and scope

Verify actual consumed P01 packages, configuration, app/store/runner/constraints/harness and explicit isolated owner/workspace inputs before dependent work. Documentation availability does not establish runtime readiness.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Verify actual consumed P01 packages, configuration, app/store/runner/constraints/harness and explicit isolated owner/workspace inputs before dependent work. Documentation availability does not establish runtime readiness. | FR-ACC-001/004; NFR-005/011/012/018; AS-018-C01/C06/C07; SG-02/03 |
| Exact source and real consumer | P02 phase sections 2-6; P01-S01 tasks/exits; P01-S02 tasks/exits/handoff; D12/D29-D35; protocol | T002-T004 consume only the actually earned package/target/contract capability; current code and target proof are absent. |
| Outside current authoring scope | No implementation/config/test/evidence/control/resource action now; every code path below is planned | Only this requested sprint Markdown; actual tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-ACC-001/004; NFR-005/011/012/018; AS-018-C01/C06/C07; SG-02/03 | P02 phase sections 2-6; P01-S01 tasks/exits; P01-S02 tasks/exits/handoff; D12/D29-D35; protocol | Concrete independent branches in section 6; exact per-AC source references below | P02-S01-T001-AC-001; P02-S01-T001-AC-002; P02-S01-T001-AC-003; P02-S01-T001-AC-004 | Later consumer scope in section 9; no family/global completion |
| AS-018-C07; NFR-018 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/check/result/context and owning records agree | P02-S01-T001-AC-001; P02-S01-T001-AC-002; P02-S01-T001-AC-003; P02-S01-T001-AC-004 | Required failed/unrun branch remains open; missing records not fabricated |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P01-S01 actual tasks/exit](../Phase_01_Foundation_and_Tooling/P01-S01_Repository_Tooling_and_Application_Scaffolds.md); [P01-S02 T003-T010/exit/handoff](../Phase_01_Foundation_and_Tooling/P01-S02_Database_Replica_Set_and_Test_Infrastructure.md) | Inspect before dependent implementation | Actual compiled contracts/config/factory, real schema/client/store/bounded Core/context/read/control/owned harness | NOT RUN; all 32 upstream tasks NOT STARTED at authoring | Needed producer proof absent, no live/private inputs guessed | Verify actual scoped capability; do not require a future UI/login to build its backend interface |
| Exact scope and independent target/run/app capability | Before every affected process/DDL/fixture/operator/data action | Authorized actual task/profile, real installed constraints and same-client ownership; runtime/operator/test credentials separated | NONE RECORDED | T001 readiness is not live-target authorization; revalidate actual target at setup/cleanup | Use P01 guarded synthetic resources only for tests; no ordinary private/demo fallback |
| Later UI/domain/keyed/host consumers | Downstream before affected feature/admission/release | S02 UI/private epochs/settings; P03/P08/P10 actual plan consumers; P04 full accepted/marker path; P13 host/operator proof | UNBOUND later atomic associations; NOT RUN | Shared helper is not full consumer/host acceptance | Preserve exact later scope stated in objective/handoff; no unsafe early dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Existing P01 source/config/manifests/lockfile/build/test and task evidence | No application artifacts exist at authoring | Inspect actual compiled exports, injectable composition, real target/constraints/store/session/runner and owned harness | Reuse canonical P01 owners; no parallel infrastructure |
| This sprint, existing phase/D37/PROGRESS/HANDOFF/DEC/BLK | Existing documentation | Record actual authorized task/worktree, exact missing producer/input and source context during execution | Only this requested file now |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual instructions, Git/worktree/status and relevant P01 producer tasks/evidence; verify code/build/public contracts/store/client/runner/control/harness capabilities, not checkboxes or authored names.
2. Read D12/D13/D24 and exact D29/D30/D31/D35 current clauses. Inspect actual resolved selected graph before commands; do not choose new package versions, topology, hosting or router state.
3. Establish explicit synthetic configured private IDs/name/email/password secret/timezone/currency, fixed separate demo/foreign fixture identities where required, canonical origin and independent exact target/run/app capability.
4. Require real installed constraints before ordinary fixture/provisioning writes. Keep runtime/operator/recovery input profiles separate; no secrets in arguments/output/browser/evidence or source default owner.
5. Classify source/target/procedure readiness versus earned output. Preserve C32-01's unrelated report-only correction; every actually consumed safe-test/config contract must be usable.
6. Record actual source/evidence validity, remaining prerequisite and next dependency-ready action; no code or data action is authorized by this current authoring request.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S01-T001-AC-001 | Actual P01 interface inspected | Required code/artifact/test evidence is present and matches source; missing capability prevents dependent execution | P02-ENTRY-003; AS-018-C01/C06 | P02-S01-T001-VERIFY-001 |
| P02-S01-T001-AC-002 | Exact synthetic target/input context | Explicit stable IDs/timezone/currency/origin and protected secret sources plus run/worker/app capability are validated before action | D12 section 5; D34 section 4; D35 sections 5-7/10 | P02-S01-T001-VERIFY-002 |
| P02-S01-T001-AC-003 | Required source conflict or missing input | Affected dependency remains open without guessed schemas/credentials/authorization or blanket unrelated stop | SG-02/03; DEC-019/BLK-002 | P02-S01-T001-VERIFY-003 |
| P02-S01-T001-AC-004 | Readiness handed off | Actual task/worktree/source/evidence context and exact remaining action are recorded; no implementation PASS inferred | AS-018-C07; protocol/D37 | P02-S01-T001-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S01-T001-VERIFY-001 - Actual P01 interface inspected | P02-S01-T001-AC-001; P02-ENTRY-003; AS-018-C01/C06 | Inspected actual compiled and exercised source and interfaces | Required local code, artifacts and actual test evidence agree | PASS | [T001 evidence](../Evidence/P02/P02-S01-T001/20261208T063330Z-r01/README.md) | Real isolated local scope |
| P02-S01-T001-VERIFY-002 - Exact synthetic target/input context | P02-S01-T001-AC-002; D12 section 5; D34 section 4; D35 sections 5-7/10 | Guarded test harness, synthetic app bindings and wrong-target cases | Target/capability checks and synthetic inputs verified | PASS | [T001 evidence](../Evidence/P02/P02-S01-T001/20261208T063330Z-r01/README.md) | Real isolated local scope |
| P02-S01-T001-VERIFY-003 - Required source conflict or missing input | P02-S01-T001-AC-003; SG-02/03; DEC-019/BLK-002 | Rechecked the repaired Core runner, schema setup and guarded teardown | Local consumed dependency discrepancies resolved and scoped proof retained | PASS | [T001 evidence](../Evidence/P02/P02-S01-T001/20261208T063330Z-r01/README.md) | Later host qualification remains open |
| P02-S01-T001-VERIFY-004 - Readiness handed off | P02-S01-T001-AC-004; AS-018-C07; protocol/D37 | Updated the actual worktree and evidence associations | Phase 02 scope, limits and next task recorded | PASS | [T001 evidence](../Evidence/P02/P02-S01-T001/20261208T063330Z-r01/README.md); [handoff](../HANDOFF.md) | S01 dependent task verification remains open |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Record real owner/state/steps/checks/evidence; check only after required complete scope passes | P02-S01-T001; all local AC/VERIFY | PLANNED during implementation, not done now |
| Parent phase and PROGRESS | Derive actual scope/status/counts and remaining exit from owning task/evidence | Exact P02 exit contribution and actual run context | PLANNED; old availability snapshots not rewritten now |
| D37 and owning source/DEC/BLK | Bind actual task/source/local assertion/AS/V/procedure/evidence; reconcile real conflict in owning spec | Task refs above; actual associations UNBOUND until recorded | No global family PASS or unrequested sibling update |
| Evidence guide and existing HANDOFF | Record safe real revision-or-worktree/target/layer/expected/actual/result/limitations/next action | Actual existing sanitized run links; uncertainty/resource custody where applicable | NONE RECORDED; no raw credentials/hash/session/token/URI/private payload |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/DB/API/native/operator/browser check executed by authoring | All local AC/VERIFY | Expected behavior is planned; no actual run/commit/environment/result invented | NOT RUN | Verify dependencies before real claim; only this sprint file created now |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T002-T004 consume only the actually earned package/target/contract capability; current code and target proof are absent. | NOT STARTED; no earned capability yet | Required producer and own AC/VERIFY above; evidence NONE RECORDED | Required unresolved scope remains open with real owner | Inspect actual context, claim one ready authorized task and follow ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P02-S01-T002

**Implement exact shared security DTOs and HTTP boundary composition**

- [x] P02-S01-T002 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | DONE |
| Active implementer/owner | Cursor agent |
| Branch/worktree/change context | `codex/p02-auth-shell` @ `4700413` uncommitted |
| Required verification | PASS (4/4) |
| Execution/evidence | [T002 contract and HTTP boundary checks](../Evidence/P02/P02-S01-T002/20261208T070500Z-r01/README.md) |
| Blocking condition | None for the recorded T002 scope; later authentication and session qualification remains open. |

#### 1. Objective and scope

Provide meaningful compiled auth/context/billing public schemas, safe DTO/problem mapping and executable finite transport/method/security-composition boundaries consumed by later S01 routes. Do not introduce dummy successful authentication or duplicate endpoint contracts.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Provide meaningful compiled auth/context/billing public schemas, safe DTO/problem mapping and executable finite transport/method/security-composition boundaries consumed by later S01 routes. Do not introduce dummy successful authentication or duplicate endpoint contracts. | NFR-002/003/004/011/014; FR-ACC-004; AS-014-C04/C05; AS-018-C01 |
| Exact source and real consumer | D04 sections 5-8; D13 sections 6-8/11; D29 sections 2-5/14; D30 sections 2-7/14-15; D35 sections 5/8 | T004-T011 implement real session/private/billing routes on these exact contracts and transport owners; no auth endpoint is qualified by DTO tests alone. |
| Outside current authoring scope | No implementation/config/test/evidence/control/resource action now; every code path below is planned | Only this requested sprint Markdown; actual tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-002/003/004/011/014; FR-ACC-004; AS-014-C04/C05; AS-018-C01 | D04 sections 5-8; D13 sections 6-8/11; D29 sections 2-5/14; D30 sections 2-7/14-15; D35 sections 5/8 | Concrete independent branches in section 6; exact per-AC source references below | P02-S01-T002-AC-001; P02-S01-T002-AC-002; P02-S01-T002-AC-003; P02-S01-T002-AC-004 | Later consumer scope in section 9; no family/global completion |
| AS-018-C07; NFR-018 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/check/result/context and owning records agree | P02-S01-T002-AC-001; P02-S01-T002-AC-002; P02-S01-T002-AC-003; P02-S01-T002-AC-004 | Required failed/unrun branch remains open; missing records not fabricated |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S01-T001](#p02-s01-t001) | Entry before consuming earned interface | Verify the real P01 producer, contracts and safe execution inputs | DONE; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| Exact scope and independent target/run/app capability | Before every affected process/DDL/fixture/operator/data action | Authorized actual task/profile, real installed constraints and same-client ownership; runtime/operator/test credentials separated | NONE RECORDED | T001 readiness is not live-target authorization; revalidate actual target at setup/cleanup | Use P01 guarded synthetic resources only for tests; no ordinary private/demo fallback |
| Later UI/domain/keyed/host consumers | Downstream before affected feature/admission/release | S02 UI/private epochs/settings; P03/P08/P10 actual plan consumers; P04 full accepted/marker path; P13 host/operator proof | UNBOUND later atomic associations; NOT RUN | Shared helper is not full consumer/host acceptance | Preserve exact later scope stated in objective/handoff; no unsafe early dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
6. Run independent runtime-schema/compiled-export/HTTP boundary assertions and actual no-side-effect import/bundle checks for changed scope; preserve later full auth/feature/host qualification.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S01-T002-AC-001 | Public contract parsed/emitted | Exact D30 schemas/JS exports and safe DTO mapping resolve in actual consumers without raw BSON/BigInt/server secrets | AS-018-C01; D29/D30 | P02-S01-T002-VERIFY-001 |
| P02-S01-T002-AC-002 | Bad transport/method/route | Exact finite errors/Allow/status/header/no-store behavior; no domain or session effect from unsupported paths/OPTIONS/HEAD csrf | AS-014-C04/C05; D30 sections 2-3/14 | P02-S01-T002-VERIFY-002 |
| P02-S01-T002-AC-003 | Privileged input or nested error | No authority accepted or private/credential disclosure through validation/problem/log output | NFR-003/014; D13 sections 8/11 | P02-S01-T002-VERIFY-003 |
| P02-S01-T002-AC-004 | Composition import/dependency absent | No connect/listen/setup/provision/seed/reset on import; absent real capability fails honestly, no success stub | D04/D35; P02-EXIT-010 | P02-S01-T002-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S01-T002-VERIFY-001 - Public contract parsed/emitted | P02-S01-T002-AC-001; AS-018-C01; D29/D30 | Independent valid/invalid/null/extra/precision vectors and compiled public import/bundle review; exact owned synthetic target/real replica where persistence is asserted | Exact D30 schemas/JS exports and safe DTO mapping resolve in actual consumers without raw BSON/BigInt/server secrets | PASS | [T002 evidence](../Evidence/P02/P02-S01-T002/20261208T070500Z-r01/README.md) | Recorded public-schema, catalog and envelope assertions; later route integration is open. |
| P02-S01-T002-VERIFY-002 - Bad transport/method/route | P02-S01-T002-AC-002; AS-014-C04/C05; D30 sections 2-3/14 | Direct raw/normal HTTP cases as appropriate; compare independent no-effect state; exact owned synthetic target/real replica where persistence is asserted | Exact finite errors/Allow/status/header/no-store behavior; no domain or session effect from unsupported paths/OPTIONS/HEAD csrf | PASS | [T002 evidence](../Evidence/P02/P02-S01-T002/20261208T070500Z-r01/README.md) | Recorded shared `/health` method and OPTIONS assertions; session and CSRF route qualification is open. |
| P02-S01-T002-VERIFY-003 - Privileged input or nested error | P02-S01-T002-AC-003; NFR-003/014; D13 sections 8/11 | Synthetic secret canaries and foreign claims through actual serializers/log sinks; exact owned synthetic target/real replica where persistence is asserted | No authority accepted or private/credential disclosure through validation/problem/log output | PASS | [T002 evidence](../Evidence/P02/P02-S01-T002/20261208T070500Z-r01/README.md) | Recorded problem JSON redaction and request log correlation. |
| P02-S01-T002-VERIFY-004 - Composition import/dependency absent | P02-S01-T002-AC-004; D04/D35; P02-EXIT-010 | Actual compiled import and controlled composition assertions with explicit scope; exact owned synthetic target/real replica where persistence is asserted | No connect/listen/setup/provision/seed/reset on import; absent real capability fails honestly, no success stub | PASS | [T002 evidence](../Evidence/P02/P02-S01-T002/20261208T070500Z-r01/README.md) | Recorded maintenance health and honest `not_ready` without access dependencies; no database required. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Record real owner/state/steps/checks/evidence; check only after required complete scope passes | P02-S01-T002; all local AC/VERIFY | DONE; PASS (4/4) with evidence above |
| Parent phase and PROGRESS | Derive actual scope/status/counts and remaining exit from owning task/evidence | Exact P02 exit contribution and actual run context | PLANNED; old availability snapshots not rewritten now |
| D37 and owning source/DEC/BLK | Bind actual task/source/local assertion/AS/V/procedure/evidence; reconcile real conflict in owning spec | Task refs above; actual associations UNBOUND until recorded | No global family PASS or unrequested sibling update |
| Evidence guide and existing HANDOFF | Record safe real revision-or-worktree/target/layer/expected/actual/result/limitations/next action | [T002 evidence](../Evidence/P02/P02-S01-T002/20261208T070500Z-r01/README.md); [handoff](../HANDOFF.md) | Run linked; next task is P02-S01-T003 |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| 2026-12-08 (Asia/Calcutta), Windows; `codex/p02-auth-shell` @ `4700413` uncommitted; Node 24.22.1 / pnpm 10.34.5 | `pnpm --filter @stockroom/contracts test` | AC/VERIFY-001 | 13 tests passed; exact public schemas, unknown-field rejection, catalog values and safe envelope metadata covered. | PASS | [T002 evidence](../Evidence/P02/P02-S01-T002/20261208T070500Z-r01/README.md); no database required |
| Same run context | `pnpm --filter @stockroom/api test:unit` | AC/VERIFY-002..004 | 9 tests passed. `/health` returned correlated, no-store 405 responses and 204 OPTIONS without business effects. Problem JSON omitted privileged fields and password canaries; logs carried request IDs. App composition reported maintenance health with the database unprobed and `not_ready` without access dependencies. | PASS | [T002 evidence](../Evidence/P02/P02-S01-T002/20261208T070500Z-r01/README.md); session and route authentication remain open |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| [P02-S01-T003](#p02-s01-t003) | T002 closed; shared security DTOs and HTTP composition verified on the recorded scope | DONE; local replica-set evidence PASS | Guarded atomic owner provisioning and unchanged reruns; T004-T011 still own session/private/billing route qualification | Resume at P02-S01-T003 |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P02-S01-T003

**Implement guarded atomic owner provisioning and unchanged reruns**

- [ ] P02-S01-T003 complete: retained local implementation/evidence; required qualification or record reconciliation remains open.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` @ `4700413` (uncommitted) |
| Required verification | NOT RUN for unresolved required assertions; recorded scoped PASS results below remain historical evidence, not a whole-task PASS |
| Execution/evidence | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md): concurrent `created`/`unchanged`, one workspace, and changed-name rerun returned unchanged. |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Implement the dedicated explicit provisionOwner plan/apply/verify interface and coherent initial private Starter owner/workspace creation, with real uniqueness, unchanged reruns and safe failure/collision behavior.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Implement the dedicated explicit provisionOwner plan/apply/verify interface and coherent initial private Starter owner/workspace creation, with real uniqueness, unchanged reruns and safe failure/collision behavior. | FR-ACC-001; NFR-001/005/015; AS-014-C01; AS-016-C04; V35-05 |
| Exact source and real consumer | D12 sections 4-6; D29 sections 2-5/15-16; D31 sections 4/6/15; D35 sections 5.4/10.1-10.3; P01 target/setup | T004-T008 use actual synthetic configured owner/workspace created through this command; later normal reruns must preserve any accepted Pro plan and edits. |
| Outside current authoring scope | No implementation/config/test/evidence/control/resource action now; every code path below is planned | Only this requested sprint Markdown; actual tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-ACC-001; NFR-001/005/015; AS-014-C01; AS-016-C04; V35-05 | D12 sections 4-6; D29 sections 2-5/15-16; D31 sections 4/6/15; D35 sections 5.4/10.1-10.3; P01 target/setup | Concrete independent branches in section 6; exact per-AC source references below | P02-S01-T003-AC-001; P02-S01-T003-AC-002; P02-S01-T003-AC-003; P02-S01-T003-AC-004; P02-S01-T003-AC-005 | Later consumer scope in section 9; no family/global completion |
| AS-018-C07; NFR-018 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/check/result/context and owning records agree | P02-S01-T003-AC-001; P02-S01-T003-AC-002; P02-S01-T003-AC-003; P02-S01-T003-AC-004; P02-S01-T003-AC-005 | Required failed/unrun branch remains open; missing records not fabricated |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S01-T001](#p02-s01-t001) | Entry before consuming earned interface | Verify the real P01 producer, contracts and safe execution inputs | DONE; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T002](#p02-s01-t002) | Entry before consuming earned interface | Implement exact shared security DTOs and HTTP boundary composition | DONE; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| Exact scope and independent target/run/app capability | Before every affected process/DDL/fixture/operator/data action | Authorized actual task/profile, real installed constraints and same-client ownership; runtime/operator/test credentials separated | NONE RECORDED | T001 readiness is not live-target authorization; revalidate actual target at setup/cleanup | Use P01 guarded synthetic resources only for tests; no ordinary private/demo fallback |
| Later UI/domain/keyed/host consumers | Downstream before affected feature/admission/release | S02 UI/private epochs/settings; P03/P08/P10 actual plan consumers; P04 full accepted/marker path; P13 host/operator proof | UNBOUND later atomic associations; NOT RUN | Shared helper is not full consumer/host acceptance | Preserve exact later scope stated in objective/handoff; no unsafe early dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
6. Run actual compiled plan/apply/verify/rerun/collision/concurrency/hash/DB failure checks on isolated targets, including failure after first real write and read-only metadata/content comparison.
7. Record safe categories/mode/target fingerprint/context/result; ordinary provision never performs credential recovery, plan reset, demo setup or physical stock.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S01-T003-VERIFY-001 - Fresh valid apply | P02-S01-T003-AC-001; AS-014-C01; D12 section 5 | Real isolated transaction/constraints and independent linked-record/type/provenance assertions; exact owned synthetic target/real replica where persistence is asserted | Exactly one coherent active private Starter/simulated owner/workspace is committed with exact configured values, no stock/sample/extra seat | NOT RUN (integrated P02-S01-T012 run is supporting only; per-task binding pending) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md) | One workspace counted; configured owner logged in and read Starter usage. Insert fields and write scope were inspected in `provisionOwner.ts`; this was not compiled CLI qualification. |
| P02-S01-T003-VERIFY-002 - Existing exact pair and changed defaults | P02-S01-T003-AC-002; AS-016-C04; V35-05 | Actual rerun before/after safe hashes/field predicates; no password/hash bytes in evidence; exact owned synthetic target/real replica where persistence is asserted | Unchanged result preserves credential/authVersion/plan/preferences/status/revisions/timestamps/private facts | NOT RUN (integrated P02-S01-T012 run is supporting only; per-task binding pending) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md) | Different workspace name and replacement password input returned `unchanged`; original password still worked. Full before/after row comparison is absent. |
| P02-S01-T003-VERIFY-003 - Collision/partial/wrong binding | P02-S01-T003-AC-003; FR-ACC-001; D35 section 10.3 | Independent occupied/foreign/partial canaries on exact owned target and whole-state comparison; exact owned synthetic target/real replica where persistence is asserted | Safe conflict and no reassignment/repair/second owner/partial overwrite | NOT RUN | NONE RECORDED; actual source/OS/graph/DB/date/run context required | Planned procedure; cannot pass from prose/mocks where real behavior is required. Later limits in section 9 remain open. |
| P02-S01-T003-VERIFY-004 - Concurrent first creation or write failure | P02-S01-T003-AC-004; NFR-005; V35-05 | Separate real transactions/pre-gate barrier, installed uniqueness and injected failure after real write; exact owned synthetic target/real replica where persistence is asserted | One coherent winner or definite full rollback, no orphan/duplicate seat; hash computed outside retried work | NOT RUN (integrated P02-S01-T012 run is supporting only; per-task binding pending) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md) | Concurrent calls returned `created` and `unchanged`; hash placement before the transaction was inspected. Generic Core rollback does not substitute for a fault after a provisioning write. |
| P02-S01-T003-VERIFY-005 - Plan/verify/unsafe target/input | P02-S01-T003-AC-005; D35 section 10.1-10.3 | Actual compiled commands and metadata/content/resource before/after; secret source validation and redacted diagnostics; exact owned synthetic target/real replica where persistence is asserted | Read-only modes cause no allocation/hash/data mutation; bad target/profile/mode refuses before writes with source exit contract | NOT RUN | NONE RECORDED; actual source/OS/graph/DB/date/run context required | Planned procedure; cannot pass from prose/mocks where real behavior is required. Later limits in section 9 remain open. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Record real owner/state/steps/checks/evidence; check only after required complete scope passes | P02-S01-T003; all local AC/VERIFY | PLANNED during implementation, not done now |
| Parent phase and PROGRESS | Derive actual scope/status/counts and remaining exit from owning task/evidence | Exact P02 exit contribution and actual run context | PLANNED; old availability snapshots not rewritten now |
| D37 and owning source/DEC/BLK | Bind actual task/source/local assertion/AS/V/procedure/evidence; reconcile real conflict in owning spec | Task refs above; actual associations UNBOUND until recorded | No global family PASS or unrequested sibling update |
| Evidence guide and existing HANDOFF | Record safe real revision-or-worktree/target/layer/expected/actual/result/limitations/next action | Actual existing sanitized run links; uncertainty/resource custody where applicable | NONE RECORDED; no raw credentials/hash/session/token/URI/private payload |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/DB/API/native/operator/browser check executed by authoring | All local AC/VERIFY | Expected behavior is planned; no actual run/commit/environment/result invented | NOT RUN | Verify dependencies before real claim; only this sprint file created now |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T004-T008 use actual synthetic configured owner/workspace created through this command; later normal reruns must preserve any accepted Pro plan and edits. | NOT STARTED; no earned capability yet | Required producer and own AC/VERIFY above; evidence NONE RECORDED | Required unresolved scope remains open with real owner | Inspect actual context, claim one ready authorized task and follow ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P02-S01-T004

**Implement absolute session security bootstrap and CSRF enforcement**

- [ ] P02-S01-T004 complete: retained local implementation/evidence; required qualification or record reconciliation remains open.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` @ `4700413` (uncommitted) |
| Required verification | NOT RUN for unresolved required assertions; recorded scoped PASS results below remain historical evidence, not a whole-task PASS |
| Execution/evidence | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md): HEAD/OPTIONS and origin/fetch denials, old-token rejection, and fixed stored expiry after touch. |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Provide actual persistent anonymous security bootstrap, absolute session/adapter contract and exact origin/fetch/token write protection. These capabilities do not themselves authenticate the owner; T006 handles real login/regeneration.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Provide actual persistent anonymous security bootstrap, absolute session/adapter contract and exact origin/fetch/token write protection. These capabilities do not themselves authenticate the owner; T006 handles real login/regeneration. | NFR-001/002/003/014; AS-014-C04/C05; V34-03/V35-12 |
| Exact source and real consumer | D12 section 7; D13 section 6; D29 section 14; D30 sections 2-3/7; D35 sections 8.2/11; D34 sections 4/11 | T005 consumes the trusted persisted security-session contract; T006 rotates real ID/token and authenticates only after successful native verification and save. |
| Outside current authoring scope | No implementation/config/test/evidence/control/resource action now; every code path below is planned | Only this requested sprint Markdown; actual tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-001/002/003/014; AS-014-C04/C05; V34-03/V35-12 | D12 section 7; D13 section 6; D29 section 14; D30 sections 2-3/7; D35 sections 8.2/11; D34 sections 4/11 | Concrete independent branches in section 6; exact per-AC source references below | P02-S01-T004-AC-001; P02-S01-T004-AC-002; P02-S01-T004-AC-003; P02-S01-T004-AC-004; P02-S01-T004-AC-005 | Later consumer scope in section 9; no family/global completion |
| AS-018-C07; NFR-018 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/check/result/context and owning records agree | P02-S01-T004-AC-001; P02-S01-T004-AC-002; P02-S01-T004-AC-003; P02-S01-T004-AC-004; P02-S01-T004-AC-005 | Required failed/unrun branch remains open; missing records not fabricated |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S01-T002](#p02-s01-t002) | Entry before consuming earned interface | Implement exact shared security DTOs and HTTP boundary composition | DONE; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T003](#p02-s01-t003) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| Exact scope and independent target/run/app capability | Before every affected process/DDL/fixture/operator/data action | Authorized actual task/profile, real installed constraints and same-client ownership; runtime/operator/test credentials separated | NONE RECORDED | T001 readiness is not live-target authorization; revalidate actual target at setup/cleanup | Use P01 guarded synthetic resources only for tests; no ordinary private/demo fallback |
| Later UI/domain/keyed/host consumers | Downstream before affected feature/admission/release | S02 UI/private epochs/settings; P03/P08/P10 actual plan consumers; P04 full accepted/marker path; P13 host/operator proof | UNBOUND later atomic associations; NOT RUN | Shared helper is not full consumer/host acceptance | Preserve exact later scope stated in objective/handoff; no unsafe early dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
6. Exercise actual bootstrap/save/store failure/expiry/touch and all method/token/origin/fetch matrices with real isolated agents; malformed/abusive transport keeps global source limits.
7. Keep current private authority and regenerated login in T005/T006; no dummy owner or permissive middleware to make bootstrap tests look authenticated.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S01-T004-VERIFY-001 - Allowed bootstrap | P02-S01-T004-AC-001; AS-014-C04; D30 section 7 | Actual agent/store observations with independent token-format/deadline predicates and unchanged business baseline; exact owned synthetic target/real replica where persistence is asserted | Persisted exact token/anonymous deadline returned with no business/private effect; repeat valid fetch reuses token/deadline | NOT RUN | NONE RECORDED; actual source/OS/graph/DB/date/run context required | Planned procedure; cannot pass from prose/mocks where real behavior is required. Later limits in section 9 remain open. |
| P02-S01-T004-VERIFY-002 - Forbidden origin/fetch/method or throttle | P02-S01-T004-AC-002; AS-014-C04/C05; D13 section 6 | Real raw header/method/security matrices and independent session count/no-effect checks; exact owned synthetic target/real replica where persistence is asserted | Exact denial/429/Allow behavior before allocation; no HEAD csrf fallback or accidental session on OPTIONS/health/demo | NOT RUN (integrated P02-S01-T012 run is supporting only; per-task binding pending) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md) | HEAD 405, OPTIONS 204 with `Allow`, origin/fetch denials and zero sessions before valid bootstrap. No 429 boundary exercised. |
| P02-S01-T004-VERIFY-003 - Protected write token/origin invalid | P02-S01-T004-AC-003; NFR-002; D30 section 3 | Actual middleware invocation/no-effect assertions with real persisted tokens, not disabled test security; exact owned synthetic target/real replica where persistence is asserted | Missing/mismatched/expired/old-context token or unverifiable origin/fetch cannot invoke business handler | NOT RUN (integrated P02-S01-T012 run is supporting only; per-task binding pending) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md) | Anonymous token was rejected on an authenticated workspace write; denial of that token does not establish other malformed, missing or expired vectors. |
| P02-S01-T004-VERIFY-004 - Absolute set/touch/expiry boundary | P02-S01-T004-AC-004; D12 section 7.1; D29 section 14 | Real adapter set/touch plus trusted application expiry seam; keep networking real and inspect exact storage; exact owned synthetic target/real replica where persistence is asserted | Fixed application/cookie/adapter deadlines, no default 14-day/sliding extension; expired row grants no authority despite TTL lag | NOT RUN (integrated P02-S01-T012 run is supporting only; per-task binding pending) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md) | Stored expiry matched login expiry and did not move on authenticated bootstrap; no trusted-clock expiry boundary established. |
| P02-S01-T004-VERIFY-005 - Store/security persistence unavailable | P02-S01-T004-AC-005; NFR-001/014; V35-12 | Actual store/save failure and independent row/payload usability predicates; retain exact failure/cleanup limits; exact owned synthetic target/real replica where persistence is asserted | 503/safe failure, no returned usable token or fake private state; secret/cookie/session/token values not logged | NOT RUN | NONE RECORDED; actual source/OS/graph/DB/date/run context required | Planned procedure; cannot pass from prose/mocks where real behavior is required. Later limits in section 9 remain open. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Record real owner/state/steps/checks/evidence; check only after required complete scope passes | P02-S01-T004; all local AC/VERIFY | PLANNED during implementation, not done now |
| Parent phase and PROGRESS | Derive actual scope/status/counts and remaining exit from owning task/evidence | Exact P02 exit contribution and actual run context | PLANNED; old availability snapshots not rewritten now |
| D37 and owning source/DEC/BLK | Bind actual task/source/local assertion/AS/V/procedure/evidence; reconcile real conflict in owning spec | Task refs above; actual associations UNBOUND until recorded | No global family PASS or unrequested sibling update |
| Evidence guide and existing HANDOFF | Record safe real revision-or-worktree/target/layer/expected/actual/result/limitations/next action | Actual existing sanitized run links; uncertainty/resource custody where applicable | NONE RECORDED; no raw credentials/hash/session/token/URI/private payload |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/DB/API/native/operator/browser check executed by authoring | All local AC/VERIFY | Expected behavior is planned; no actual run/commit/environment/result invented | NOT RUN | Verify dependencies before real claim; only this sprint file created now |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T005 consumes the trusted persisted security-session contract; T006 rotates real ID/token and authenticates only after successful native verification and save. | NOT STARTED; no earned capability yet | Required producer and own AC/VERIFY above; evidence NONE RECORDED | Required unresolved scope remains open with real owner | Inspect actual context, claim one ready authorized task and follow ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P02-S01-T005

**Implement current-owner resolution and genuine mutation admission controls**

- [ ] P02-S01-T005 complete: retained local implementation/evidence; required qualification or record reconciliation remains open.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` @ `4700413` (uncommitted) |
| Required verification | NOT RUN for unresolved required assertions; recorded scoped PASS results below remain historical evidence, not a whole-task PASS |
| Execution/evidence | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md): owner-scoped access, retirement after disable and ordered workspace/plan/currency mutation paths. |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Implement canonical private identity/workspace resolver and nonoptional trusted same-session mutation admission interfaces. Qualify their direct real persistence/session contract now; T006 supplies the real HTTP login and /me consumer, avoiding a circular requirement to log in before building its resolver.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Implement canonical private identity/workspace resolver and nonoptional trusted same-session mutation admission interfaces. Qualify their direct real persistence/session contract now; T006 supplies the real HTTP login and /me consumer, avoiding a circular requirement to log in before building its resolver. | FR-ACC-004; NFR-001/003/005; BR-022/024; AS-010-C01/C03; AS-014-C02/C04 |
| Exact source and real consumer | D12 sections 4/8; D13 sections 3-4; D29 sections 4-5; D31 sections 4/6/14.4/15-16; D30 sections 3-4 | T006 implements real login plus GET /me using this resolver; T008/T010 and S02 mutations must use the same genuine admission interface. |
| Outside current authoring scope | No implementation/config/test/evidence/control/resource action now; every code path below is planned | Only this requested sprint Markdown; actual tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-ACC-004; NFR-001/003/005; BR-022/024; AS-010-C01/C03; AS-014-C02/C04 | D12 sections 4/8; D13 sections 3-4; D29 sections 4-5; D31 sections 4/6/14.4/15-16; D30 sections 3-4 | Concrete independent branches in section 6; exact per-AC source references below | P02-S01-T005-AC-001; P02-S01-T005-AC-002; P02-S01-T005-AC-003; P02-S01-T005-AC-004; P02-S01-T005-AC-005 | Later consumer scope in section 9; no family/global completion |
| AS-018-C07; NFR-018 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/check/result/context and owning records agree | P02-S01-T005-AC-001; P02-S01-T005-AC-002; P02-S01-T005-AC-003; P02-S01-T005-AC-004; P02-S01-T005-AC-005 | Required failed/unrun branch remains open; missing records not fabricated |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S01-T002](#p02-s01-t002) | Entry before consuming earned interface | Implement exact shared security DTOs and HTTP boundary composition | DONE; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T003](#p02-s01-t003) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T004](#p02-s01-t004) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| Exact scope and independent target/run/app capability | Before every affected process/DDL/fixture/operator/data action | Authorized actual task/profile, real installed constraints and same-client ownership; runtime/operator/test credentials separated | NONE RECORDED | T001 readiness is not live-target authorization; revalidate actual target at setup/cleanup | Use P01 guarded synthetic resources only for tests; no ordinary private/demo fallback |
| Later UI/domain/keyed/host consumers | Downstream before affected feature/admission/release | S02 UI/private epochs/settings; P03/P08/P10 actual plan consumers; P04 full accepted/marker path; P13 host/operator proof | UNBOUND later atomic associations; NOT RUN | Shared helper is not full consumer/host acceptance | Preserve exact later scope stated in objective/handoff; no unsafe early dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
6. Run direct real resolver/context/control tests using only coherent provisioned synthetic identities and explicitly injected stored security context. These prove this interface, not the not-yet-built login route; T006 consumes it for actual login/current-access HTTP proof.
7. Exercise wrong binding/foreign IDs/inactive membership/user/workspace/stale authVersion/revision exhaustion/query failure, real control rollback/contention and no read-side business mutation. Hand same canonical interfaces to T006/T008/T010 and S02.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S01-T005-VERIFY-001 - Current real configured session resolved | P02-S01-T005-AC-001; FR-ACC-004; AS-010-C01/C03 | Actual provisioned synthetic records/persisted-session interface and independent safe DTO predicates; not public login proof; exact owned synthetic target/real replica where persistence is asserted | Only exact eligible owner/workspace and current authVersion/deadline yield trusted scope/safe DTO; no foreign details | NOT RUN (integrated P02-S01-T012 run is supporting only; per-task binding pending) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md) | Provisioned owner resolved via `me`; safe owner projection was asserted. Missing, stale, unavailable and foreign permutations have separate acceptance. |
| P02-S01-T005-VERIFY-002 - Missing/inactive/stale/unreadable authority | P02-S01-T005-AC-002; AS-014-C02; D12 sections 4/8 | Independent one-factor user/membership/workspace/version/expiry/query-failure vectors; exact owned synthetic target/real replica where persistence is asserted | Generic401 and retirement for ineligibility versus503 for unavailable authority; no fallback demo/default private scope | NOT RUN (integrated P02-S01-T012 run is supporting only; per-task binding pending) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md) | Controlled disable caused `me` to return 401 and remove the existing session; no authority lookup outage or independent workspace/expiry matrix. |
| P02-S01-T005-VERIFY-003 - Existing-workspace mutation admitted | P02-S01-T005-AC-003; BR-022; D31 section 6 | Real command/session/control observations on scoped metadata transaction; no no-op fence; exact owned synthetic target/real replica where persistence is asserted | Actual user then workspace genuine Long post-image increments and current predicates precede dependent reads in same session | NOT RUN (integrated P02-S01-T012 run is supporting only; per-task binding pending) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md) | Exercised plan and workspace/currency mutations. `workspaceAccess.ts` inspection confirms ordered genuine increments in the business session; this is not a recorded independent command-monitoring or contention matrix. |
| P02-S01-T005-VERIFY-004 - Retry/exhaustion/conditional conflict | P02-S01-T005-AC-004; D31 sections 4/14.4/15 | Real rollback/conditional/revision-bound cases plus labeled retry instrumentation; exact owned synthetic target/real replica where persistence is asserted | Session revalidated per body, original review retained; failure aborts all provisional controls and no sessionless fallback | NOT RUN | NONE RECORDED; actual source/OS/graph/DB/date/run context required | Planned procedure; cannot pass from prose/mocks where real behavior is required. Later limits in section 9 remain open. |
| P02-S01-T005-VERIFY-005 - Read/context ownership inspected | P02-S01-T005-AC-005; NFR-003/014; D13 sections 3-4 | Actual import/type/serializer and before/after read-state assertions; HTTP consumer proof T006; exact owned synthetic target/real replica where persistence is asserted | No raw hash/session/plan authority snapshot or business writes from read resolution; only backend constructs trusted context | NOT RUN | NONE RECORDED; actual source/OS/graph/DB/date/run context required | Planned procedure; cannot pass from prose/mocks where real behavior is required. Later limits in section 9 remain open. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Record real owner/state/steps/checks/evidence; check only after required complete scope passes | P02-S01-T005; all local AC/VERIFY | PLANNED during implementation, not done now |
| Parent phase and PROGRESS | Derive actual scope/status/counts and remaining exit from owning task/evidence | Exact P02 exit contribution and actual run context | PLANNED; old availability snapshots not rewritten now |
| D37 and owning source/DEC/BLK | Bind actual task/source/local assertion/AS/V/procedure/evidence; reconcile real conflict in owning spec | Task refs above; actual associations UNBOUND until recorded | No global family PASS or unrequested sibling update |
| Evidence guide and existing HANDOFF | Record safe real revision-or-worktree/target/layer/expected/actual/result/limitations/next action | Actual existing sanitized run links; uncertainty/resource custody where applicable | NONE RECORDED; no raw credentials/hash/session/token/URI/private payload |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/DB/API/native/operator/browser check executed by authoring | All local AC/VERIFY | Expected behavior is planned; no actual run/commit/environment/result invented | NOT RUN | Verify dependencies before real claim; only this sprint file created now |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T006 implements real login plus GET /me using this resolver; T008/T010 and S02 mutations must use the same genuine admission interface. | NOT STARTED; no earned capability yet | Required producer and own AC/VERIFY above; evidence NONE RECORDED | Required unresolved scope remains open with real owner | Inspect actual context, claim one ready authorized task and follow ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P02-S01-T006

**Implement native credential login, throttles and current-access API**

- [ ] P02-S01-T006 complete: retained local implementation/evidence; required qualification or record reconciliation remains open.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` @ `4700413` (uncommitted) |
| Required verification | NOT RUN for unresolved required assertions; recorded scoped PASS results below remain historical evidence, not a whole-task PASS |
| Execution/evidence | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md): native login/`me`, rotated CSRF, safe owner keys, malformed media/body denials and selected ineligible credentials. |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Implement real POST /auth/login and GET /me with native Argon2id verification, current binding, bounded admission, regenerated persisted session/token and exact safe response. No UI or fake owner bypass substitutes for direct real API behavior.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Implement real POST /auth/login and GET /me with native Argon2id verification, current binding, bounded admission, regenerated persisted session/token and exact safe response. No UI or fake owner bypass substitutes for direct real API behavior. | FR-ACC-002/004; NFR-001/002/014; AS-014-C02/C04/C05; V34-03/V35-12 |
| Exact source and real consumer | D12 sections 6-8; D13 section 6; D29 section 14; D30 sections 3/7/14; D35 section 8.2 | T007/T008/T009/T010 now use real login/current access. S02 consumes these exact routes; no login form or private shell is implemented by this backend task. |
| Outside current authoring scope | No implementation/config/test/evidence/control/resource action now; every code path below is planned | Only this requested sprint Markdown; actual tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-ACC-002/004; NFR-001/002/014; AS-014-C02/C04/C05; V34-03/V35-12 | D12 sections 6-8; D13 section 6; D29 section 14; D30 sections 3/7/14; D35 section 8.2 | Concrete independent branches in section 6; exact per-AC source references below | P02-S01-T006-AC-001; P02-S01-T006-AC-002; P02-S01-T006-AC-003; P02-S01-T006-AC-004; P02-S01-T006-AC-005; P02-S01-T006-AC-006 | Later consumer scope in section 9; no family/global completion |
| AS-018-C07; NFR-018 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/check/result/context and owning records agree | P02-S01-T006-AC-001; P02-S01-T006-AC-002; P02-S01-T006-AC-003; P02-S01-T006-AC-004; P02-S01-T006-AC-005; P02-S01-T006-AC-006 | Required failed/unrun branch remains open; missing records not fabricated |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S01-T003](#p02-s01-t003) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T004](#p02-s01-t004) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T005](#p02-s01-t005) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| Exact scope and independent target/run/app capability | Before every affected process/DDL/fixture/operator/data action | Authorized actual task/profile, real installed constraints and same-client ownership; runtime/operator/test credentials separated | NONE RECORDED | T001 readiness is not live-target authorization; revalidate actual target at setup/cleanup | Use P01 guarded synthetic resources only for tests; no ordinary private/demo fallback |
| Later UI/domain/keyed/host consumers | Downstream before affected feature/admission/release | S02 UI/private epochs/settings; P03/P08/P10 actual plan consumers; P04 full accepted/marker path; P13 host/operator proof | UNBOUND later atomic associations; NOT RUN | Shared helper is not full consumer/host acceptance | Preserve exact later scope stated in objective/handoff; no unsafe early dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
6. Run actual allowed/invalid/unknown/inactive/current-version/store failures, old anonymous ID/token replay, save-before-response, throttle boundaries and native secret validation. Reconcile uncertain delivery through current access, not repeated automatic login or business posting.
7. Record actual local/compiled/native/process scope and hand exact LoginResult/Me/security expiry to S02; production cookie/IP/proxy delivery remains separately qualified on the real host.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S01-T006-VERIFY-001 - Valid configured login | P02-S01-T006-AC-001; AS-014-C02/C04; D30 section 7 | Actual provision/bootstrap/login/me agents, independent old/new ID/token predicates and store timing; exact owned synthetic target/real replica where persistence is asserted | Real native verification and regenerated persisted authenticated session precede exact200 LoginResult and eligible /me | NOT RUN (integrated P02-S01-T012 run is supporting only; per-task binding pending) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md) | Real login returned 200, rotated CSRF, persisted the session and enabled `me`; `accessRoutes.ts` awaits regeneration and persistence before success. |
| P02-S01-T006-VERIFY-002 - Unknown/invalid/inactive/wrong version | P02-S01-T006-AC-002; AS-014-C02; D12 section 6 | Independent credential/binding/status vectors and actual native verifier observations without secret output; exact owned synthetic target/real replica where persistence is asserted | Generic safe401 and no private result; proper dummy verification path for applicable subjects, no early account disclosure | NOT RUN (integrated P02-S01-T012 run is supporting only; per-task binding pending) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md) | Disabled owner and pre-recovery password both returned 401; no verifier observation or independent wrong-version-during-login case. |
| P02-S01-T006-VERIFY-003 - Pair/IP/bootstrap admission exhausted | P02-S01-T006-AC-003; AS-014-C05; NFR-002 | Actual direct/IPv6/key/counter/retention boundary tests; recorded single-process/restart limitation, host proxy separate; exact owned synthetic target/real replica where persistence is asserted | Exact independent fixed-window bounds count successful/failed/unknown attempts and reject before expensive verify with 429 guidance | NOT RUN | NONE RECORDED; actual source/OS/graph/DB/date/run context required | Planned procedure; cannot pass from prose/mocks where real behavior is required. Later limits in section 9 remain open. |
| P02-S01-T006-VERIFY-004 - Regeneration/save/store failure | P02-S01-T006-AC-004; D12 section 7.3; V35-12 | Real adapter failure at regenerate/save/read seams and independent row/usability observations; exact owned synthetic target/real replica where persistence is asserted | No false success/usable orphan/old prelogin authenticated credential; missing current authority401 versus unavailable 503 | NOT RUN | NONE RECORDED; actual source/OS/graph/DB/date/run context required | Planned procedure; cannot pass from prose/mocks where real behavior is required. Later limits in section 9 remain open. |
| P02-S01-T006-VERIFY-005 - Password/email bounds and output privacy | P02-S01-T006-AC-005; NFR-001/014; D12 section 6 | Independent Unicode/code-point/byte/email/whitespace vectors plus safe serializer/log canaries; exact owned synthetic target/real replica where persistence is asserted | Exact values supported/rejected, no password trim/normalization/truncation/hash/session/token/URI leakage | NOT RUN | NONE RECORDED; actual source/OS/graph/DB/date/run context required | Planned procedure; cannot pass from prose/mocks where real behavior is required. Later limits in section 9 remain open. |
| P02-S01-T006-VERIFY-006 - /me or old ID/token reused | P02-S01-T006-AC-006; FR-ACC-004; AS-014-C04 | Real HTTP GET/HEAD/OPTIONS/old-session cases and independent state/schema inspection; exact owned synthetic target/real replica where persistence is asserted | Current access/expiry/authVersion reapplied, safe exact DTO/headers and no session allocation/business write | NOT RUN | NONE RECORDED; actual source/OS/graph/DB/date/run context required | Planned procedure; cannot pass from prose/mocks where real behavior is required. Later limits in section 9 remain open. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Record real owner/state/steps/checks/evidence; check only after required complete scope passes | P02-S01-T006; all local AC/VERIFY | PLANNED during implementation, not done now |
| Parent phase and PROGRESS | Derive actual scope/status/counts and remaining exit from owning task/evidence | Exact P02 exit contribution and actual run context | PLANNED; old availability snapshots not rewritten now |
| D37 and owning source/DEC/BLK | Bind actual task/source/local assertion/AS/V/procedure/evidence; reconcile real conflict in owning spec | Task refs above; actual associations UNBOUND until recorded | No global family PASS or unrequested sibling update |
| Evidence guide and existing HANDOFF | Record safe real revision-or-worktree/target/layer/expected/actual/result/limitations/next action | Actual existing sanitized run links; uncertainty/resource custody where applicable | NONE RECORDED; no raw credentials/hash/session/token/URI/private payload |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/DB/API/native/operator/browser check executed by authoring | All local AC/VERIFY | Expected behavior is planned; no actual run/commit/environment/result invented | NOT RUN | Verify dependencies before real claim; only this sprint file created now |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T007/T008/T009/T010 now use real login/current access. S02 consumes these exact routes; no login form or private shell is implemented by this backend task. | NOT STARTED; no earned capability yet | Required producer and own AC/VERIFY above; evidence NONE RECORDED | Required unresolved scope remains open with real owner | Inspect actual context, claim one ready authorized task and follow ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P02-S01-T007

**Implement confirmed logout, absolute expiry and session race safety**

- [ ] P02-S01-T007 complete: retained local implementation/evidence; required qualification or record reconciliation remains open.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` @ `4700413` (uncommitted) |
| Required verification | NOT RUN for unresolved required assertions; recorded scoped PASS results below remain historical evidence, not a whole-task PASS |
| Execution/evidence | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md); [historical compiled restart](../Evidence/P02/P02-S01-T012/20261208T062707Z-r01/README.md). |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Implement protected confirmed logout and qualify real adapter lifetime/restart/non-resurrection behavior. Preserve the distinction between current-session destruction, all-session invalidation and an already admitted transaction.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Implement protected confirmed logout and qualify real adapter lifetime/restart/non-resurrection behavior. Preserve the distinction between current-session destruction, all-session invalidation and an already admitted transaction. | FR-ACC-002; NFR-001/002/005; AS-014-C03/C04; V34-03/V35-12 |
| Exact source and real consumer | D12 section 7.1/7.4; D29 section 14; D31 section 14.4; D35 sections 8.2/11; D34 sections 4/9/11 | T008 tests all-session credential invalidation separately; S02 implements immediate local masking and honest logout/expiry UI with epoch guards. |
| Outside current authoring scope | No implementation/config/test/evidence/control/resource action now; every code path below is planned | Only this requested sprint Markdown; actual tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-ACC-002; NFR-001/002/005; AS-014-C03/C04; V34-03/V35-12 | D12 section 7.1/7.4; D29 section 14; D31 section 14.4; D35 sections 8.2/11; D34 sections 4/9/11 | Concrete independent branches in section 6; exact per-AC source references below | P02-S01-T007-AC-001; P02-S01-T007-AC-002; P02-S01-T007-AC-003; P02-S01-T007-AC-004; P02-S01-T007-AC-005 | Later consumer scope in section 9; no family/global completion |
| AS-018-C07; NFR-018 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/check/result/context and owning records agree | P02-S01-T007-AC-001; P02-S01-T007-AC-002; P02-S01-T007-AC-003; P02-S01-T007-AC-004; P02-S01-T007-AC-005 | Required failed/unrun branch remains open; missing records not fabricated |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S01-T004](#p02-s01-t004) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T005](#p02-s01-t005) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T006](#p02-s01-t006) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| Exact scope and independent target/run/app capability | Before every affected process/DDL/fixture/operator/data action | Authorized actual task/profile, real installed constraints and same-client ownership; runtime/operator/test credentials separated | NONE RECORDED | T001 readiness is not live-target authorization; revalidate actual target at setup/cleanup | Use P01 guarded synthetic resources only for tests; no ordinary private/demo fallback |
| Later UI/domain/keyed/host consumers | Downstream before affected feature/admission/release | S02 UI/private epochs/settings; P03/P08/P10 actual plan consumers; P04 full accepted/marker path; P13 host/operator proof | UNBOUND later atomic associations; NOT RUN | Shared helper is not full consumer/host acceptance | Preserve exact later scope stated in objective/handoff; no unsafe early dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
3. Prove absolute anonymous/authenticated deadlines through reads/bootstrap/touch and expired-but-not-yet-TTL-deleted rows; multiple owner sessions remain allowed, ordinary logout only targets its current session.
4. Exercise overlapping ordinary requests/session middleware and logout using separate requests with barriers at real lifecycle seams. Record which admission happened first; later new requests on destroyed ID must fail, already admitted work is not promised cancelled.
5. Test actual owned process restart with unchanged persistent store/signing keys and real eligible unexpired session, plus store failure/destroy failure/connection loss. Never infer logout/rollback from timer/process exit or local cookie disappearance alone.
6. Retain exact server-side outcome/current-access inspection path for response-lost logout; S02 must mask private content and show unconfirmed sign-out without auto-reopening. This task does not implement client epochs/UI.
7. Record actual local native signal/process/store context and safe session predicates; actual deployed edge, key rotation/recovery and host shutdown remain P13.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S01-T007-VERIFY-001 - Protected logout confirmed | P02-S01-T007-AC-001; AS-014-C03; D30 section 7 | Real two-agent logout/replay/store observations, no raw cookie evidence; exact owned synthetic target/real replica where persistence is asserted | Actual current session destroyed and matching cookie cleared before 204; new replay denied, another valid owner session unaffected | NOT RUN (integrated P02-S01-T012 run is supporting only; per-task binding pending) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md) | 204, deletion in the store, old-cookie replay denied, peer `me` remained 200. Handler order was inspected for cookie clearing before 204. |
| P02-S01-T007-VERIFY-002 - Old ordinary request overlaps destroy | P02-S01-T007-AC-002; D12 section 7.4; D31 section 14.4 | Real barrier-controlled adapter/middleware overlap, both legal orderings and bounded fresh variations; exact owned synthetic target/real replica where persistence is asserted | No post-destroy usable authenticated resurrection via actual set/touch/resave; admitted prior transaction outcome remains independent | NOT RUN (integrated P02-S01-T012 run is supporting only; per-task binding pending) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md) | In-flight `me` completed; later use was denied and the session row stayed deleted. Set/resave and admitted business-transaction races were not exercised. |
| P02-S01-T007-VERIFY-003 - Absolute deadline reached/touched | P02-S01-T007-AC-003; AS-014-C04; D29 section 14 | Actual persistence/touch plus trusted security-clock boundary, networking/TTL kept real; exact owned synthetic target/real replica where persistence is asserted | Reads/activity/bootstrap do not extend deadlines; application denies expiry despite retained TTL row | NOT RUN (integrated P02-S01-T012 run is supporting only; per-task binding pending) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md) | Activity did not extend the stored expiry; no deliberate clock advance to an expired retained session. |
| P02-S01-T007-VERIFY-004 - Process restarts with unchanged keys/store | P02-S01-T007-AC-004; V35-12; D35 section 8.2 | Actual owned compiled-process restart and independent current-access requests; exact owned synthetic target/real replica where persistence is asserted | Unexpired eligible persisted session survives; invalid/expired/missing state does not become access | NOT RUN (integrated P02-S01-T012 run is supporting only; per-task binding pending) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md); [compiled restart details](../Evidence/P02/P02-S01-T012/20261208T062707Z-r01/README.md) | Local compiled restart preserved `me` and deadline; access was denied after logout. No deployed-host inference. |
| P02-S01-T007-VERIFY-005 - Destroy/store/delivery unconfirmed | P02-S01-T007-AC-005; AS-014-C03; NFR-001 | Real destroy/store and response-loss cases with current-authorized /me reconciliation and no new business effect; exact owned synthetic target/real replica where persistence is asserted | No false204/server logout claim; outage remains safe503/unresolved; no identity allocation or automatic login | NOT RUN | NONE RECORDED; actual source/OS/graph/DB/date/run context required | Planned procedure; cannot pass from prose/mocks where real behavior is required. Later limits in section 9 remain open. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Record real owner/state/steps/checks/evidence; check only after required complete scope passes | P02-S01-T007; all local AC/VERIFY | PLANNED during implementation, not done now |
| Parent phase and PROGRESS | Derive actual scope/status/counts and remaining exit from owning task/evidence | Exact P02 exit contribution and actual run context | PLANNED; old availability snapshots not rewritten now |
| D37 and owning source/DEC/BLK | Bind actual task/source/local assertion/AS/V/procedure/evidence; reconcile real conflict in owning spec | Task refs above; actual associations UNBOUND until recorded | No global family PASS or unrequested sibling update |
| Evidence guide and existing HANDOFF | Record safe real revision-or-worktree/target/layer/expected/actual/result/limitations/next action | Actual existing sanitized run links; uncertainty/resource custody where applicable | NONE RECORDED; no raw credentials/hash/session/token/URI/private payload |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/DB/API/native/operator/browser check executed by authoring | All local AC/VERIFY | Expected behavior is planned; no actual run/commit/environment/result invented | NOT RUN | Verify dependencies before real claim; only this sprint file created now |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T008 tests all-session credential invalidation separately; S02 implements immediate local masking and honest logout/expiry UI with epoch guards. | NOT STARTED; no earned capability yet | Required producer and own AC/VERIFY above; evidence NONE RECORDED | Required unresolved scope remains open with real owner | Inspect actual context, claim one ready authorized task and follow ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P02-S01-T008

**Implement explicit credential recovery and controlled eligibility invalidation**

- [ ] P02-S01-T008 complete: retained local implementation/evidence; required qualification or record reconciliation remains open.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` @ `4700413` (uncommitted) |
| Required verification | NOT RUN for unresolved required assertions; recorded scoped PASS results below remain historical evidence, not a whole-task PASS |
| Execution/evidence | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md): `authVersion` advance, old session/password denied, replacement login, and disable/reactivate through the service. |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Implement the separate guarded recoverOwner interface and canonical credential/status invalidation behavior with local real session proof. This does not authorize a real private recovery, host/custody action or in-app reset flow.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Implement the separate guarded recoverOwner interface and canonical credential/status invalidation behavior with local real session proof. This does not authorize a real private recovery, host/custody action or in-app reset flow. | NFR-001/005/014; AS-014-C01/C02/C03/C04; V35-06; SG-03 |
| Exact source and real consumer | D12 sections 4-7; D29 sections 4-5; D31 sections 6/14.4; D35 sections 5.4/10.1-10.3; D36 controlled recovery | T010/T012 use authentic current-version/eligibility admission; P13 reuses the same recovery service for authorized host/operator/custody qualification. |
| Outside current authoring scope | No implementation/config/test/evidence/control/resource action now; every code path below is planned | Only this requested sprint Markdown; actual tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-001/005/014; AS-014-C01/C02/C03/C04; V35-06; SG-03 | D12 sections 4-7; D29 sections 4-5; D31 sections 6/14.4; D35 sections 5.4/10.1-10.3; D36 controlled recovery | Concrete independent branches in section 6; exact per-AC source references below | P02-S01-T008-AC-001; P02-S01-T008-AC-002; P02-S01-T008-AC-003; P02-S01-T008-AC-004; P02-S01-T008-AC-005 | Later consumer scope in section 9; no family/global completion |
| AS-018-C07; NFR-018 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/check/result/context and owning records agree | P02-S01-T008-AC-001; P02-S01-T008-AC-002; P02-S01-T008-AC-003; P02-S01-T008-AC-004; P02-S01-T008-AC-005 | Required failed/unrun branch remains open; missing records not fabricated |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S01-T003](#p02-s01-t003) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T005](#p02-s01-t005) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T006](#p02-s01-t006) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T007](#p02-s01-t007) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| Exact scope and independent target/run/app capability | Before every affected process/DDL/fixture/operator/data action | Authorized actual task/profile, real installed constraints and same-client ownership; runtime/operator/test credentials separated | NONE RECORDED | T001 readiness is not live-target authorization; revalidate actual target at setup/cleanup | Use P01 guarded synthetic resources only for tests; no ordinary private/demo fallback |
| Later UI/domain/keyed/host consumers | Downstream before affected feature/admission/release | S02 UI/private epochs/settings; P03/P08/P10 actual plan consumers; P04 full accepted/marker path; P13 host/operator proof | UNBOUND later atomic associations; NOT RUN | Shared helper is not full consumer/host acceptance | Preserve exact later scope stated in objective/handoff; no unsafe early dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
5. Prove all older authenticated sessions fail current-version checks even if adapter rows remain or account later reactivates. Verify replacement through normal login and no new public credential endpoint.
6. Exercise invalidation versus admitted mutation/session admission with real separate transactions/barriers and D31 ordering, plus failure after real credential/control write. Retain definite rollback versus unknown non-ledger outcome correctly.
7. For lost recovery response inspect actual credential/authVersion under protected procedure before deliberate further action; no blind repeated apply or stock-operation ledger. Record safe local proof and exact remaining P13 operational custody/host scope.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S01-T008-VERIFY-001 - Guarded recovery accepted | P02-S01-T008-AC-001; V35-06; NFR-001 | Real provision/login/recover/new-login and multiple old-agent requests with independent version predicates; exact owned synthetic target/real replica where persistence is asserted | Exact configured credential/authVersion change commits atomically, replacement works via normal login, all prior sessions denied | NOT RUN (integrated P02-S01-T012 run is supporting only; per-task binding pending) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md) | The recovery service advanced version 1 to 2, the pre-recovery session and password were denied, and replacement login succeeded. Not compiled operator or host proof. |
| P02-S01-T008-VERIFY-002 - Ordinary provision rerun or wrong/partial target | P02-S01-T008-AC-002; AS-014-C01; D35 section 10.3 | Actual mode/target/collision/rerun before/after canonical fields; no password/hash output; exact owned synthetic target/real replica where persistence is asserted | Provision never resets credential; recovery rejects wrong identity/target/profile without repair/adoption or private data change | NOT RUN | NONE RECORDED; actual source/OS/graph/DB/date/run context required | Planned procedure; cannot pass from prose/mocks where real behavior is required. Later limits in section 9 remain open. |
| P02-S01-T008-VERIFY-003 - Controlled disable/reactivation or credential race | P02-S01-T008-AC-003; D31 section 14.4; AS-014-C02/C03 | Real user/workspace conflict barrier cases and explicit controlled invalidation, not direct fixture patch; exact owned synthetic target/real replica where persistence is asserted | Old-version access never revives; real mutation admission has one valid ordered outcome, no stale control bypass | NOT RUN (integrated P02-S01-T012 run is supporting only; per-task binding pending) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md) | Disable retired the stale session and denied login; reactivation allowed fresh login. No overlapping in-flight mutation or old cookie replay after reactivation was exercised. |
| P02-S01-T008-VERIFY-004 - Read-only mode or injected failure | P02-S01-T008-AC-004; D35 sections 10.1/10.3; NFR-005 | Actual compiled modes, after-write failure and protected outcome inspection without new ledger; exact owned synthetic target/real replica where persistence is asserted | Plan/verify no hash/session/data mutation; definite failure rolls back credential/control changes; possible commit remains unresolved | NOT RUN | NONE RECORDED; actual source/OS/graph/DB/date/run context required | Planned procedure; cannot pass from prose/mocks where real behavior is required. Later limits in section 9 remain open. |
| P02-S01-T008-VERIFY-005 - Secrets/service/operational boundary reviewed | P02-S01-T008-AC-005; NFR-014; D35/D36 | Compiled/import/route/config/log checks and local actual context, host/custody branch explicitly unqualified; exact owned synthetic target/real replica where persistence is asserted | No secret CLI/browser/log/evidence or public reset route; same core services preserved for authorized P13 procedure | NOT RUN | NONE RECORDED; actual source/OS/graph/DB/date/run context required | Planned procedure; cannot pass from prose/mocks where real behavior is required. Later limits in section 9 remain open. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Record real owner/state/steps/checks/evidence; check only after required complete scope passes | P02-S01-T008; all local AC/VERIFY | PLANNED during implementation, not done now |
| Parent phase and PROGRESS | Derive actual scope/status/counts and remaining exit from owning task/evidence | Exact P02 exit contribution and actual run context | PLANNED; old availability snapshots not rewritten now |
| D37 and owning source/DEC/BLK | Bind actual task/source/local assertion/AS/V/procedure/evidence; reconcile real conflict in owning spec | Task refs above; actual associations UNBOUND until recorded | No global family PASS or unrequested sibling update |
| Evidence guide and existing HANDOFF | Record safe real revision-or-worktree/target/layer/expected/actual/result/limitations/next action | Actual existing sanitized run links; uncertainty/resource custody where applicable | NONE RECORDED; no raw credentials/hash/session/token/URI/private payload |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/DB/API/native/operator/browser check executed by authoring | All local AC/VERIFY | Expected behavior is planned; no actual run/commit/environment/result invented | NOT RUN | Verify dependencies before real claim; only this sprint file created now |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T010/T012 use authentic current-version/eligibility admission; P13 reuses the same recovery service for authorized host/operator/custody qualification. | NOT STARTED; no earned capability yet | Required producer and own AC/VERIFY above; evidence NONE RECORDED | Required unresolved scope remains open with real owner | Inspect actual context, claim one ready authorized task and follow ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P02-S01-T009

**Implement the authoritative catalog, scoped usage queries and billing read**

- [ ] P02-S01-T009 complete: retained local implementation/evidence; required qualification or record reconciliation remains open.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` @ `4700413` (uncommitted) |
| Required verification | NOT RUN for unresolved required assertions; recorded scoped PASS results below remain historical evidence, not a whole-task PASS |
| Execution/evidence | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md); [catalog contract evidence](../Evidence/P02/P02-S01-T002/20261208T070500Z-r01/README.md). |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Implement the single finite server plan catalog/policy and bounded canonical usage/blocker read surface, including GET /billing. T010 adds actual plan writes and Pro transition integration on the same implementation.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Implement the single finite server plan catalog/policy and bounded canonical usage/blocker read surface, including GET /billing. T010 adds actual plan writes and Pro transition integration on the same implementation. | FR-ACC-004; FR-PLN-001/002 supporting; BR-026/027; AS-011-C01; AS-012-C01/C06; V34-16 |
| Exact source and real consumer | D24 sections 3-4/6-7/9/11; D29 workspace/warehouse/transfer fields; D30 sections 4-5/7/14; D31 section 16.1 | T010 implements guarded changes through this same catalog/usage/read service; P03/P08/P10 enforce actual feature admission and P11 composes complete billing UI. |
| Outside current authoring scope | No implementation/config/test/evidence/control/resource action now; every code path below is planned | Only this requested sprint Markdown; actual tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-ACC-004; FR-PLN-001/002 supporting; BR-026/027; AS-011-C01; AS-012-C01/C06; V34-16 | D24 sections 3-4/6-7/9/11; D29 workspace/warehouse/transfer fields; D30 sections 4-5/7/14; D31 section 16.1 | Concrete independent branches in section 6; exact per-AC source references below | P02-S01-T009-AC-001; P02-S01-T009-AC-002; P02-S01-T009-AC-003; P02-S01-T009-AC-004; P02-S01-T009-AC-005 | Later consumer scope in section 9; no family/global completion |
| AS-018-C07; NFR-018 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/check/result/context and owning records agree | P02-S01-T009-AC-001; P02-S01-T009-AC-002; P02-S01-T009-AC-003; P02-S01-T009-AC-004; P02-S01-T009-AC-005 | Required failed/unrun branch remains open; missing records not fabricated |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S01-T002](#p02-s01-t002) | Entry before consuming earned interface | Implement exact shared security DTOs and HTTP boundary composition | DONE; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T005](#p02-s01-t005) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T006](#p02-s01-t006) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| Exact scope and independent target/run/app capability | Before every affected process/DDL/fixture/operator/data action | Authorized actual task/profile, real installed constraints and same-client ownership; runtime/operator/test credentials separated | NONE RECORDED | T001 readiness is not live-target authorization; revalidate actual target at setup/cleanup | Use P01 guarded synthetic resources only for tests; no ordinary private/demo fallback |
| Later UI/domain/keyed/host consumers | Downstream before affected feature/admission/release | S02 UI/private epochs/settings; P03/P08/P10 actual plan consumers; P04 full accepted/marker path; P13 host/operator proof | UNBOUND later atomic associations; NOT RUN | Shared helper is not full consumer/host acceptance | Preserve exact later scope stated in objective/handoff; no unsafe early dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
6. Run real authenticated Starter0/allowed coherent nonstock metadata/read scope/no-effect/failure/snapshot cases plus independent catalog/policy all-target vectors. Pro HTTP/state transitions use actual T010 upgrade later; label transfer-only anomaly/pure expression cases without fake canonical history.
7. Hand same catalog/query/service interfaces to T010 and later P03/P08/P10/P11; record remaining real domain/CSV/history/UI integration.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S01-T009-VERIFY-001 - Catalog/policy evaluated | P02-S01-T009-AC-001; AS-011-C01; AS-012-C06; D24 section 3 | Independent literal catalog/valid-invalid/policy vectors, not expected output from production policy; exact owned synthetic target/real replica where persistence is asserted | Exact finite0/2900USD, one seat/caps 1/3/common operations/Pro gates and no currency/stock/payment effect | NOT RUN (integrated P02-S01-T012 run is supporting only; per-task binding pending) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md); [catalog contracts](../Evidence/P02/P02-S01-T002/20261208T070500Z-r01/README.md) | Finite simulated prices and caps/Pro flags checked at policy/contract layers; no billing provider, currency conversion or stock path in the catalog policy. |
| P02-S01-T009-VERIFY-002 - Current Starter billing read | P02-S01-T009-AC-002; FR-ACC-004; D30 section 7 | Real login/read and coherent owned nonstock metadata; independent raw state and foreign exclusions; exact owned synthetic target/real replica where persistence is asserted | Actual authorized GET returns exact safe canonical current facts/observation with valid zero setup and no allocation/business effect | NOT RUN (integrated P02-S01-T012 run is supporting only; per-task binding pending) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md) | Authorized billing returned Starter and zero active warehouses on the owned empty setup. No independent foreign billing canary in the run. |
| P02-S01-T009-VERIFY-003 - Required read fails or races | P02-S01-T009-AC-003; D31 section 16.1; D24 section 4 | Real same-session read/failure/interleaving cases and independent counts/state; exact owned synthetic target/real replica where persistence is asserted | One bounded primary observation or explicit unavailable, no fabricated zero/mixed snapshot/partial result | NOT RUN | NONE RECORDED; actual source/OS/graph/DB/date/run context required | Planned procedure; cannot pass from prose/mocks where real behavior is required. Later limits in section 9 remain open. |
| P02-S01-T009-VERIFY-004 - Downgrade predicate/blocker categories | P02-S01-T009-AC-004; AS-012-C01; BR-027 | Independent policy/anomaly vectors and actual coherent available metadata query cases; real transfer history later; exact owned synthetic target/real replica where persistence is asserted | Exact-one and every Draft/InTransit policy category/totals/safe examples; impossible transfer-only case labeled | NOT RUN (integrated P02-S01-T012 run is supporting only; per-task binding pending) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md) | Live zero and exact-one warehouse outcomes, with labeled unfinished-transfer policy inputs. No fabricated transfer history; query/projection expectations need independent coverage. |
| P02-S01-T009-VERIFY-005 - Scope/dependency/authority boundary | P02-S01-T009-AC-005; NFR-003/014; D24 section 11 | Actual DTO/query/import/no-effect checks; actual Pro write/read proof T010; exact owned synthetic target/real replica where persistence is asserted | No foreign count/link/provenance/plan authority snapshot or direct plan mutation; canonical owners and later consumer ports explicit | NOT RUN | NONE RECORDED; actual source/OS/graph/DB/date/run context required | Planned procedure; cannot pass from prose/mocks where real behavior is required. Later limits in section 9 remain open. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Record real owner/state/steps/checks/evidence; check only after required complete scope passes | P02-S01-T009; all local AC/VERIFY | PLANNED during implementation, not done now |
| Parent phase and PROGRESS | Derive actual scope/status/counts and remaining exit from owning task/evidence | Exact P02 exit contribution and actual run context | PLANNED; old availability snapshots not rewritten now |
| D37 and owning source/DEC/BLK | Bind actual task/source/local assertion/AS/V/procedure/evidence; reconcile real conflict in owning spec | Task refs above; actual associations UNBOUND until recorded | No global family PASS or unrequested sibling update |
| Evidence guide and existing HANDOFF | Record safe real revision-or-worktree/target/layer/expected/actual/result/limitations/next action | Actual existing sanitized run links; uncertainty/resource custody where applicable | NONE RECORDED; no raw credentials/hash/session/token/URI/private payload |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/DB/API/native/operator/browser check executed by authoring | All local AC/VERIFY | Expected behavior is planned; no actual run/commit/environment/result invented | NOT RUN | Verify dependencies before real claim; only this sprint file created now |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T010 implements guarded changes through this same catalog/usage/read service; P03/P08/P10 enforce actual feature admission and P11 composes complete billing UI. | NOT STARTED; no earned capability yet | Required producer and own AC/VERIFY above; evidence NONE RECORDED | Required unresolved scope remains open with real owner | Inspect actual context, claim one ready authorized task and follow ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P02-S01-T010

**Implement guarded simulated plan changes and transactional consumer ports**

- [ ] P02-S01-T010 complete: retained local implementation/evidence; required qualification or record reconciliation remains open.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` @ `4700413` (uncommitted) |
| Required verification | NOT RUN for unresolved required assertions; recorded scoped PASS results below remain historical evidence, not a whole-task PASS |
| Execution/evidence | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md): live plan transitions and zero-warehouse denial; unfinished transfers modeled only by pure policy vectors. |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Implement POST /billing/change-plan and complete the early shared transactional plan service required before Pro-dependent consumers. Preserve source revision/no-op/unknown semantics without implementing warehouse/transfer/CSV endpoints or P11 billing UI.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Implement POST /billing/change-plan and complete the early shared transactional plan service required before Pro-dependent consumers. Preserve source revision/no-op/unknown semantics without implementing warehouse/transfer/CSV endpoints or P11 billing UI. | FR-PLN-001..004 supporting; BR-022/026/027; AS-011-C03/C05; AS-012-C01/C02/C05/C06; V31-12/V34-16 |
| Exact source and real consumer | D24 sections 3-9/11-12; D29 plan/provenance/controls; D30 section 7; D31 sections 4/6/14.3/15 | S02 uses current authority/plan context; P03/P08/P10 enforce feature predicates through these exact ports and P11 extends/qualifies the same billing implementation. |
| Outside current authoring scope | No implementation/config/test/evidence/control/resource action now; every code path below is planned | Only this requested sprint Markdown; actual tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PLN-001..004 supporting; BR-022/026/027; AS-011-C03/C05; AS-012-C01/C02/C05/C06; V31-12/V34-16 | D24 sections 3-9/11-12; D29 plan/provenance/controls; D30 section 7; D31 sections 4/6/14.3/15 | Concrete independent branches in section 6; exact per-AC source references below | P02-S01-T010-AC-001; P02-S01-T010-AC-002; P02-S01-T010-AC-003; P02-S01-T010-AC-004; P02-S01-T010-AC-005; P02-S01-T010-AC-006; P02-S01-T010-AC-007 | Later consumer scope in section 9; no family/global completion |
| AS-018-C07; NFR-018 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/check/result/context and owning records agree | P02-S01-T010-AC-001; P02-S01-T010-AC-002; P02-S01-T010-AC-003; P02-S01-T010-AC-004; P02-S01-T010-AC-005; P02-S01-T010-AC-006; P02-S01-T010-AC-007 | Required failed/unrun branch remains open; missing records not fabricated |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S01-T005](#p02-s01-t005) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T006](#p02-s01-t006) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T009](#p02-s01-t009) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| Exact scope and independent target/run/app capability | Before every affected process/DDL/fixture/operator/data action | Authorized actual task/profile, real installed constraints and same-client ownership; runtime/operator/test credentials separated | NONE RECORDED | T001 readiness is not live-target authorization; revalidate actual target at setup/cleanup | Use P01 guarded synthetic resources only for tests; no ordinary private/demo fallback |
| Later UI/domain/keyed/host consumers | Downstream before affected feature/admission/release | S02 UI/private epochs/settings; P03/P08/P10 actual plan consumers; P04 full accepted/marker path; P13 host/operator proof | UNBOUND later atomic associations; NOT RUN | Shared helper is not full consumer/host acceptance | Preserve exact later scope stated in objective/handoff; no unsafe early dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
6. Run actual authenticated upgrade, valid coherent zero-stock1warehouse downgrade, zero/multiwarehouse blocker, no-op/stale/away-back, two reviewed plan commands, failure after plan/provenance write and response-loss cases. Use actual upgrade for Pro fixtures and guarded trusted metadata factories only at declared foundation layer.
7. Keep actual warehouse final-slot/archive, new transfer/end-transit, accepted transfer replay and CSV pre-header races assigned to P03/P08/P10/P11 on the same complete service. Test all source predicates now at honest available layers; do not invent an impossible reachable fixture or fake posted history.
8. Bind actual user/workspace/control/plan/public revision/material/no-effect observations and expose canonical checked policy/control ports to S02/later consumers.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S01-T010-VERIFY-001 - Eligible upgrade/downgrade command | P02-S01-T010-AC-001; AS-011-C03; AS-012-C02/C06 | Real session/replica/service and independently coherent zero-stock metadata fixtures; no direct plan patch; exact owned synthetic target/real replica where persistence is asserted | Real protected service commits exact plan/new planRevision/trusted provenance with unchanged unrelated private/stock/currency facts | NOT RUN (integrated P02-S01-T012 run is supporting only; per-task binding pending) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md) | Protected upgrade and exact-one downgrade succeeded; downgrade returned Starter at revision 3. No independent persisted provenance/stock/currency comparison. |
| P02-S01-T010-VERIFY-002 - Blocked downgrade or missing usage | P02-S01-T010-AC-002; AS-012-C01; BR-027 | Actual available metadata cases plus labeled pure unfinished/anomaly vectors; real InTransit history later; exact owned synthetic target/real replica where persistence is asserted | Every applicable category reported safely, zeroactive rejected, no partial plan/provenance/business cleanup | NOT RUN (integrated P02-S01-T012 run is supporting only; per-task binding pending) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md) | 409 with active-warehouse blocker, plan revision unchanged in the follow-up no-op, and unfinished-transfer policy denial. No live usage failure or full provenance comparison. |
| P02-S01-T010-VERIFY-003 - Fresh same target/stale/away-back | P02-S01-T010-AC-003; D24 section 5; D30 section 7 | Real sequential commands/revisions and independent internal-versus-public control/state oracle; exact owned synthetic target/real replica where persistence is asserted | Fresh no-op preserves material revision/time/provenance; stale conflicts even if same target, no automatic original-intent rebase | NOT RUN (integrated P02-S01-T012 run is supporting only; per-task binding pending) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md) | Same-target request returned `changed: false` and plan revision 2; no full internal state comparison or stale plan command. Stale settings is a different branch. |
| P02-S01-T010-VERIFY-004 - Reviewed commands/eligibility change overlap | P02-S01-T010-AC-004; AS-011-C05; AS-012-C05 supporting; D31 section 6 | Separate actual sessions/barriers before serialized gate, both legal orders and bounded fresh variations; exact owned synthetic target/real replica where persistence is asserted | One valid ordered result, genuine controls/current authority and original review; no lost update or no-op fence | NOT RUN | NONE RECORDED; actual source/OS/graph/DB/date/run context required | Planned procedure; cannot pass from prose/mocks where real behavior is required. Later limits in section 9 remain open. |
| P02-S01-T010-VERIFY-005 - Fault after material/control write | P02-S01-T010-AC-005; NFR-005; D31 sections 4/15 | Real after-write injection and independent before/after; no cleanup to imitate rollback; exact owned synthetic target/real replica where persistence is asserted | Definite abort restores complete plan/control/material state, no skipped evidence/remainder commit | NOT RUN | NONE RECORDED; actual source/OS/graph/DB/date/run context required | Planned procedure; cannot pass from prose/mocks where real behavior is required. Later limits in section 9 remain open. |
| P02-S01-T010-VERIFY-006 - Known/unknown response outcome | P02-S01-T010-AC-006; BR-023 supporting; D24 section 8 | Real commit/response suppression and safe current-state read, exact injection layer recorded; exact owned synthetic target/real replica where persistence is asserted | Known commit stays accepted; lost delivery unresolved until current-authorized inspection, no blind retry/new ledger or false earlier-no-effect claim | NOT RUN | NONE RECORDED; actual source/OS/graph/DB/date/run context required | Planned procedure; cannot pass from prose/mocks where real behavior is required. Later limits in section 9 remain open. |
| P02-S01-T010-VERIFY-007 - Early consumer interface reviewed | P02-S01-T010-AC-007; SG-03; P02-EXIT-013 | Actual source/interface/evidence review plus required early service assertions; no wholeAS/V family PASS; exact owned synthetic target/real replica where persistence is asserted | Canonical server policy/controls usable now and every Pro fixture uses service; later actual slot/transfer/CSV/history/UI proof remains open | NOT RUN (integrated P02-S01-T012 run is supporting only; per-task binding pending) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md) | Warehouse/transfer helpers inspected and exercised; live Pro cases upgraded through the API. No later feature-consumer or full entitlement gate credit. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Record real owner/state/steps/checks/evidence; check only after required complete scope passes | P02-S01-T010; all local AC/VERIFY | PLANNED during implementation, not done now |
| Parent phase and PROGRESS | Derive actual scope/status/counts and remaining exit from owning task/evidence | Exact P02 exit contribution and actual run context | PLANNED; old availability snapshots not rewritten now |
| D37 and owning source/DEC/BLK | Bind actual task/source/local assertion/AS/V/procedure/evidence; reconcile real conflict in owning spec | Task refs above; actual associations UNBOUND until recorded | No global family PASS or unrequested sibling update |
| Evidence guide and existing HANDOFF | Record safe real revision-or-worktree/target/layer/expected/actual/result/limitations/next action | Actual existing sanitized run links; uncertainty/resource custody where applicable | NONE RECORDED; no raw credentials/hash/session/token/URI/private payload |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/DB/API/native/operator/browser check executed by authoring | All local AC/VERIFY | Expected behavior is planned; no actual run/commit/environment/result invented | NOT RUN | Verify dependencies before real claim; only this sprint file created now |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| S02 uses current authority/plan context; P03/P08/P10 enforce feature predicates through these exact ports and P11 extends/qualifies the same billing implementation. | NOT STARTED; no earned capability yet | Required producer and own AC/VERIFY above; evidence NONE RECORDED | Required unresolved scope remains open with real owner | Inspect actual context, claim one ready authorized task and follow ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P02-S01-T011

**Qualify private workspace isolation and demo denial boundaries**

- [ ] P02-S01-T011 complete: retained local implementation/evidence; required qualification or record reconciliation remains open.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` @ `4700413` (uncommitted) |
| Required verification | NOT RUN for unresolved required assertions; recorded scoped PASS results below remain historical evidence, not a whole-task PASS |
| Execution/evidence | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md): recognized demo writes and CSV denial, unknown path handling and private `me` scope. |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Complete executable trusted access classification/scoping and recognized demo write/export denial across S01 surfaces. Full published sample read/projection/content remains P11 and cannot be made ready by a guessed sample or attached owner cookie.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Complete executable trusted access classification/scoping and recognized demo write/export denial across S01 surfaces. Full published sample read/projection/content remains P11 and cannot be made ready by a guessed sample or attached owner cookie. | FR-ACC-004; NFR-003/004/014; BR-024; AS-010-C01/C02/C03/C04 supporting; V31-13 |
| Exact source and real consumer | D13 sections 3-6/9-11; D25 sample availability; D29 exact binding; D30 sections 3-7/14-15; D35 startup/demo policy | S02 uses explicit private/demo access identities and no cross-context cached authority. P11 supplies verified sample reads/redactions/publication; all domain consumers still require their own direct isolation checks. |
| Outside current authoring scope | No implementation/config/test/evidence/control/resource action now; every code path below is planned | Only this requested sprint Markdown; actual tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-ACC-004; NFR-003/004/014; BR-024; AS-010-C01/C02/C03/C04 supporting; V31-13 | D13 sections 3-6/9-11; D25 sample availability; D29 exact binding; D30 sections 3-7/14-15; D35 startup/demo policy | Concrete independent branches in section 6; exact per-AC source references below | P02-S01-T011-AC-001; P02-S01-T011-AC-002; P02-S01-T011-AC-003; P02-S01-T011-AC-004; P02-S01-T011-AC-005 | Later consumer scope in section 9; no family/global completion |
| AS-018-C07; NFR-018 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/check/result/context and owning records agree | P02-S01-T011-AC-001; P02-S01-T011-AC-002; P02-S01-T011-AC-003; P02-S01-T011-AC-004; P02-S01-T011-AC-005 | Required failed/unrun branch remains open; missing records not fabricated |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S01-T002](#p02-s01-t002) | Entry before consuming earned interface | Implement exact shared security DTOs and HTTP boundary composition | DONE; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T004](#p02-s01-t004) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T005](#p02-s01-t005) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T006](#p02-s01-t006) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T007](#p02-s01-t007) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T009](#p02-s01-t009) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T010](#p02-s01-t010) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| Exact scope and independent target/run/app capability | Before every affected process/DDL/fixture/operator/data action | Authorized actual task/profile, real installed constraints and same-client ownership; runtime/operator/test credentials separated | NONE RECORDED | T001 readiness is not live-target authorization; revalidate actual target at setup/cleanup | Use P01 guarded synthetic resources only for tests; no ordinary private/demo fallback |
| Later UI/domain/keyed/host consumers | Downstream before affected feature/admission/release | S02 UI/private epochs/settings; P03/P08/P10 actual plan consumers; P04 full accepted/marker path; P13 host/operator proof | UNBOUND later atomic associations; NOT RUN | Shared helper is not full consumer/host acceptance | Preserve exact later scope stated in objective/handoff; no unsafe early dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/http/ access mode/router/authorization/error boundary; modules/auth/workspaces/billing public scoped operations | PLANNED | Every implemented list/detail/context/aggregate/secondary query and response scoped to authoritative fixed context | No global default workspace, client mode switch, unscoped optional repository or foreign error details |
| backend/src/modules/demo/ finite context/deny/routing boundary and config integration | PLANNED | D30 recognized mutation/export classification and fixed valid binding/fail-closed availability | No generic private API proxy, sample owner/login or production demo enablement before D25/D32 proof |
| backend/tests/integration/ direct private/demo/foreign/method/owner-cookie matrices | PLANNED | Actual real middleware/services plus explicitly isolated context tests | Synthetic foreign workspace is leakage canary, not another authorized owner seat |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Audit every S01 route/service/repository/projection/join/aggregate/count/reference through explicit trusted workspace/principal/access mode. Validate IDs/linked scope before using data; authorized missing/foreign lookup follows same404 family and missing private access401.
2. Keep operator capabilities in dedicated commands and private session resolved only to designated owner/workspace. Never select firstrecord/defaultworkspace or trust body/query/URL role/plan/workspace/epoch.
3. Implement D30 finite recognized demo mutation/create/edit/archive/plan and export denial precedence exactly, even with valid private cookie/token; unknown/unsupported method behavior remains source contract. No private /me/auth/operations proxy under demo.
4. Keep production demo disabled until actual D25/D32 sample/publication prerequisites. Test positive binding/mode rules only in explicitly composed coherent synthetic boundary fixtures and label their scope; do not pretend a published sample/full projections exist.
5. Prove no sample/private mutation/export preparation/anonymous owner-session allocation by direct calls; private browsing does not destroy or elevate session merely due to demo navigation.
6. Exercise private foreign context/revision/DTO/count/error canaries, invalid/missing/nonPro/private-kind/disabled demo bindings, recognized methods and private owner cookie on every affected classifier branch.
7. Run safe output/log/schema/bundle review for credentials/hashes/session IDs/internal control data and separate public catalog from private usage/provenance. Preserve P11 domain read allowlist/projection/publication ownership.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S01-T011-AC-001 | Client/foreign identity supplied | Authoritative configured private scope wins, no foreign DTO/count/link/existence/error leakage or effects | AS-010-C01/C03; D13 sections 3-4 | P02-S01-T011-VERIFY-001 |
| P02-S01-T011-AC-002 | Demo recognized mutation/export requested | Exact source403 denial before business/export work regardless of owner cookie/token; unknown/unsupported routing correct | AS-010-C02/C03; D30 section 15 | P02-S01-T011-VERIFY-002 |
| P02-S01-T011-AC-003 | Demo binding invalid/not published | Fail closed with no private fallback or fabricated public-ready sample; isolated context fixture is labeled | D25/D35; NFR-003 | P02-S01-T011-VERIFY-003 |
| P02-S01-T011-AC-004 | Projection/error/ordinary read inspected | Only owned safe DTO/catalog metadata, no private owner/session/credential/foreign details or demo owner allocation | AS-010-C04 supporting; NFR-014 | P02-S01-T011-VERIFY-004 |
| P02-S01-T011-AC-005 | Capability boundary handed off | No public operator/reset/test endpoint or alternate unscoped repository; same context contracts required by S02/domain consumers | BR-024; D13/D30 | P02-S01-T011-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S01-T011-VERIFY-001 - Client/foreign identity supplied | P02-S01-T011-AC-001; AS-010-C01/C03; D13 sections 3-4 | Actual authenticated direct requests and independent foreign canaries across all implemented S01 surfaces; exact owned synthetic target/real replica where persistence is asserted | Authoritative configured private scope wins, no foreign DTO/count/link/existence/error leakage or effects | NOT RUN | NONE RECORDED; actual source/OS/graph/DB/date/run context required | Planned procedure; cannot pass from prose/mocks where real behavior is required. Later limits in section 9 remain open. |
| P02-S01-T011-VERIFY-002 - Demo recognized mutation/export requested | P02-S01-T011-AC-002; AS-010-C02/C03; D30 section 15 | Real direct method/path/access matrix and independent sample/private/no-preparation observations; exact owned synthetic target/real replica where persistence is asserted | Exact source403 denial before business/export work regardless of owner cookie/token; unknown/unsupported routing correct | NOT RUN (integrated P02-S01-T012 run is supporting only; per-task binding pending) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md) | Demo receipts and plan writes and CSV export were denied; unknown post returned 404. Inspection confirmed denial before feature handling; not every verb/path or independent no-effect state was exercised. |
| P02-S01-T011-VERIFY-003 - Demo binding invalid/not published | P02-S01-T011-AC-003; D25/D35; NFR-003 | Actual config/router availability negatives and explicit fixture-versus-production composition review; exact owned synthetic target/real replica where persistence is asserted | Fail closed with no private fallback or fabricated public-ready sample; isolated context fixture is labeled | NOT RUN (integrated P02-S01-T012 run is supporting only; per-task binding pending) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md) | `router.ts` has denial paths but installs no published demo data resolver; private access remains separate. Bad bindings for a future published resolver and sample publication remain P11. |
| P02-S01-T011-VERIFY-004 - Projection/error/ordinary read inspected | P02-S01-T011-AC-004; AS-010-C04 supporting; NFR-014 | Exact response schemas/log canaries/read no-effect predicates; full public projection families P11; exact owned synthetic target/real replica where persistence is asserted | Only owned safe DTO/catalog metadata, no private owner/session/credential/foreign details or demo owner allocation | NOT RUN | NONE RECORDED; actual source/OS/graph/DB/date/run context required | Planned procedure; cannot pass from prose/mocks where real behavior is required. Later limits in section 9 remain open. |
| P02-S01-T011-VERIFY-005 - Capability boundary handed off | P02-S01-T011-AC-005; BR-024; D13/D30 | Actual route/import/type/schema/HTTP checks and precise later ownership; exact owned synthetic target/real replica where persistence is asserted | No public operator/reset/test endpoint or alternate unscoped repository; same context contracts required by S02/domain consumers | NOT RUN | NONE RECORDED; actual source/OS/graph/DB/date/run context required | Planned procedure; cannot pass from prose/mocks where real behavior is required. Later limits in section 9 remain open. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Record real owner/state/steps/checks/evidence; check only after required complete scope passes | P02-S01-T011; all local AC/VERIFY | PLANNED during implementation, not done now |
| Parent phase and PROGRESS | Derive actual scope/status/counts and remaining exit from owning task/evidence | Exact P02 exit contribution and actual run context | PLANNED; old availability snapshots not rewritten now |
| D37 and owning source/DEC/BLK | Bind actual task/source/local assertion/AS/V/procedure/evidence; reconcile real conflict in owning spec | Task refs above; actual associations UNBOUND until recorded | No global family PASS or unrequested sibling update |
| Evidence guide and existing HANDOFF | Record safe real revision-or-worktree/target/layer/expected/actual/result/limitations/next action | Actual existing sanitized run links; uncertainty/resource custody where applicable | NONE RECORDED; no raw credentials/hash/session/token/URI/private payload |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/DB/API/native/operator/browser check executed by authoring | All local AC/VERIFY | Expected behavior is planned; no actual run/commit/environment/result invented | NOT RUN | Verify dependencies before real claim; only this sprint file created now |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| S02 uses explicit private/demo access identities and no cross-context cached authority. P11 supplies verified sample reads/redactions/publication; all domain consumers still require their own direct isolation checks. | NOT STARTED; no earned capability yet | Required producer and own AC/VERIFY above; evidence NONE RECORDED | Required unresolved scope remains open with real owner | Inspect actual context, claim one ready authorized task and follow ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P02-S01-T012

**Qualify the integrated authentication, control and plan API foundation**

- [ ] P02-S01-T012 complete: retained local implementation/evidence; required qualification or record reconciliation remains open.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` @ `4700413` (uncommitted) |
| Required verification | NOT RUN for unresolved required assertions; recorded scoped PASS results below remain historical evidence, not a whole-task PASS |
| Execution/evidence | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md); [prior replica-set run](../Evidence/P02/P02-S01-T012/20261208T062707Z-r01/README.md). |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Run the complete required S01 backend/operator/session/control/plan acceptance at its real layers and qualify actual composed failure/concurrency/resource boundaries. S02 owns the browser login/shell/settings and UI/AT evidence; S01 cannot claim those from API tests.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Run the complete required S01 backend/operator/session/control/plan acceptance at its real layers and qualify actual composed failure/concurrency/resource boundaries. S02 owns the browser login/shell/settings and UI/AT evidence; S01 cannot claim those from API tests. | NFR-001..005/011/012/014; AS-014-C01..C05; AS-010-C01..C03; AS-012 scoped; V34-03/16/21; V35-05/06/12 |
| Exact source and real consumer | P02 phase sections 3/8-9; D34 sections 3-5/9/11/16-17; D35 sections 5/7-8/10-11; Evidence/protocol | T013 reconciles actual S01 proof and exact S02 consumer context; no browser screen, private rollout or complete P02/global requirement is qualified by these API assertions. |
| Outside current authoring scope | No implementation/config/test/evidence/control/resource action now; every code path below is planned | Only this requested sprint Markdown; actual tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-001..005/011/012/014; AS-014-C01..C05; AS-010-C01..C03; AS-012 scoped; V34-03/16/21; V35-05/06/12 | P02 phase sections 3/8-9; D34 sections 3-5/9/11/16-17; D35 sections 5/7-8/10-11; Evidence/protocol | Concrete independent branches in section 6; exact per-AC source references below | P02-S01-T012-AC-001; P02-S01-T012-AC-002; P02-S01-T012-AC-003; P02-S01-T012-AC-004; P02-S01-T012-AC-005 | Later consumer scope in section 9; no family/global completion |
| AS-018-C07; NFR-018 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/check/result/context and owning records agree | P02-S01-T012-AC-001; P02-S01-T012-AC-002; P02-S01-T012-AC-003; P02-S01-T012-AC-004; P02-S01-T012-AC-005 | Required failed/unrun branch remains open; missing records not fabricated |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S01-T001](#p02-s01-t001) | Entry before consuming earned interface | Verify the real P01 producer, contracts and safe execution inputs | DONE; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T002](#p02-s01-t002) | Entry before consuming earned interface | Implement exact shared security DTOs and HTTP boundary composition | DONE; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T003](#p02-s01-t003) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T004](#p02-s01-t004) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T005](#p02-s01-t005) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T006](#p02-s01-t006) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T007](#p02-s01-t007) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T008](#p02-s01-t008) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T009](#p02-s01-t009) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T010](#p02-s01-t010) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T011](#p02-s01-t011) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| Exact scope and independent target/run/app capability | Before every affected process/DDL/fixture/operator/data action | Authorized actual task/profile, real installed constraints and same-client ownership; runtime/operator/test credentials separated | NONE RECORDED | T001 readiness is not live-target authorization; revalidate actual target at setup/cleanup | Use P01 guarded synthetic resources only for tests; no ordinary private/demo fallback |
| Later UI/domain/keyed/host consumers | Downstream before affected feature/admission/release | S02 UI/private epochs/settings; P03/P08/P10 actual plan consumers; P04 full accepted/marker path; P13 host/operator proof | UNBOUND later atomic associations; NOT RUN | Shared helper is not full consumer/host acceptance | Preserve exact later scope stated in objective/handoff; no unsafe early dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual S01 backend/contracts/config/operator sources and unit/integration suites | PLANNED outputs from T002-T011 | Integrated nonempty real assertions and fixes to introduced security/consistency defects | Reuse valid scoped earlier proof; no unrelated full business/browser/host suite |
| backend/tests/support/ existing owned supervisor/agents/process/clock/fault/barrier support | PLANNED P01 continuation | Exact synthetic target/schema/fixture/run ownership, tracked failure/quiescence/cleanup | No public fault endpoint, unsafe DB fallback, global fake network time or dirty automatic mutation rerun |
| Actual root/backend scripts and build/import/bundle artifacts; task-owned safe evidence | PLANNED | Strict compile/tests/production-exclusion and true source/runtime/native context | No raw cookie/hash/session/token/URI/private payload or authenticated trace/storage retained |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual scripts/source/lockfile/compiled contracts and valid prior task evidence. Select required changed-scope format/lint/type/build/unit/integration commands and genuine assertion selectors; missing suite/target/binary fails honestly, never allow-no-tests.
2. Establish fresh exact run-owned real replica/schema/app identities and provision through actual service. Pro setup uses actual plan service; foreign metadata/context fixtures stay isolated and coherent, not fake physical/accepted history.
3. Execute all required S01 security/operator/native/HTTP/store/expiry/restart/logout/invalidation/read/control/plan/direct-demo-denial branches with real middleware and independent oracles.
4. Coordinate real competing provision/plan/eligibility/admission/session lifecycle requests with separate clients/sessions/barriers before serialized gates; prove both legal orders and D34 bounded fresh iterations for affected critical races. Do not require both inside a serialized gate or rebase original reviewed input.
5. Inject real after-write/store/regenerate/destroy/read/commit-response/delivery failures at exact trusted seams and compare full independent before/after states. Definitive abort has no partial changes; known commit/possible commit/uncertain response remain distinct.
6. Observe actual bounded same-session runner/transport/resource behavior and real compiled owned process restart/current-access survival. Keep application clocks injectable while networking/TTL real; capture failure evidence and settle/quiesce before revalidated exact cleanup.
7. Review runtime/test/browser/shared import graph, actual cookie/profile/CSRF/media/header/rate/method/log output and default capture privacy. LocalHTTP cookie, compiled production setting, isolatedHTTPS test and real deployed proxy are separately labeled; don't claim host behavior.
8. Fix introduced failures and rerun affected checks, preserving prior FAIL/history and required NOT RUN. Record actual assertion/source/OS/resolved graph/topology/constraint/target/time/context/limitations and unresolved resource custody.
9. Leave S02 UI/epoch/dirty settings/browser/keyboard/AT and P03-P13 actual domain/host/failover/recovery branches explicitly owned; required exposed S01 behavior cannot be deferred for a green sprint.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S01-T012-AC-001 | Required real API/operator corpus executed | All concrete required S01 assertions run with actual installed native/store/replica/transport, independent expected state and no empty-green command | V34-03/16; V35-05/06/12; P02-EXIT-007..013 | P02-S01-T012-VERIFY-001 |
| P02-S01-T012-AC-002 | Concurrency or definite failure exercised | Legal ordering/bounds and full rollback/no resurrection/no partial plan/owner state proven independently; original review retained | D34 section 9; NFR-005 | P02-S01-T012-VERIFY-002 |
| P02-S01-T012-AC-003 | Response/commit/cleanup uncertain | No cleanup/absence/timer/later auth failure declared original rollback; known commits survive delivery/read failure, resources tracked safely | D31 sections 4/15; D12/D24 | P02-S01-T012-VERIFY-003 |
| P02-S01-T012-AC-004 | Production boundary/resource graph inspected | No privileged test/fault/fixture/public operator path or secret/server code leak; exact profile/runtime options and finite closure measured | NFR-011/012/014; D34/D35 | P02-S01-T012-VERIFY-004 |
| P02-S01-T012-AC-005 | Evidence and later layers reviewed | Required S01 FAIL/NOT RUN stays open, valid unchanged proof reused explicitly and S02/UI/host/domain limitations stated | AS-018-C07; Evidence/protocol | P02-S01-T012-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S01-T012-VERIFY-001 - Required real API/operator corpus executed | P02-S01-T012-AC-001; V34-03/16; V35-05/06/12; P02-EXIT-007..013 | Actual guarded fresh run, inspected nonempty suites and explicit assertion-to-source metadata; exact owned synthetic target/real replica where persistence is asserted | All concrete required S01 assertions run with actual installed native/store/replica/transport, independent expected state and no empty-green command | PASS (recorded corpus); NOT RUN (complete required corpus) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md) | 6 files, 17 passing integration tests on the owned replica set. Specific local AC gaps are listed in T003-T011; the compiled owner CLI matrix is also unrun. |
| P02-S01-T012-VERIFY-002 - Concurrency or definite failure exercised | P02-S01-T012-AC-002; D34 section 9; NFR-005 | Separate actual sessions/requests/pre-gate barriers, both orders, bounded fresh repetitions and after-write failures; exact owned synthetic target/real replica where persistence is asserted | Legal ordering/bounds and full rollback/no resurrection/no partial plan/owner state proven independently; original review retained | PASS (selected overlaps and Core rollback); NOT RUN (task-specific fault matrix) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md); [Core prerequisite](../Evidence/P02/P02-S01-T001/20261208T063330Z-r01/README.md) | Concurrent provisioning and delayed logout touch were exercised. Generic Core rollback is not evidence of full plan, recovery or provisioning state rollback after a task-specific write fault. |
| P02-S01-T012-VERIFY-003 - Response/commit/cleanup uncertain | P02-S01-T012-AC-003; D31 sections 4/15; D12/D24 | Real persisted outcome plus labeled ack/delivery seams and current-authorized inspection, no compensating patch; exact owned synthetic target/real replica where persistence is asserted | No cleanup/absence/timer/later auth failure declared original rollback; known commits survive delivery/read failure, resources tracked safely | PASS (Core commit ambiguity); NOT RUN (full S01 response/cleanup matrix) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md); [Core prerequisite](../Evidence/P02/P02-S01-T001/20261208T063330Z-r01/README.md) | Earlier Core evidence preserves ambiguity after a real commit with suppressed acknowledgment. It does not qualify plan HTTP delivery/reconciliation or uncertain application-resource cleanup. |
| P02-S01-T012-VERIFY-004 - Production boundary/resource graph inspected | P02-S01-T012-AC-004; NFR-011/012/014; D34/D35 | Actual compiled graph/import/artifact/route/log plus owned resource probes, not static-only runtime proof; exact owned synthetic target/real replica where persistence is asserted | No privileged test/fault/fixture/public operator path or secret/server code leak; exact profile/runtime options and finite closure measured | NOT RUN | NONE RECORDED; actual source/OS/graph/DB/date/run context required | Planned procedure; cannot pass from prose/mocks where real behavior is required. Later limits in section 9 remain open. |
| P02-S01-T012-VERIFY-005 - Evidence and later layers reviewed | P02-S01-T012-AC-005; AS-018-C07; Evidence/protocol | Real source/result/evidence existence/privacy/context review, no fake target/test/commit or family-level PASS; exact owned synthetic target/real replica where persistence is asserted | Required S01 FAIL/NOT RUN stays open, valid unchanged proof reused explicitly and S02/UI/host/domain limitations stated | PASS (review only) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md); [prior run](../Evidence/P02/P02-S01-T012/20261208T062707Z-r01/README.md); [handoff](../HANDOFF.md) | Actual source and sanitized records reviewed; no check promoted from unexecuted local, domain, UI, CLI or host branches. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Record real owner/state/steps/checks/evidence; check only after required complete scope passes | P02-S01-T012; all local AC/VERIFY | PLANNED during implementation, not done now |
| Parent phase and PROGRESS | Derive actual scope/status/counts and remaining exit from owning task/evidence | Exact P02 exit contribution and actual run context | PLANNED; old availability snapshots not rewritten now |
| D37 and owning source/DEC/BLK | Bind actual task/source/local assertion/AS/V/procedure/evidence; reconcile real conflict in owning spec | Task refs above; actual associations UNBOUND until recorded | No global family PASS or unrequested sibling update |
| Evidence guide and existing HANDOFF | Record safe real revision-or-worktree/target/layer/expected/actual/result/limitations/next action | Actual existing sanitized run links; uncertainty/resource custody where applicable | NONE RECORDED; no raw credentials/hash/session/token/URI/private payload |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/DB/API/native/operator/browser check executed by authoring | All local AC/VERIFY | Expected behavior is planned; no actual run/commit/environment/result invented | NOT RUN | Verify dependencies before real claim; only this sprint file created now |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T013 reconciles actual S01 proof and exact S02 consumer context; no browser screen, private rollout or complete P02/global requirement is qualified by these API assertions. | NOT STARTED; no earned capability yet | Required producer and own AC/VERIFY above; evidence NONE RECORDED | Required unresolved scope remains open with real owner | Inspect actual context, claim one ready authorized task and follow ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P02-S01-T013

**Reconcile sprint evidence and the exact S02 and feature handoffs**

- [ ] P02-S01-T013 complete: retained local implementation/evidence; required qualification or record reconciliation remains open.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` @ `4700413` (uncommitted) |
| Required verification | NOT RUN for unresolved required assertions; recorded scoped PASS results below remain historical evidence, not a whole-task PASS |
| Execution/evidence | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md), this sprint's task records, [handoff](../HANDOFF.md) and [progress](../PROGRESS.md). |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Review earned S01 interfaces/assertions, synchronize actual owning records during authorized implementation and provide the precise S02/current-authority/plan consumer handoff. This task earns its own review/evidence; its prior DONE is not an entry prerequisite.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included bounded outcome | Review earned S01 interfaces/assertions, synchronize actual owning records during authorized implementation and provide the precise S02/current-authority/plan consumer handoff. This task earns its own review/evidence; its prior DONE is not an entry prerequisite. | NFR-018; AS-018-C07; P02-EXIT-001..013/018 supporting; SG-03/04 |
| Exact source and real consumer | P02 phase sections 8-12; master/schedule/protocol; D37 section 14; Evidence/PROGRESS/HANDOFF/DEC/BLK owners | Actual P02-S02 task or UNBOUND planned locator with exact missing context; retain P03/P04/P11/P13 independent feature/host qualifications and full P02 phase completion. |
| Outside current authoring scope | No implementation/config/test/evidence/control/resource action now; every code path below is planned | Only this requested sprint Markdown; actual tasks NOT STARTED |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C07; P02-EXIT-001..013/018 supporting; SG-03/04 | P02 phase sections 8-12; master/schedule/protocol; D37 section 14; Evidence/PROGRESS/HANDOFF/DEC/BLK owners | Concrete independent branches in section 6; exact per-AC source references below | P02-S01-T013-AC-001; P02-S01-T013-AC-002; P02-S01-T013-AC-003; P02-S01-T013-AC-004 | Later consumer scope in section 9; no family/global completion |
| AS-018-C07; NFR-018 | Protocol; D37 section 14; Evidence guide | Actual source/assertion/check/result/context and owning records agree | P02-S01-T013-AC-001; P02-S01-T013-AC-002; P02-S01-T013-AC-003; P02-S01-T013-AC-004 | Required failed/unrun branch remains open; missing records not fabricated |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P02-S01-T001](#p02-s01-t001) | Entry before consuming earned interface | Verify the real P01 producer, contracts and safe execution inputs | DONE; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T002](#p02-s01-t002) | Entry before consuming earned interface | Implement exact shared security DTOs and HTTP boundary composition | DONE; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T003](#p02-s01-t003) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T004](#p02-s01-t004) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T005](#p02-s01-t005) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T006](#p02-s01-t006) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T007](#p02-s01-t007) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T008](#p02-s01-t008) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T009](#p02-s01-t009) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T010](#p02-s01-t010) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T011](#p02-s01-t011) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| [P02-S01-T012](#p02-s01-t012) | Entry before consuming earned interface | DONE; local replica-set evidence PASS | IN PROGRESS; inspect canonical task state and scoped evidence | Inspect actual source/interface/proof; filename or checkbox alone insufficient | Continue only when required capability is real |
| Exact scope and independent target/run/app capability | Before every affected process/DDL/fixture/operator/data action | Authorized actual task/profile, real installed constraints and same-client ownership; runtime/operator/test credentials separated | NONE RECORDED | T001 readiness is not live-target authorization; revalidate actual target at setup/cleanup | Use P01 guarded synthetic resources only for tests; no ordinary private/demo fallback |
| Later UI/domain/keyed/host consumers | Downstream before affected feature/admission/release | S02 UI/private epochs/settings; P03/P08/P10 actual plan consumers; P04 full accepted/marker path; P13 host/operator proof | UNBOUND later atomic associations; NOT RUN | Shared helper is not full consumer/host acceptance | Preserve exact later scope stated in objective/handoff; no unsafe early dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| This sprint; parent phase; existing PROGRESS/HANDOFF and D37 | Existing authored documentation | Bind actual task/source/local AC/procedure/evidence/state and exact next action | No sibling update by this authoring request; no duplicate completion tracker |
| Existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS and safe task-owned Evidence | Existing owners; runtime evidence absent | Real resolved discrepancy/blocker/limitation/context and sanitized assertion records | No fake run/commit/target/private credential or copied evidence pack |
| Planned P02-S02 and P03/P04/P11/P13 receiving task contexts | Not authored/assigned now; atomic associations UNBOUND | Exact canonical auth/session/CSRF/context/control/catalog/plan interface and remaining work | No automatic next file/task/feature/operator action |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual T001-T012 outputs/checks/evidence and required sprint exits; start this review from earned producer capability, not T013's own future DONE or phase acceptance.
2. Reconcile exact source/code/DTO/HTTP/operator/session/control/plan consumer contracts and every required S01 local assertion. Source conflict belongs in its owner and DEC/BLK during authorized execution, never silently bypassed.
3. Review safe evidence metadata/actual artifact existence/source hashes/no-HEAD change context and independent outcome scope. Preserve FAIL/NOT RUN/history and restriction custody; no raw credential/hash/session/token/operation/private payload.
4. Bind concrete task/source/AC/procedure/AS/V branch/evidence associations in D37 section 14 and derive owning task index/phase summary/PROGRESS from actual outcomes. Authoring this file does none of those updates.
5. Update existing HANDOFF with actual branch/worktree/task, complete/pending checks, resource/operation uncertainty, exact blocker and next action; update DEC/BLK only where real source/qualification facts changed.
6. Give actual S02 task or exact UNBOUND planned locator the real auth/bootstrap/login/logout/me/billing and control/plan/input/output/failure contracts. S02 still owns UI/access epochs/dirty settings/options/tokens/navigation/browser/AT; no private screen is inferred done.
7. Carry shared plan/control services to actual later P03/P08/P10/P11 consumers and durable keyed/marker/first-opening obligations to P04/SG-04. P13 retains actual host/operator/proxy/session/custody/recovery qualification.
8. Set task/sprint DONE only once their required implementation/check/evidence/record scope agrees. P02 requires S02 exits too; whole AS/V/requirements/release cannot pass from S01 task counts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P02-S01-T013-AC-001 | S01 records compared | Actual required task implementation/assertions/verification pass and canonical checkbox/index/phase/PROGRESS context agrees; open scope remains visible | AS-018-C07; protocol | P02-S01-T013-VERIFY-001 |
| P02-S01-T013-AC-002 | Actual traceability/evidence bound | Every required assertion has exact source/local AC/procedure/AS/V/context/safe existing evidence and truthful limitations | D37 section 14; Evidence | P02-S01-T013-VERIFY-002 |
| P02-S01-T013-AC-003 | Next S02 context reviewed | Actual consumer ready for its first safe task or exact missing file/task/authority/input stated; no invented atomic ID | P02-GATE-006; master/schedule | P02-S01-T013-VERIFY-003 |
| P02-S01-T013-AC-004 | Later feature/host obligation retained | Same plan/control owners reused, keyed stock/recovery before first action and UI/domain/host/global qualifications not claimed | SG-03/04/07/08; P02 completion rule | P02-S01-T013-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P02-S01-T013-VERIFY-001 - S01 records compared | P02-S01-T013-AC-001; AS-018-C07; protocol | Real source/task/result/record diff review after T012, not status arithmetic alone; exact owned synthetic target/real replica where persistence is asserted | Actual required task implementation/assertions/verification pass and canonical checkbox/index/phase/PROGRESS context agrees; open scope remains visible | NOT RUN (full closure review; prerequisites open) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md); [progress](../PROGRESS.md); [handoff](../HANDOFF.md) | Compared the evidence to task/sprint status and kept unsupported checks open. No phase-plan edit or full closure. |
| P02-S01-T013-VERIFY-002 - Actual traceability/evidence bound | P02-S01-T013-AC-002; D37 section 14; Evidence | Check artifact existence/revision-or-worktree/actual target/layer/privacy and preserved earlier failure history; exact owned synthetic target/real replica where persistence is asserted | Every required assertion has exact source/local AC/procedure/AS/V/context/safe existing evidence and truthful limitations | NOT RUN (complete binding) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md); [existing D37](../../37_Requirements_Traceability_Matrix.md) | Scoped bindings are recorded in this sprint; missing required assertions have no passing artifact. D37 is unchanged in this checkpoint. |
| P02-S01-T013-VERIFY-003 - Next S02 context reviewed | P02-S01-T013-AC-003; P02-GATE-006; master/schedule | Read actual receiving task if authored; otherwise UNBOUND exact planned locator and missing capability; exact owned synthetic target/real replica where persistence is asserted | Actual consumer ready for its first safe task or exact missing file/task/authority/input stated; no invented atomic ID | NOT RUN (no per-task evidence for P02-S01-T013; receiver identification kept as context only) | [P02-S02-T001](P02-S02_Design_System_Navigation_and_Workspace_Settings.md#p02-s02-t001); [handoff](../HANDOFF.md) | S02-T001 owns verification of real auth/bootstrap/login/logout/`me`/controls/plan, web tools and isolated inputs; the missing local S01 proof is listed above. S02 task state was not edited. |
| P02-S01-T013-VERIFY-004 - Later feature/host obligation retained | P02-S01-T013-AC-004; SG-03/04/07/08; P02 completion rule | Review precise consumer matrix and actual unresolved scope; no automatic next implementation or private operation; exact owned synthetic target/real replica where persistence is asserted | Same plan/control owners reused, keyed stock/recovery before first action and UI/domain/host/global qualifications not claimed | NOT RUN (no per-task evidence for P02-S01-T013; scope review kept as context only) | [Integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md); [handoff](../HANDOFF.md) | Later domain consumers retain shared controls and policy; P04 owns keyed posting readiness, P11 published demo, P13 host/custody and S02 UI/AT. No phase or release completion. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and derived section 5 index | Record real owner/state/steps/checks/evidence; check only after required complete scope passes | P02-S01-T013; all local AC/VERIFY | PLANNED during implementation, not done now |
| Parent phase and PROGRESS | Derive actual scope/status/counts and remaining exit from owning task/evidence | Exact P02 exit contribution and actual run context | PLANNED; old availability snapshots not rewritten now |
| D37 and owning source/DEC/BLK | Bind actual task/source/local assertion/AS/V/procedure/evidence; reconcile real conflict in owning spec | Task refs above; actual associations UNBOUND until recorded | No global family PASS or unrequested sibling update |
| Evidence guide and existing HANDOFF | Record safe real revision-or-worktree/target/layer/expected/actual/result/limitations/next action | Actual existing sanitized run links; uncertainty/resource custody where applicable | NONE RECORDED; no raw credentials/hash/session/token/URI/private payload |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/DB/API/native/operator/browser check executed by authoring | All local AC/VERIFY | Expected behavior is planned; no actual run/commit/environment/result invented | NOT RUN | Verify dependencies before real claim; only this sprint file created now |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Actual P02-S02 task or UNBOUND planned locator with exact missing context; retain P03/P04/P11/P13 independent feature/host qualifications and full P02 phase completion. | NOT STARTED; no earned capability yet | Required producer and own AC/VERIFY above; evidence NONE RECORDED | Required unresolved scope remains open with real owner | Inspect actual context, claim one ready authorized task and follow ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

## 7. Sprint integration and verification

Task-level checks stay with their task blocks. This register owns additional cross-task/integration assertions and points to task results without duplicating their independent completion controls.

Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), appropriate domain fixtures and the relevant [35 environment](../../35_Deployment_and_Environment_Standards.md)/[36 operations](../../36_Monitoring_Backup_and_Recovery.md) procedures. Test boundaries match the actual change; no application run is invented for documentation-only work.

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| P02-S01-VERIFY-001 - Exact compiled contract/transport surface | T002/T004/T011; D30 sections 2-7/14-15 | Independent HTTP/schema/method/header/token/DTO/no-effect oracle on actual app | Meaningful runtime exports, strict safe inputs/problems/metadata/method/limits and no success stubs/secret/private authority leakage | NOT RUN | NONE RECORDED; planned procedure, actual source/OS/graph/DB/target/date/layer needed; full family not passed |
| P02-S01-VERIFY-002 - Coherent explicit provisioning | T003; AS-014-C01/AS-016-C04; V35-05 | Fresh real constrained target, actual compiled modes and before/after linked identities | One Starter owner/workspace; exact rerun unchanged; collisions/concurrent/failure no partial/orphan/repair and plan/verify read-only | NOT RUN | NONE RECORDED; planned procedure, actual source/OS/graph/DB/target/date/layer needed; full family not passed |
| P02-S01-VERIFY-003 - Real native login/current access | T004-T006; AS-014-C02/C04/C05; V34-03 | Provision/bootstrap/native verify/regenerate/store/me through actual agents and current records | Correct generic 401/503/429, exact throttles and absolute saved ID/token/context before 200, no old anonymous credential or orphan success | NOT RUN | NONE RECORDED; planned procedure, actual source/OS/graph/DB/target/date/layer needed; full family not passed |
| P02-S01-VERIFY-004 - Lifetime/logout/store races | T007/T008; AS-014-C03/C04; V35-06/12 | Actual store/touch/TTL-lag/restart/destroy/invalidation and real controlled overlaps | Absolute deadline/restart persistence, confirmed destruction, old-ID/authVersion denial and no stale-handler resurrection; admitted work independent | NOT RUN | NONE RECORDED; planned procedure, actual source/OS/graph/DB/target/date/layer needed; full family not passed |
| P02-S01-VERIFY-005 - Real ordered mutation/control safety | T005/T008/T010/T012; D31 sections 4/6/14-16 | Same business session and independent user/workspace/control/material state; after-write aborts and real competing calls | Genuine Long increments/current predicates/original review, no nested automatic loop/no-op fence/partial changes or unknown-as-rolledBack | NOT RUN | NONE RECORDED; planned procedure, actual source/OS/graph/DB/target/date/layer needed; full family not passed |
| P02-S01-VERIFY-006 - Canonical catalog/usage/plan service now | T009/T010; BR-026/027; V31-12/V34-16 | Independent finite catalog/canonical metadata/real guarded upgrade-downgrade and labeled policy oracles | 0/2900 USD,caps 1/3, exact-one/no-unfinished blockers, no-op/stale/away-back/provenance/unknown safe; no direct plan patch/payment/stock side effect | NOT RUN | NONE RECORDED; planned procedure, actual source/OS/graph/DB/target/date/layer needed; full family not passed |
| P02-S01-VERIFY-007 - Private/demo direct API boundary | T011; AS-010-C01/C02/C03/C04 supporting; V31-13 | Actual real middleware/implemented routes, configured foreign/demo canaries and owner-cookie method matrices | No foreign reads/effects or owner proxy; recognized demo writes/CSV denied before service/preparation, sample availability fail-closed | NOT RUN | NONE RECORDED; planned procedure, actual source/OS/graph/DB/target/date/layer needed; full family not passed |
| P02-S01-VERIFY-008 - Integrated suite/resource/privacy | T012; D34/D35; NFR-005/011/012/014 | Actual fresh owned replica/process/agent run and independently scoped failure/late cleanup observations | Required nonempty real checks and source/runtime import boundaries; no unsafe target/capture or deletion of unsettled evidence | NOT RUN | NONE RECORDED; planned procedure, actual source/OS/graph/DB/target/date/layer needed; full family not passed |
| P02-S01-VERIFY-009 - Exact real evidence and S02 handoff | T013; D37 section 14/protocol/Evidence; AS-018-C07 | Actual task/AS/V/local assertion/source/procedure/context/evidence/phase/progress/handoff review | Records agree and actual next S02 task ready or precise missing context stated; UI/domain/host/global scope remains unclaimed | NOT RUN | NONE RECORDED; planned procedure, actual source/OS/graph/DB/target/date/layer needed; full family not passed |

The register above defines the full integration assertions. None is claimed complete here. The section 6 task VERIFY rows bind the passing branches of the [17-test local run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md) and name the missing assertions; a passing command does not close these broader integration rows.

Mocks cannot establish real replica-set atomicity/races, native browser/AT/host behavior, complete edge CSV bytes or recoverable backups. Retain actual context/limitations and preserve FAIL history when fixing/rerunning.

## 8. Sprint exit acceptance

These are sprint gates, not duplicate atomic task checkboxes. Refine the concrete outcome and add any independent integration exit required by the master/phase.

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P02-S01-EXIT-001 | Actual configured single-owner provision/security/session/current access, genuine existing-workspace controls, early guarded plan/catalog/usage and private/demo deny boundaries are independently qualified at their required real backend/operator/storage layers, with precise usable S02/later consumer interfaces and all remaining UI/domain/host scope open. | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P02-S01-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P02-S01-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P02-S01-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P02-S01-EXIT-005 | Actual producer and owned input readiness: Required real P01 package/app/constraints/store/Core/harness evidence and exact synthetic input/target capability observed, no inferred private credential | T001; P02-ENTRY-003/004; SG-02 | NONE RECORDED | NOT RUN | Complete the named real task/assertions/evidence and records; no absent/later layer falsely passed |
| P02-S01-EXIT-006 | Exact runtime contracts/HTTP composition: Compiled safe public schemas/DTOs/problems/method/headers/limits and no missing-module/no-op/dummy endpoint success or secret leakage | T002; D30; P02-EXIT-010/011 | NONE RECORDED | NOT RUN | Complete the named real task/assertions/evidence and records; no absent/later layer falsely passed |
| P02-S01-EXIT-007 | Guarded owner provisioning: Actual read-only modes, coherent first/concurrent creation, unchanged reruns and collision/failure/no-repair preservation | T003; P02-EXIT-007; V35-05 | NONE RECORDED | NOT RUN | Complete the named real task/assertions/evidence and records; no absent/later layer falsely passed |
| P02-S01-EXIT-008 | Persisted bootstrap/CSRF boundary: Actual fixed security deadline/token/adapter/origin/fetch/throttle/method save-before-response; no HEAD/ordinary read allocation or token bypass | T004; P02-EXIT-009/010 | NONE RECORDED | NOT RUN | Complete the named real task/assertions/evidence and records; no absent/later layer falsely passed |
| P02-S01-EXIT-009 | Current authority and genuine admission: Authoritative current owner/workspace/authVersion/session, explicit scope and genuine ordered same-session controls/read predicates; no current-authority shortcut | T005; P02-EXIT-011/012 | NONE RECORDED | NOT RUN | Complete the named real task/assertions/evidence and records; no absent/later layer falsely passed |
| P02-S01-EXIT-010 | Native login/current-access API: Real credential/dummy/throttle/binding/regenerate/save-before-success and exact /me/old-ID/token/error contract | T006; P02-EXIT-008/009 | NONE RECORDED | NOT RUN | Complete the named real task/assertions/evidence and records; no absent/later layer falsely passed |
| P02-S01-EXIT-011 | Logout/absolute expiry/restart safety: Confirmed current destruction, nonresurrection under actual adapter overlap, exact absolute deadlines and real restart/current-access survival; unavailable/uncertain honest | T007; P02-EXIT-009; V35-12 | NONE RECORDED | NOT RUN | Complete the named real task/assertions/evidence and records; no absent/later layer falsely passed |
| P02-S01-EXIT-012 | Separate credential/eligibility invalidation: Guarded local recovery and canonical authVersion/eligibility/control semantics, normal-login replacement and all-old-session denial; actual host/custody remains later | T008; V35-06; P02-EXIT-009/012 | NONE RECORDED | NOT RUN | Complete the named real task/assertions/evidence and records; no absent/later layer falsely passed |
| P02-S01-EXIT-013 | Canonical catalog and coherent billing reads: Finite authoritative catalog/canonical usage/unfinished/blocker observation and safe private DTO with no zero-on-failure or page/client/cached authority | T009; P02-EXIT-013; D24/D30 | NONE RECORDED | NOT RUN | Complete the named real task/assertions/evidence and records; no absent/later layer falsely passed |
| P02-S01-EXIT-014 | Guarded early plan mutation service: Real current reviewed upgrade/eligible downgrade/no-op/stale/away-back/blocker/provenance/abort/response-loss behavior; Pro fixtures through service, actual domain integrations later | T010; SG-03; P02-EXIT-012/013 | NONE RECORDED | NOT RUN | Complete the named real task/assertions/evidence and records; no absent/later layer falsely passed |
| P02-S01-EXIT-015 | Private/demo non-disclosure and no effect: All implemented scope and recognized demo write/export branches deny/disclose correctly regardless of owner cookie; no public privilege or unverified published sample | T011; P02-EXIT-011; AS-010 scoped | NONE RECORDED | NOT RUN | Complete the named real task/assertions/evidence and records; no absent/later layer falsely passed |
| P02-S01-EXIT-016 | Real integrated required backend proof: All required exposed S01 native/API/store/transaction/operator/security/race/failure/resource assertions pass on named safe actual context; missing required remains open | T012; P02-EXIT-007..013/018 supporting; D34 | NONE RECORDED | NOT RUN | Complete the named real task/assertions/evidence and records; no absent/later layer falsely passed |
| P02-S01-EXIT-017 | Reconciled evidence and exact consumer: Owning task/index/phase/progress/traceability/handoff/source/evidence agree; actual S02 task or exact missing locator/input/authority and every later obligation explicit | T013; AS-018-C07; protocol/D37 | NONE RECORDED | NOT RUN | Complete the named real task/assertions/evidence and records; no absent/later layer falsely passed |

A sprint is DONE only when its required exits pass; tasks, sprint, phase, requirement and release are different scopes. A component handoff does not globally verify later host/recovery/consumer assertions. Required FAIL/NOT RUN or unsafe unresolved effects stay open.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / task or exit link | Actual artifact/evidence |
| --- | --- | --- | --- |
| Thirteen canonical task definitions/65 local AC/65 planned procedures | AUTHORED by this request; NOT STARTED/Unassigned/unchecked | Exact IDs/dependencies/files/steps/acceptance/check/evidence ownership | This Markdown only; no implementation/evidence |
| Actual auth/context/billing contracts and HTTP/security composition | PLANNED T002/T004/T011; source absent at authoring | Exact public runtime exports/safe scoped DTO/problem/method/origin/token/denial boundary | NONE RECORDED |
| provisionOwner.ts; recoverOwner.ts and canonical credential/provision services | PLANNED T003/T008; not created now | Dedicated guarded modes/config/target, coherent preservation and distinct recovery/invalidation | NONE RECORDED; no real private/operator action |
| Real session/bootstrap/resolver/login/me/logout and mutation-control services | PLANNED T004-T008 | Actual native/store/current authority/save-destroy/absolute/race/security and genuine ordered control proof | NONE RECORDED |
| planPolicy.ts; canonical billing/usage/guarded plan service/public ports | PLANNED T009/T010 | Actual reviewed server transition/usage/provenance/no-op/uncertainty; no payment/history/stock mutation | NONE RECORDED; feature/billing UI later |
| Meaningful actual contract/unit/real integration/compiled-process suites and safe evidence | PLANNED T002-T012 under D04/D34 | Real independent required assertions and exact target/runtime/fault/privacy/cleanup context | NONE RECORDED; no tests/binaries/run pack generated now |
| Actual record synchronization and exact S02/domain/host handoff | PLANNED T013 and each task's actual execution | Task/phase/D37/progress/handoff/evidence and remaining boundary agree | No sibling/control/evidence update by authoring |

| Receiving phase/sprint/task | Earned interface/data/behavior boundary | Producer evidence/contract | Remaining integration/host/recovery owner and state | Exact next action |
| --- | --- | --- | --- | --- |
| [P02-S02-T001](P02-S02_Design_System_Navigation_and_Workspace_Settings.md#p02-s02-t001) | Verify consumed auth/bootstrap/login/logout/`me`, current context and genuine controls/catalog/plan ports | [T013 review](#p02-s01-t013), [integrated run](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md), D07/D12/D13/D29-D31 | Required local S01 cases remain open. UI and browser/AT acceptance remain with S02; no S02 task status changed. | Resume at S01-T003; after S01 exits, verify actual consumed interfaces and isolated UI/settings execution context in S02-T001. |
| P03 master/warehouse/bin consumers | Trusted context/CSRF/current-plan/catalog/usage/currency/control and scoped persistence interfaces | Actual S01/S02 proof plus D14-D16/D24/D31 | Business CRUD/archive/linked/price/monetary/last-slot/plan races and real feature UI NOT RUN; actual atomic tasks UNBOUND | Use shared service for Pro setup and genuine fences; no direct plan patch/optional unscoped repository |
| P04 accepted/keyed stock foundation | Current authority and safe same-session controls/outcome contract, no posting engine | SG-03/04; actual P01/S01 proof; D07/D13/D30/D31 | Full durable key/source/effect/balance/history/marker/lookup/recovery and first opening unimplemented/unqualified | Complete accepted path before actual keyed/physical dispatch; no fake fixture or temporary direct writer |
| P08/P10/P11 actual feature/billing integration | Already guarded shared plan service/catalog/canonical usage/blocker implementation | T009/T010 actual evidence when earned; D16/D21/D23/D24/D31 | Real transfer/archive/final-slot/CSV/admitted-download/retained-history/replay/full billing UI still later | Extend/qualify same implementation via real normal services, never postpone earlier security or create duplicate plan engine |
| P11 verified public sample/landing | Fixed deny/context/public-safe package boundary only | T011 exact implemented proof; D25/D30/D32 | Full sample apply/preservation/publication/redacted read families/demo/landing/WebP captures NOT RUN | Keep production demo disabled until genuinely ready; boundary fixture is not published sample |
| P13 actual host/operator/session/recovery | Actual named local API/native/store/compiled profile checks only | Actual S01 assertions/source/OS/topology/fault context; D34-D37/SG-07/08 | Real Linux/provider/proxy/TLS/IP/one-open-instance/keys/custody/backup/restore/security/tail/native-host qualification NOT RUN | Establish target/action readiness then earn procedure result; no local/header/fixture-to-host inference or paid fallback |
| P02/global qualification | S01 bounded backend result only; full P02 requires S02 and every phase exit | Actual T013/phase/D37/progress/handoff/evidence | AS/V/102requirements/114criteria/95verification inventories and REL not completed by authored tasks | Derive actual completion from required independent outcomes; no automatic next task/private action |

Do not hide a missing prerequisite to safely consume the claimed handoff. Planned downstream locators are labeled, actual absent associations remain UNBOUND and unqualified branches remain NOT RUN. Preserve exact shared contracts and source/history identity.

## 10. Risks, decisions, blockers and records

| Issue/decision reference or precise risk | Affected task/gate/criterion | Required resolution / owning record | Actual state and next action |
| --- | --- | --- | --- |
| BLK-001/004/007; absent real producer/claim/evidence | T001 and dependent execution | Verify actual source/interface/real P01 proof and current task ownership; D37/protocol | Upstream tasks NOT STARTED; no runtime ready claim now |
| BLK-003; wrong target/input/profile or credential leakage | T003/T004/T008/T012 | Independent exact descriptor/run/app/profile/secrets and installed constraints, correct operator/runtime separation | No private inputs/target established; no sample defaults/secret arguments/log dumps |
| Login/resolver or Starter/Pro testing dependency cycle | T005/T006/T009/T010 | Bounded direct interface/Starter/policy proof first, then real normal login/upgrade integration through actual producer | No fake authenticated endpoint or raw plan patch; explicit producer/consumer scope |
| Stale session save/touch or expiry/TTL confusion | T004/T006-T008; P02-EXIT-009 | Real locked adapter/middleware regeneration/save/destroy/touch/restart/race qualification | NOT RUN; no new business session fields or TTL-as-access assumption |
| CSRF/origin/throttle/proxy shortcuts | T002/T004/T006/T011/T012 | Exact D12/D13/D30 rules and actual local/IP/IPv6/config versus deployed edge scope | No permissive CORS, guessed trust proxy, disabled test security or exact timing claim |
| Missing genuine controls/plan service postponed to P11 | T005/T009/T010; SG-03 | Real user/workspace/plan/currency fences now and same canonical shared service for every early consumer | No no-op matchedCount fence, stale session plan/client cap, direct plan patch or duplicate billing engine |
| Credential recovery confused with provision or open private operation | T003/T008; V35-05/06 | Separate guarded modes/profiles/maintenance/local proof; actual private/custody action P13 | Normal rerun preserves credentials; primitive race fixture is not permission to recover while serving open traffic |
| Unreachable downgrade/accepted-history fixture | T009/T010/T012 | Coherent safe metadata and labeled policy/anomaly/oracle; actual physical/transit/history through later real services | No fake InTransit/receipt/movement/accepted row or archive of unfinished dependency to pass a test |
| Unknown outcome erased by cleanup/current state/later error | T007/T008/T010/T012 | Track possible commit/resources, current-authorized inspection, preserve known commit and uncertainty | No no-effect inference from timeout/endSession/absence/equal state, no compensation/new ledger |
| Premature UI/phase/host/demo completion | T011-T013 and S02 handoff | Required backend proof now; exact browser/UI/domain/published sample/host layers remain their real owners | No screenshot/mock/DOM/header as runtime/host/accepted history proof |
| C32-01/DEC-019/BLK-002 | Affected later P10 source/reports | Owning D23 legal open7+open2=9 correction before reports, needed current contracts usable | REQUIRED; no sibling edit or unrelated blanket tooling/auth hold |
| Scope/schedule/control inflation | All tasks/T013 | Central schedule owns forecast, task source owns state, actual records/evidence derive from proof | Only this requested sprint now; no branch/commit/deploy/purchase/message/parallel agent or global PASS |

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md) and [handoff](../HANDOFF.md) as their owners. This table links sprint impact; it is not another tracker.

During authorized implementation, update actual task/phase summaries, document 37, affected contracts and existing records under the protocol. Preserve unrelated changes and valid evidence. Reforecast central assumptions when justified instead of dropping acceptance to meet a window.

A request to author this sprint file alone writes only this file. It creates no phase/control/test/evidence/source/configuration file, performs no operational action and does not check a task. Application execution and any external/destructive action follow actual authorization.

The final [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) remains a separate evidence gate; authored task definitions and sprint completion do not establish release readiness.

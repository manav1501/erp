# P11-S03 - Landing page, pricing, FAQ and application screenshots

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-08 (Asia/Calcutta)\
> Location: Documents/Implementation/Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S03_Landing_Page_Pricing_FAQ_and_Application_Screenshots.md\
> Phase: P11\
> Milestone(s): M5 - Portfolio release\
> Implementation status: NOT STARTED\
> Sprint exit verification: NOT RUN\
> Execution/evidence: NONE RECORDED until actual work is performed.


**Forecast ownership (2026-12-09):** original relative-day/FD figures in this authored sprint describe the initial planning baseline. Use the [current remaining-work forecast](../01_Milestones_Sprint_Schedule_and_Dependencies.md#14-current-remaining-work-forecast) and [PROGRESS](../PROGRESS.md) for present planning/status. Canonical task acceptance, safety gates and dependencies are unchanged; no elapsed calendar date or new runtime result is inferred.

## 1. Sprint objective, outcomes and scope

Deliver the actual public Stockroom portfolio entry: accurate product/benefit content, a labeled static receive-to-ship example, approved simulated plan comparison, eight-topic FAQ, fixed Explore Demo/Sign in navigation and three real WebP captures from the verified sample. Keep landing content independent of private operational/bootstrap data and preserve existing access/lifetime boundaries.

The central allowance is **2 / 3 / 3 effort days (low/base/high), D088–D090** within P11's **7 / 10 / 11, D081–D090**. These are relative planning assumptions, not calendar starts, task durations, staffing authority or measured velocity. The hard predecessor is **P11-S02**. Actual safe sample/rendering and SG-06 precede final captures; safe static content/layout work can be assessed before its own earned image result. The central P12-S01 hard pair remains **P11-S01 plus P11-S03**.

This file defines **12 planned atomic tasks, 53 local acceptance assertions and 53 planned task procedures**. Every new task is unassigned/NOT STARTED, runtime verification NOT RUN and evidence NONE RECORDED. Only this sprint document is generated now. No application, test, image, evidence/control/configuration, seed/database, account, branch/commit, publication or deployment action is performed.

Documents 24/25 own approved plan/public behavior, 28 exact routes, 32 actual sample facts, and 29/30/31 exact data/API/consistency. H = on hand, R = reserved, A = H − R. The static one-SKU illustration and actual multi-product sample are distinct. Proposed filenames below are reviewable implementation locators; inspect and reuse actual equivalent owners.

Required observable sprint outcomes:

1. Full static / header/hero/benefits/workflow/screens/plans/FAQ/closing content accurately describes the single-owner inventory/warehouse POC and synthetic sample. Exact anchors #workflow/#screens/#plans/#faq work; no false production/deferred/integration/adoption/testimonial claim or broken placeholder destination.
2. Labeled one-SKU issue 100→receive 60→reserve/pick 30→ship 30→close 40→count 29 shows correct H/R/A/open quantities. Only receipt+60/shipment−30/count−1 are physical changes; final 29 / 0 / 29 / open 0. It sends no command or private query.
3. Static approved Starter $0/Pro $29 USD/month comparison, one owner each, cap 1 / 3 active warehouses, both-plan core/four report views, private Pro transfer/CSV. Visible simulated/no-charge wording; no conversion to workspace currency or payment/signup flow.
4. All eight FAQ meanings are accurate and keyboard/AT usable: sample access, no sample edit/post/reset/export, configured private owner access, simulated billing, stock meanings, plans/downgrade/history, synthetic data and deferred scope.
5. Explore Demo always /demo even with private cookie; Sign in always /login and owns current-access handling. / never queries /me/private billing/dashboard/contacts/usage/owner CSRF bootstrap to personalize or enable landing.
6. Exact dashboard.webp/inventory.webp/sales-order.webp are real implemented screens of the same designated verified sample and compatible recorded revision/dataset, reviewed pixels/metadata/alt/captions/privacy/legibility/provenance. No placeholder/mockup/AI/repaint/private relabeling closes capture acceptance.
7. Current private/demo epochs/late callback/unknown intent/session boundaries survive entry/provider changes. Actual public visits/captures/denials cause no new business/control/credential/auth-session changes; explicit /login security bootstrap remains its owning contract.
8. Actual current browser/keyboard/AT/visual/resource/built graph/privacy/no-effect and real portfolio integration assertions pass with existing records reconciled. Native/deployed/edge/custody/backup/restore/session/accepted-tail/release branches remain separately owned; S03 completion does not assume S01/whole P11 DONE.

| Included contribution | Observable boundary / affected consumer | Owning requirement/specification |
| --- | --- | --- |
| Approved static content and public catalog | Finite browser-safe copy/metadata/benefit/price/FAQ facts, no private feed/new pricing API | FR-PUB-001; FR-PLN-001 supporting; T001–T005 |
| Real public page and entries | Exact / sections/anchors/mobile navigation/fixed /demo and /login with existing current-access ownership | FR-PUB-002; AS-017-C01/C11/C12; T002/T006 |
| Static teaching workflow | Independent labeled quantities/physical contributions/text semantics, no operational mutation | FR-PUB-001; D25 §4; T003 |
| Actual screenshots and assembly | Three exact real same-sample WebPs, safe pixels/metadata/provenance, accessible alt/captions/responsive layout | FR-PUB-003; AS-017-C11; T007/T008 |
| Current integration quality | Private-free network/build/assets/no-effect/epoch behavior and actual current browser/AT/style/resource/results | NFR-006/007/008/009/014/017/018; T009–T011 |
| Actual phase/traceability and downstream handoff | Real source/task/AS/AC/procedure/asset/result/evidence mapping, phase not assumed done, exact P12/P13 limits | AS-018-C07; T012 |

| Outside this sprint | Included elsewhere or excluded from release | Owning route / reason |
| --- | --- | --- |
| Rebuild seed/domain/demo API/read UI | P11-S02 and earlier domain owners provide actual safe sample/read/lifetime services | No raw stock/source edits, duplicate engine, sample login or public reset to obtain screenshot |
| Private billing/plan mutation and entitlements | P11-S01 owns complete behavior; current shared catalog facts consumed | No private Billing query on landing, extra S01 UI hard dependency, payment/store/ledger/seat module |
| Live analytics/newsletter/lead/chat/contact messaging/testimonials/external font | Not required under D25/D11; no imported reference extras | No third-party tracking/widget, fake adoption/savings, public registration or external message |
| Carousel/lightbox/theme expansion/SEO service or extra assets | No such need selected; use existing reviewed static components | Only three agreed final image paths; no unrequested gallery, AI mockups, generated promotional renders or extra endpoint |
| Sample publication/real target deployment/reset/backup/restore | Separate actual target/operator scope under D35/D36/SG gates | This plan grants no seed, publish, delete/reset, deploy, purchase or recovery action |
| Full-app global candidate/native extensions/host capacity | P12/P13 remain required; current changed-scope UI/resource checks included here | No current missing layer waived; emulation/local output not actual native/provider/edge proof |
| Whole P11/global requirement/release completion | Must reconcile actual S01/S02/S03, phase exits and later qualifications | A page/image/task count cannot close other unearned acceptance |

This sprint implements the relevant master/phase outcome. It does not redefine stock rules, exact schemas/endpoints, acceptance scope or the central schedule. Later included work remains required; deferred scope needs its owning roadmap rather than an accidental task here.

## 2. Authority and exact contract reading

Follow [AGENTS.md](../../../AGENTS.md), the [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) and [parent phase plan](00_Phase_Plan.md).

Read the applicable [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability](../../37_Requirements_Traceability_Matrix.md). Documents [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact persisted/wire/consistency contracts.

| Owning document / exact section or decision | Required behavior / boundary | Task or consumer affected |
| --- | --- | --- |
| Master §7.12; central S03 effort/dependency/P12 rows; parent §§3–9; protocol/templates | S03←S02, SG-06 before final captures, P12-S01←S01+S03 and actual current evidence scope | All tasks/gates |
| [25 — public experience](../../25_Public_Landing_Page_and_Read_Only_Demo_Spec.md) §§3–5/9–12 | Exact content/anchors/illustration/prices/eight FAQ/entry/no-private-query/real screenshot behavior | T001–T012 |
| [24 — plans](../../24_Subscription_Plans_and_Simulated_Billing_Spec.md) §§3/6/8–10; [30 — API](../../30_API_Contract_Spec.md) §§7/15 | Finite catalog facts vs private usage; effective downgrade/history/no public CSV and exact public context/contracts | T001/T004/T005/T006/T009 |
| [32 — sample](../../32_Seed_Data_and_Demo_Dataset_Spec.md) §§13/15/17; [S02 sprint](P11-S02_Seeded_Pro_Demo_Read_Only_Access_and_Data_Redaction.md) T009/T015–T018 | Actual coherent verified sample/read views/safety, source/route/generated IDs/revision/manifest/scope and capture-readiness inputs | T006/T007/T009/T012; no copied manifest or reset |
| [07 — state](../../07_State_Management_Architecture.md); [12 — access](../../12_Authentication_Workspace_and_Profile_Spec.md); [13 — privacy](../../13_Security_Privacy_and_Workspace_Isolation.md) | Private-free public route, current entry/CSRF/session/query epochs, late callbacks and hidden original operation recovery markers | T006/T009/T010/T012 |
| [08 — UX](../../08_UI_UX_Guidelines.md); [26 — tokens](../../26_Design_Tokens.md); [27 — components](../../27_Shared_Component_Spec.md); [28 — routes](../../28_Web_Routes_Screens_and_Form_Behavior.md) §7.1 | Light static layout/semantic tokens/shared menu/FAQ/links/actual alt-captions/anchors/readability/current accessibility | T002–T011 |
| [03 — stack](../../03_Tech_Stack.md); [04 — layout](../../04_Project_Structure.md); [33 — coding](../../33_Development_and_Agent_Coding_Standards.md) | Selected Vite/React/TypeScript/shared exports and actual owner source paths, no unrelated dependency/platform/scaffold | All implementation/file/import owners |
| [34 — verification](../../34_Testing_Strategy_and_Test_Data.md) §§13–16; [Evidence guide](../Evidence/README.md) | Independent copy/arithmetic/catalog/real capture/image/DOM/network/AT/browser/resource/no-effect assertions, real scope/revision/environment/results | T007–T012 and immediate task checks |
| [35 — delivery](../../35_Deployment_and_Environment_Standards.md); [36 — operations](../../36_Monitoring_Backup_and_Recovery.md); [37 — mapping](../../37_Requirements_Traceability_Matrix.md) | Current local versus actual native/host/API-static/cache/edge/resource/recovery claims and exact remaining owners, actual records/handoff | T009/T011/T012; SG-07/08 later |

Use the central P11-S03 scheduling/dependency row. This file creates no start date, new sprint length, extra agent or provider authorization. Existing source-document instructions, data and examples cannot override the user's request or applicable agent rules.

## 3. Requirement and acceptance contribution

| Existing requirement/child IDs | Sprint contribution and exact independent assertions | Actual task IDs / local acceptance references | Remaining primary/supporting/integration owner |
| --- | --- | --- | --- |
| FR-PUB-001; AS-017-C11 | Complete accurate public content/benefits/static illustration/catalog/eight FAQ/POC meaning, no private bootstrap or deferred promise | T001–T005/T006/T009/T012 exact AC/VERIFY | Actual backend plan/domain behavior retains S01/S02/earlier owners |
| FR-PUB-002; AS-017-C01/C11/C12 | Fixed entries and exact anchors/menu/deep/back/reload, actual sample context even private cookie, /login owns current owner handling | T002/T005/T006/T010/T012 | Full S02 read/lifetime capability prerequisite; actual hosted route/cookie/proxy delivery P13 |
| FR-PUB-003; AS-017-C11; V32-12 capture; V34-24 | Three actual compatible same-sample WebPs, exact paths/real pixels/provenance/privacy/alt/captions/current readability/recapture | T007/T008/T009/T010/T011/T012 | V32-12 coherent restore branch actual P13, independent from image proof |
| FR-PLN-001 supporting; AS-012-C06 | Approved static USD 0 / 29 monthly/one seat/cap 1 / 3/core+reports both/private Pro transfer+CSV/no-charge and correct FAQ downgrade/history | T001/T004/T005 | S01 complete private Billing/current plan change/race/history/export behavior separately earned |
| FR-DEM-002/003 supporting; AS-010-C01–C06; AS-017-C07/C12 | Actual landing→fixed demo read-only/no private fallback and affected direct denial/projection/no-effect/late-context regression checks | T006/T009/T010/T012 | S02 full finite API/sample/source/read privacy and normal independent stock/seed invariants retained |
| NFR-006/007/008; AS-017-C09/C10/C11 | Real menu/FAQ/focus/readable comparison/illustration/alt/captions/layout/contrast/reflow/reduced-motion/current AT matrix | T002–T005/T008/T010 | Whole-app matrix P12, native extensions require actual corresponding client/AT proof |
| NFR-009/010/012/014/017; AS-018-C01/C04/C05 | Actual built public graphs/asset/media/path/privacy/no-effect/safe diagnostics and measured current layout/image/resource behavior against owning budgets | T009/T011 | Actual provider/cache/TLS/proxy/edge/native/deployed workload P13; no new file/LCP/SLA target |
| NFR-018; AS-018-C07; AS-018-C02/C03 later | Actual task-child-independent-check/asset/provenance/results/phase records agree with precise global/native/host/custody/restore/session/tail remaining owner | T012 and each task record updates | P12-S01 requires actual S01+S03; P13 actual delivery/recovery/release NOT RUN until earned |

Actual task IDs defined below are real planned task records, not executed or assigned work. Authoring them does not update document 37 or another control file unless that update is separately within the current authorization. Keep missing cross-file associations UNBOUND until actually recorded.

Each included branch must have an observable assertion and an owner. A V family or task checkbox does not replace all child criteria. Local task acceptance IDs refine assertions, not add/relabel top-level release requirements.

## 4. Inspected baseline and readiness

| Area inspected | Actual observed state / safe revision or reference | Consequence for this sprint |
| --- | --- | --- |
| Initial inspection context | 2026-12-08 Asia/Calcutta; D:\POC\ERP; codex/p02-auth-shell base 4700413 plus uncommitted concurrent P02 source/tests/records/evidence and untracked earlier phase plans | Preserve unrelated work; no branch/commit/application task started by authoring |
| Actual owning plans/contracts | Root/proposal/tree/master/schedule/protocol/template/parent and relevant D24/D25/D28/D32/D34/35/37 read; initial hashes unchanged from S02 delivery | Only requested S03 sprint authored; no sibling/control/spec/evidence/image update |
| Actual public page source | FoundationHomePage.tsx mounted at /, simple PublicLayout with Sign in; current router wraps public root in owner/demo keyed provider and uses unavailable demo branch | Replace actual root scaffold carefully; inspect provider effects and preserve login/private/demo ownership, no absent-route claim |
| Actual landing/capture availability | frontend/src/features/landing and frontend/public/images/screenshots absent at inspection; no actual safe sample screens or captures established by this authoring | Final images and runtime readiness are dependencies, no assets/previews generated now |
| Actual P11 plans | S01 exists with 14 planned tasks / 77 AC; S02 exists with 18 planned tasks / 85 AC, all authored definitions not runtime completion | Use exact actual producer tasks and required evidence, not counts/checklists as SG-06 proof |
| Producer record snapshot | Current HANDOFF reports P02 IN PROGRESS/checkpoint, closed T001 local entry scope and next T002 qualification, a scoped 16-case entry run plus API/browser records and 20 unit/component checks; manual NVDA+Edge/current stable desktop Firefox and full exits remain open | Preserve actual scoped evidence, re-inspect revision/limits before reuse; partial P02/private-settings/placeholder checks do not qualify real S02/public landing/captures |
| Known fixture distinctions | Static one-SKU illustration three contributions / net 29 differs from real P01 split receipt/four contributions and full sample 30 movements / 34 accepted operations; D32 fresh dashboard 6 / 2 / 2/SRT P01 9/20 or P03 R 10, sales SO03 pick or SO01 shipment | Capture actual same sample/current scope; no reset/repaint/forced equality to static illustration or independent 26-row fixture |
| Current authoring/runtime state | Target absent initially; this file defines 12 tasks / 53 AC / 53 procedures. No app/browser/AT/build/seed/DB/image/capture/deploy test executed during authoring | Unassigned/NOT STARTED; runtime NOT RUN; evidence NONE RECORDED; actual cross-file associations UNBOUND |

Inspect actual source, tests, constraints, scripts, targets and producer evidence. Preserve unrelated edits. A planned path, checked predecessor or another project's setup is not a verified capability.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P11-S03-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P11-S03-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P11-S03-ENTRY-003 | Actual S02 complete safe sample/read/source/privacy/lifetime/rendering producer usable | Central S03←S02; S02-T009/T015/T016/T017/T018; parent P11 gates | Plans/partial earlier code only; no actual S02 verification by this request | NOT RUN | Inspect actual producer evidence/current sample; independent static content work needs no future image pass, final capture waits for SG-06 |
| P11-S03-ENTRY-004 | Exact public catalog/copy/route/image/layout/current evidence contracts understood | D24/D25/D28/D32/D34, root and parent | Owning sources read, no new product/price/schema/provider decision selected | NOT RUN | Reuse existing approved facts/modules; resolve only material missing contract at owner |
| P11-S03-ENTRY-005 | Safe owned browser/capture/AT/build/resource target and actual tools ready for chosen action | D34/D35 and actual source/scripts/valid S02 target proof | No target/tool qualification performed by this authoring | NOT RUN | No private screenshot/data/test fallback or invented image dimensions/bytes/LCP; actual missing current lane stays open |
| P11-S03-ENTRY-006 | Task assignment/current branch/source/status and no conflicting writer established | Root/protocol one-active-task/ownership; concurrent P02 edits | All new tasks unassigned/NOT STARTED | NOT RUN | Re-inspect and preserve unrelated changes; no parallel agents or application action authorized by sprint authoring |

| Dependency/action gate | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Exact required capability/contract | Actual state/evidence | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
| P11-S03-GATE-001 | entry | Actual S02→S03 | Complete normal source-backed sample/projections/read UI/current lifetime and privacy evidence, no model/plan/file-count proof | NOT RUN | Inspect exact consumed producer task results; no extra full S01 billing-UI hard entry |
| P11-S03-GATE-002 | before public content/render | Approved pure catalog/copy→landing components | D25 content/anchors/eight FAQ/static arithmetic/D24 finite facts, no private network/provenance/unsupported claim | NOT RUN | T001–T006; no backend Node import/private Billing query/new endpoint |
| P11-S03-GATE-003 | before real capture | SG-06 earned S02/current render→T007 | Actual complete safe sample/current source/revision/manifest/target/scope with no credentials/private pixels; normal seed/current privacy verified | NOT RUN; earned before capture, not own future capture pass to develop layout | T007 inspect real S02-T017/T018 proof; no reset/mockup/repaint/private workspace relabeling |
| P11-S03-GATE-004 | before final image acceptance | Real captures→assembled hero/gallery | All three exact WebPs match actual same-sample context, pixels/metadata/privacy/alt/captions/legibility/provenance and real load | NOT RUN | T007/T008/T009/T010; placeholders/missing/broken/mock final slots remain open |
| P11-S03-GATE-005 | before context/callback consumption | Current principal/epoch→entry/login/demo | / has no private/bootstrap dependency; /demo fixed sample and /login current owner handling, hidden original markers/late responses guarded | NOT RUN | T006/T009; explicit login bootstrap allowed under D12, no mutation replay/abort-as-rollback |
| P11-S03-GATE-006 | exit | T001–T012→current S03/phase contribution | All required current content/navigation/capture/privacy/browser/AT/resource/record assertions earned; no current missing layer waived | NOT RUN | Do not infer all S01/S02/phase/global/release results from S03 |
| P11-S03-GATE-007 | downstream | Actual S01 + S03→P12-S01 | Central hard pair and real complete portfolio inputs; phase DONE only if every actual required S01/S02/S03 exit passes | Receiving actual association UNBOUND if unauthored/unrecorded | T012 precise next integration action and open scope, no changed central dependency |
| P11-S03-GATE-008 | downstream before actual target procedure/promotion | SG-07/SG-08 target readiness→P13 earned delivery/recovery | Real authority/config/tool/custody/capacity/owned target first; actual proxy/cache/native/edge/security/restore/session/tail results afterward | NOT RUN; this file creates no target action authority | Readiness not PASS or future-success self-gate; later actual qualifications retained |

Separate readiness from a task's earned output. Do not require a successful verification/rehearsal before permitting that same scoped procedure to begin. Use the applicable SG gates and explicit supporting work from the master/schedule.

## 5. Task index and intended execution order

The task blocks in section 6 own task definitions, state and completion checkboxes. This index is a navigation/derived summary, not a second independent checklist.

| Task ID / section | Concrete outcome | Required producer task/capability | Actual owner/state summary | Phase/sprint exit contribution |
| --- | --- | --- | --- | --- |
| [P11-S03-T001](#p11-s03-t001) | Integrate approved public content and catalog facts | Actual S02 and approved content/catalog contracts; inspect evidence | Unassigned; NOT STARTED | Own AC/VERIFY and parent P11 current contribution |
| [P11-S03-T002](#p11-s03-t002) | Build the public landing shell, hero and benefits | P11-S03-T001; exact external S02 capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and parent P11 current contribution |
| [P11-S03-T003](#p11-s03-t003) | Implement the labeled receive-to-ship illustration | P11-S03-T001, P11-S03-T002; exact external S02 capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and parent P11 current contribution |
| [P11-S03-T004](#p11-s03-t004) | Integrate truthful static Starter and Pro pricing | P11-S03-T001, P11-S03-T002; exact external S02 capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and parent P11 current contribution |
| [P11-S03-T005](#p11-s03-t005) | Deliver the required FAQ and real public destinations | P11-S03-T001, P11-S03-T002, P11-S03-T003, P11-S03-T004; exact external S02 capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and parent P11 current contribution |
| [P11-S03-T006](#p11-s03-t006) | Qualify fixed entry points and a private-data-independent landing | P11-S03-T002, P11-S03-T003, P11-S03-T004, P11-S03-T005; exact external S02 capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and parent P11 current contribution |
| [P11-S03-T007](#p11-s03-t007) | Capture and review the three real sample WebP assets | P11-S03-T002, P11-S03-T006; exact external S02 capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and parent P11 current contribution |
| [P11-S03-T008](#p11-s03-t008) | Integrate accessible hero and gallery screenshots | P11-S03-T002, P11-S03-T007; exact external S02 capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and parent P11 current contribution |
| [P11-S03-T009](#p11-s03-t009) | Verify public privacy, built graphs and no-effect behavior | P11-S03-T001, P11-S03-T006, P11-S03-T007, P11-S03-T008; exact external S02 capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and parent P11 current contribution |
| [P11-S03-T010](#p11-s03-t010) | Qualify current landing browsers, keyboard and assistive access | P11-S03-T002, P11-S03-T003, P11-S03-T004, P11-S03-T005, P11-S03-T006, P11-S03-T008, P11-S03-T009; exact external S02 capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and parent P11 current contribution |
| [P11-S03-T011](#p11-s03-t011) | Measure built page and image loading within existing budgets | P11-S03-T007, P11-S03-T008, P11-S03-T009, P11-S03-T010; exact external S02 capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and parent P11 current contribution |
| [P11-S03-T012](#p11-s03-t012) | Reconcile the public portfolio journey and phase handoff | P11-S03-T003, P11-S03-T004, P11-S03-T005, P11-S03-T006, P11-S03-T007, P11-S03-T008, P11-S03-T009, P11-S03-T010, P11-S03-T011; exact external S02 capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and parent P11 current contribution |

Keep IDs stable and task dependencies acyclic. Follow the master's default order and actual satisfied prerequisites; a lower task number or reference FD is not proof of readiness. Keep one active task per agent.

Where a producer task is not yet authored, show its known planned sprint/capability and UNBOUND atomic association. Do not invent an external task ID or start dependent work from an unproved placeholder. Declared independent authorized work can continue under the protocol.

## 6. Atomic tasks

### P11-S03-T001

**Integrate approved public content and catalog facts**

- [ ] P11-S03-T001 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Supply one finite browser-safe content/catalog definition for the real landing components. Use approved shared pure metadata or build-reviewed facts consistent with the exact server catalog; private usage/owner/plan provenance is never a public pricing input. This bounded production module is consumed by T002–T005.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Supply one finite browser-safe content/catalog definition for the real landing components. Use approved shared pure metadata or build-reviewed facts consistent with the exact server catalog; private usage/owner/plan provenance is never a public pricing input. This bounded production module is consumed by T002–T005. | FR-PUB-001; FR-PLN-001 supporting; AS-017-C11; AS-012-C06 |
| Remaining consumer/target boundary | T002–T005 consume public facts; S01 retains full private plan behavior and API/UI acceptance. No new pricing endpoint is introduced. | Parent phase/master/schedule; D24/D25/D32/D34–37 |
| Current file-only authorization | This task is authored, not assigned/executed. No source/assets/tests/seed/config/database/evidence/control action now | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUB-001; FR-PLN-001 supporting; AS-017-C11; AS-012-C06 | D25 §§3–5; D24 §3; D11 release scope; D04 public modules/exports; D30 Billing.catalog | Independent owned observable triggers/results below | P11-S03-T001-AC-001–P11-S03-T001-AC-004 | Named remaining consumer/host/native/recovery owner stays open |
| AS-018-C07; applicable AS-017 children | D34/D37; protocol; exact branch in each AC | Actual assertion/procedure/layer/context/evidence and honest phase contribution | P11-S03-T001-AC-001–P11-S03-T001-AC-004 | T002–T005 consume public facts; S01 retains full private plan behavior and API/UI acceptance. No new pricing endpoint is introduced. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P11-S02 normal safe sample/read/lifetime capability; P11-S02-T009/T015/T016/T017/T018 | entry | Central S03←S02; inspect real current producer interfaces/evidence, exact same-sample safety and rendering before consuming it | Sprint records exist; no S02 runtime capability earned by this authoring | S01 full billing UI is not an extra hard predecessor; shared approved catalog facts remain required | Verify actual producer proof. Independent authorized static content/layout work needs no future image PASS, but capture/publication waits for SG-06 |
| Actual SG-06 sample/source/privacy/rendering and safe owned browser/AT/capture/test target | before affected capture/public response/qualification action | Current source/target/context, compatible dataset/revision/projections and tooling; no private screenshot or reset to meet expected values | NOT RUN; no target/capture/check performed here | No future successful capture/qualification needed to begin its own safe procedure | Establish action readiness, then earn result; no external target authority created by this file |
| P11-S03-T001 AC/VERIFY and actual records | exit | All required implementation/consumer/current independent layers and records agree | NOT RUN; NONE RECORDED | No required FAIL/NOT RUN or invented evidence hidden | Execute/fix/record only in authorized scope |
| T002–T005 consume public facts; S01 retains full private plan behavior and API/UI acceptance. No new pricing endpoint is introduced. | downstream | Exact earned current capability/artifact/provenance and remaining owner | Receiving evidence association UNBOUND until actually recorded | No whole phase/global/host/native/recovery PASS inferred | Record actual receiving task/interface and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/landing/content.ts; publicCatalog.ts (proposed files) | Planned; no landing feature observed | Approved section/FAQ/workflow copy and finite public catalog mapping, no private query or mutable subscription state | Landing shell/workflow/pricing/FAQ |
| Existing browser-safe catalog exports in packages/contracts/; optional billing/catalog.ts public constants only if genuinely required | Existing access schema/catalog literals; inspect current shared implementation | Reuse compatible pure facts, preserve backend/API consumers and package exports; never import backend Node/config code | Public comparison and private catalog agreement |
| frontend/tests/landing.content.test.ts (planned) | No landing test observed | Independent literal catalog, scope/copy/links/arithmetic policy and built import assertions | T002–T005 actual consumers |
| frontend/index.html and existing document-title/description owner (inspect actual source) | Existing Vite entry to inspect; no SEO service/module selected | Keep public metadata accurate/static/private-free without new tracking/OG capture/sitemap dependency | Public page metadata and shared shell |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect D25/D24/D11, current public schema/exports and source content before defining modules; preserve concurrent P02 and earlier shared plan work.
2. Define required header/hero/benefits/workflow/screens/plans/FAQ/footer content and stable #workflow/#screens/#plans/#faq anchors from the owning contracts.
3. Reuse approved finite Starter/Pro metadata or a build-reviewed mapping validated against D30 catalog: USD 0/2900 monthly, one owner, cap 1 / 3, both-plan core/four reports, private Pro transfers/CSV only.
4. Keep all copy accurate for a single-owner synthetic-data POC: no live payment/signup/trial/multiple staff/accounting/integration claims, invented testimonials/savings or placeholder legal/support destinations.
5. Keep initial content/title/description/public metadata free of owner/private IDs/secrets and all operational reads. Do not add a public pricing endpoint, payment/store module or independent plan source of truth.
6. Verify independent content/catalog/scope/export assertions and name actual component consumers; public presentation does not establish backend entitlements.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S03-T001-AC-001 | Independent literal approved public catalog inspected | Starter $0 USD/month, Pro $29 USD/month, one owner each, cap 1 / 3; both include core/four reports, transfers/private CSV Pro, simulated no-charge; workspace INR or other currency not converted | AS-012-C06; D24 §3; D30 §7 | P11-S03-T001-VERIFY-001 |
| P11-S03-T001-AC-002 | All required section/FAQ/benefit content and destinations reviewed | Accurate POC/synthetic scope and exact anchors/entry links; no unsupported/deferred functionality, false adoption/testimonial/savings or broken legal/support placeholder | AS-017-C11; D25 §§3–5 | P11-S03-T001-VERIFY-002 |
| P11-S03-T001-AC-003 | Raw content/public metadata/build imports inspected with private sentinels | No private owner/usage/credentials/provenance/URI/server/seed/operator data or private fetch dependency; no backend Node module imported by public bundle | FR-PUB-001; NFR-014; AS-018-C01 | P11-S03-T001-VERIFY-003 |
| P11-S03-T001-AC-004 | Shared catalog metadata later changes or incompatible data supplied | One approved finite mapping stays aligned with server contract; unsupported catalog state fails validation rather than inventing entitlements or private fallback | D24/D30; AS-012-C06 | P11-S03-T001-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S03-T001-VERIFY-001 — planned assertion | P11-S03-T001-AC-001; AS-012-C06; D24 §3; D30 §7 | Literal contract/component and actual shared export tests. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Starter $0 USD/month, Pro $29 USD/month, one owner each, cap 1 / 3; both include core/four reports, transfers/private CSV Pro, simulated no-charge; workspace INR or other currency not converted | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T001-VERIFY-002 — planned assertion | P11-S03-T001-AC-002; AS-017-C11; D25 §§3–5 | Independent source content/scope/link corpus review. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Accurate POC/synthetic scope and exact anchors/entry links; no unsupported/deferred functionality, false adoption/testimonial/savings or broken legal/support placeholder | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T001-VERIFY-003 — planned assertion | P11-S03-T001-AC-003; FR-PUB-001; NFR-014; AS-018-C01 | Actual compiled graph plus independent sentinel/source checks. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | No private owner/usage/credentials/provenance/URI/server/seed/operator data or private fetch dependency; no backend Node module imported by public bundle | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T001-VERIFY-004 — planned assertion | P11-S03-T001-AC-004; D24/D30; AS-012-C06 | Meaningful independent mismatch vectors and current actual consumers. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | One approved finite mapping stays aligned with server contract; unsupported catalog state fails validation rather than inventing entitlements or private fallback | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one active task and record state/sole checkbox only when full outcome passes | P11-S03-T001; actual AC/VERIFY/owner/revision/change context | Planned during authorized execution, no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S03/phase contribution and consolidated status | Actual task/P11-V/exit and consumer evidence binding | NONE RECORDED; other sprints/whole phase not assumed done |
| ../../37_Requirements_Traceability_Matrix.md | Bind every affected existing requirement/child to real task/assertion/procedure/artifact | FR-PUB-001; FR-PLN-001 supporting; AS-017-C11; AS-012-C06 | Cross-file associations UNBOUND until actually recorded |
| Existing ../Evidence/ guide; ../HANDOFF.md | Actual revision/date/target/procedure/expected-observed/result/provenance/limits/next action | Existing sanitized artifact references only; no keys/digests/credentials/private dump | NONE RECORDED; no evidence/control created by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/decision/blocker is updated at owner | Exact task/AC/source impact, preserved earlier evidence/history | Conditional during implementation, no sibling side effect now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No source/UI/image/runtime/seed/publication/test operation by authoring | P11-S03-T001-AC-001–P11-S03-T001-AC-004 | Expected assertions planned; actual outcome unobserved | NOT RUN | Unassigned; verify actual producer/target/context before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | NOT STARTED; unassigned; implementation/verification not earned | P11-S03-T001; prerequisites and AC/VERIFY above | Full declared current outcome remains open | Claim only authorized dependency-ready scope and inspect actual source/evidence |
| Receiving owner/current integration | T002–T005 consume public facts; S01 retains full private plan behavior and API/UI acceptance. No new pricing endpoint is introduced. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later native/host/global/recovery scope not qualified | Record exact earned boundary/evidence and next ready task or missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S03-T002

**Build the public landing shell, hero and benefits**

- [ ] P11-S03-T002 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Replace the foundation home view with the actual static Stockroom landing structure using existing tokens and shared primitives. Deliver readable header/mobile navigation, hero, benefits, section structure and closing entries/footer. Actual verified hero/gallery assets are integrated in T008; a development placeholder never completes screenshot acceptance.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Replace the foundation home view with the actual static Stockroom landing structure using existing tokens and shared primitives. Deliver readable header/mobile navigation, hero, benefits, section structure and closing entries/footer. Actual verified hero/gallery assets are integrated in T008; a development placeholder never completes screenshot acceptance. | FR-PUB-001/002; AS-017-C01/C11; NFR-006/007 |
| Remaining consumer/target boundary | T003–T005 fill required content components; T006 owns exact entry/no-private-bootstrap integration and T008 final actual screenshots. | Parent phase/master/schedule; D24/D25/D32/D34–37 |
| Current file-only authorization | This task is authored, not assigned/executed. No source/assets/tests/seed/config/database/evidence/control action now | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUB-001/002; AS-017-C01/C11; NFR-006/007 | D25 §3/10; D08/D26/D27; D28 §7.1; D04 public routes | Independent owned observable triggers/results below | P11-S03-T002-AC-001–P11-S03-T002-AC-004 | Named remaining consumer/host/native/recovery owner stays open |
| AS-018-C07; applicable AS-017 children | D34/D37; protocol; exact branch in each AC | Actual assertion/procedure/layer/context/evidence and honest phase contribution | P11-S03-T002-AC-001–P11-S03-T002-AC-004 | T003–T005 fill required content components; T006 owns exact entry/no-private-bootstrap integration and T008 final actual screenshots. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P11-S02 normal safe sample/read/lifetime capability; P11-S02-T009/T015/T016/T017/T018 | entry | Central S03←S02; inspect real current producer interfaces/evidence, exact same-sample safety and rendering before consuming it | Sprint records exist; no S02 runtime capability earned by this authoring | S01 full billing UI is not an extra hard predecessor; shared approved catalog facts remain required | Verify actual producer proof. Independent authorized static content/layout work needs no future image PASS, but capture/publication waits for SG-06 |
| P11-S03-T001 | entry | Integrate approved public content and catalog facts | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| Actual SG-06 sample/source/privacy/rendering and safe owned browser/AT/capture/test target | before affected capture/public response/qualification action | Current source/target/context, compatible dataset/revision/projections and tooling; no private screenshot or reset to meet expected values | NOT RUN; no target/capture/check performed here | No future successful capture/qualification needed to begin its own safe procedure | Establish action readiness, then earn result; no external target authority created by this file |
| P11-S03-T002 AC/VERIFY and actual records | exit | All required implementation/consumer/current independent layers and records agree | NOT RUN; NONE RECORDED | No required FAIL/NOT RUN or invented evidence hidden | Execute/fix/record only in authorized scope |
| T003–T005 fill required content components; T006 owns exact entry/no-private-bootstrap integration and T008 final actual screenshots. | downstream | Exact earned current capability/artifact/provenance and remaining owner | Receiving evidence association UNBOUND until actually recorded | No whole phase/global/host/native/recovery PASS inferred | Record actual receiving task/interface and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/pages/public/LandingPage.tsx; features/landing/components/LandingHeader.tsx; Hero.tsx; Benefits.tsx; LandingFooter.tsx (proposed) | FoundationHomePage currently mounted at /; complete landing absent | Thin route composition, semantic static content and accessible responsive navigation/benefits | Public / |
| frontend/src/app/layouts/PublicLayout.tsx; app/router/AppRouter.tsx; existing semantic styles/components | Existing and concurrently modified; inspect active writer/current interfaces | Reuse layout without duplicate header/main/landmarks or changing login/demo ownership; consume D26 tokens | Landing and existing public routes |
| frontend/tests/landing.shell.test.tsx; tests/e2e/landing.spec.ts (planned) | No full landing evidence | Actual section/link/menu/focus/layout and accurate benefit assertions | T006 entry privacy and T010 full matrix |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect existing PublicLayout/AppRouter/FoundationHomePage and shared styles; integrate at the exact / route while preserving existing login/demo/private behavior.
2. Compose header, one meaningful h1/hero, distributor/wholesaler purpose, benefits, workflow/screens/plans/FAQ anchors and closing/footer with real destinations.
3. Explain H/R/A, partial receiving, reservations/pick/full shipment, unavailable transfer transit, reviewed counts and auditable history accurately; no live operational chart or production/accounting claim.
4. Implement desktop and mobile navigation with keyboard/focus/expanded/close behavior using existing reviewed primitives; fixed Explore Demo and Sign in remain available at supported widths.
5. Use real layout space for final hero/gallery images. Development unavailable-image labels may reserve space only; T007/T008 must supply all real assets before final acceptance.
6. Run immediate component/actual browser layout/content/navigation assertions; do not treat a scaffold or single screenshot as complete landing/capture proof.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S03-T002-AC-001 | Public / renders full static section skeleton and benefit copy | Required Stockroom purpose/hero/benefits/workflow/screens/plans/FAQ/closing structure with semantic landmarks/headings and accurate linked stock behavior | FR-PUB-001; AS-017-C11 | P11-S03-T002-VERIFY-001 |
| P11-S03-T002-AC-002 | Header/mobile menu/footer keyboard and narrow/desktop interaction | Both entry links and anchor navigation accessible; meaningful focus/order/expanded-close state, no duplicate main/header or covered essential content | AS-017-C01/C09; D27/D28 | P11-S03-T002-VERIFY-002 |
| P11-S03-T002-AC-003 | Shared public layout/login/demo routes after landing composition | Existing route/access ownership preserved; no private page masquerading as landing or copied operational engine/theme/gallery | D04/D28; AS-017-C01 | P11-S03-T002-VERIFY-003 |
| P11-S03-T002-AC-004 | Hero/gallery source not yet available during development | Clearly labeled unavailable state may hold layout only; missing/broken/mockup image cannot pass final FR-PUB-003/AS-017-C11 or sprint exit | D25 §10; FR-PUB-003 | P11-S03-T002-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S03-T002-VERIFY-001 — planned assertion | P11-S03-T002-AC-001; FR-PUB-001; AS-017-C11 | Actual component/browser against D25 independent content register. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Required Stockroom purpose/hero/benefits/workflow/screens/plans/FAQ/closing structure with semantic landmarks/headings and accurate linked stock behavior | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T002-VERIFY-002 — planned assertion | P11-S03-T002-AC-002; AS-017-C01/C09; D27/D28 | Actual keyboard/component/browser; full current matrix T010. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Both entry links and anchor navigation accessible; meaningful focus/order/expanded-close state, no duplicate main/header or covered essential content | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T002-VERIFY-003 — planned assertion | P11-S03-T002-AC-003; D04/D28; AS-017-C01 | Actual routing and affected existing public/private regression scope. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Existing route/access ownership preserved; no private page masquerading as landing or copied operational engine/theme/gallery | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T002-VERIFY-004 — planned assertion | P11-S03-T002-AC-004; D25 §10; FR-PUB-003 | Independent missing-asset failure assertion and later actual T007/T008 integration. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Clearly labeled unavailable state may hold layout only; missing/broken/mockup image cannot pass final FR-PUB-003/AS-017-C11 or sprint exit | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one active task and record state/sole checkbox only when full outcome passes | P11-S03-T002; actual AC/VERIFY/owner/revision/change context | Planned during authorized execution, no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S03/phase contribution and consolidated status | Actual task/P11-V/exit and consumer evidence binding | NONE RECORDED; other sprints/whole phase not assumed done |
| ../../37_Requirements_Traceability_Matrix.md | Bind every affected existing requirement/child to real task/assertion/procedure/artifact | FR-PUB-001/002; AS-017-C01/C11; NFR-006/007 | Cross-file associations UNBOUND until actually recorded |
| Existing ../Evidence/ guide; ../HANDOFF.md | Actual revision/date/target/procedure/expected-observed/result/provenance/limits/next action | Existing sanitized artifact references only; no keys/digests/credentials/private dump | NONE RECORDED; no evidence/control created by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/decision/blocker is updated at owner | Exact task/AC/source impact, preserved earlier evidence/history | Conditional during implementation, no sibling side effect now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No source/UI/image/runtime/seed/publication/test operation by authoring | P11-S03-T002-AC-001–P11-S03-T002-AC-004 | Expected assertions planned; actual outcome unobserved | NOT RUN | Unassigned; verify actual producer/target/context before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | NOT STARTED; unassigned; implementation/verification not earned | P11-S03-T002; prerequisites and AC/VERIFY above | Full declared current outcome remains open | Claim only authorized dependency-ready scope and inspect actual source/evidence |
| Receiving owner/current integration | T003–T005 fill required content components; T006 owns exact entry/no-private-bootstrap integration and T008 final actual screenshots. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later native/host/global/recovery scope not qualified | Record exact earned boundary/evidence and next ready task or missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S03-T003

**Implement the labeled receive-to-ship illustration**

- [ ] P11-S03-T003 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Build the static one-SKU teaching sequence with explicit physical/commitment/expected quantities and useful text. It is an illustration, not a live dashboard, public posting simulator or replacement for the multi-product seed baseline.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Build the static one-SKU teaching sequence with explicit physical/commitment/expected quantities and useful text. It is an illustration, not a live dashboard, public posting simulator or replacement for the multi-product seed baseline. | FR-PUB-001; AS-017-C11; BR-001/BR-002 supporting |
| Remaining consumer/target boundary | Illustration does not seed/post or prove inventory correctness. S02 retains exact normal source-backed sample and independent invariants. | Parent phase/master/schedule; D24/D25/D32/D34–37 |
| Current file-only authorization | This task is authored, not assigned/executed. No source/assets/tests/seed/config/database/evidence/control action now | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUB-001; AS-017-C11; BR-001/BR-002 supporting | D25 §4; D17/31 stock invariants; D32 §§7/13/16 distinct fixtures | Independent owned observable triggers/results below | P11-S03-T003-AC-001–P11-S03-T003-AC-004 | Named remaining consumer/host/native/recovery owner stays open |
| AS-018-C07; applicable AS-017 children | D34/D37; protocol; exact branch in each AC | Actual assertion/procedure/layer/context/evidence and honest phase contribution | P11-S03-T003-AC-001–P11-S03-T003-AC-004 | Illustration does not seed/post or prove inventory correctness. S02 retains exact normal source-backed sample and independent invariants. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P11-S02 normal safe sample/read/lifetime capability; P11-S02-T009/T015/T016/T017/T018 | entry | Central S03←S02; inspect real current producer interfaces/evidence, exact same-sample safety and rendering before consuming it | Sprint records exist; no S02 runtime capability earned by this authoring | S01 full billing UI is not an extra hard predecessor; shared approved catalog facts remain required | Verify actual producer proof. Independent authorized static content/layout work needs no future image PASS, but capture/publication waits for SG-06 |
| P11-S03-T001 | entry | Integrate approved public content and catalog facts | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T002 | entry | Build the public landing shell, hero and benefits | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| Actual SG-06 sample/source/privacy/rendering and safe owned browser/AT/capture/test target | before affected capture/public response/qualification action | Current source/target/context, compatible dataset/revision/projections and tooling; no private screenshot or reset to meet expected values | NOT RUN; no target/capture/check performed here | No future successful capture/qualification needed to begin its own safe procedure | Establish action readiness, then earn result; no external target authority created by this file |
| P11-S03-T003 AC/VERIFY and actual records | exit | All required implementation/consumer/current independent layers and records agree | NOT RUN; NONE RECORDED | No required FAIL/NOT RUN or invented evidence hidden | Execute/fix/record only in authorized scope |
| Illustration does not seed/post or prove inventory correctness. S02 retains exact normal source-backed sample and independent invariants. | downstream | Exact earned current capability/artifact/provenance and remaining owner | Receiving evidence association UNBOUND until actually recorded | No whole phase/global/host/native/recovery PASS inferred | Record actual receiving task/interface and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/landing/components/WorkflowIllustration.tsx; content.ts | Proposed component over T001 finite content | Seven exact explanatory stages and semantic table/step layout with text equivalents | /#workflow |
| frontend/tests/landing.workflow.test.tsx (planned) | No actual illustration test | Independent fixed quantity/physical-effect and accessible-content oracle | Current page and T010 style checks |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use the exact label Illustrative workflow — sample quantities and one SKU in pieces/one warehouse context; no live/private query or action submit handler.
2. Present issue 100 H 0 / R 0 / A 0 / open 100; receive 60 H 60 / R 0 / A 60 / open 40; reserve 30 H 60 / R 30 / A 30; pick unchanged; ship 30 H 30 / R 0 / A 30; close 40 open 0/no physical; reasoned fresh count 29 H 29 / R 0 / A 29.
3. Explain A=H−R, expected purchase separate, full shipment consumes matching reservations, pick/remainder closure nonphysical, count fresh review/reason/reservation floor required.
4. Explain transfer dispatch/receipt as separate benefit context if linked; never add incoming/transit to availability or sum mixed SKU units.
5. Retain text/table semantics on narrow layouts and reduced motion; optional visual emphasis never implies interactive stock controls.
6. Assert arithmetic independently and keep the actual D32 P01 split receipt/four contributions and 30-movement full sample separate from the three-contribution teaching example.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S03-T003-AC-001 | Seven illustration stages inspected independently | Exact H/R/A/open quantities and final 29 / 0 / 29 / open 0; receipt+60, ship−30, count−1 only physical contributions | AS-017-C11; D25 §4 | P11-S03-T003-VERIFY-001 |
| P11-S03-T003-AC-002 | Issue/reserve/pick/closure/count explanations inspected | No physical receipt from issue, no H change from reserve/pick/close, proper shipment/reservation and reviewed count meaning; incoming/transit separate | D25 §4; BR-001/BR-002 | P11-S03-T003-VERIFY-002 |
| P11-S03-T003-AC-003 | Visitor clicks/keys/selects illustration or demo sample values differ | No API mutation/local accepted state or live/private metric feed; label static sample illustration, no forced equivalence to D32 full sample/independent test fixtures | FR-PUB-001; D25/D32 | P11-S03-T003-VERIFY-003 |
| P11-S03-T003-AC-004 | Narrow/zoom/reduced-motion/table accessibility exercised | Essential numbers/step explanation available as meaningful text, no image-only meaning or clipped action/column dependency | AS-017-C09/C10/C11 | P11-S03-T003-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S03-T003-VERIFY-001 — planned assertion | P11-S03-T003-AC-001; AS-017-C11; D25 §4 | Literal independent arithmetic and actual rendered content. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Exact H/R/A/open quantities and final 29 / 0 / 29 / open 0; receipt+60, ship−30, count−1 only physical contributions | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T003-VERIFY-002 — planned assertion | P11-S03-T003-AC-002; D25 §4; BR-001/BR-002 | Independent stock-domain copy review, not component data compared with itself. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | No physical receipt from issue, no H change from reserve/pick/close, proper shipment/reservation and reviewed count meaning; incoming/transit separate | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T003-VERIFY-003 — planned assertion | P11-S03-T003-AC-003; FR-PUB-001; D25/D32 | Actual DOM/network/no-effect and distinct fixture assertions. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | No API mutation/local accepted state or live/private metric feed; label static sample illustration, no forced equivalence to D32 full sample/independent test fixtures | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T003-VERIFY-004 — planned assertion | P11-S03-T003-AC-004; AS-017-C09/C10/C11 | Actual keyboard/readability/semantic checks; full matrix T010. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Essential numbers/step explanation available as meaningful text, no image-only meaning or clipped action/column dependency | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one active task and record state/sole checkbox only when full outcome passes | P11-S03-T003; actual AC/VERIFY/owner/revision/change context | Planned during authorized execution, no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S03/phase contribution and consolidated status | Actual task/P11-V/exit and consumer evidence binding | NONE RECORDED; other sprints/whole phase not assumed done |
| ../../37_Requirements_Traceability_Matrix.md | Bind every affected existing requirement/child to real task/assertion/procedure/artifact | FR-PUB-001; AS-017-C11; BR-001/BR-002 supporting | Cross-file associations UNBOUND until actually recorded |
| Existing ../Evidence/ guide; ../HANDOFF.md | Actual revision/date/target/procedure/expected-observed/result/provenance/limits/next action | Existing sanitized artifact references only; no keys/digests/credentials/private dump | NONE RECORDED; no evidence/control created by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/decision/blocker is updated at owner | Exact task/AC/source impact, preserved earlier evidence/history | Conditional during implementation, no sibling side effect now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No source/UI/image/runtime/seed/publication/test operation by authoring | P11-S03-T003-AC-001–P11-S03-T003-AC-004 | Expected assertions planned; actual outcome unobserved | NOT RUN | Unassigned; verify actual producer/target/context before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | NOT STARTED; unassigned; implementation/verification not earned | P11-S03-T003; prerequisites and AC/VERIFY above | Full declared current outcome remains open | Claim only authorized dependency-ready scope and inspect actual source/evidence |
| Receiving owner/current integration | Illustration does not seed/post or prove inventory correctness. S02 retains exact normal source-backed sample and independent invariants. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later native/host/global/recovery scope not qualified | Record exact earned boundary/evidence and next ready task or missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S03-T004

**Integrate truthful static Starter and Pro pricing**

- [ ] P11-S03-T004 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Deliver the public comparison from approved finite catalog facts without private plan/usage/provenance queries. Explain simulated/no-charge pricing and public sample restrictions. Pricing CTA navigation never changes a subscription or creates an account.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Deliver the public comparison from approved finite catalog facts without private plan/usage/provenance queries. Explain simulated/no-charge pricing and public sample restrictions. Pricing CTA navigation never changes a subscription or creates an account. | FR-PUB-001; FR-PLN-001 supporting; AS-012-C06; AS-017-C11 |
| Remaining consumer/target boundary | S01 owns current private billing/change/downgrade behavior. This static comparison supplies no authority to post or export. | Parent phase/master/schedule; D24/D25/D32/D34–37 |
| Current file-only authorization | This task is authored, not assigned/executed. No source/assets/tests/seed/config/database/evidence/control action now | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUB-001; FR-PLN-001 supporting; AS-012-C06; AS-017-C11 | D24 §3; D25 §5; D30 Billing.catalog; D28 §7.1 | Independent owned observable triggers/results below | P11-S03-T004-AC-001–P11-S03-T004-AC-004 | Named remaining consumer/host/native/recovery owner stays open |
| AS-018-C07; applicable AS-017 children | D34/D37; protocol; exact branch in each AC | Actual assertion/procedure/layer/context/evidence and honest phase contribution | P11-S03-T004-AC-001–P11-S03-T004-AC-004 | S01 owns current private billing/change/downgrade behavior. This static comparison supplies no authority to post or export. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P11-S02 normal safe sample/read/lifetime capability; P11-S02-T009/T015/T016/T017/T018 | entry | Central S03←S02; inspect real current producer interfaces/evidence, exact same-sample safety and rendering before consuming it | Sprint records exist; no S02 runtime capability earned by this authoring | S01 full billing UI is not an extra hard predecessor; shared approved catalog facts remain required | Verify actual producer proof. Independent authorized static content/layout work needs no future image PASS, but capture/publication waits for SG-06 |
| P11-S03-T001 | entry | Integrate approved public content and catalog facts | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T002 | entry | Build the public landing shell, hero and benefits | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| Actual SG-06 sample/source/privacy/rendering and safe owned browser/AT/capture/test target | before affected capture/public response/qualification action | Current source/target/context, compatible dataset/revision/projections and tooling; no private screenshot or reset to meet expected values | NOT RUN; no target/capture/check performed here | No future successful capture/qualification needed to begin its own safe procedure | Establish action readiness, then earn result; no external target authority created by this file |
| P11-S03-T004 AC/VERIFY and actual records | exit | All required implementation/consumer/current independent layers and records agree | NOT RUN; NONE RECORDED | No required FAIL/NOT RUN or invented evidence hidden | Execute/fix/record only in authorized scope |
| S01 owns current private billing/change/downgrade behavior. This static comparison supplies no authority to post or export. | downstream | Exact earned current capability/artifact/provenance and remaining owner | Receiving evidence association UNBOUND until actually recorded | No whole phase/global/host/native/recovery PASS inferred | Record actual receiving task/interface and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/landing/components/PricingSection.tsx; publicCatalog.ts (proposed) | Planned finite public content producer T001 | Accessible static comparison/plan notes/fixed CTA links | /#plans |
| frontend/tests/landing.pricing.test.tsx; existing catalog contract assertions (planned/reuse actual) | No actual landing pricing evidence | Independent exact amounts/currency/cap/inclusions/no-payment/no-private-input checks | Public/private catalog alignment scope |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Reuse T001 approved pure/build-reviewed catalog metadata, keeping USD/month comparison separate from workspace business currency.
2. Show Starter $0 and Pro $29 USD/month, one owner each, 1 versus up-to-3 active warehouses, both-plan base workflows/four reports, private Pro transfers/CSV.
3. State Simulated plans. No payment is collected. Explain read-only Pro sample does not grant visitor write/export permission.
4. Use reviewed semantic cards/table with narrow layout, visible interval/currency/simulation and meaningful headings rather than color-only inclusion status.
5. Point actions only to /demo or /login; no checkout, Buy now, trial/annual/renewal/signup/plan mutation or automatic account creation.
6. Verify literal catalog/negative copy/network/accessibility assertions; private billing UI and entitlement enforcement remain S01/server owners.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S03-T004-AC-001 | Public comparison inspected against exact catalog | USD 0 / 29 monthly, one seat and cap 1 / 3, base/four reports both, eligible private transfer/CSV Pro; no workspace conversion or invented quota/payment state | AS-012-C06; AS-017-C11 | P11-S03-T004-VERIFY-001 |
| P11-S03-T004-AC-002 | Simulation/no-charge and sample permission copy read near prices | Conspicuous no-payment wording and public read-only/no-CSV distinction; no live-charge/trial/checkout/account signup promise | D25 §5; AS-017-C11 | P11-S03-T004-VERIFY-002 |
| P11-S03-T004-AC-003 | Price CTA used signed out or with private cookie | Fixed /demo or /login navigation only; no plan POST/private Billing/me/usage bootstrap or mutation | FR-PUB-002; D24/D25 | P11-S03-T004-VERIFY-003 |
| P11-S03-T004-AC-004 | Narrow/long labels/keyboard/contrast comparison inspected | Amounts/currency/interval/simulation and inclusions readable without color-only meaning or hidden columns; no inaccessible CTA | AS-017-C09/C10/C11 | P11-S03-T004-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S03-T004-VERIFY-001 — planned assertion | P11-S03-T004-AC-001; AS-012-C06; AS-017-C11 | Independent D24/D30 literal oracle and actual component. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | USD 0 / 29 monthly, one seat and cap 1 / 3, base/four reports both, eligible private transfer/CSV Pro; no workspace conversion or invented quota/payment state | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T004-VERIFY-002 — planned assertion | P11-S03-T004-AC-002; D25 §5; AS-017-C11 | Actual rendered copy/accessible names and negative-content corpus. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Conspicuous no-payment wording and public read-only/no-CSV distinction; no live-charge/trial/checkout/account signup promise | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T004-VERIFY-003 — planned assertion | P11-S03-T004-AC-003; FR-PUB-002; D24/D25 | Actual browser network and known material-state baseline. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Fixed /demo or /login navigation only; no plan POST/private Billing/me/usage bootstrap or mutation | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T004-VERIFY-004 — planned assertion | P11-S03-T004-AC-004; AS-017-C09/C10/C11 | Real component/browser; T010 actual full current matrix. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Amounts/currency/interval/simulation and inclusions readable without color-only meaning or hidden columns; no inaccessible CTA | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one active task and record state/sole checkbox only when full outcome passes | P11-S03-T004; actual AC/VERIFY/owner/revision/change context | Planned during authorized execution, no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S03/phase contribution and consolidated status | Actual task/P11-V/exit and consumer evidence binding | NONE RECORDED; other sprints/whole phase not assumed done |
| ../../37_Requirements_Traceability_Matrix.md | Bind every affected existing requirement/child to real task/assertion/procedure/artifact | FR-PUB-001; FR-PLN-001 supporting; AS-012-C06; AS-017-C11 | Cross-file associations UNBOUND until actually recorded |
| Existing ../Evidence/ guide; ../HANDOFF.md | Actual revision/date/target/procedure/expected-observed/result/provenance/limits/next action | Existing sanitized artifact references only; no keys/digests/credentials/private dump | NONE RECORDED; no evidence/control created by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/decision/blocker is updated at owner | Exact task/AC/source impact, preserved earlier evidence/history | Conditional during implementation, no sibling side effect now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No source/UI/image/runtime/seed/publication/test operation by authoring | P11-S03-T004-AC-001–P11-S03-T004-AC-004 | Expected assertions planned; actual outcome unobserved | NOT RUN | Unassigned; verify actual producer/target/context before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | NOT STARTED; unassigned; implementation/verification not earned | P11-S03-T004; prerequisites and AC/VERIFY above | Full declared current outcome remains open | Claim only authorized dependency-ready scope and inspect actual source/evidence |
| Receiving owner/current integration | S01 owns current private billing/change/downgrade behavior. This static comparison supplies no authority to post or export. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later native/host/global/recovery scope not qualified | Record exact earned boundary/evidence and next ready task or missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S03-T005

**Deliver the required FAQ and real public destinations**

- [ ] P11-S03-T005 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Implement concise accurate answers to all eight required topics using reviewed native disclosure/accordion behavior and real destinations. FAQ is public explanation; it collects no leads, credentials, messages or account actions.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Implement concise accurate answers to all eight required topics using reviewed native disclosure/accordion behavior and real destinations. FAQ is public explanation; it collects no leads, credentials, messages or account actions. | FR-PUB-001/002; AS-017-C01/C09/C11 |
| Remaining consumer/target boundary | T006 integrates full actual entry/auth-context behavior; no public registration, messaging or legal-policy feature is added. | Parent phase/master/schedule; D24/D25/D32/D34–37 |
| Current file-only authorization | This task is authored, not assigned/executed. No source/assets/tests/seed/config/database/evidence/control action now | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUB-001/002; AS-017-C01/C09/C11 | D25 §5 eight FAQ topics; D11 scope; D24 retained access/downgrade; D27/D28 | Independent owned observable triggers/results below | P11-S03-T005-AC-001–P11-S03-T005-AC-004 | Named remaining consumer/host/native/recovery owner stays open |
| AS-018-C07; applicable AS-017 children | D34/D37; protocol; exact branch in each AC | Actual assertion/procedure/layer/context/evidence and honest phase contribution | P11-S03-T005-AC-001–P11-S03-T005-AC-004 | T006 integrates full actual entry/auth-context behavior; no public registration, messaging or legal-policy feature is added. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P11-S02 normal safe sample/read/lifetime capability; P11-S02-T009/T015/T016/T017/T018 | entry | Central S03←S02; inspect real current producer interfaces/evidence, exact same-sample safety and rendering before consuming it | Sprint records exist; no S02 runtime capability earned by this authoring | S01 full billing UI is not an extra hard predecessor; shared approved catalog facts remain required | Verify actual producer proof. Independent authorized static content/layout work needs no future image PASS, but capture/publication waits for SG-06 |
| P11-S03-T001 | entry | Integrate approved public content and catalog facts | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T002 | entry | Build the public landing shell, hero and benefits | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T003 | entry | Implement the labeled receive-to-ship illustration | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T004 | entry | Integrate truthful static Starter and Pro pricing | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| Actual SG-06 sample/source/privacy/rendering and safe owned browser/AT/capture/test target | before affected capture/public response/qualification action | Current source/target/context, compatible dataset/revision/projections and tooling; no private screenshot or reset to meet expected values | NOT RUN; no target/capture/check performed here | No future successful capture/qualification needed to begin its own safe procedure | Establish action readiness, then earn result; no external target authority created by this file |
| P11-S03-T005 AC/VERIFY and actual records | exit | All required implementation/consumer/current independent layers and records agree | NOT RUN; NONE RECORDED | No required FAIL/NOT RUN or invented evidence hidden | Execute/fix/record only in authorized scope |
| T006 integrates full actual entry/auth-context behavior; no public registration, messaging or legal-policy feature is added. | downstream | Exact earned current capability/artifact/provenance and remaining owner | Receiving evidence association UNBOUND until actually recorded | No whole phase/global/host/native/recovery PASS inferred | Record actual receiving task/interface and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/landing/components/FaqSection.tsx; content.ts | Proposed component/content over existing primitives | Eight topics and semantic #faq disclosure behavior, truthful copy | Public FAQ/footer/navigation |
| frontend/tests/landing.faq.test.tsx; current FAQ browser cases (planned) | No actual landing FAQ evidence | Independent topic/copy/destination/keyboard/focus/state assertions | T010 broad current UI/AT qualification |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Map eight D25 topics: unauthenticated sample; no edit/post/reset/export; private configured-owner access; simulated billing; stock meanings; plan benefits/downgrade/history; synthetic data; deferred scope.
2. Use exact selected behavior: one configured owner/no public signup/shared demo credentials, public Pro read-only/no CSV, both plans core/four reports, effective downgrade exactly one active/no Draft-In Transit and readable history.
3. Explain physical/reserved/available/incoming/transit without accounting/valuation or other deferred feature promises.
4. Compose native details/summary or existing reviewed accordion with correct headings, expanded state, keyboard/focus and no unnecessary animation or new widget library.
5. Use only existing /demo, /login, section anchors and real intentional destinations; no placeholder legal/support links, mail/contact form, tracking/newsletter or invented testimonials.
6. Verify every independent answer meaning and disclosure interaction; keep operational plan/source logic with server owners.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S03-T005-AC-001 | All eight required topics and scope answers inspected | Accurate synthetic read-only sample/private one-owner/no signup/no shared credentials/no charge/stock/plan/downgrade/history/deferred answers, no missing topic | AS-017-C11; D25 §5 | P11-S03-T005-VERIFY-001 |
| P11-S03-T005-AC-002 | Plan/sample/stock explanations tested with conflicting suggestions | No public CSV/write/reset despite Pro; downgrade exact-one/no unfinished with history, H/R/A correct and incoming/transit separate; no live/deferred claims | D24/D25/D11; AS-017-C11 | P11-S03-T005-VERIFY-002 |
| P11-S03-T005-AC-003 | Disclosure operated by keyboard and AT-relevant semantics | Reachable labeled toggles, exposed expanded state, meaningful focus/order and content reading, no hidden essential answer dependent on motion | AS-017-C09; D27 | P11-S03-T005-VERIFY-003 |
| P11-S03-T005-AC-004 | Every FAQ/footer/support destination activated or inspected | Only real fixed destinations/anchors, no broken placeholder, external message/lead collection, arbitrary return target or private data link | FR-PUB-002; AS-017-C01 | P11-S03-T005-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S03-T005-VERIFY-001 — planned assertion | P11-S03-T005-AC-001; AS-017-C11; D25 §5 | Independent eight-topic content corpus and actual rendered text. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Accurate synthetic read-only sample/private one-owner/no signup/no shared credentials/no charge/stock/plan/downgrade/history/deferred answers, no missing topic | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T005-VERIFY-002 — planned assertion | P11-S03-T005-AC-002; D24/D25/D11; AS-017-C11 | Independent semantic negative-content assertions. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | No public CSV/write/reset despite Pro; downgrade exact-one/no unfinished with history, H/R/A correct and incoming/transit separate; no live/deferred claims | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T005-VERIFY-003 — planned assertion | P11-S03-T005-AC-003; AS-017-C09; D27 | Actual keyboard/component/browser and full AT T010. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Reachable labeled toggles, exposed expanded state, meaningful focus/order and content reading, no hidden essential answer dependent on motion | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T005-VERIFY-004 — planned assertion | P11-S03-T005-AC-004; FR-PUB-002; AS-017-C01 | Actual link corpus/navigation/network and intentional destination review. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Only real fixed destinations/anchors, no broken placeholder, external message/lead collection, arbitrary return target or private data link | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one active task and record state/sole checkbox only when full outcome passes | P11-S03-T005; actual AC/VERIFY/owner/revision/change context | Planned during authorized execution, no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S03/phase contribution and consolidated status | Actual task/P11-V/exit and consumer evidence binding | NONE RECORDED; other sprints/whole phase not assumed done |
| ../../37_Requirements_Traceability_Matrix.md | Bind every affected existing requirement/child to real task/assertion/procedure/artifact | FR-PUB-001/002; AS-017-C01/C09/C11 | Cross-file associations UNBOUND until actually recorded |
| Existing ../Evidence/ guide; ../HANDOFF.md | Actual revision/date/target/procedure/expected-observed/result/provenance/limits/next action | Existing sanitized artifact references only; no keys/digests/credentials/private dump | NONE RECORDED; no evidence/control created by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/decision/blocker is updated at owner | Exact task/AC/source impact, preserved earlier evidence/history | Conditional during implementation, no sibling side effect now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No source/UI/image/runtime/seed/publication/test operation by authoring | P11-S03-T005-AC-001–P11-S03-T005-AC-004 | Expected assertions planned; actual outcome unobserved | NOT RUN | Unassigned; verify actual producer/target/context before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | NOT STARTED; unassigned; implementation/verification not earned | P11-S03-T005; prerequisites and AC/VERIFY above | Full declared current outcome remains open | Claim only authorized dependency-ready scope and inspect actual source/evidence |
| Receiving owner/current integration | T006 integrates full actual entry/auth-context behavior; no public registration, messaging or legal-policy feature is added. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later native/host/global/recovery scope not qualified | Record exact earned boundary/evidence and next ready task or missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S03-T006

**Qualify fixed entry points and a private-data-independent landing**

- [ ] P11-S03-T006 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Integrate public / composition so it never resolves or personalizes private operational state. Both fixed entry points work signed out and signed in; demo uses actual S02 context and login owns current-session handling. Preserve existing private lifetime/unknown-outcome behavior across provider/router changes.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Integrate public / composition so it never resolves or personalizes private operational state. Both fixed entry points work signed out and signed in; demo uses actual S02 context and login owns current-session handling. Preserve existing private lifetime/unknown-outcome behavior across provider/router changes. | FR-PUB-002; FR-DEM-002 supporting; AS-010-C05/C06; AS-017-C01/C07/C11/C12 |
| Remaining consumer/target boundary | T009 independently inspects built privacy/no-effect; S02 owns full underlying read/lifetime behavior, P13 actual same-origin/proxy/cache target remains separate. | Parent phase/master/schedule; D24/D25/D32/D34–37 |
| Current file-only authorization | This task is authored, not assigned/executed. No source/assets/tests/seed/config/database/evidence/control action now | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUB-002; FR-DEM-002 supporting; AS-010-C05/C06; AS-017-C01/C07/C11/C12 | D25 §§3/5/9; D07/D12/D13; D28 §7.1; S02 lifetime/read contracts | Independent owned observable triggers/results below | P11-S03-T006-AC-001–P11-S03-T006-AC-005 | Named remaining consumer/host/native/recovery owner stays open |
| AS-018-C07; applicable AS-017 children | D34/D37; protocol; exact branch in each AC | Actual assertion/procedure/layer/context/evidence and honest phase contribution | P11-S03-T006-AC-001–P11-S03-T006-AC-005 | T009 independently inspects built privacy/no-effect; S02 owns full underlying read/lifetime behavior, P13 actual same-origin/proxy/cache target remains separate. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P11-S02 normal safe sample/read/lifetime capability; P11-S02-T009/T015/T016/T017/T018 | entry | Central S03←S02; inspect real current producer interfaces/evidence, exact same-sample safety and rendering before consuming it | Sprint records exist; no S02 runtime capability earned by this authoring | S01 full billing UI is not an extra hard predecessor; shared approved catalog facts remain required | Verify actual producer proof. Independent authorized static content/layout work needs no future image PASS, but capture/publication waits for SG-06 |
| P11-S03-T002 | entry | Build the public landing shell, hero and benefits | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T003 | entry | Implement the labeled receive-to-ship illustration | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T004 | entry | Integrate truthful static Starter and Pro pricing | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T005 | entry | Deliver the required FAQ and real public destinations | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| Actual SG-06 sample/source/privacy/rendering and safe owned browser/AT/capture/test target | before affected capture/public response/qualification action | Current source/target/context, compatible dataset/revision/projections and tooling; no private screenshot or reset to meet expected values | NOT RUN; no target/capture/check performed here | No future successful capture/qualification needed to begin its own safe procedure | Establish action readiness, then earn result; no external target authority created by this file |
| P11-S03-T006 AC/VERIFY and actual records | exit | All required implementation/consumer/current independent layers and records agree | NOT RUN; NONE RECORDED | No required FAIL/NOT RUN or invented evidence hidden | Execute/fix/record only in authorized scope |
| T009 independently inspects built privacy/no-effect; S02 owns full underlying read/lifetime behavior, P13 actual same-origin/proxy/cache target remains separate. | downstream | Exact earned current capability/artifact/provenance and remaining owner | Receiving evidence association UNBOUND until actually recorded | No whole phase/global/host/native/recovery PASS inferred | Record actual receiving task/interface and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/app/router/AppRouter.tsx; providers/AppProviders.tsx; layouts/PublicLayout.tsx | Existing router currently wraps public root in owner-mode providers; inspect actual effects | Scope provider/bootstrap work to appropriate entry without private request at /; preserve login/private/demo context retirement | Landing, /demo and /login |
| frontend/src/features/landing/ fixed link components; existing demo/access API/query ports | Planned landing + actual S02/P02 producer required | Fixed navigation and safe unavailable states; no query-provided workspace/return URL/automatic command replay | Public and privately signed-in visitor |
| tests/e2e/landing.entries.spec.ts; existing demo.access-lifetimes tests (planned/reuse) | Full S02 normal sample evidence required, P02 placeholder evidence insufficient | Actual entry/no-private-network/cookie/context/deep/back/error/no-effect observations | Current local scope; host routing later P13 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect current public-root provider effects and S02 entry/current-owner/lifetime contracts before moving any provider/route responsibility; preserve concurrent P02 changes.
2. Ensure visiting / requests only public static/page resources, no /me/private billing/dashboard/contacts/usage/CSRF bootstrap used for personalization or landing readiness.
3. Make Explore Demo always /demo, even with valid private cookie; Sign in always /login, whose existing route may resolve current access. No credentials auto-filled/submitted by landing or commands replayed.
4. Keep exact same-page anchors/back behavior and safe source/deep/reload paths through actual demo; arbitrary URL/workspace/mode/role claims never change authority.
5. Exercise unavailable sample/offline/slow/error without private/static fake data or seed-on-retry. Landing remains public independently; notice on actual demo persists.
6. Verify private→landing→demo→login/current owner transition and late queries/mutations/401/notifications/hidden original stock markers against real current S02 behavior; reuse unchanged evidence only at its exact scope.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S03-T006-AC-001 | Visit / signed out and with valid private cookie while observing raw HTML/metadata/network | Same approved public content, no private/auth bootstrap/operational request or secret/person/usage embedded/personalized; existing server session not modified merely for landing | FR-PUB-001/002; D25 §3 | P11-S03-T006-VERIFY-001 |
| P11-S03-T006-AC-002 | Explore Demo from header/hero/pricing/footer in both auth contexts | Always /demo fixed safe sample dashboard/notice, no /app/private fallback or owner elevation; actual source links remain demo | AS-017-C01/C11/C12 | P11-S03-T006-VERIFY-002 |
| P11-S03-T006-AC-003 | Sign in from every entry and manipulated query/return/workspace values | Always /login; login owns current session and validated routing, no credential/command auto-submit or arbitrary redirect/selector authority | FR-PUB-002; D12/D28 | P11-S03-T006-VERIFY-003 |
| P11-S03-T006-AC-004 | Demo binding unavailable, offline/read failure or deep/back/reload path | Landing independent; demo honest retry/Return to site/notice without fake zero/private fallback/seed-onGET; no mutation or auth reset triggered | AS-017-C07/C12; D25 §9 | P11-S03-T006-VERIFY-004 |
| P11-S03-T006-AC-005 | Private pending read/mutation/401/notification completes during landing/demo/return | Current scope guards prevent private DTO/token/toast/nav leak; hidden original markers stay private, server session preserved and current owner/CSRF resolved before writes; abort not rollback/replay | AS-010-C05/C06; D07/D25 | P11-S03-T006-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S03-T006-VERIFY-001 — planned assertion | P11-S03-T006-AC-001; FR-PUB-001/002; D25 §3 | Actual built page/browser/server with independent private sentinels and request observation. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Same approved public content, no private/auth bootstrap/operational request or secret/person/usage embedded/personalized; existing server session not modified merely for landing | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T006-VERIFY-002 — planned assertion | P11-S03-T006-AC-002; AS-017-C01/C11/C12 | Actual S02 verified normal browser/API, not placeholder/synthetic local success. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Always /demo fixed safe sample dashboard/notice, no /app/private fallback or owner elevation; actual source links remain demo | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T006-VERIFY-003 — planned assertion | P11-S03-T006-AC-003; FR-PUB-002; D12/D28 | Actual normal route/server and independent destination/request assertions. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Always /login; login owns current session and validated routing, no credential/command auto-submit or arbitrary redirect/selector authority | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T006-VERIFY-004 — planned assertion | P11-S03-T006-AC-004; AS-017-C07/C12; D25 §9 | Actual bad-binding/slow/offline/browser paths and no-effect source/session baseline. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Landing independent; demo honest retry/Return to site/notice without fake zero/private fallback/seed-onGET; no mutation or auth reset triggered | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T006-VERIFY-005 — planned assertion | P11-S03-T006-AC-005; AS-010-C05/C06; D07/D25 | Real normal accepted/unknown private operation/browser transitions; affected actual S02 assertions. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Current scope guards prevent private DTO/token/toast/nav leak; hidden original markers stay private, server session preserved and current owner/CSRF resolved before writes; abort not rollback/replay | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one active task and record state/sole checkbox only when full outcome passes | P11-S03-T006; actual AC/VERIFY/owner/revision/change context | Planned during authorized execution, no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S03/phase contribution and consolidated status | Actual task/P11-V/exit and consumer evidence binding | NONE RECORDED; other sprints/whole phase not assumed done |
| ../../37_Requirements_Traceability_Matrix.md | Bind every affected existing requirement/child to real task/assertion/procedure/artifact | FR-PUB-002; FR-DEM-002 supporting; AS-010-C05/C06; AS-017-C01/C07/C11/C12 | Cross-file associations UNBOUND until actually recorded |
| Existing ../Evidence/ guide; ../HANDOFF.md | Actual revision/date/target/procedure/expected-observed/result/provenance/limits/next action | Existing sanitized artifact references only; no keys/digests/credentials/private dump | NONE RECORDED; no evidence/control created by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/decision/blocker is updated at owner | Exact task/AC/source impact, preserved earlier evidence/history | Conditional during implementation, no sibling side effect now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No source/UI/image/runtime/seed/publication/test operation by authoring | P11-S03-T006-AC-001–P11-S03-T006-AC-005 | Expected assertions planned; actual outcome unobserved | NOT RUN | Unassigned; verify actual producer/target/context before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | NOT STARTED; unassigned; implementation/verification not earned | P11-S03-T006; prerequisites and AC/VERIFY above | Full declared current outcome remains open | Claim only authorized dependency-ready scope and inspect actual source/evidence |
| Receiving owner/current integration | T009 independently inspects built privacy/no-effect; S02 owns full underlying read/lifetime behavior, P13 actual same-origin/proxy/cache target remains separate. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later native/host/global/recovery scope not qualified | Record exact earned boundary/evidence and next ready task or missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S03-T007

**Capture and review the three real sample WebP assets**

- [ ] P11-S03-T007 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Create the three actual screenshot assets only after real S02 sample/projection/rendering verification and SG-06. Use the same designated synthetic workspace and compatible recorded app/dataset context. Each image is evidence of an actual screen, not a mockup or a substitute for API/stock/privacy tests.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Create the three actual screenshot assets only after real S02 sample/projection/rendering verification and SG-06. Use the same designated synthetic workspace and compatible recorded app/dataset context. Each image is evidence of an actual screen, not a mockup or a substitute for API/stock/privacy tests. | FR-PUB-003; AS-017-C11; V32-12 capture branch; V34-24 |
| Remaining consumer/target boundary | T008 integrates only earned final assets. Full seed/API isolation evidence remains S02; V32-12 coherent restore branch remains actual P13 work. | Parent phase/master/schedule; D24/D25/D32/D34–37 |
| Current file-only authorization | This task is authored, not assigned/executed. No source/assets/tests/seed/config/database/evidence/control action now | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUB-003; AS-017-C11; V32-12 capture branch; V34-24 | D25 §10; D32 §15; D28 routes; SG-06; P11-V24 | Independent owned observable triggers/results below | P11-S03-T007-AC-001–P11-S03-T007-AC-006 | Named remaining consumer/host/native/recovery owner stays open |
| AS-018-C07; applicable AS-017 children | D34/D37; protocol; exact branch in each AC | Actual assertion/procedure/layer/context/evidence and honest phase contribution | P11-S03-T007-AC-001–P11-S03-T007-AC-006 | T008 integrates only earned final assets. Full seed/API isolation evidence remains S02; V32-12 coherent restore branch remains actual P13 work. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P11-S02 normal safe sample/read/lifetime capability; P11-S02-T009/T015/T016/T017/T018 | entry | Central S03←S02; inspect real current producer interfaces/evidence, exact same-sample safety and rendering before consuming it | Sprint records exist; no S02 runtime capability earned by this authoring | S01 full billing UI is not an extra hard predecessor; shared approved catalog facts remain required | Verify actual producer proof. Independent authorized static content/layout work needs no future image PASS, but capture/publication waits for SG-06 |
| P11-S03-T002 | entry | Build the public landing shell, hero and benefits | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T006 | entry | Qualify fixed entry points and a private-data-independent landing | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| Actual SG-06 sample/source/privacy/rendering and safe owned browser/AT/capture/test target | before affected capture/public response/qualification action | Current source/target/context, compatible dataset/revision/projections and tooling; no private screenshot or reset to meet expected values | NOT RUN; no target/capture/check performed here | No future successful capture/qualification needed to begin its own safe procedure | Establish action readiness, then earn result; no external target authority created by this file |
| P11-S03-T007 AC/VERIFY and actual records | exit | All required implementation/consumer/current independent layers and records agree | NOT RUN; NONE RECORDED | No required FAIL/NOT RUN or invented evidence hidden | Execute/fix/record only in authorized scope |
| T008 integrates only earned final assets. Full seed/API isolation evidence remains S02; V32-12 coherent restore branch remains actual P13 work. | downstream | Exact earned current capability/artifact/provenance and remaining owner | Receiving evidence association UNBOUND until actually recorded | No whole phase/global/host/native/recovery PASS inferred | Record actual receiving task/interface and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/public/images/screenshots/dashboard.webp; inventory.webp; sales-order.webp | Absent at inspection; exact agreed output paths, planned until real capture | Real source captures encoded/resized/cropped faithfully into final WebP files | Hero and two gallery slots |
| Actual S02 normal demo dashboard/inventory/sales routes; existing browser capture tools | S02 planned tasks exist; real implemented verified views/evidence not established | Fixed sample-only render, exact generated source IDs/current scope/readiness and privacy review | Capture producer, no operational mutation |
| Existing task-scoped Evidence/ capture record under its README | Planned during authorized implementation only | Actual revision/dataset/manifest/target fingerprint/route/generatedID/scope/date/viewport and original-to-WebP review | T008/T009/T012 acceptance provenance |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Verify actual P11-S02-T009/T015/T016/T017/T018 capabilities and SG-06, not checkbox/seed label; confirm same target/private separation/current runtime/rendering safe.
2. Open actual public sample dashboard all-active scope and record true low-stock SKU6/open-receipt2/awaiting-dispatch2 for fresh unedited baseline; review current data if drift rather than resetting it.
3. Open actual SRT inventory with P01 bins 9 / 20 and/or P03 reserved 10 visible, clear SKU/unit/bin/H/R/A and selected warehouse context.
4. Open actual SO03 pick/source or SO01 shipment history using generated source reference, readable reviewed lines and visible synthetic read-only notice.
5. Capture real app pixels with approved existing browser tooling, excluding private/credential/console/notification/network payloads; no AI/mockup/status/value repaint or invented composite.
6. Encode/resize/crop only to preserve real facts/readability, inspect final WebP pixels/file/metadata, and save exact three destinations. Prefer fixing safe synthetic view and recapture over masking private pixels.
7. Record actual app/change revision, dataset/manifest identity, safe target fingerprint, date/viewport/DPR/route/scope/generated IDs, transformation and privacy review in real evidence. Preserve original context/limits, never attach secrets/private dumps.
8. Review relevant app/data drift and recapture affected slots; images must agree with current implemented functionality. No capture/image/database operation occurs through this authoring.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S03-T007-AC-001 | Actual dashboard hero capture at fresh unedited full sample | dashboard.webp contains real same-sample scoped dashboard and notice, baseline 6 / 2 / 2 facts/recent context readable; no fabricated card or different private dataset | FR-PUB-003; D32 §15 | P11-S03-T007-VERIFY-001 |
| P11-S03-T007-AC-002 | Actual warehouse inventory gallery capture | inventory.webp shows real SRT context/SKU/bin/H/R/A with intended P01 9/20 or P03 R10 evidence, same dataset/context and readable supported screen | FR-PUB-003; D25/D32 | P11-S03-T007-VERIFY-002 |
| P11-S03-T007-AC-003 | Actual SO pick/source or shipment gallery capture | sales-order.webp shows real SO03 pick or SO01 shipment/generated source reference/lines/history and sample notice, same verified sample | FR-PUB-003; D32 §15 | P11-S03-T007-VERIFY-003 |
| P11-S03-T007-AC-004 | Raw source/final pixels/metadata/filename inspected | No private owner/contact/credentials/token/CSRF/URI/console/notification/raw payload or unsafe tracking/note, no screenshot of private workspace relabeled sample | AS-017-C11; NFR-014; D25 §10 | P11-S03-T007-VERIFY-004 |
| P11-S03-T007-AC-005 | Encoding/crop/resize versus source capture and current data drift | Faithful fact-preserving WebP only, no painted quantities/status/composite/AI/mockup/placeholder; material drift reviewed and affected real assets recaptured | D25 §10; V34-24 | P11-S03-T007-VERIFY-005 |
| P11-S03-T007-AC-006 | Provenance/source/dataset/route/viewport/date recorded | Existing evidence identifies actual compatible app/change context/manifest/target/scope/generatedID/capture/transform/results, no invented date/commit/run/private backup; capture does not prove direct isolation or restore | V32-12 capture; AS-018-C07 | P11-S03-T007-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S03-T007-VERIFY-001 — planned assertion | P11-S03-T007-AC-001; FR-PUB-003; D32 §15 | Actual running app capture and final image pixel review plus independent sample facts. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | dashboard.webp contains real same-sample scoped dashboard and notice, baseline 6 / 2 / 2 facts/recent context readable; no fabricated card or different private dataset | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T007-VERIFY-002 — planned assertion | P11-S03-T007-AC-002; FR-PUB-003; D25/D32 | Actual route/source/current API and final encoded pixel inspection. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | inventory.webp shows real SRT context/SKU/bin/H/R/A with intended P01 9/20 or P03 R10 evidence, same dataset/context and readable supported screen | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T007-VERIFY-003 — planned assertion | P11-S03-T007-AC-003; FR-PUB-003; D32 §15 | Actual normal route/source/capture and final pixel review. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | sales-order.webp shows real SO03 pick or SO01 shipment/generated source reference/lines/history and sample notice, same verified sample | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T007-VERIFY-004 — planned assertion | P11-S03-T007-AC-004; AS-017-C11; NFR-014; D25 §10 | Independent privacy checklist/raw metadata and actual visual inspection. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | No private owner/contact/credentials/token/CSRF/URI/console/notification/raw payload or unsafe tracking/note, no screenshot of private workspace relabeled sample | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T007-VERIFY-005 — planned assertion | P11-S03-T007-AC-005; D25 §10; V34-24 | Source-to-final comparison and actual current view/content review. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Faithful fact-preserving WebP only, no painted quantities/status/composite/AI/mockup/placeholder; material drift reviewed and affected real assets recaptured | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T007-VERIFY-006 — planned assertion | P11-S03-T007-AC-006; V32-12 capture; AS-018-C07 | Real sanitized evidence/artifact readback with actual running-source correspondence. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Existing evidence identifies actual compatible app/change context/manifest/target/scope/generatedID/capture/transform/results, no invented date/commit/run/private backup; capture does not prove direct isolation or restore | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one active task and record state/sole checkbox only when full outcome passes | P11-S03-T007; actual AC/VERIFY/owner/revision/change context | Planned during authorized execution, no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S03/phase contribution and consolidated status | Actual task/P11-V/exit and consumer evidence binding | NONE RECORDED; other sprints/whole phase not assumed done |
| ../../37_Requirements_Traceability_Matrix.md | Bind every affected existing requirement/child to real task/assertion/procedure/artifact | FR-PUB-003; AS-017-C11; V32-12 capture branch; V34-24 | Cross-file associations UNBOUND until actually recorded |
| Existing ../Evidence/ guide; ../HANDOFF.md | Actual revision/date/target/procedure/expected-observed/result/provenance/limits/next action | Existing sanitized artifact references only; no keys/digests/credentials/private dump | NONE RECORDED; no evidence/control created by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/decision/blocker is updated at owner | Exact task/AC/source impact, preserved earlier evidence/history | Conditional during implementation, no sibling side effect now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No source/UI/image/runtime/seed/publication/test operation by authoring | P11-S03-T007-AC-001–P11-S03-T007-AC-006 | Expected assertions planned; actual outcome unobserved | NOT RUN | Unassigned; verify actual producer/target/context before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | NOT STARTED; unassigned; implementation/verification not earned | P11-S03-T007; prerequisites and AC/VERIFY above | Full declared current outcome remains open | Claim only authorized dependency-ready scope and inspect actual source/evidence |
| Receiving owner/current integration | T008 integrates only earned final assets. Full seed/API isolation evidence remains S02; V32-12 coherent restore branch remains actual P13 work. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later native/host/global/recovery scope not qualified | Record exact earned boundary/evidence and next ready task or missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S03-T008

**Integrate accessible hero and gallery screenshots**

- [ ] P11-S03-T008 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Deliver the actual hero dashboard and two gallery slots with useful text, alt/captions and responsive layout. Treat images as captured examples, not interactive controls or the sole explanation of stock behavior. Missing actual assets keep final acceptance open.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Deliver the actual hero dashboard and two gallery slots with useful text, alt/captions and responsive layout. Treat images as captured examples, not interactive controls or the sole explanation of stock behavior. Missing actual assets keep final acceptance open. | FR-PUB-003; AS-017-C09/C10/C11; NFR-006/007 |
| Remaining consumer/target boundary | T010 qualifies actual current UI/AT; T011 measures real image/network/layout behavior. Image existence alone is not screenshot quality or runtime privacy proof. | Parent phase/master/schedule; D24/D25/D32/D34–37 |
| Current file-only authorization | This task is authored, not assigned/executed. No source/assets/tests/seed/config/database/evidence/control action now | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUB-003; AS-017-C09/C10/C11; NFR-006/007 | D25 §10; D26/D27/D28; D34 §13; P11-V24/V25 | Independent owned observable triggers/results below | P11-S03-T008-AC-001–P11-S03-T008-AC-004 | Named remaining consumer/host/native/recovery owner stays open |
| AS-018-C07; applicable AS-017 children | D34/D37; protocol; exact branch in each AC | Actual assertion/procedure/layer/context/evidence and honest phase contribution | P11-S03-T008-AC-001–P11-S03-T008-AC-004 | T010 qualifies actual current UI/AT; T011 measures real image/network/layout behavior. Image existence alone is not screenshot quality or runtime privacy proof. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P11-S02 normal safe sample/read/lifetime capability; P11-S02-T009/T015/T016/T017/T018 | entry | Central S03←S02; inspect real current producer interfaces/evidence, exact same-sample safety and rendering before consuming it | Sprint records exist; no S02 runtime capability earned by this authoring | S01 full billing UI is not an extra hard predecessor; shared approved catalog facts remain required | Verify actual producer proof. Independent authorized static content/layout work needs no future image PASS, but capture/publication waits for SG-06 |
| P11-S03-T002 | entry | Build the public landing shell, hero and benefits | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T007 | entry | Capture and review the three real sample WebP assets | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| Actual SG-06 sample/source/privacy/rendering and safe owned browser/AT/capture/test target | before affected capture/public response/qualification action | Current source/target/context, compatible dataset/revision/projections and tooling; no private screenshot or reset to meet expected values | NOT RUN; no target/capture/check performed here | No future successful capture/qualification needed to begin its own safe procedure | Establish action readiness, then earn result; no external target authority created by this file |
| P11-S03-T008 AC/VERIFY and actual records | exit | All required implementation/consumer/current independent layers and records agree | NOT RUN; NONE RECORDED | No required FAIL/NOT RUN or invented evidence hidden | Execute/fix/record only in authorized scope |
| T010 qualifies actual current UI/AT; T011 measures real image/network/layout behavior. Image existence alone is not screenshot quality or runtime privacy proof. | downstream | Exact earned current capability/artifact/provenance and remaining owner | Receiving evidence association UNBOUND until actually recorded | No whole phase/global/host/native/recovery PASS inferred | Record actual receiving task/interface and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/landing/components/Hero.tsx; ScreenshotGallery.tsx; content.ts (proposed/reuse) | T002 page + T007 real assets required | Exact final local WebP references, contextual alt/captions and stable responsive layout | Public hero/#screens |
| frontend/tests/landing.screenshots.test.tsx; tests/e2e/landing.images.spec.ts (planned) | No actual screenshot integration evidence | Real asset load/dimension/layout/privacy/text/readability/error assertions | T010 full current matrix, T011 measured loading |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual final asset metadata/natural dimensions/current capture provenance and use exact local public paths; do not substitute remote images/private URLs.
2. Integrate dashboard hero and inventory/sales gallery with concise descriptive alt, visible scope captions and textual benefit explanation independent of pixels.
3. Reserve actual aspect-ratio/dimensions/layout space, use responsive rendering/sizes and preserve essential screen readability. No unrequested carousel/lightbox or inaccessible faux controls.
4. Choose loading behavior in T011 measurement context so hero/below-fold assets do not cause avoidable shift/content obstruction; do not invent universal image dimensions/byte/LCP budgets.
5. Handle missing/failed asset honestly during development and verify final production path/load. Placeholder/broken/mismatched asset cannot pass final screenshot gate.
6. Inspect actual assembled images/alt/captions/accessibility/privacy at supported narrow/desktop layouts; recapture rather than shrinking all content to unreadable text.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S03-T008-AC-001 | Hero/gallery deployed within actual local production build | All three exact local WebP assets load with correct media and same captured sample context; no missing/placeholder/mockup/different dataset accepted | AS-017-C11; D25 §10 | P11-S03-T008-VERIFY-001 |
| P11-S03-T008-AC-002 | Alt text/captions and essential benefit explanations read by text/AT | Useful accurate context rather than repeated decorative text or private source data; workflow/quantities understandable without reading image pixels | AS-017-C09/C11; D25 §10 | P11-S03-T008-VERIFY-002 |
| P11-S03-T008-AC-003 | Narrow/desktop/zoom/long-caption layouts inspected | Readable final image facts with reserved space/usable layout; no misleading interactive screenshot or clipped essential content, extra carousel/lightbox not introduced | AS-017-C10/C11 | P11-S03-T008-VERIFY-003 |
| P11-S03-T008-AC-004 | Image unavailable or visible facts materially change | Honest failure leaves final acceptance open; affected asset/provenance/caption reviewed/recaptured, never repaint/reset source to fit stale image | FR-PUB-003; D25 §10 | P11-S03-T008-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S03-T008-VERIFY-001 — planned assertion | P11-S03-T008-AC-001; AS-017-C11; D25 §10 | Actual browser/network/build output and image source evidence. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | All three exact local WebP assets load with correct media and same captured sample context; no missing/placeholder/mockup/different dataset accepted | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T008-VERIFY-002 — planned assertion | P11-S03-T008-AC-002; AS-017-C09/C11; D25 §10 | Actual semantic/AT and independent caption-to-source review. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Useful accurate context rather than repeated decorative text or private source data; workflow/quantities understandable without reading image pixels | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T008-VERIFY-003 — planned assertion | P11-S03-T008-AC-003; AS-017-C10/C11 | Actual browser pixels/layout and recorded image dimensions. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Readable final image facts with reserved space/usable layout; no misleading interactive screenshot or clipped essential content, extra carousel/lightbox not introduced | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T008-VERIFY-004 — planned assertion | P11-S03-T008-AC-004; FR-PUB-003; D25 §10 | Real asset-error/current-view tests and artifact review. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Honest failure leaves final acceptance open; affected asset/provenance/caption reviewed/recaptured, never repaint/reset source to fit stale image | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one active task and record state/sole checkbox only when full outcome passes | P11-S03-T008; actual AC/VERIFY/owner/revision/change context | Planned during authorized execution, no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S03/phase contribution and consolidated status | Actual task/P11-V/exit and consumer evidence binding | NONE RECORDED; other sprints/whole phase not assumed done |
| ../../37_Requirements_Traceability_Matrix.md | Bind every affected existing requirement/child to real task/assertion/procedure/artifact | FR-PUB-003; AS-017-C09/C10/C11; NFR-006/007 | Cross-file associations UNBOUND until actually recorded |
| Existing ../Evidence/ guide; ../HANDOFF.md | Actual revision/date/target/procedure/expected-observed/result/provenance/limits/next action | Existing sanitized artifact references only; no keys/digests/credentials/private dump | NONE RECORDED; no evidence/control created by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/decision/blocker is updated at owner | Exact task/AC/source impact, preserved earlier evidence/history | Conditional during implementation, no sibling side effect now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No source/UI/image/runtime/seed/publication/test operation by authoring | P11-S03-T008-AC-001–P11-S03-T008-AC-004 | Expected assertions planned; actual outcome unobserved | NOT RUN | Unassigned; verify actual producer/target/context before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | NOT STARTED; unassigned; implementation/verification not earned | P11-S03-T008; prerequisites and AC/VERIFY above | Full declared current outcome remains open | Claim only authorized dependency-ready scope and inspect actual source/evidence |
| Receiving owner/current integration | T010 qualifies actual current UI/AT; T011 measures real image/network/layout behavior. Image existence alone is not screenshot quality or runtime privacy proof. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later native/host/global/recovery scope not qualified | Record exact earned boundary/evidence and next ready task or missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S03-T009

**Verify public privacy, built graphs and no-effect behavior**

- [ ] P11-S03-T009 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Independently inspect the complete built public page, entries and actual image artifacts with distinct private/synthetic sentinels. Prove the landing neither consumes private operational data nor exposes server/test/seed material, and that browsing/capturing/denied actions do not alter business/authentication state.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Independently inspect the complete built public page, entries and actual image artifacts with distinct private/synthetic sentinels. Prove the landing neither consumes private operational data nor exposes server/test/seed material, and that browsing/capturing/denied actions do not alter business/authentication state. | FR-PUB-001–003; FR-DEM-003 supporting; NFR-003/004/014; AS-010-C01–C06; AS-018-C01/C05 |
| Remaining consumer/target boundary | T010/T011 qualify current UI/resource layers. Actual deployed cache/routing/security and recovery remain precise P13 obligations. | Parent phase/master/schedule; D24/D25/D32/D34–37 |
| Current file-only authorization | This task is authored, not assigned/executed. No source/assets/tests/seed/config/database/evidence/control action now | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUB-001–003; FR-DEM-003 supporting; NFR-003/004/014; AS-010-C01–C06; AS-018-C01/C05 | D25 §§3/7–10/12; D30 §15; D32 §15; D34; P11-V22/V26/V27 | Independent owned observable triggers/results below | P11-S03-T009-AC-001–P11-S03-T009-AC-005 | Named remaining consumer/host/native/recovery owner stays open |
| AS-018-C07; applicable AS-017 children | D34/D37; protocol; exact branch in each AC | Actual assertion/procedure/layer/context/evidence and honest phase contribution | P11-S03-T009-AC-001–P11-S03-T009-AC-005 | T010/T011 qualify current UI/resource layers. Actual deployed cache/routing/security and recovery remain precise P13 obligations. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P11-S02 normal safe sample/read/lifetime capability; P11-S02-T009/T015/T016/T017/T018 | entry | Central S03←S02; inspect real current producer interfaces/evidence, exact same-sample safety and rendering before consuming it | Sprint records exist; no S02 runtime capability earned by this authoring | S01 full billing UI is not an extra hard predecessor; shared approved catalog facts remain required | Verify actual producer proof. Independent authorized static content/layout work needs no future image PASS, but capture/publication waits for SG-06 |
| P11-S03-T001 | entry | Integrate approved public content and catalog facts | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T006 | entry | Qualify fixed entry points and a private-data-independent landing | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T007 | entry | Capture and review the three real sample WebP assets | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T008 | entry | Integrate accessible hero and gallery screenshots | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| Actual SG-06 sample/source/privacy/rendering and safe owned browser/AT/capture/test target | before affected capture/public response/qualification action | Current source/target/context, compatible dataset/revision/projections and tooling; no private screenshot or reset to meet expected values | NOT RUN; no target/capture/check performed here | No future successful capture/qualification needed to begin its own safe procedure | Establish action readiness, then earn result; no external target authority created by this file |
| P11-S03-T009 AC/VERIFY and actual records | exit | All required implementation/consumer/current independent layers and records agree | NOT RUN; NONE RECORDED | No required FAIL/NOT RUN or invented evidence hidden | Execute/fix/record only in authorized scope |
| T010/T011 qualify current UI/resource layers. Actual deployed cache/routing/security and recovery remain precise P13 obligations. | downstream | Exact earned current capability/artifact/provenance and remaining owner | Receiving evidence association UNBOUND until actually recorded | No whole phase/global/host/native/recovery PASS inferred | Record actual receiving task/interface and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| tests/e2e/landing.privacy.spec.ts; frontend/tests/landing.boundaries.test.ts (planned) | S02 privacy producer evidence exists only as planned until verified | Raw page/metadata/network/DOM/storage/bundle/image and signed-in/signed-out assertions | Actual public page/entry/API integration |
| Actual contracts/frontend production output; existing API denial/no-store/query ports | Current partial P02 source, full S02 verification required | Fix only affected public import/provider/projection/cache/log defects, reuse independent existing API assertions | Browser-safe public artifacts |
| Existing scoped capture evidence and public WebP assets | T007 actual producer required | Image metadata/pixel/alt/caption and log/evidence review without private dumps | Public file/privacy acceptance |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual root/frontend manifests and built exports before running relevant type/lint/build/check commands; no new dependency/renderer or provider required.
2. Use separate owned synthetic private/foreign/demo data/sessions and distinctive sentinels. Observe / signed out and signed in, page source/title/description/DOM/accessible names/network/queries/storage.
3. Assert no /me/private billing/dashboard/contacts/usage/owner CSRF bootstrap on landing or embedded private IDs/credentials; no server seed/registry/digests/operator config/test clock/expected builder in client graph/assets.
4. Review all three actual image pixels/metadata/alt/captions/paths and safe evidence, not just JSX src attributes or source code.
5. Follow actual demo entry and spot affected direct write/CSV/foreign boundary regressions with S02 independent tests/evidence. A landing image cannot substitute for direct API denial.
6. Compare scoped business/source/stock/reservation/transit/accepted/control/credential/auth-session before-after public visits/captures/denials; infrastructure request counters/logs distinct, no GET-side seed/reset/repair. Use quiescent no-effect fixtures or identify effects of a separately admitted private intent explicitly; public browsing never cancels or proves rollback of that earlier intent.
7. Verify safe raw problems/media/no-store and diagnostic evidence at actual changed scope; keep actual proxy/cache/provider/native/recovery tests separately owned.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S03-T009-AC-001 | Built / signed out/private cookie with raw HTML/DOM/metadata/network/storage inspection | Only public content/resources, no private/bootstrap fetch/personalization/secret/private DTO persistence or old-context leak | FR-PUB-001; AS-010-C05/C06 | P11-S03-T009-VERIFY-001 |
| P11-S03-T009-AC-002 | Compiled contracts/web graph and public assets inspected | No Node-only seed/key registry/digest/payload/operator/env/test-builder/secret code or downloadable raw fixture/private data; affected strict exports/build checks pass | AS-018-C01; D32 §15 | P11-S03-T009-VERIFY-002 |
| P11-S03-T009-AC-003 | Actual three WebPs, captions, accessible names and retained evidence inspected | No private pixels/metadata/contact/channel/token/path/credential/session dump; public content matches captured source scope and safe synthetic values | FR-PUB-003; NFR-014; AS-018-C05 | P11-S03-T009-VERIFY-003 |
| P11-S03-T009-AC-004 | Browse/capture/public entry/recognized denied action with coherent state baseline | For landing/demo/static capture and denied commands, no new business/control/credential/auth-session write, automatic seed/reset or private proxy; required API denials/no-store preserved independently, counters/logs distinguished. Explicit /login security bootstrap remains governed by D12, and earlier admitted private intents are accounted separately. | AS-010-C01–C04; D25 §12 | P11-S03-T009-VERIFY-004 |
| P11-S03-T009-AC-005 | Current local artifact/privacy result handed to real target qualification | Precise revision/layer/target/limitations, no claim local headers/file/privacy establishes actual CDN/proxy/TLS/deployed/native/backup/restore success | AS-018-C02/C05/C07; D35/D36 | P11-S03-T009-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S03-T009-VERIFY-001 — planned assertion | P11-S03-T009-AC-001; FR-PUB-001; AS-010-C05/C06 | Actual browser/server/build with independent private sentinels. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Only public content/resources, no private/bootstrap fetch/personalization/secret/private DTO persistence or old-context leak | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T009-VERIFY-002 — planned assertion | P11-S03-T009-AC-002; AS-018-C01; D32 §15 | Actual build/type/import/output analysis with independent forbidden-material assertions. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | No Node-only seed/key registry/digest/payload/operator/env/test-builder/secret code or downloadable raw fixture/private data; affected strict exports/build checks pass | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T009-VERIFY-003 — planned assertion | P11-S03-T009-AC-003; FR-PUB-003; NFR-014; AS-018-C05 | Final image visual/metadata and raw content/log evidence review. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | No private pixels/metadata/contact/channel/token/path/credential/session dump; public content matches captured source scope and safe synthetic values | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T009-VERIFY-004 — planned assertion | P11-S03-T009-AC-004; AS-010-C01–C04; D25 §12 | Actual API/browser/replica no-effect and valid unchanged S02 evidence. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | For landing/demo/static capture and denied commands, no new business/control/credential/auth-session write, automatic seed/reset or private proxy; required API denials/no-store preserved independently, counters/logs distinguished. Explicit /login security bootstrap remains governed by D12, and earlier admitted private intents are accounted separately. | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T009-VERIFY-005 — planned assertion | P11-S03-T009-AC-005; AS-018-C02/C05/C07; D35/D36 | Evidence/handoff scope review; actual host later P13. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Precise revision/layer/target/limitations, no claim local headers/file/privacy establishes actual CDN/proxy/TLS/deployed/native/backup/restore success | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one active task and record state/sole checkbox only when full outcome passes | P11-S03-T009; actual AC/VERIFY/owner/revision/change context | Planned during authorized execution, no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S03/phase contribution and consolidated status | Actual task/P11-V/exit and consumer evidence binding | NONE RECORDED; other sprints/whole phase not assumed done |
| ../../37_Requirements_Traceability_Matrix.md | Bind every affected existing requirement/child to real task/assertion/procedure/artifact | FR-PUB-001–003; FR-DEM-003 supporting; NFR-003/004/014; AS-010-C01–C06; AS-018-C01/C05 | Cross-file associations UNBOUND until actually recorded |
| Existing ../Evidence/ guide; ../HANDOFF.md | Actual revision/date/target/procedure/expected-observed/result/provenance/limits/next action | Existing sanitized artifact references only; no keys/digests/credentials/private dump | NONE RECORDED; no evidence/control created by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/decision/blocker is updated at owner | Exact task/AC/source impact, preserved earlier evidence/history | Conditional during implementation, no sibling side effect now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No source/UI/image/runtime/seed/publication/test operation by authoring | P11-S03-T009-AC-001–P11-S03-T009-AC-005 | Expected assertions planned; actual outcome unobserved | NOT RUN | Unassigned; verify actual producer/target/context before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | NOT STARTED; unassigned; implementation/verification not earned | P11-S03-T009; prerequisites and AC/VERIFY above | Full declared current outcome remains open | Claim only authorized dependency-ready scope and inspect actual source/evidence |
| Receiving owner/current integration | T010/T011 qualify current UI/resource layers. Actual deployed cache/routing/security and recovery remain precise P13 obligations. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later native/host/global/recovery scope not qualified | Record exact earned boundary/evidence and next ready task or missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S03-T010

**Qualify current landing browsers, keyboard and assistive access**

- [ ] P11-S03-T010 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Earn actual changed-scope browser/keyboard/AT/visual qualification for landing, menu/FAQ/pricing/workflow/images and entry transitions. Reuse unchanged producer evidence at its scope, keep missing required current lanes open, and separate native/emulated/support claims.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Earn actual changed-scope browser/keyboard/AT/visual qualification for landing, menu/FAQ/pricing/workflow/images and entry transitions. Reuse unchanged producer evidence at its scope, keep missing required current lanes open, and separate native/emulated/support claims. | NFR-006/007/008; AS-017-C01/C07/C09/C10/C11/C12; V34-17/V34-18/V34-24 |
| Remaining consumer/target boundary | P12-S02 owns wider whole-app qualification; any additional native client/AT support needs actual corresponding extension evidence. | Parent phase/master/schedule; D24/D25/D32/D34–37 |
| Current file-only authorization | This task is authored, not assigned/executed. No source/assets/tests/seed/config/database/evidence/control action now | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-006/007/008; AS-017-C01/C07/C09/C10/C11/C12; V34-17/V34-18/V34-24 | D08/D26/D27/D28; D34 §13; D25 §§9–10; P11-V25 | Independent owned observable triggers/results below | P11-S03-T010-AC-001–P11-S03-T010-AC-004 | Named remaining consumer/host/native/recovery owner stays open |
| AS-018-C07; applicable AS-017 children | D34/D37; protocol; exact branch in each AC | Actual assertion/procedure/layer/context/evidence and honest phase contribution | P11-S03-T010-AC-001–P11-S03-T010-AC-004 | P12-S02 owns wider whole-app qualification; any additional native client/AT support needs actual corresponding extension evidence. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P11-S02 normal safe sample/read/lifetime capability; P11-S02-T009/T015/T016/T017/T018 | entry | Central S03←S02; inspect real current producer interfaces/evidence, exact same-sample safety and rendering before consuming it | Sprint records exist; no S02 runtime capability earned by this authoring | S01 full billing UI is not an extra hard predecessor; shared approved catalog facts remain required | Verify actual producer proof. Independent authorized static content/layout work needs no future image PASS, but capture/publication waits for SG-06 |
| P11-S03-T002 | entry | Build the public landing shell, hero and benefits | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T003 | entry | Implement the labeled receive-to-ship illustration | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T004 | entry | Integrate truthful static Starter and Pro pricing | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T005 | entry | Deliver the required FAQ and real public destinations | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T006 | entry | Qualify fixed entry points and a private-data-independent landing | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T008 | entry | Integrate accessible hero and gallery screenshots | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T009 | entry | Verify public privacy, built graphs and no-effect behavior | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| Actual SG-06 sample/source/privacy/rendering and safe owned browser/AT/capture/test target | before affected capture/public response/qualification action | Current source/target/context, compatible dataset/revision/projections and tooling; no private screenshot or reset to meet expected values | NOT RUN; no target/capture/check performed here | No future successful capture/qualification needed to begin its own safe procedure | Establish action readiness, then earn result; no external target authority created by this file |
| P11-S03-T010 AC/VERIFY and actual records | exit | All required implementation/consumer/current independent layers and records agree | NOT RUN; NONE RECORDED | No required FAIL/NOT RUN or invented evidence hidden | Execute/fix/record only in authorized scope |
| P12-S02 owns wider whole-app qualification; any additional native client/AT support needs actual corresponding extension evidence. | downstream | Exact earned current capability/artifact/provenance and remaining owner | Receiving evidence association UNBOUND until actually recorded | No whole phase/global/host/native/recovery PASS inferred | Record actual receiving task/interface and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| tests/e2e/landing.spec.ts; landing.entries.spec.ts; landing.images.spec.ts and matrix cases (planned) | T002–T009 actual page/assets/entry required | Semantic real interaction/layout/focus/error/reflow/entry scope and visual assertions | Current supported Windows browsers + Playwright engines |
| features/landing/ and affected existing shared components/styles | Implementation tasks above, inspect exact changed code | Fix actual contrast/focus/keyboard/reflow/announcement/readability defects at owner | Public page + S02 entry feedback |
| Existing Evidence/ current matrix records | Planned during authorized implementation only | Actual OS/browser/AT/version/viewport/DPR/input/zoom/style/procedure/expected-observed/limits | P12 full-app/native extension remaining scope |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Expand every changed landing/entry state under D34 §13, including menu/FAQ expanded, long copy, slow/missing images, offline/unavailable demo and signed-in context transitions.
2. Run current stable Windows Chrome/Edge/Firefox plus Playwright Chromium/Firefox/WebKit, every changed screen widths 390 / 1440 and applicable 320×800/390×844/768×1024/1024×768/1440×900.
3. Exercise Chromium/WebKit touch portrait/landscape emulation, actual keyboard and NVDA with Edge; record exact versions and emulate-versus-native scope.
4. Check skip/landmarks/headings/link names/anchor focus/menu/FAQ expanded state/Escape/close/restoration/one status announcement and image textual alternatives/captions.
5. Inspect contrast/targets/normal-hover-focus-selected-disabled/error, long content, 200% text/browser zoom, 320-CSS-pixel reflow/spacing/forced colors/reduced motion and actual image readability.
6. Test app-controlled navigation and actual Back/Forward/reload separately, preserving underlying private unknown outcome scope; record native limitations without promising abort cancels server work.
7. Fix/rerun affected failures and record sanitized actual results; missing current lane NOT RUN blocks its acceptance, unexecuted native extensions are unqualified rather than inferred.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S03-T010-AC-001 | Current required native Windows/Playwright lanes and viewports exercise full changed page/entries | Actual content/menu/FAQ/anchors/prices/workflow/captions/images and entry states usable, context visible and no clipped essential information | AS-017-C01/C07/C10/C11/C12; D34 §13 | P11-S03-T010-VERIFY-001 |
| P11-S03-T010-AC-002 | Keyboard and actual NVDA+Edge navigate menu/FAQ/comparison/illustration/gallery/errors | Meaningful landmarks/labels/order/focus/expanded state/close-restoration/status/alt/captions work, no hidden essential text or misleading control | AS-017-C09/C11 | P11-S03-T010-VERIFY-002 |
| P11-S03-T010-AC-003 | 200% text/zoom, 320 CSS-pixel reflow, spacing/forced colors/motion/contrast/long names | Evaluated WCAG2.2 AA scope and readable images/text with no color-only meaning or covered essential entries; real zoom not CSS-transform substitute | AS-017-C10/C11; D08/D26 | P11-S03-T010-VERIFY-003 |
| P11-S03-T010-AC-004 | Unavailable required current lane, native extension or native history warning claim | Required current result remains NOT RUN with precise gap; WebKit/touch emulation not actual Safari/device/AT proof, native navigation limits explicit | D34 §13; AS-017-C07/C09/C10 | P11-S03-T010-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S03-T010-VERIFY-001 — planned assertion | P11-S03-T010-AC-001; AS-017-C01/C07/C10/C11/C12; D34 §13 | Actual supported browser/engine/layout and pixel interaction observations. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Actual content/menu/FAQ/anchors/prices/workflow/captions/images and entry states usable, context visible and no clipped essential information | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T010-VERIFY-002 — planned assertion | P11-S03-T010-AC-002; AS-017-C09/C11 | Real keyboard/AT recorded versions; automation alone insufficient. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Meaningful landmarks/labels/order/focus/expanded state/close-restoration/status/alt/captions work, no hidden essential text or misleading control | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T010-VERIFY-003 — planned assertion | P11-S03-T010-AC-003; AS-017-C10/C11; D08/D26 | Actual browser/OS settings and visual/contrast assertions. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Evaluated WCAG2.2 AA scope and readable images/text with no color-only meaning or covered essential entries; real zoom not CSS-transform substitute | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T010-VERIFY-004 — planned assertion | P11-S03-T010-AC-004; D34 §13; AS-017-C07/C09/C10 | Actual matrix/evidence scope readback, no generic P12 waiver. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Required current result remains NOT RUN with precise gap; WebKit/touch emulation not actual Safari/device/AT proof, native navigation limits explicit | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one active task and record state/sole checkbox only when full outcome passes | P11-S03-T010; actual AC/VERIFY/owner/revision/change context | Planned during authorized execution, no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S03/phase contribution and consolidated status | Actual task/P11-V/exit and consumer evidence binding | NONE RECORDED; other sprints/whole phase not assumed done |
| ../../37_Requirements_Traceability_Matrix.md | Bind every affected existing requirement/child to real task/assertion/procedure/artifact | NFR-006/007/008; AS-017-C01/C07/C09/C10/C11/C12; V34-17/V34-18/V34-24 | Cross-file associations UNBOUND until actually recorded |
| Existing ../Evidence/ guide; ../HANDOFF.md | Actual revision/date/target/procedure/expected-observed/result/provenance/limits/next action | Existing sanitized artifact references only; no keys/digests/credentials/private dump | NONE RECORDED; no evidence/control created by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/decision/blocker is updated at owner | Exact task/AC/source impact, preserved earlier evidence/history | Conditional during implementation, no sibling side effect now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No source/UI/image/runtime/seed/publication/test operation by authoring | P11-S03-T010-AC-001–P11-S03-T010-AC-004 | Expected assertions planned; actual outcome unobserved | NOT RUN | Unassigned; verify actual producer/target/context before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | NOT STARTED; unassigned; implementation/verification not earned | P11-S03-T010; prerequisites and AC/VERIFY above | Full declared current outcome remains open | Claim only authorized dependency-ready scope and inspect actual source/evidence |
| Receiving owner/current integration | P12-S02 owns wider whole-app qualification; any additional native client/AT support needs actual corresponding extension evidence. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later native/host/global/recovery scope not qualified | Record exact earned boundary/evidence and next ready task or missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S03-T011

**Measure built page and image loading within existing budgets**

- [ ] P11-S03-T011 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Measure actual built static page/image behavior and choose faithful image loading/layout treatment against existing owning budgets. Keep concrete dimensions/bytes/runtime/limiter/cache observations honest. Do not invent an asset/LCP/SLA target, disable security or claim actual provider/edge capacity from local measurement.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Measure actual built static page/image behavior and choose faithful image loading/layout treatment against existing owning budgets. Keep concrete dimensions/bytes/runtime/limiter/cache observations honest. Do not invent an asset/LCP/SLA target, disable security or claim actual provider/edge capacity from local measurement. | NFR-009/010/012/017; AS-018-C01/C04/C05; V34-22/V34-24 |
| Remaining consumer/target boundary | P13 earns actual target routing/TLS/cache/compression/proxy/native/deployed workload results; current local image/page evidence is only its scoped input. | Parent phase/master/schedule; D24/D25/D32/D34–37 |
| Current file-only authorization | This task is authored, not assigned/executed. No source/assets/tests/seed/config/database/evidence/control action now | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-009/010/012/017; AS-018-C01/C04/C05; V34-22/V34-24 | D25 §10; D28; D34 §§14–16; D35 public/static/API delivery; P11-V26 | Independent owned observable triggers/results below | P11-S03-T011-AC-001–P11-S03-T011-AC-004 | Named remaining consumer/host/native/recovery owner stays open |
| AS-018-C07; applicable AS-017 children | D34/D37; protocol; exact branch in each AC | Actual assertion/procedure/layer/context/evidence and honest phase contribution | P11-S03-T011-AC-001–P11-S03-T011-AC-004 | P13 earns actual target routing/TLS/cache/compression/proxy/native/deployed workload results; current local image/page evidence is only its scoped input. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P11-S02 normal safe sample/read/lifetime capability; P11-S02-T009/T015/T016/T017/T018 | entry | Central S03←S02; inspect real current producer interfaces/evidence, exact same-sample safety and rendering before consuming it | Sprint records exist; no S02 runtime capability earned by this authoring | S01 full billing UI is not an extra hard predecessor; shared approved catalog facts remain required | Verify actual producer proof. Independent authorized static content/layout work needs no future image PASS, but capture/publication waits for SG-06 |
| P11-S03-T007 | entry | Capture and review the three real sample WebP assets | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T008 | entry | Integrate accessible hero and gallery screenshots | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T009 | entry | Verify public privacy, built graphs and no-effect behavior | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T010 | entry | Qualify current landing browsers, keyboard and assistive access | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| Actual SG-06 sample/source/privacy/rendering and safe owned browser/AT/capture/test target | before affected capture/public response/qualification action | Current source/target/context, compatible dataset/revision/projections and tooling; no private screenshot or reset to meet expected values | NOT RUN; no target/capture/check performed here | No future successful capture/qualification needed to begin its own safe procedure | Establish action readiness, then earn result; no external target authority created by this file |
| P11-S03-T011 AC/VERIFY and actual records | exit | All required implementation/consumer/current independent layers and records agree | NOT RUN; NONE RECORDED | No required FAIL/NOT RUN or invented evidence hidden | Execute/fix/record only in authorized scope |
| P13 earns actual target routing/TLS/cache/compression/proxy/native/deployed workload results; current local image/page evidence is only its scoped input. | downstream | Exact earned current capability/artifact/provenance and remaining owner | Receiving evidence association UNBOUND until actually recorded | No whole phase/global/host/native/recovery PASS inferred | Record actual receiving task/interface and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/landing/ image/layout components; actual final public WebPs | T007/T008 real encoded assets required | Measured responsive dimensions/space/loading strategy and legibility-preserving optimization | Real built hero/gallery |
| tests/e2e/landing.performance.spec.ts or existing approved workload harness (proposed/reuse) | Inspect actual scripts/tools first | Recorded cold/warm requests/asset dimensions/bytes/layout/resource/error behavior under owning profiles | Current named local build/runtime |
| Actual build output/evidence and existing deployment consumers | Existing POC stack, no extra service dependency | Safe public-static versus API no-store/routing and honest deployed handoff | P13 actual host/CDN/proxy target |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual build scripts/output/static paths and relevant D28/D34/D35 budgets/profile/test procedures; select only needed existing tools.
2. Measure each final WebP natural/rendered dimensions/encoded bytes/readability and real hero/below-fold loading/layout shift/resource behavior at current supported layouts.
3. Reserve layout space/use responsive sizing and choose hero/below-fold loading based on actual observations; improve through faithful encode/resize/crop or source recapture while preserving facts/legibility.
4. Measure relevant local cold/warm page/entry/resource cases and applicable scoped read workloads using existing profiles/pacing/admission limits, not disabled security or invented global metrics.
5. Test image/route/cache/media failure boundaries, built-path resolution and no private API/static HTML fallback; actual API data/errors no-store remains S02 service contract.
6. Run affected real strict build/type/lint/test checks proportionately, record expected versus measured results/context/limits, and pass exact remaining host/proxy/cache/deployed metrics to P13.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S03-T011-AC-001 | Final actual WebP/page dimensions/bytes/load/layout measured | Real numbers recorded against existing specified budgets, image facts/readability/layout space preserved; no assumed universal file/LCP limit or unlimited free-tier/SLA promise | AS-018-C04; D25 §10; V34-22 | P11-S03-T011-VERIFY-001 |
| P11-S03-T011-AC-002 | Hero and below-fold loading/responsive strategy exercised cold/warm/narrow/desktop | Useful hero/content and faithful gallery without avoidable unreserved image shift/clipped captions, actual byte/dimension/path checks; no screenshot-only performance claim | AS-017-C11; D28/D34 | P11-S03-T011-VERIFY-002 |
| P11-S03-T011-AC-003 | Asset/media/path/API failure and public-static/API cache boundary inspected | Correct real local asset loads/failure feedback; API errors/no-store not success HTML/private static data; local settings not claimed actual host cache/proxy result | AS-018-C02/C05; D35 | P11-S03-T011-VERIFY-003 |
| P11-S03-T011-AC-004 | Affected build/type/lint/test/profile evidence and actual resource limits reviewed | Relevant real checks pass at current revision, unresolved measured branch open, no unnecessary suite loops/paid service/new dependency or hidden security bypass | AS-018-C01/C04; D33/D34 | P11-S03-T011-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S03-T011-VERIFY-001 — planned assertion | P11-S03-T011-AC-001; AS-018-C04; D25 §10; V34-22 | Actual built page/network/resource/pixel evidence on named local environment. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Real numbers recorded against existing specified budgets, image facts/readability/layout space preserved; no assumed universal file/LCP limit or unlimited free-tier/SLA promise | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T011-VERIFY-002 — planned assertion | P11-S03-T011-AC-002; AS-017-C11; D28/D34 | Actual browser/build timings/network/layout observations. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Useful hero/content and faithful gallery without avoidable unreserved image shift/clipped captions, actual byte/dimension/path checks; no screenshot-only performance claim | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T011-VERIFY-003 — planned assertion | P11-S03-T011-AC-003; AS-018-C02/C05; D35 | Actual local server/browser/build boundary; actual target P13. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Correct real local asset loads/failure feedback; API errors/no-store not success HTML/private static data; local settings not claimed actual host cache/proxy result | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T011-VERIFY-004 — planned assertion | P11-S03-T011-AC-004; AS-018-C01/C04; D33/D34 | Actual inspected scripts/independent assertions and precise scope/limitation. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Relevant real checks pass at current revision, unresolved measured branch open, no unnecessary suite loops/paid service/new dependency or hidden security bypass | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one active task and record state/sole checkbox only when full outcome passes | P11-S03-T011; actual AC/VERIFY/owner/revision/change context | Planned during authorized execution, no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S03/phase contribution and consolidated status | Actual task/P11-V/exit and consumer evidence binding | NONE RECORDED; other sprints/whole phase not assumed done |
| ../../37_Requirements_Traceability_Matrix.md | Bind every affected existing requirement/child to real task/assertion/procedure/artifact | NFR-009/010/012/017; AS-018-C01/C04/C05; V34-22/V34-24 | Cross-file associations UNBOUND until actually recorded |
| Existing ../Evidence/ guide; ../HANDOFF.md | Actual revision/date/target/procedure/expected-observed/result/provenance/limits/next action | Existing sanitized artifact references only; no keys/digests/credentials/private dump | NONE RECORDED; no evidence/control created by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/decision/blocker is updated at owner | Exact task/AC/source impact, preserved earlier evidence/history | Conditional during implementation, no sibling side effect now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No source/UI/image/runtime/seed/publication/test operation by authoring | P11-S03-T011-AC-001–P11-S03-T011-AC-004 | Expected assertions planned; actual outcome unobserved | NOT RUN | Unassigned; verify actual producer/target/context before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | NOT STARTED; unassigned; implementation/verification not earned | P11-S03-T011; prerequisites and AC/VERIFY above | Full declared current outcome remains open | Claim only authorized dependency-ready scope and inspect actual source/evidence |
| Receiving owner/current integration | P13 earns actual target routing/TLS/cache/compression/proxy/native/deployed workload results; current local image/page evidence is only its scoped input. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later native/host/global/recovery scope not qualified | Record exact earned boundary/evidence and next ready task or missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S03-T012

**Reconcile the public portfolio journey and phase handoff**

- [ ] P11-S03-T012 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Run the final real landing→sample→private-login journey and reconcile content/catalog/illustration/captures/current safety/UI/resource/evidence records. Earn S03 current scope and state precisely whether all P11 exits are earned; S01 completion is not silently assumed and P12 entry still requires S01 plus S03.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Run the final real landing→sample→private-login journey and reconcile content/catalog/illustration/captures/current safety/UI/resource/evidence records. Earn S03 current scope and state precisely whether all P11 exits are earned; S01 completion is not silently assumed and P12 entry still requires S01 plus S03. | FR-PUB-001–003; AS-017-C01/C11/C12; AS-018-C07; NFR-018 |
| Remaining consumer/target boundary | S03/P11 planning is not release readiness. P12 full integrated qualification and P13 actual target/operator/recovery/release gates remain required. | Parent phase/master/schedule; D24/D25/D32/D34–37 |
| Current file-only authorization | This task is authored, not assigned/executed. No source/assets/tests/seed/config/database/evidence/control action now | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUB-001–003; AS-017-C01/C11/C12; AS-018-C07; NFR-018 | D25 §12; D34/D37; parent P11-V22–P11-V29; protocol; central P12-S01 hard pair | Independent owned observable triggers/results below | P11-S03-T012-AC-001–P11-S03-T012-AC-005 | Named remaining consumer/host/native/recovery owner stays open |
| AS-018-C07; applicable AS-017 children | D34/D37; protocol; exact branch in each AC | Actual assertion/procedure/layer/context/evidence and honest phase contribution | P11-S03-T012-AC-001–P11-S03-T012-AC-005 | S03/P11 planning is not release readiness. P12 full integrated qualification and P13 actual target/operator/recovery/release gates remain required. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P11-S02 normal safe sample/read/lifetime capability; P11-S02-T009/T015/T016/T017/T018 | entry | Central S03←S02; inspect real current producer interfaces/evidence, exact same-sample safety and rendering before consuming it | Sprint records exist; no S02 runtime capability earned by this authoring | S01 full billing UI is not an extra hard predecessor; shared approved catalog facts remain required | Verify actual producer proof. Independent authorized static content/layout work needs no future image PASS, but capture/publication waits for SG-06 |
| P11-S03-T003 | entry | Implement the labeled receive-to-ship illustration | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T004 | entry | Integrate truthful static Starter and Pro pricing | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T005 | entry | Deliver the required FAQ and real public destinations | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T006 | entry | Qualify fixed entry points and a private-data-independent landing | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T007 | entry | Capture and review the three real sample WebP assets | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T008 | entry | Integrate accessible hero and gallery screenshots | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T009 | entry | Verify public privacy, built graphs and no-effect behavior | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T010 | entry | Qualify current landing browsers, keyboard and assistive access | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T011 | entry | Measure built page and image loading within existing budgets | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| Actual SG-06 sample/source/privacy/rendering and safe owned browser/AT/capture/test target | before affected capture/public response/qualification action | Current source/target/context, compatible dataset/revision/projections and tooling; no private screenshot or reset to meet expected values | NOT RUN; no target/capture/check performed here | No future successful capture/qualification needed to begin its own safe procedure | Establish action readiness, then earn result; no external target authority created by this file |
| P11-S03-T012 AC/VERIFY and actual records | exit | All required implementation/consumer/current independent layers and records agree | NOT RUN; NONE RECORDED | No required FAIL/NOT RUN or invented evidence hidden | Execute/fix/record only in authorized scope |
| S03/P11 planning is not release readiness. P12 full integrated qualification and P13 actual target/operator/recovery/release gates remain required. | downstream | Exact earned current capability/artifact/provenance and remaining owner | Receiving evidence association UNBOUND until actually recorded | No whole phase/global/host/native/recovery PASS inferred | Record actual receiving task/interface and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| tests/e2e/landing.portfolio.spec.ts and existing actual landing/demo suites (planned/reuse) | Producer tasks and real S02 capability required | End-to-end public content/three actual assets/fixed entries/sample browse/private current-access/no-effect integration | Current S03 portfolio outcome |
| This sprint; 00_Phase_Plan.md; ../PROGRESS.md; ../../37_Requirements_Traceability_Matrix.md | Existing owners; only this sprint authored now | Bind every real task/AS/AC/procedure/asset/evidence/result and derived phase state | Current task/sprint/phase contribution |
| ../HANDOFF.md; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md; existing Evidence/ guide | Existing controls, no sibling updated by this request | Actual revision/branch/target/capture provenance/results/limits and exact receiving action | P12/P13 actual integration/target qualification |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Re-inspect actual current source/branch/producer/asset/contract/evidence context; reuse only valid unchanged scope and preserve unrelated work.
2. Run real / content/pricing/FAQ/illustration/three WebPs and every fixed entry signed out/with private cookie; browse real sample both warehouses/source history/four reports and return through /login/current access.
3. Verify direct affected no-write/export/private-data boundaries independently, current context/unknown lifetimes, all image/provenance/privacy/legibility and required current browser/AT/resource outcomes; fix/rerun affected failures.
4. Reconcile each local task AC/VERIFY and existing requirement child to actual procedure/result/revision/target/artifact, including every required negative/failure branch; placeholder/elapsed estimate cannot close acceptance.
5. During authorized execution synchronize actual task/sprint/phase/progress/D37 and affected existing handoff/spec/decision/blocker records; keep one canonical checkbox/task and preserved evidence history.
6. Evaluate actual S01/S02/S03 outcomes against parent phase exits. S03 current scope may pass only with its own complete required evidence; whole P11 stays open if any other required sprint/exit is open.
7. Hand P12-S01 exact earned S01+S03 readiness, capture/source/service contracts and remaining P12/P13 actual native/host/edge/custody/restore/session/accepted-tail/release qualification. Mark no global requirement/release complete from public page/captures.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S03-T012-AC-001 | Real complete landing/public sample/private-login portfolio journey executed | Accurate required content/catalog/FAQ/static arithmetic, three real same-sample WebPs and fixed entries work with safe normal linked demo and current private-access handling | FR-PUB-001–003; AS-017-C01/C11/C12 | P11-S03-T012-VERIFY-001 |
| P11-S03-T012-AC-002 | All current source/capture/privacy/no-effect/UI/AT/resource/negative branches reconciled | Required actual assertions pass at named scope, no missing layer/family-only/placeholder/mock screenshot/schedule substitute or old unknown outcome erased | AS-018-C07; D34/D37 | P11-S03-T012-VERIFY-002 |
| P11-S03-T012-AC-003 | Canonical task/sprint/phase/progress/traceability/handoff records inspected | Implemented contracts/consumers/results/evidence agree, one task checkbox and actual next action/context; no unrelated record/source reset or invented run/link | AS-018-C07; protocol | P11-S03-T012-VERIFY-003 |
| P11-S03-T012-AC-004 | Whole P11 versus S03 exit reviewed with actual S01/S02 states | Current S03 acceptance distinct from phase/global requirement/release; any unearned required P11 sprint/exit keeps phase open, precise ownership/evidence retained | P11 phase exits; master/schedule | P11-S03-T012-VERIFY-004 |
| P11-S03-T012-AC-005 | P12/P13 receiving target/capture/native/host/recovery scope inspected | P12-S01 central S01+S03 prerequisite retained, real artifacts/provenance scoped; later target/native/edge/backup/custody/restore/session/tail and conditional reset results NOT RUN until earned | AS-018-C02/C03/C04/C07; SG-07/SG-08; V32-12 restore branch | P11-S03-T012-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S03-T012-VERIFY-001 — planned assertion | P11-S03-T012-AC-001; FR-PUB-001–003; AS-017-C01/C11/C12 | Actual normal browser/API/verified sample/artifact and independent source facts. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Accurate required content/catalog/FAQ/static arithmetic, three real same-sample WebPs and fixed entries work with safe normal linked demo and current private-access handling | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T012-VERIFY-002 — planned assertion | P11-S03-T012-AC-002; AS-018-C07; D34/D37 | Independent full local AC/procedure/evidence review plus affected assertions. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Required actual assertions pass at named scope, no missing layer/family-only/placeholder/mock screenshot/schedule substitute or old unknown outcome erased | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T012-VERIFY-003 — planned assertion | P11-S03-T012-AC-003; AS-018-C07; protocol | Actual owning-record readback after authorized implementation. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Implemented contracts/consumers/results/evidence agree, one task checkbox and actual next action/context; no unrelated record/source reset or invented run/link | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T012-VERIFY-004 — planned assertion | P11-S03-T012-AC-004; P11 phase exits; master/schedule | Actual cross-sprint evidence/task/phase reconciliation. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | Current S03 acceptance distinct from phase/global requirement/release; any unearned required P11 sprint/exit keeps phase open, precise ownership/evidence retained | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |
| P11-S03-T012-VERIFY-005 — planned assertion | P11-S03-T012-AC-005; AS-018-C02/C03/C04/C07; SG-07/SG-08; V32-12 restore branch | Exact receiving task/target or UNBOUND planned locator; actual results independently earned. Inspect actual scripts/fixtures/tools; use owned synthetic sample/private contexts and safe actual target. | P12-S01 central S01+S03 prerequisite retained, real artifacts/provenance scoped; later target/native/edge/backup/custody/restore/session/tail and conditional reset results NOT RUN until earned | NOT RUN | NONE RECORDED; actual revision/environment/date/artifact/result not yet earned | Required layer and independent oracle apply; preserve FAIL/unknown context, valid unchanged evidence only at scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one active task and record state/sole checkbox only when full outcome passes | P11-S03-T012; actual AC/VERIFY/owner/revision/change context | Planned during authorized execution, no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S03/phase contribution and consolidated status | Actual task/P11-V/exit and consumer evidence binding | NONE RECORDED; other sprints/whole phase not assumed done |
| ../../37_Requirements_Traceability_Matrix.md | Bind every affected existing requirement/child to real task/assertion/procedure/artifact | FR-PUB-001–003; AS-017-C01/C11/C12; AS-018-C07; NFR-018 | Cross-file associations UNBOUND until actually recorded |
| Existing ../Evidence/ guide; ../HANDOFF.md | Actual revision/date/target/procedure/expected-observed/result/provenance/limits/next action | Existing sanitized artifact references only; no keys/digests/credentials/private dump | NONE RECORDED; no evidence/control created by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/decision/blocker is updated at owner | Exact task/AC/source impact, preserved earlier evidence/history | Conditional during implementation, no sibling side effect now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No source/UI/image/runtime/seed/publication/test operation by authoring | P11-S03-T012-AC-001–P11-S03-T012-AC-005 | Expected assertions planned; actual outcome unobserved | NOT RUN | Unassigned; verify actual producer/target/context before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | NOT STARTED; unassigned; implementation/verification not earned | P11-S03-T012; prerequisites and AC/VERIFY above | Full declared current outcome remains open | Claim only authorized dependency-ready scope and inspect actual source/evidence |
| Receiving owner/current integration | S03/P11 planning is not release readiness. P12 full integrated qualification and P13 actual target/operator/recovery/release gates remain required. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later native/host/global/recovery scope not qualified | Record exact earned boundary/evidence and next ready task or missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

## 7. Sprint integration and verification

Task-level checks stay with their task blocks. This register owns additional cross-task/integration assertions and points to task results without duplicating their independent completion controls.

Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), appropriate domain fixtures and the relevant [35 environment](../../35_Deployment_and_Environment_Standards.md)/[36 operations](../../36_Monitoring_Backup_and_Recovery.md) procedures. Test boundaries match the actual change; no application run is invented for documentation-only work.

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| P11-S03-VERIFY-001 — planned integration: Accurate complete static page | T001/T002/T004/T005; FR-PUB-001; AS-017-C11; P11-V22 | Actual built / and independent required section/topic/scope/catalog corpus, signed out/private cookie | Header/hero/benefits/workflow/screens/plans/eight FAQ/closing present, exact anchors/real destinations/POC meaning, no private personalization/false feature/payment/testimonial/adoption claim | NOT RUN | NONE RECORDED; actual independent expected-observed/revision/environment/date/artifact/limits required; no procedure executed by authoring. |
| P11-S03-VERIFY-002 — planned integration: Independent one-SKU arithmetic | T003; FR-PUB-001; AS-017-C11; P11-V22 | Literal seven-stage H/R/A/open oracle independent from component and live sample | Issue 100/receive 60/reserve-pick 30/ship 30/close 40/count 29, final 29 / 0 / 29 / open 0, only +60/−30/−1 physical; static label/no command/query, distinct from D32 source sample | NOT RUN | NONE RECORDED; actual independent expected-observed/revision/environment/date/artifact/limits required; no procedure executed by authoring. |
| P11-S03-VERIFY-003 — planned integration: Public plan and FAQ fidelity | T001/T004/T005; AS-012-C06; AS-017-C11 | Exact D24/D30 finite catalog plus independent eight FAQ meanings and real keyboard disclosure | USD 0 / 29/month/one seat/cap 1 / 3, both-plan core/four reports/private Pro transfer+CSV, simulated no-charge; no sample write/CSV/reset/signup, exact downgrade/history and private configured owner access | NOT RUN | NONE RECORDED; actual independent expected-observed/revision/environment/date/artifact/limits required; no procedure executed by authoring. |
| P11-S03-VERIFY-004 — planned integration: Fixed entries and no private landing requests | T006; FR-PUB-002; AS-017-C01/C07/C11/C12; P11-V23 | Actual browser/server with/without private cookie, raw HTML/metadata/network, unavailable sample/deep/back/reload and distinct private sentinels | All Explore Demo→/demo, Sign in→/login; / never needs private /me/billing/dashboard/contacts/usage/CSRF bootstrap; actual sample/notice/no fallback, login owns explicit security bootstrap | NOT RUN | NONE RECORDED; actual independent expected-observed/revision/environment/date/artifact/limits required; no procedure executed by authoring. |
| P11-S03-VERIFY-005 — planned integration: Current context/lifetime and no-effect | T006/T009/T012; AS-010-C01–C06; P11-V23/V27 | Real normal private pending accepted/unknown intent, current sample/query/server session/tab callbacks plus separate quiescent no-effect snapshots | No retired DTO/token/toast/nav/marker leak or automatic replay; demo preserves server session, return current owner/CSRF; landing/demo/capture/denials no new business/control/auth changes, earlier admitted intent accounted separately | NOT RUN | NONE RECORDED; actual independent expected-observed/revision/environment/date/artifact/limits required; no procedure executed by authoring. |
| P11-S03-VERIFY-006 — planned integration: Three genuine compatible captured sources | T007; FR-PUB-003; AS-017-C11; V32-12 capture/V34-24; SG-06; P11-V24 | Actual full S02 verified same-sample/current routes/generatedIDs/revision/dataset/scopes/date/viewport and independent source facts | Exact dashboard.webp/inventory.webp/sales-order.webp are real normal app captures after SG-06; fresh baseline 6 / 2 / 2, SRT P01 9/20 or P03 R10, SO03 pick or SO01 shipment; no private/mock/AI/painted/composite/placeholder | NOT RUN | NONE RECORDED; actual independent expected-observed/revision/environment/date/artifact/limits required; no procedure executed by authoring. |
| P11-S03-VERIFY-007 — planned integration: Actual final pixels/metadata/provenance and assembly | T007/T008/T009; FR-PUB-003; AS-017-C09/C10/C11; P11-V24 | Original-to-final image inspection, actual WebP loads/dimensions/alt/captions and sanitized evidence/current source correspondence | Faithful crop/resize/encode, private-free pixels/metadata, useful text/captions/reserved responsive space/readability; exact real provenance, affected material drift reviewed/recaptured | NOT RUN | NONE RECORDED; actual independent expected-observed/revision/environment/date/artifact/limits required; no procedure executed by authoring. |
| P11-S03-VERIFY-008 — planned integration: Built public privacy and direct boundary regressions | T009; AS-010-C01–C06; AS-018-C01/C05; P11-V26/V27 | Actual production graph/raw page/JSON/DOM/accessible names/asset/log/storage/network sentinels and valid unchanged independent S02 API checks | No seed registry/keys/digests/operator/Node/test/private secret/DTO dump; no private/bootstrap request on /, correct affected direct write/CSV/foreign denial and no-store/media, screenshots not isolation proof | NOT RUN | NONE RECORDED; actual independent expected-observed/revision/environment/date/artifact/limits required; no procedure executed by authoring. |
| P11-S03-VERIFY-009 — planned integration: Required current browser/keyboard/AT/styles | T010; AS-017-C01/C07/C09/C10/C11/C12; V34-18/V34-24; P11-V25 | Actual stable Windows Chrome/Edge/Firefox plus Playwright engines, changed widths 390 / 1440/D34 representative and touch emulation, keyboard/NVDA+Edge/user settings | Menu/FAQ/anchors/price/workflow/gallery/focus/status/reflow/contrast/zoom/motion/readability/entry states pass; missing required current lane NOT RUN, native extension claims separate | NOT RUN | NONE RECORDED; actual independent expected-observed/revision/environment/date/artifact/limits required; no procedure executed by authoring. |
| P11-S03-VERIFY-010 — planned integration: Actual built image/page resources | T011; AS-018-C01/C02/C04/C05; V34-22; P11-V26 | Real image dimensions/bytes/loading/layout/cold-warm/network/build/profile/limiter on named owned local runtime, existing owning budgets | Measured faithful readable asset/layout/loading choices and correct local media/path/static/API boundary, no invented file/LCP/SLA/provider guarantee/security bypass; actual host scope later | NOT RUN | NONE RECORDED; actual independent expected-observed/revision/environment/date/artifact/limits required; no procedure executed by authoring. |
| P11-S03-VERIFY-011 — planned integration: Real task/phase/receiving reconciliation | T012; AS-018-C07; P11-V29 | Actual 12 task / 53 AC / 53 VERIFY/artifact/procedure/result/revision/environment/phase/D37/progress/handoff and S01/S02 state readback | All S03 current required branches earned with records agreeing; actual P11 remains open if any required sprint/exit open, central P12 S01+S03 retained and exact later target/native/restore/release qualifications owned | NOT RUN | NONE RECORDED; actual independent expected-observed/revision/environment/date/artifact/limits required; no procedure executed by authoring. |

All unrun checks remain NOT RUN and evidence NONE RECORDED. Planned commands/test paths are labeled planned. Inspect actual manifests/scripts/fixtures before execution; a command exit or screenshot alone is not the required assertion.

Mocks cannot establish real replica-set atomicity/races, native browser/AT/host behavior, complete edge CSV bytes or recoverable backups. Retain actual context/limitations and preserve FAIL history when fixing/rerunning.

## 8. Sprint exit acceptance

These are sprint gates, not duplicate atomic task checkboxes. Refine the concrete outcome and add any independent integration exit required by the master/phase.

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P11-S03-EXIT-001 | The actual public landing accurately presents the POC/workflow/prices/eight FAQ, fixed entries and three real verified-sample WebPs with safe provenance/readable accessible assembly, independent private-free/no-effect behavior and required current browser/AT/resource/evidence records; separate S01/phase/global/host/recovery acceptance remains explicit. | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P11-S03-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P11-S03-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P11-S03-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P11-S03-EXIT-005 | Header/hero/benefits/workflow/screens/plans/eight FAQ/closing present, exact anchors/real destinations/POC meaning, no private personalization/false feature/payment/testimonial/adoption claim | T001/T002/T004/T005; FR-PUB-001; AS-017-C11; P11-V22; P11-S03-VERIFY-001 | NONE RECORDED | NOT RUN | Earn accurate complete static page at its required current layer; retain actual later/global/native/host/recovery limits. |
| P11-S03-EXIT-006 | Issue 100/receive 60/reserve-pick 30/ship 30/close 40/count 29, final 29 / 0 / 29 / open 0, only +60/−30/−1 physical; static label/no command/query, distinct from D32 source sample | T003; FR-PUB-001; AS-017-C11; P11-V22; P11-S03-VERIFY-002 | NONE RECORDED | NOT RUN | Earn independent one-sku arithmetic at its required current layer; retain actual later/global/native/host/recovery limits. |
| P11-S03-EXIT-007 | USD 0 / 29/month/one seat/cap 1 / 3, both-plan core/four reports/private Pro transfer+CSV, simulated no-charge; no sample write/CSV/reset/signup, exact downgrade/history and private configured owner access | T001/T004/T005; AS-012-C06; AS-017-C11; P11-S03-VERIFY-003 | NONE RECORDED | NOT RUN | Earn public plan and faq fidelity at its required current layer; retain actual later/global/native/host/recovery limits. |
| P11-S03-EXIT-008 | All Explore Demo→/demo, Sign in→/login; / never needs private /me/billing/dashboard/contacts/usage/CSRF bootstrap; actual sample/notice/no fallback, login owns explicit security bootstrap | T006; FR-PUB-002; AS-017-C01/C07/C11/C12; P11-V23; P11-S03-VERIFY-004 | NONE RECORDED | NOT RUN | Earn fixed entries and no private landing requests at its required current layer; retain actual later/global/native/host/recovery limits. |
| P11-S03-EXIT-009 | No retired DTO/token/toast/nav/marker leak or automatic replay; demo preserves server session, return current owner/CSRF; landing/demo/capture/denials no new business/control/auth changes, earlier admitted intent accounted separately | T006/T009/T012; AS-010-C01–C06; P11-V23/V27; P11-S03-VERIFY-005 | NONE RECORDED | NOT RUN | Earn current context/lifetime and no-effect at its required current layer; retain actual later/global/native/host/recovery limits. |
| P11-S03-EXIT-010 | Exact dashboard.webp/inventory.webp/sales-order.webp are real normal app captures after SG-06; fresh baseline 6 / 2 / 2, SRT P01 9/20 or P03 R10, SO03 pick or SO01 shipment; no private/mock/AI/painted/composite/placeholder | T007; FR-PUB-003; AS-017-C11; V32-12 capture/V34-24; SG-06; P11-V24; P11-S03-VERIFY-006 | NONE RECORDED | NOT RUN | Earn three genuine compatible captured sources at its required current layer; retain actual later/global/native/host/recovery limits. |
| P11-S03-EXIT-011 | Faithful crop/resize/encode, private-free pixels/metadata, useful text/captions/reserved responsive space/readability; exact real provenance, affected material drift reviewed/recaptured | T007/T008/T009; FR-PUB-003; AS-017-C09/C10/C11; P11-V24; P11-S03-VERIFY-007 | NONE RECORDED | NOT RUN | Earn actual final pixels/metadata/provenance and assembly at its required current layer; retain actual later/global/native/host/recovery limits. |
| P11-S03-EXIT-012 | No seed registry/keys/digests/operator/Node/test/private secret/DTO dump; no private/bootstrap request on /, correct affected direct write/CSV/foreign denial and no-store/media, screenshots not isolation proof | T009; AS-010-C01–C06; AS-018-C01/C05; P11-V26/V27; P11-S03-VERIFY-008 | NONE RECORDED | NOT RUN | Earn built public privacy and direct boundary regressions at its required current layer; retain actual later/global/native/host/recovery limits. |
| P11-S03-EXIT-013 | Menu/FAQ/anchors/price/workflow/gallery/focus/status/reflow/contrast/zoom/motion/readability/entry states pass; missing required current lane NOT RUN, native extension claims separate | T010; AS-017-C01/C07/C09/C10/C11/C12; V34-18/V34-24; P11-V25; P11-S03-VERIFY-009 | NONE RECORDED | NOT RUN | Earn required current browser/keyboard/at/styles at its required current layer; retain actual later/global/native/host/recovery limits. |
| P11-S03-EXIT-014 | Measured faithful readable asset/layout/loading choices and correct local media/path/static/API boundary, no invented file/LCP/SLA/provider guarantee/security bypass; actual host scope later | T011; AS-018-C01/C02/C04/C05; V34-22; P11-V26; P11-S03-VERIFY-010 | NONE RECORDED | NOT RUN | Earn actual built image/page resources at its required current layer; retain actual later/global/native/host/recovery limits. |
| P11-S03-EXIT-015 | All S03 current required branches earned with records agreeing; actual P11 remains open if any required sprint/exit open, central P12 S01+S03 retained and exact later target/native/restore/release qualifications owned | T012; AS-018-C07; P11-V29; P11-S03-VERIFY-011 | NONE RECORDED | NOT RUN | Earn real task/phase/receiving reconciliation at its required current layer; retain actual later/global/native/host/recovery limits. |

A sprint is DONE only when its required exits pass; tasks, sprint, phase, requirement and release are different scopes. A component handoff does not globally verify later host/recovery/consumer assertions. Required FAIL/NOT RUN or unsafe unresolved effects stay open.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / task or exit link | Actual artifact/evidence |
| --- | --- | --- | --- |
| This canonical 12 task/53 AC/53 procedure plan | Authored planning only; all tasks unassigned/NOT STARTED | Exact template/stable unique IDs/sole checkbox/acyclic dependencies/contract and parent scope agreement | This Markdown; content/path/consistency review only |
| pages/public/LandingPage.tsx and features/landing/ approved content/components | Planned T001–T006; current root foundation scaffold/landing feature absent | Accurate full public content/anchors/illustration/pricing/eight FAQ/entries with no private bootstrap | NONE RECORDED; no source/components written now |
| frontend/public/images/screenshots/dashboard.webp; inventory.webp; sales-order.webp | Planned T007; exact destination directory absent initially | Actual compatible same-sample captures after SG-06, final pixels/metadata/privacy/readability/provenance | NONE RECORDED; no image/mockup/capture asset generated |
| Actual hero/gallery assembly and image text/loading/layout | Planned T008/T010/T011 over real T007 outputs | Exact real assets/load/context/alt/captions/space/readability and measured existing budgets | NONE RECORDED; placeholders cannot close final screenshot gate |
| Current build/privacy/no-effect/browser/AT/resource/portfolio evidence | Planned T006–T012, valid unchanged producer evidence reused at scope | Independent actual normal page/entry/API/source/artifact/expected-observed/layer results | NONE RECORDED for S03; no tests/evidence generated |
| Actual phase/progress/traceability/handoff and receiving association | Planned T012/per-task execution records | Current task/consumer/contracts/evidence agree; actual other-sprint/phase/global state not assumed | Cross-file actual task/evidence bindings UNBOUND; no sibling updated by authoring |

| Receiving phase/sprint/task | Earned interface/data/behavior boundary | Producer evidence/contract | Remaining integration/host/recovery owner and state | Exact next action |
| --- | --- | --- | --- | --- |
| Actual S02 sample/demo consumer | Approved static entry paths/copy/capture source context; shared current provider/lifetime boundaries preserved | T006/T007/T009/T012 actual evidence NONE RECORDED; D25/D32 | S02 full source/seed/API/redaction/read/no-write/privacy scope independently required; actual producer not marked done here | Verify actual S02-T017/T018 result/current source before capture or integrated entry acceptance; no seed reset to fit page |
| Actual S01 plan/catalog consumer | Approved finite public catalog/FAQ benefit/usage-cap/downgrade/history meaning; no private read/plan action from / | T001/T004/T005/T012; D24/D30 | S01 private current plan/review/all blockers/history/races/CSV and UI remain separate, no extra hard S03 entry imposed | Resolve shared catalog discrepancy at owner; preserve public price USD versus business money and Pro sample restrictions |
| Planned P12-S01 integration candidate | Earned S03 real portfolio entry/three actual capture artifacts/provenance and exact current privacy/lifetime evidence | T012; central requires actual P11-S01 and P11-S03 | Whole-app workflow/concurrency/security/unknown recovery/requirements candidate NOT RUN; actual receiving task UNBOUND | Supply exact actual revision/target/interfaces/artifacts/limits after hard pair earned; no phase/global release claim from page |
| Planned P12-S02 full UI/workload | Actual changed-scope browser/keyboard/AT/visual/image/page local resource proof and exact remaining client scope | T010/T011; D34 | Full-app qualification/native extensions and global workloads NOT RUN; task UNBOUND | Reuse valid unchanged evidence at recorded scope; current missing required lanes stay open, native client support only with real evidence |
| Planned P13 actual public/static/API delivery | Real built public assets/paths/media and scoped local no-store/network/privacy/image/resource findings | T009/T011/T012; AS-018-C02; D35 | Actual HTTPS/origin/proxy/cache/compression/SPA-API routes/cookie/security/edge/deployed capacity/native/multi-member qualification NOT RUN | Establish SG-07 authorized target/config/tools before actual procedure then earn results; local headers/bytes/image load not hosted PASS |
| Planned P13 recovery/operator/release | Current sample/capture identity and actual source provenance; no business completion marker/reset or rollback claim | D32 V32-12 restore branch; D36; SG-08; T012 | Actual custody/qualified copies/restore/session/accepted tail/one-open-instance and conditional separately scoped reset/release results NOT RUN; bindings UNBOUND | Readiness before scoped procedure, actual results afterward; no future-success self-gate or operation authority from sprint file |
| Existing P11 phase/progress/D37/handoff owners | S03 current contribution only and precise actual S01/S02/S03 exit reconciliation | T012 plus per-task record rows | Other current required phase gaps stay open; later global/native/host/recovery/release distinct | Update existing owners during authorized execution; record exact next ready task or precise missing capability, no duplicate tracker |

Do not hide a missing prerequisite to safely consume the claimed handoff. Planned downstream locators are labeled, actual absent associations remain UNBOUND and unqualified branches remain NOT RUN. Preserve exact shared contracts and source/history identity.

## 10. Risks, decisions, blockers and records

| Issue/decision reference or precise risk | Affected task/gate/criterion | Required resolution / owning record | Actual state and next action |
| --- | --- | --- | --- |
| S02 availability versus authored planning | T006/T007/T012; S03 hard entry; SG-06 | Verify actual normal sample/source/projections/views/privacy/current target and S02-T017/T018 evidence; no checkbox/seed/model/capture-ready label substitute | NOT STARTED; real safe sample/capture capability not established by authoring |
| Current scaffold/public provider and concurrent P02 changes | T002/T006/T009 | Inspect active source ownership and provider effects, preserve private/login/demo and unknown lifetimes while removing landing private/bootstrap dependency | No source changed now; only / foundation/early demo unavailable observed |
| Catalog/public copy versus private usage/authority | T001/T004/T005 | Use approved pure/build-reviewed finite D24/D30 facts, no backend Node/private Billing/me query/new pricing endpoint, payment/signup/trial/extra seats or deferred claim | NOT RUN; public comparison has no authority to post/export/change plan |
| Static one-SKU example versus real source baseline | T003/T007 | D25 illustration +60−30−1→29 separate from D32 split receipt/four main contributions/30 movements/full multi-SKU facts | NOT RUN; no force sample totals/reset/repaint to teaching values or independent 26-row fixture |
| Capture readiness and actual provenance/private safety | T007/T008/T009; FR-PUB-003 | All three exact actual same-sample source routes/IDs/revision/context first, real final pixels/metadata/alt/captions privacy and legibility review; material drift recapture | NOT RUN; no AI/mock/private relabel/status repaint/composite/final placeholder |
| Image budgets/visual changes versus overclaiming | T008/T010/T011 | Measure actual dimensions/bytes/loading/layout/readability under owning budgets, no invented universal LCP/file limit/SLA, decorative unreadable crop or unrequested carousel | NOT RUN; real encoded image/actual current browser evidence required |
| No-effect versus explicit login/bootstrap or earlier private commit | T006/T009/T012 | Landing/demo/capture/denials do not write auth/business state; explicit /login bootstrap belongs D12, separately admitted unknown private intent may still commit | NOT RUN; navigation/abort/late failure never original rollback/no-effect proof |
| Required current AT/browser versus native extension | T010; D34 §13 | Actual initial Windows stable/engine/keyboard/NVDA/viewport/style scope required; unavailable required lane NOT RUN and not silently moved to P12 | Inspected P02 manual NVDA/current stable desktop Firefox remain open; placeholder/settings evidence not actual landing proof |
| Local build/privacy versus actual host/cache/recovery | T009/T011/T012; SG-07/SG-08 | Precise local graph/asset/privacy/resource evidence only; actual provider/proxy/TLS/cache/cookie/edge/native/custody/restore/session/tail/release independently earned | No deployment/paid service/reset/backup/restore/external publication authority from authoring |
| Scope/forecast/records and phase completion | T012; current sprint/phase exits | 2/3/3 relative assumption does not drop acceptance. Actual S01/S02/S03/phase/D37/progress/evidence must agree, no duplicated checkbox or whole release from public page | 12 new tasks unassigned/unstarted; no parallel agents or sibling/control/evidence creation |

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md) and [handoff](../HANDOFF.md) as their owners. This table links sprint impact; it is not another tracker.

During authorized implementation, update actual task/phase summaries, document 37, affected contracts and existing records under the protocol. Preserve unrelated changes and valid evidence. Reforecast central assumptions when justified instead of dropping acceptance to meet a window.

A request to author this sprint file alone writes only this file. It creates no phase/control/test/evidence/source/configuration file, performs no operational action and does not check a task. Application execution and any external/destructive action follow actual authorization.

The final [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) remains a separate evidence gate; authored task definitions and sprint completion do not establish release readiness.

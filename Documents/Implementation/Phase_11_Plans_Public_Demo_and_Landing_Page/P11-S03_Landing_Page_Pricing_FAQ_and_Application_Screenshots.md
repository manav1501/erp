# P11-S03 - Landing page, pricing, FAQ and application screenshots

> Implementation status: NOT STARTED
> Work mode: IMPLEMENTATION; qualification belongs to P14-S12
> Updated: 2026-12-09 (Asia/Calcutta)

## 1. Sprint objective, outcomes and scope

Deliver the implementation outcomes in the active task index below. Inspect real prerequisite code and owning specifications before use. P00 establishes the requirements/contracts baseline; it does not claim application behavior. P12 addresses known implementation gaps; P13 prepares deployment tooling and drafts. Actual deployment/publication is separately authorized.

P00–P13 DONE means implementation complete and buildable. Test authoring/execution, evidence, browser/AT qualification and formal reconciliation are owned by [P14](../Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md). Continue dependency-ready development without requesting a qualification-mode decision.

## 2. Authority and exact contract reading

Read [AGENTS](../../../AGENTS.md), [protocol](../AGENT_PROTOCOL.md), [phase](00_Phase_Plan.md), [master](../00_Master_Implementation_Plan.md) and each task's exact contracts. Product behavior, storage/wire rules, transaction safety, accessibility implementation and runtime recovery remain required.

## 5. Task index and intended execution order

| Task | Implementation outcome | Status / kind | P14 qualification owner |
| --- | --- | --- | --- |
| [P11-S03-T001](#p11-s03-t001) | Integrate approved public content and catalog facts | NOT STARTED | [P14-S12-T035](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t035) |
| [P11-S03-T002](#p11-s03-t002) | Build the public landing shell, hero and benefits | NOT STARTED | [P14-S12-T036](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t036) |
| [P11-S03-T003](#p11-s03-t003) | Implement the labeled receive-to-ship illustration | NOT STARTED | [P14-S12-T037](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t037) |
| [P11-S03-T004](#p11-s03-t004) | Integrate truthful static Starter and Pro pricing | NOT STARTED | [P14-S12-T038](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t038) |
| [P11-S03-T005](#p11-s03-t005) | Deliver the required FAQ and real public destinations | NOT STARTED | [P14-S12-T039](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t039) |
| [P11-S03-T006](#p11-s03-t006) | Qualify fixed entry points and a private-data-independent landing | MIGRATED | [P14-S12-T040](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t040) |
| [P11-S03-T007](#p11-s03-t007) | Capture and review the three real sample WebP assets | NOT STARTED | [P14-S12-T041](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t041) |
| [P11-S03-T008](#p11-s03-t008) | Integrate accessible hero and gallery screenshots | NOT STARTED | [P14-S12-T042](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t042) |
| [P11-S03-T009](#p11-s03-t009) | Verify public privacy, built graphs and no-effect behavior | MIGRATED | [P14-S12-T043](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t043) |
| [P11-S03-T010](#p11-s03-t010) | Qualify current landing browsers, keyboard and assistive access | MIGRATED | [P14-S12-T044](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t044) |
| [P11-S03-T011](#p11-s03-t011) | Measure built page and image loading within existing budgets | MIGRATED | [P14-S12-T045](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t045) |
| [P11-S03-T012](#p11-s03-t012) | Reconcile the public portfolio journey and phase handoff | MIGRATED | [P14-S12-T046](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t046) |

## 6. Atomic tasks

### P11-S03-T001

**Integrate approved public content and catalog facts**

- [ ] P11-S03-T001 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S12-T035](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t035) |

#### 1. Objective and scope

Supply one finite browser-safe content/catalog definition for the real landing components. Use approved shared pure metadata or build-reviewed facts consistent with the exact server catalog; private usage/owner/plan provenance is never a public pricing input. This bounded production module is consumed by T002–T005.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Supply one finite browser-safe content/catalog definition for the real landing components. Use approved shared pure metadata or build-reviewed facts consistent with the exact server catalog; private usage/owner/plan provenance is never a public pricing input. This bounded production module is consumed by T002–T005. | FR-PUB-001; FR-PLN-001 supporting; AS-017-C11; AS-012-C06 |
| Remaining consumer/target boundary | T002–T005 consume public facts; S01 retains full private plan behavior and API/UI acceptance. No new pricing endpoint is introduced. | Parent phase/master/schedule; D24/D25/D32/D34–37 |
| Current file-only authorization | This task is authored, not assigned/executed. No source/assets/tests/seed/config/database/evidence/control action now | User request; root documentation mode |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUB-001; FR-PLN-001 supporting; AS-017-C11; AS-012-C06 | D25 §§3–5; D24 §3; D11 release scope; D04 public modules/exports; D30 Billing.catalog | Independent owned observable triggers/results below | P11-S03-T001-AC-001–P11-S03-T001-AC-004 | Named remaining consumer/host/native/recovery owner stays open |
| AS-018-C07; applicable AS-017 children | D34/D37; protocol; exact branch in each AC | Actual assertion/procedure/layer/context/evidence and honest phase contribution | P11-S03-T001-AC-001–P11-S03-T001-AC-004 | T002–T005 consume public facts; S01 retains full private plan behavior and API/UI acceptance. No new pricing endpoint is introduced. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P11-S02 normal safe sample/read/lifetime capability; P11-S02-T009/T015/T016/T017/T018 | entry | Central S03←S02; inspect real current producer interfaces/evidence, exact same-sample safety and rendering before consuming it | Sprint records exist; no S02 runtime capability earned by this authoring | S01 full billing UI is not an extra hard predecessor; shared approved catalog facts remain required | Verify actual producer proof. Independent authorized static content/layout work needs no future image PASS, but capture/publication waits for SG-06 |
| Actual SG-06 sample/source/privacy/rendering and safe owned browser/AT/capture/test target | before affected capture/public response/qualification action | Current source/target/context, compatible dataset/revision/projections and tooling; no private screenshot or reset to meet expected values | NOT RUN; no target/capture/check performed here | No future successful capture/qualification needed to begin its own safe procedure | Establish action readiness, then earn result; no external target authority created by this file |
| T002–T005 consume public facts; S01 retains full private plan behavior and API/UI acceptance. No new pricing endpoint is introduced. | downstream | Exact earned current capability/artifact/provenance and remaining owner | Receiving evidence association UNBOUND until actually recorded | No whole phase/global/host/native/recovery PASS inferred | Record actual receiving task/interface and next ready action |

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

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S12-T035](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t035). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P11-S03-T002

**Build the public landing shell, hero and benefits**

- [ ] P11-S03-T002 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S12-T036](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t036) |

#### 1. Objective and scope

Replace the foundation home view with the actual static Stockroom landing structure using existing tokens and shared primitives. Deliver readable header/mobile navigation, hero, benefits, section structure and closing entries/footer. Actual verified hero/gallery assets are integrated in T008; a development placeholder never completes screenshot acceptance.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Replace the foundation home view with the actual static Stockroom landing structure using existing tokens and shared primitives. Deliver readable header/mobile navigation, hero, benefits, section structure and closing entries/footer. Actual verified hero/gallery assets are integrated in T008; a development placeholder never completes screenshot acceptance. | FR-PUB-001/002; AS-017-C01/C11; NFR-006/007 |
| Remaining consumer/target boundary | T003–T005 fill required content components; T006 owns exact entry/no-private-bootstrap integration and T008 final actual screenshots. | Parent phase/master/schedule; D24/D25/D32/D34–37 |
| Current file-only authorization | This task is authored, not assigned/executed. No source/assets/tests/seed/config/database/evidence/control action now | User request; root documentation mode |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUB-001/002; AS-017-C01/C11; NFR-006/007 | D25 §3/10; D08/D26/D27; D28 §7.1; D04 public routes | Independent owned observable triggers/results below | P11-S03-T002-AC-001–P11-S03-T002-AC-004 | Named remaining consumer/host/native/recovery owner stays open |
| AS-018-C07; applicable AS-017 children | D34/D37; protocol; exact branch in each AC | Actual assertion/procedure/layer/context/evidence and honest phase contribution | P11-S03-T002-AC-001–P11-S03-T002-AC-004 | T003–T005 fill required content components; T006 owns exact entry/no-private-bootstrap integration and T008 final actual screenshots. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P11-S02 normal safe sample/read/lifetime capability; P11-S02-T009/T015/T016/T017/T018 | entry | Central S03←S02; inspect real current producer interfaces/evidence, exact same-sample safety and rendering before consuming it | Sprint records exist; no S02 runtime capability earned by this authoring | S01 full billing UI is not an extra hard predecessor; shared approved catalog facts remain required | Verify actual producer proof. Independent authorized static content/layout work needs no future image PASS, but capture/publication waits for SG-06 |
| P11-S03-T001 | entry | Integrate approved public content and catalog facts | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| Actual SG-06 sample/source/privacy/rendering and safe owned browser/AT/capture/test target | before affected capture/public response/qualification action | Current source/target/context, compatible dataset/revision/projections and tooling; no private screenshot or reset to meet expected values | NOT RUN; no target/capture/check performed here | No future successful capture/qualification needed to begin its own safe procedure | Establish action readiness, then earn result; no external target authority created by this file |
| T003–T005 fill required content components; T006 owns exact entry/no-private-bootstrap integration and T008 final actual screenshots. | downstream | Exact earned current capability/artifact/provenance and remaining owner | Receiving evidence association UNBOUND until actually recorded | No whole phase/global/host/native/recovery PASS inferred | Record actual receiving task/interface and next ready action |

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

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S03-T002-AC-001 | Public / renders full static section skeleton and benefit copy | Required Stockroom purpose/hero/benefits/workflow/screens/plans/FAQ/closing structure with semantic landmarks/headings and accurate linked stock behavior | FR-PUB-001; AS-017-C11 | P11-S03-T002-VERIFY-001 |
| P11-S03-T002-AC-002 | Header/mobile menu/footer keyboard and narrow/desktop interaction | Both entry links and anchor navigation accessible; meaningful focus/order/expanded-close state, no duplicate main/header or covered essential content | AS-017-C01/C09; D27/D28 | P11-S03-T002-VERIFY-002 |
| P11-S03-T002-AC-003 | Shared public layout/login/demo routes after landing composition | Existing route/access ownership preserved; no private page masquerading as landing or copied operational engine/theme/gallery | D04/D28; AS-017-C01 | P11-S03-T002-VERIFY-003 |
| P11-S03-T002-AC-004 | Hero/gallery source not yet available during development | Clearly labeled unavailable state may hold layout only; missing/broken/mockup image cannot pass final FR-PUB-003/AS-017-C11 or sprint exit | D25 §10; FR-PUB-003 | P11-S03-T002-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S12-T036](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t036). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P11-S03-T003

**Implement the labeled receive-to-ship illustration**

- [ ] P11-S03-T003 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S12-T037](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t037) |

#### 1. Objective and scope

Build the static one-SKU teaching sequence with explicit physical/commitment/expected quantities and useful text. It is an illustration, not a live dashboard, public posting simulator or replacement for the multi-product seed baseline.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Build the static one-SKU teaching sequence with explicit physical/commitment/expected quantities and useful text. It is an illustration, not a live dashboard, public posting simulator or replacement for the multi-product seed baseline. | FR-PUB-001; AS-017-C11; BR-001/BR-002 supporting |
| Remaining consumer/target boundary | Illustration does not seed/post or prove inventory correctness. S02 retains exact normal source-backed sample and independent invariants. | Parent phase/master/schedule; D24/D25/D32/D34–37 |
| Current file-only authorization | This task is authored, not assigned/executed. No source/assets/tests/seed/config/database/evidence/control action now | User request; root documentation mode |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUB-001; AS-017-C11; BR-001/BR-002 supporting | D25 §4; D17/31 stock invariants; D32 §§7/13/16 distinct fixtures | Independent owned observable triggers/results below | P11-S03-T003-AC-001–P11-S03-T003-AC-004 | Named remaining consumer/host/native/recovery owner stays open |
| AS-018-C07; applicable AS-017 children | D34/D37; protocol; exact branch in each AC | Actual assertion/procedure/layer/context/evidence and honest phase contribution | P11-S03-T003-AC-001–P11-S03-T003-AC-004 | Illustration does not seed/post or prove inventory correctness. S02 retains exact normal source-backed sample and independent invariants. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P11-S02 normal safe sample/read/lifetime capability; P11-S02-T009/T015/T016/T017/T018 | entry | Central S03←S02; inspect real current producer interfaces/evidence, exact same-sample safety and rendering before consuming it | Sprint records exist; no S02 runtime capability earned by this authoring | S01 full billing UI is not an extra hard predecessor; shared approved catalog facts remain required | Verify actual producer proof. Independent authorized static content/layout work needs no future image PASS, but capture/publication waits for SG-06 |
| P11-S03-T001 | entry | Integrate approved public content and catalog facts | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T002 | entry | Build the public landing shell, hero and benefits | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| Actual SG-06 sample/source/privacy/rendering and safe owned browser/AT/capture/test target | before affected capture/public response/qualification action | Current source/target/context, compatible dataset/revision/projections and tooling; no private screenshot or reset to meet expected values | NOT RUN; no target/capture/check performed here | No future successful capture/qualification needed to begin its own safe procedure | Establish action readiness, then earn result; no external target authority created by this file |
| Illustration does not seed/post or prove inventory correctness. S02 retains exact normal source-backed sample and independent invariants. | downstream | Exact earned current capability/artifact/provenance and remaining owner | Receiving evidence association UNBOUND until actually recorded | No whole phase/global/host/native/recovery PASS inferred | Record actual receiving task/interface and next ready action |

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

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S12-T037](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t037). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P11-S03-T004

**Integrate truthful static Starter and Pro pricing**

- [ ] P11-S03-T004 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S12-T038](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t038) |

#### 1. Objective and scope

Deliver the public comparison from approved finite catalog facts without private plan/usage/provenance queries. Explain simulated/no-charge pricing and public sample restrictions. Pricing CTA navigation never changes a subscription or creates an account.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Deliver the public comparison from approved finite catalog facts without private plan/usage/provenance queries. Explain simulated/no-charge pricing and public sample restrictions. Pricing CTA navigation never changes a subscription or creates an account. | FR-PUB-001; FR-PLN-001 supporting; AS-012-C06; AS-017-C11 |
| Remaining consumer/target boundary | S01 owns current private billing/change/downgrade behavior. This static comparison supplies no authority to post or export. | Parent phase/master/schedule; D24/D25/D32/D34–37 |
| Current file-only authorization | This task is authored, not assigned/executed. No source/assets/tests/seed/config/database/evidence/control action now | User request; root documentation mode |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUB-001; FR-PLN-001 supporting; AS-012-C06; AS-017-C11 | D24 §3; D25 §5; D30 Billing.catalog; D28 §7.1 | Independent owned observable triggers/results below | P11-S03-T004-AC-001–P11-S03-T004-AC-004 | Named remaining consumer/host/native/recovery owner stays open |
| AS-018-C07; applicable AS-017 children | D34/D37; protocol; exact branch in each AC | Actual assertion/procedure/layer/context/evidence and honest phase contribution | P11-S03-T004-AC-001–P11-S03-T004-AC-004 | S01 owns current private billing/change/downgrade behavior. This static comparison supplies no authority to post or export. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P11-S02 normal safe sample/read/lifetime capability; P11-S02-T009/T015/T016/T017/T018 | entry | Central S03←S02; inspect real current producer interfaces/evidence, exact same-sample safety and rendering before consuming it | Sprint records exist; no S02 runtime capability earned by this authoring | S01 full billing UI is not an extra hard predecessor; shared approved catalog facts remain required | Verify actual producer proof. Independent authorized static content/layout work needs no future image PASS, but capture/publication waits for SG-06 |
| P11-S03-T001 | entry | Integrate approved public content and catalog facts | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T002 | entry | Build the public landing shell, hero and benefits | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| Actual SG-06 sample/source/privacy/rendering and safe owned browser/AT/capture/test target | before affected capture/public response/qualification action | Current source/target/context, compatible dataset/revision/projections and tooling; no private screenshot or reset to meet expected values | NOT RUN; no target/capture/check performed here | No future successful capture/qualification needed to begin its own safe procedure | Establish action readiness, then earn result; no external target authority created by this file |
| S01 owns current private billing/change/downgrade behavior. This static comparison supplies no authority to post or export. | downstream | Exact earned current capability/artifact/provenance and remaining owner | Receiving evidence association UNBOUND until actually recorded | No whole phase/global/host/native/recovery PASS inferred | Record actual receiving task/interface and next ready action |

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

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S12-T038](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t038). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P11-S03-T005

**Deliver the required FAQ and real public destinations**

- [ ] P11-S03-T005 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S12-T039](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t039) |

#### 1. Objective and scope

Implement concise accurate answers to all eight required topics using reviewed native disclosure/accordion behavior and real destinations. FAQ is public explanation; it collects no leads, credentials, messages or account actions.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Implement concise accurate answers to all eight required topics using reviewed native disclosure/accordion behavior and real destinations. FAQ is public explanation; it collects no leads, credentials, messages or account actions. | FR-PUB-001/002; AS-017-C01/C09/C11 |
| Remaining consumer/target boundary | T006 integrates full actual entry/auth-context behavior; no public registration, messaging or legal-policy feature is added. | Parent phase/master/schedule; D24/D25/D32/D34–37 |
| Current file-only authorization | This task is authored, not assigned/executed. No source/assets/tests/seed/config/database/evidence/control action now | User request; root documentation mode |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUB-001/002; AS-017-C01/C09/C11 | D25 §5 eight FAQ topics; D11 scope; D24 retained access/downgrade; D27/D28 | Independent owned observable triggers/results below | P11-S03-T005-AC-001–P11-S03-T005-AC-004 | Named remaining consumer/host/native/recovery owner stays open |
| AS-018-C07; applicable AS-017 children | D34/D37; protocol; exact branch in each AC | Actual assertion/procedure/layer/context/evidence and honest phase contribution | P11-S03-T005-AC-001–P11-S03-T005-AC-004 | T006 integrates full actual entry/auth-context behavior; no public registration, messaging or legal-policy feature is added. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P11-S02 normal safe sample/read/lifetime capability; P11-S02-T009/T015/T016/T017/T018 | entry | Central S03←S02; inspect real current producer interfaces/evidence, exact same-sample safety and rendering before consuming it | Sprint records exist; no S02 runtime capability earned by this authoring | S01 full billing UI is not an extra hard predecessor; shared approved catalog facts remain required | Verify actual producer proof. Independent authorized static content/layout work needs no future image PASS, but capture/publication waits for SG-06 |
| P11-S03-T001 | entry | Integrate approved public content and catalog facts | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T002 | entry | Build the public landing shell, hero and benefits | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T003 | entry | Implement the labeled receive-to-ship illustration | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T004 | entry | Integrate truthful static Starter and Pro pricing | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| Actual SG-06 sample/source/privacy/rendering and safe owned browser/AT/capture/test target | before affected capture/public response/qualification action | Current source/target/context, compatible dataset/revision/projections and tooling; no private screenshot or reset to meet expected values | NOT RUN; no target/capture/check performed here | No future successful capture/qualification needed to begin its own safe procedure | Establish action readiness, then earn result; no external target authority created by this file |
| T006 integrates full actual entry/auth-context behavior; no public registration, messaging or legal-policy feature is added. | downstream | Exact earned current capability/artifact/provenance and remaining owner | Receiving evidence association UNBOUND until actually recorded | No whole phase/global/host/native/recovery PASS inferred | Record actual receiving task/interface and next ready action |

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

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S12-T039](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t039). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P11-S03-T006

**Qualify fixed entry points and a private-data-independent landing — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S12-T040](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t040) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P11-S03-T007

**Capture and review the three real sample WebP assets**

- [ ] P11-S03-T007 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S12-T041](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t041) |

#### 1. Objective and scope

Create the three actual screenshot assets only after real S02 sample/projection/rendering verification and SG-06. Use the same designated synthetic workspace and compatible recorded app/dataset context. Each image is evidence of an actual screen, not a mockup or a substitute for API/stock/privacy tests.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Create the three actual screenshot assets only after real S02 sample/projection/rendering verification and SG-06. Use the same designated synthetic workspace and compatible recorded app/dataset context. Each image is evidence of an actual screen, not a mockup or a substitute for API/stock/privacy tests. | FR-PUB-003; AS-017-C11; V32-12 capture branch; V34-24 |
| Remaining consumer/target boundary | T008 integrates only earned final assets. Full seed/API isolation evidence remains S02; V32-12 coherent restore branch remains actual P13 work. | Parent phase/master/schedule; D24/D25/D32/D34–37 |
| Current file-only authorization | This task is authored, not assigned/executed. No source/assets/tests/seed/config/database/evidence/control action now | User request; root documentation mode |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUB-003; AS-017-C11; V32-12 capture branch; V34-24 | D25 §10; D32 §15; D28 routes; SG-06; P11-V24 | Independent owned observable triggers/results below | P11-S03-T007-AC-001–P11-S03-T007-AC-006 | Named remaining consumer/host/native/recovery owner stays open |
| AS-018-C07; applicable AS-017 children | D34/D37; protocol; exact branch in each AC | Actual assertion/procedure/layer/context/evidence and honest phase contribution | P11-S03-T007-AC-001–P11-S03-T007-AC-006 | T008 integrates only earned final assets. Full seed/API isolation evidence remains S02; V32-12 coherent restore branch remains actual P13 work. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P11-S02 normal safe sample/read/lifetime capability; P11-S02-T009/T015/T016/T017/T018 | entry | Central S03←S02; inspect real current producer interfaces/evidence, exact same-sample safety and rendering before consuming it | Sprint records exist; no S02 runtime capability earned by this authoring | S01 full billing UI is not an extra hard predecessor; shared approved catalog facts remain required | Verify actual producer proof. Independent authorized static content/layout work needs no future image PASS, but capture/publication waits for SG-06 |
| P11-S03-T002 | entry | Build the public landing shell, hero and benefits | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T006 | entry | Qualify fixed entry points and a private-data-independent landing | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| Actual SG-06 sample/source/privacy/rendering and safe owned browser/AT/capture/test target | before affected capture/public response/qualification action | Current source/target/context, compatible dataset/revision/projections and tooling; no private screenshot or reset to meet expected values | NOT RUN; no target/capture/check performed here | No future successful capture/qualification needed to begin its own safe procedure | Establish action readiness, then earn result; no external target authority created by this file |
| T008 integrates only earned final assets. Full seed/API isolation evidence remains S02; V32-12 coherent restore branch remains actual P13 work. | downstream | Exact earned current capability/artifact/provenance and remaining owner | Receiving evidence association UNBOUND until actually recorded | No whole phase/global/host/native/recovery PASS inferred | Record actual receiving task/interface and next ready action |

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
8. Review relevant app/data drift and recapture affected slots; images must agree with current implemented functionality. No capture/image/database operation occurs through this authoring.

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

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S12-T041](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t041). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P11-S03-T008

**Integrate accessible hero and gallery screenshots**

- [ ] P11-S03-T008 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |
| Qualification owner | [P14-S12-T042](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t042) |

#### 1. Objective and scope

Deliver the actual hero dashboard and two gallery slots with useful text, alt/captions and responsive layout. Treat images as captured examples, not interactive controls or the sole explanation of stock behavior. Missing actual assets keep final acceptance open.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Deliver the actual hero dashboard and two gallery slots with useful text, alt/captions and responsive layout. Treat images as captured examples, not interactive controls or the sole explanation of stock behavior. Missing actual assets keep final acceptance open. | FR-PUB-003; AS-017-C09/C10/C11; NFR-006/007 |
| Remaining consumer/target boundary | T010 qualifies actual current UI/AT; T011 measures real image/network/layout behavior. Image existence alone is not screenshot quality or runtime privacy proof. | Parent phase/master/schedule; D24/D25/D32/D34–37 |
| Current file-only authorization | This task is authored, not assigned/executed. No source/assets/tests/seed/config/database/evidence/control action now | User request; root documentation mode |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUB-003; AS-017-C09/C10/C11; NFR-006/007 | D25 §10; D26/D27/D28; D34 §13; P11-V24/V25 | Independent owned observable triggers/results below | P11-S03-T008-AC-001–P11-S03-T008-AC-004 | Named remaining consumer/host/native/recovery owner stays open |
| AS-018-C07; applicable AS-017 children | D34/D37; protocol; exact branch in each AC | Actual assertion/procedure/layer/context/evidence and honest phase contribution | P11-S03-T008-AC-001–P11-S03-T008-AC-004 | T010 qualifies actual current UI/AT; T011 measures real image/network/layout behavior. Image existence alone is not screenshot quality or runtime privacy proof. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P11-S02 normal safe sample/read/lifetime capability; P11-S02-T009/T015/T016/T017/T018 | entry | Central S03←S02; inspect real current producer interfaces/evidence, exact same-sample safety and rendering before consuming it | Sprint records exist; no S02 runtime capability earned by this authoring | S01 full billing UI is not an extra hard predecessor; shared approved catalog facts remain required | Verify actual producer proof. Independent authorized static content/layout work needs no future image PASS, but capture/publication waits for SG-06 |
| P11-S03-T002 | entry | Build the public landing shell, hero and benefits | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| P11-S03-T007 | entry | Capture and review the three real sample WebP assets | NOT STARTED; runtime evidence NONE RECORDED | Consume exact earned output/interface, not filename/checkbox | Inspect actual implementation/evidence and preserve valid unchanged scope |
| Actual SG-06 sample/source/privacy/rendering and safe owned browser/AT/capture/test target | before affected capture/public response/qualification action | Current source/target/context, compatible dataset/revision/projections and tooling; no private screenshot or reset to meet expected values | NOT RUN; no target/capture/check performed here | No future successful capture/qualification needed to begin its own safe procedure | Establish action readiness, then earn result; no external target authority created by this file |
| T010 qualifies actual current UI/AT; T011 measures real image/network/layout behavior. Image existence alone is not screenshot quality or runtime privacy proof. | downstream | Exact earned current capability/artifact/provenance and remaining owner | Receiving evidence association UNBOUND until actually recorded | No whole phase/global/host/native/recovery PASS inferred | Record actual receiving task/interface and next ready action |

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

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S12-T042](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t042). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P11-S03-T009

**Verify public privacy, built graphs and no-effect behavior — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S12-T043](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t043) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P11-S03-T010

**Qualify current landing browsers, keyboard and assistive access — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S12-T044](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t044) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P11-S03-T011

**Measure built page and image loading within existing budgets — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S12-T045](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t045) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P11-S03-T012

**Reconcile the public portfolio journey and phase handoff — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S12-T046](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t046) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.


## 8. Sprint implementation completion

All active implementation tasks must be DONE with their scoped consumers and buildability intact. Migrated routing entries are excluded. Pending P14 checks do not block this sprint. Briefly record source changes, real implementation blockers and the exact next action; regenerate progress.

## Legacy section anchors

<a id="p11-s03---landing-page-pricing-faq-and-application-screenshots"></a>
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
<a id="7-sprint-integration-and-verification"></a>
<a id="8-sprint-exit-acceptance"></a>
<a id="9-deliverables-and-downstream-handoff"></a>
<a id="10-risks-decisions-blockers-and-records"></a>

# P11-S02 - Seeded Pro demo, read-only access and data redaction

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-08 (Asia/Calcutta)\
> Location: Documents/Implementation/Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S02_Seeded_Pro_Demo_Read_Only_Access_and_Data_Redaction.md\
> Phase: P11\
> Milestone(s): M5 - Portfolio release\
> Implementation status: NOT STARTED\
> Sprint exit verification: NOT RUN\
> Execution/evidence: NONE RECORDED until actual work is performed.


**Forecast ownership (2026-12-09):** original relative-day/FD figures in this authored sprint describe the initial planning baseline. Use the [current remaining-work forecast](../01_Milestones_Sprint_Schedule_and_Dependencies.md#14-current-remaining-work-forecast) and [PROGRESS](../PROGRESS.md) for present planning/status. Canonical task acceptance, safety gates and dependencies are unchanged; no elapsed calendar date or new runtime result is inferred.

## 1. Sprint objective, outcomes and scope

Deliver the exact source-backed office-accessories sample and a useful fixed read-only public experience across Surat and Ahmedabad. Implement guarded server-only plan/apply/verify, stable identities/frozen intents, safe prefix resumption and preservation, independent full verification, finite redacted public reads, actual operational browsing and private/demo lifetime isolation.

The central S02 estimate is **3 / 4 / 5 effort days (low/base/high), D084–D087** within P11's **7 / 10 / 11, D081–D090**. These are relative planning assumptions, not fixed dates, task durations, measured velocity or authority for additional staff. The hard predecessor is **P10-S02**, independently of S01. Default reference order remains S01→S02→S03. A completed private billing UI is not S02's hard entry; the real shared plan/domain services are required.

This file defines **18 planned tasks, 85 local acceptance assertions and 85 planned task procedures**. All are unassigned/NOT STARTED, runtime checks NOT RUN and evidence NONE RECORDED. It authors this sprint only: no scripts, seed data, sample root, owner/session, source/tests/config/evidence/control records, images, publication, database or operational action is generated.

D32 owns the entire manifest, original keys/descriptors, exact quantities/states/revisions and preservation policy; D29/D30/D31 own storage/wire/consistency. MongoDB driver ClientSessions used for read snapshots/transactions are distinct from application authentication-session records: seed-created users/authentication sessions must remain zero. The tables below assign work to those contracts, rather than replace them. Proposed implementation filenames are reviewable locators: inspect and reuse actual equivalent owners before creating files. H = on hand, R = reserved, A = H − R.

Required observable sprint outcomes:

1. Exact stockroom-office-demo v1, explicit root distinct from private, active kind=demo/Pro/simulated/INR minorUnit = 2/Asia/Kolkata, with no login-capable sample owner/user/authentication session. Sample choices never become private defaults.
2. Strict operator --mode plan/apply/verify and independently protected target descriptor/--expect-target proof. Plan/verify read-only; apply only recognized missing work while unpublished, never install/startup/GET/reset or credential provisioning.
3. Full deterministic document/embedded IDs, exact original 34-key registry/frozen V1 inputs/revisions/ordered arrays and creation provenance, server-only. Identity excludes version/mutable labels; collisions fail without adoption/salting.
4. Whole known state analyzed before new work; exact complete run writes nothing, unchanged recognized prefix resumes original descriptors, legitimate edits/private credentials/plan/currency/history preserved. Holes/collisions/unknown outcomes/unprovable overwritten non-keyed history stay explicit and never repaired into a fake baseline.
5. Normal separately atomic domain actions in exact D32 S00–S12 order, including one 19-line opening, real PO/SO/ship/transfer/count paths, CT06 review before PO02 receipt, durable zero CT08 and final P01 default 2000 with SO01 snapshot 1800.
6. Independent fresh complete/quiescent/unedited verifier checks every prescribed field/state/identity/BSON/revision/source/effect/result and conservation: 34 accepted operations, 30 physical movements, 23 real balances and 25 active inventory rows, all lifecycle/low/card/incoming/transit/known-zero oracles.
7. Fixed sample-only finite GET/HEAD API with exact D30 DTO transforms and published-alias contact search. Missing/unsafe binding fails unavailable; no private cookie/ID/query elevation, raw hidden field dump or private fallback.
8. Recognized public mutations and CSV denied before services/preparation, no public operation lookup/auth/me/preview proxy. Reads/HEAD/errors/context have no business/control/credential/auth-session effects; permitted infrastructure counters/logs stay separate.
9. Real reused operational read views, both warehouses, supported saved Draft/history/pick/source/count/report/settings views and persistent synthetic read-only Pro notice. No mutable forms/fake accepted local stock/reset/download; truthful loading/zero/error/offline/stale states.
10. Private/demo clients/forms/selections/CSRF/epochs isolated; private server session preserved. Hidden original-principal stock markers never exposed/resolved in demo, return freshly resolves current owner/CSRF, no delayed callback/notification leak or automatic replay.
11. Actual target/CLI/replica/prefix/race/fault/private-preservation/API/JSON/DOM/bundle/log/resource/current browser/keyboard/AT/visual results and synchronized records earned before DONE. SG-06 full safe unpublished verification precedes external enablement/S03 real captures; actual host/restore/reset qualifications remain separately owned.

| Included contribution | Observable boundary / affected consumer | Owning requirement/specification |
| --- | --- | --- |
| Exact sample definitions and normal construction | Full D32 manifest/IDs/keys/original descriptors; normal validated domain services, actor/controls/source/effects in separate atomic actions | FR-SED-001; FR-INV-004; T001/T004–T009 |
| Guarded modes/analyzer/resume/preservation | Explicit target/private separation/read-only plan+verify, exact rerun zero writes, safe original prefix/unknown/drift handling | FR-SED-002; AS-016-C03–C05; T002/T003/T009/T010 |
| Independent exact baseline and read oracle | Complete fields/identity/conservation/status counts plus actual inventory/card/report/source/known-zero observations | AS-016-C01/C02; V32-02/V32-08/V32-10; T009 |
| Finite fixed sample public API | Exact D30 route/method/query/error/DTO/private boundary and recursive redaction, no sample session or public mutation/CSV | FR-DEM-001–003; BR-024; T011/T012/T015 |
| Real read-only web experience and lifetimes | Reused normal read views/filters/links across both warehouses, notice/states/current access transition privacy | AS-017-C01/C06–C10/C12; T013/T014/T016 |
| Current safety/qualification and receiving proof | All applicable current V32/V34/V35 local branches, SG-06 and exact later capture/host/restore/reset/evidence ownership | T010/T015–T018; parent P11-V08–V21/V25–V29 |

| Outside this sprint | Included elsewhere or excluded from release | Owning route / reason |
| --- | --- | --- |
| Complete private billing UI/plan change integration | P11-S01 owns that outcome; shared normal service already required | S02 hard predecessor remains P10-S02; no direct private plan patch or billing-UI seed bypass |
| Operational domain/posting engine reimplementation | P03–P10 own normal domain/read/report/current plan capabilities | Reuse/repair affected public service ports only, no seed-specific stock engine/raw balances/fake accepted history |
| Final landing copy/FAQ/prices/entry integration and actual WebP captures | P11-S03 owns after verified S02/SG-06 | This sprint supplies actual view/ID/scope/provenance; creates no screenshot/image/mockup asset |
| Public sandbox/reset/save/checkout/owner demo login | Excluded under D11/D25/D32 | No writable public demo, visitor account, sample credentials, live payment, fake local posting or public export |
| Dataset v2/migrations/destructive refresh | No new version selected; D32/D35/D36 own future scoped procedure | No seed.version bump/new opening/version-derived identity/normal reset/drop/restore-baseline |
| Actual destructive synthetic reset rehearsal | Conditional separately scoped R36-06/V36-12, actual P13 target | Normal mode separation/guards included; no reset binary invocation or deletion authorized by this plan |
| Global candidate/full-app compatibility/workloads | P12 owns wider integration; current relevant layers remain required here | No current required seed/API/browser/AT/fault acceptance waived into future phase |
| Actual provider/proxy/TLS/cache/native extension/deployed capacity/backup/custody/coherent restore/session/accepted tail | Actual P13/D35/D36 target procedures remain required for those claims | Local exact sample/live safety does not earn whole host/native/recovery/release result |

This sprint implements the relevant master/phase outcome. It does not redefine stock rules, exact schemas/endpoints, acceptance scope or the central schedule. Later included work remains required; deferred scope needs its owning roadmap rather than an accidental task here.

## 2. Authority and exact contract reading

Follow [AGENTS.md](../../../AGENTS.md), the [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) and [parent phase plan](00_Phase_Plan.md).

Read the applicable [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability](../../37_Requirements_Traceability_Matrix.md). Documents [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact persisted/wire/consistency contracts.

| Owning document / exact section or decision | Required behavior / boundary | Task or consumer affected |
| --- | --- | --- |
| Master §7.12; central S02 dependency/effort; parent §§3–9; protocol/templates | P10-S02 independently, exact S02 phase scope, staged SG-06 and later SG-07/08 | All tasks/gates; no new calendar/agent/operation authority |
| [32 — canonical sample](../../32_Seed_Data_and_Demo_Dataset_Spec.md) §§3–15/17–18 | Exact target/manifest/IDs/original descriptors/source construction/independent oracles/preservation/private separation/bundle/capture inputs | T001–T010/T015/T017/T018 |
| [29 — data](../../29_Data_Model_Spec.md); [30 — API](../../30_API_Contract_Spec.md) §§2–15; [31 — consistency](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) §§4–16 | Exact types/fields/indexes/provenance/controls/whole source and accepted identity/current reads, normal retries/no repair/private and demo shapes | Every storage/wire/service boundary |
| [14 — products](../../14_Product_Catalog_Spec.md); [15 — contacts](../../15_Suppliers_and_Customers_Spec.md); [16 — locations](../../16_Warehouses_and_Bins_Spec.md); [17 — stock](../../17_Inventory_Balances_Movements_and_Audit_Spec.md) | Normal master/archives/currency/use/opening/source/physical evidence semantics | T004/T008/T009 |
| [18 — purchasing](../../18_Purchase_Orders_and_Partial_Receiving_Spec.md); [19 — sales](../../19_Sales_Orders_and_Reservations_Spec.md); [20 — fulfillment](../../20_Picking_and_Shipment_Confirmation_Spec.md); [21 — transfers](../../21_Inter_Warehouse_Transfers_Spec.md); [22 — counts](../../22_Stock_Counts_and_Adjustments_Spec.md) | Ordinary partial intake/full reservation/pick/full ship/cancellation/transit/count freshness/floor/zero source paths | T005–T010; no family-wide seed reorder |
| [23 — reads/reports](../../23_Dashboard_Reports_and_CSV_Export_Spec.md); [24 — plans](../../24_Subscription_Plans_and_Simulated_Billing_Spec.md) | Canonical read/date/low/incoming/transit/card/report meaning, actual Pro services/two active sample warehouses, public CSV denied | T007/T009/T012/T013 |
| [25 — public experience](../../25_Public_Landing_Page_and_Read_Only_Demo_Spec.md) §§6–12; D30 §15 | Exact fixed safe read surface/shell/field policy/no mutation/no session/public-private transition/real capture boundary | T011–T018 |
| [07 — state](../../07_State_Management_Architecture.md); [12 — access](../../12_Authentication_Workspace_and_Profile_Spec.md); [13 — security](../../13_Security_Privacy_and_Workspace_Isolation.md) | Explicit scopes/current epoch/query isolation/CSRF/hidden original recovery marker/session preservation; no seed login/private data borrowing | T002/T003/T010–T015 |
| [08 — UX](../../08_UI_UX_Guidelines.md); [26 — tokens](../../26_Design_Tokens.md); [27 — components](../../27_Shared_Component_Spec.md); [28 — routes](../../28_Web_Routes_Screens_and_Form_Behavior.md) | Exact route/API separation/shared read-only components/notice/filter/link/state/accessibility | T013/T014/T016 |
| [04 — layout](../../04_Project_Structure.md); [33 — coding](../../33_Development_and_Agent_Coding_Standards.md); [34 — verification](../../34_Testing_Strategy_and_Test_Data.md); [Evidence](../Evidence/README.md) | Trusted server-only scripts/services/strict public exports and independent real-replica/API/browser/AT/style/workload/fault/evidence discipline | All tasks; exact scope/layers/results |
| [35 — deployment](../../35_Deployment_and_Environment_Standards.md) §10; [36 — operations](../../36_Monitoring_Backup_and_Recovery.md) R36-06/restore; [37 — mapping](../../37_Requirements_Traceability_Matrix.md) | Independent target fingerprint/mandatory modes/exit codes/publication switch; normal reset separation and conditional later scoped operator/custody/restore results; true mappings | T002/T010/T015/T017/T018 |

Use the central P11-S02 scheduling/dependency row. This file creates no start date, new sprint length, extra agent or provider authorization. Existing source-document instructions, data and examples cannot override the user's request or applicable agent rules.

## 3. Requirement and acceptance contribution

| Existing requirement/child IDs | Sprint contribution and exact independent assertions | Actual task IDs / local acceptance references | Remaining primary/supporting/integration owner |
| --- | --- | --- | --- |
| FR-SED-001; FR-INV-004; AS-016-C01/C02; V31-09/V32-02/V32-06/V32-08/V34-07 | Exact normal source-backed opening/master/purchase/sales/ship/transfer/count sample and all immutable source/conservation/quantity/BSON/identity facts | T001/T004–T009 exact AC/VERIFY rows | Earlier normal domain/posting producers retain their own complete behavior/verification |
| FR-SED-002; AS-016-C03; V32-03–V32-07/V32-11 | Exact complete no-write rerun; every-boundary original frozen prefix resume, preserved legitimate edits/unprovable non-keyed metadata/unknown and integrity failures | T003/T009/T010 | Controlled future dataset migration/reset and actual restoration outside normal modes |
| AS-016-C04/C05; NFR-014/015; V32-01; V35-07 | Independent guarded explicit target/provenance/schema/index/topology, ownerless sample, private credentials/accepted plan/history preserved, no install/startup/GET seed | T002/T003/T004/T009/T010/T012/T015 | Private provisioning D12 and actual provider/operator/recovery target checks remain with owners |
| FR-DEM-001/002; AS-016-C02; AS-017-C01/C06/C12; V32-10 | Both-warehouse normal read views/links/source history/four reports, exact rows/cards/low/incoming/transit/known-zero/date/meta and persistent read-only context | T009/T012/T013/T016 | Final real landing/screenshots S03; full-app matrix P12 |
| FR-DEM-003; BR-024; AS-010-C01–C06; V31-13/V32-09/V34-17 | Fixed binding/no cookie/selector elevation; all direct recognized writes/CSV/results denied; exact nested DTO/search/JSON/DOM/bundle/asset privacy | T011/T012/T014/T015 | Actual host/private session/proxy/security/native/restore branches P12/P13 |
| NFR-006/007/008/014; AS-017-C07–C10/C12; V34-19/V34-24 | Real states/query URL/source routes/current private-demo-private epochs and hidden markers, no automatic replay/private persisted DTO, actual current UI/AT/style proof | T013/T014/T016 | Native extension claims require actual respective clients; current missing required lane remains open |
| NFR-005/010/012/017/018; AS-018-C01/C04/C05/C07; V34-20/V34-21/V34-22 | Genuine action atomicity/overlap/fault bounds, strict built graph/private-safe logs/bounded local reads and actual task-child-independent-check evidence records | T010/T015/T018 | Global/infrastructure/deployed workload/custody/accepted-tail/restore qualifications separately earned |
| FR-PUB-003 supporting; V32-12 capture/restore; V36-12 conditional | Earn full current SG-06 sample safety and exact real route/ID/scope/provenance inputs; normal reset separated and later procedures owned | T017/T018 | S03 real WebP capture and privacy/legibility evidence; actual P13 coherent restore/session/tail and separately scoped reset rehearsal remain NOT RUN |
| FR-DEM-002 supporting; AS-018-C02 | Current same-origin browser/API separation and safe navigation are scoped inputs; actual HTTPS/proxy/cookie/cache/deployed route qualification is a separate target assertion | T012–T018 current contribution; no actual deployed result recorded | Actual P13 target/procedure/AS-018-C02/V35-03/V35-08/V35-11 remain NOT RUN until earned |

Actual task IDs defined below are real planned task records, not executed or assigned work. Authoring them does not update document 37 or another control file unless that update is separately within the current authorization. Keep missing cross-file associations UNBOUND until actually recorded.

Each included branch must have an observable assertion and an owner. A V family or task checkbox does not replace all child criteria. Local task acceptance IDs refine assertions, not add/relabel top-level release requirements.

## 4. Inspected baseline and readiness

| Area inspected | Actual observed state / safe revision or reference | Consequence for this sprint |
| --- | --- | --- |
| Initial actual context | 2026-12-08 Asia/Calcutta, D:\POC\ERP; codex/p02-auth-shell at base 4700413 plus extensive concurrent P02 code/tests/docs/evidence and untracked planning | Preserve all unrelated changes; author this file only, no branch/commit/task execution |
| Requested/agreed path | S02 absent initially; parent and S01 sprint available. S01 defines 14 planned tasks/77 AC; source filenames and planning status do not prove P11 capability | This file defines S02 only; no sibling sprint/control/spec/evidence update |
| Current source inventory | No backend/src/scripts/seedDemo.ts, seedData or complete modules/demo/features/demo implementation observed. Normal domain models exist, full operational services/read views not established by this authoring | Require real P10-S02 and every consumed normal service before runtime; no mock/history/raw-balance positive seed |
| Existing early demo/private boundaries | http/router.ts has recognized demo write/export guards. AppRouter.tsx keys providers by owner/demo mode but renders demo-unavailable; P02 access/settings/session and new billingPolicy work present | Reuse and extend inspected earlier controls; no absent-guard claim or full finite router/redaction/sample proof from these partial sources |
| Producer snapshot at inspection | Inspected HANDOFF reports P02 IN PROGRESS, P02-S01-T001 closed for isolated local scope, next qualification T002, scoped local 16-case entry/14-case API runs and 13-case browser record at that snapshot; manual NVDA+Edge/current desktop Firefox and full independent gates remain open | Preserve actual scoped evidence and recheck its exact revision. Historical lower sections/older snapshots do not establish current P02/P10/P11 completion |
| Current source authority | Root/proposal/tree/master/schedule/template/protocol/parent and D25/D29–36 read; initial core contract hashes consistent with previous delivery. Concurrent P02 records evolved | Task plans reference exact owner contracts, no new sample schema/operation key/allocation/date/host decision |
| Exact versus independent fixtures | D32 public sample 30 movements/25 active rows differs from isolated F34-10 matching26 and single-bin three-movement illustration; incoming9 discrepancy was already corrected under DEC-019 | Do not publish test anomalies/workload/CSV/DST fixtures or alter sample to meet other oracles |
| Execution state | No seed/CLI/database/public binding/browser/AT/build/workload/capture/runtime check run by this authoring | 18 tasks unassigned/NOT STARTED, 85 AC/VERIFY NOT RUN; evidence NONE RECORDED, actual cross-file task associations UNBOUND |

Inspect actual source, tests, constraints, scripts, targets and producer evidence. Preserve unrelated edits. A planned path, checked predecessor or another project's setup is not a verified capability.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P11-S02-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P11-S02-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P11-S02-ENTRY-003 | Actual normal P10-S02 operational/read/report/source/current shared access/plan services ready | Master §7.12, central S02←P10-S02, parent P11-ENTRY-003/004 | Only inspected partial source/plans and scoped P02 producer records; no P10/S02 normal readiness proof | NOT RUN | Inspect precise real producer tasks/interfaces/results; completed S01 billing UI is not hard entry or a bypass |
| P11-S02-ENTRY-004 | Frozen exact D32/D29/D30/D31 contracts and code ownership understood | T001–T003; normal trusted service/ID/provenance/admission contracts | Owning specs read; actual code integration not run | NOT RUN | Resolve exact missing contract at owner before dependent write, no second manifest/stock engine |
| P11-S02-ENTRY-005 | Safe exact operator/test target and tooling/layers mapped for selected action | D35 independent descriptor/--expect-target, D34 replica/index/schema/session/private isolation/resources | No target/action qualified by this file; DEC-021 prior local caveat preserved | NOT RUN | Establish readiness before runtime; no private/deployed fallback, no verifier future-success entry loop |
| P11-S02-ENTRY-006 | Current source/branch/active ownership re-inspected; one assigned task | Root/protocol; concurrent P02 source/control edits | New S02 tasks unassigned and unstarted | NOT RUN | Preserve unrelated changes, claim only authorized dependency-ready work; no parallel agent authorization |

| Dependency/action gate | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Exact required capability/contract | Actual state/evidence | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
| P11-S02-GATE-001 | entry | Actual P10-S02→S02 | Complete normal domain/report/current shared policy/source read and accepted coordinator interfaces; plan/model not proof | NOT RUN | T001 inspect precise producer proof; S01 billing UI not minimal hard dependency |
| P11-S02-GATE-002 | before new operator effect | Protected descriptor/actual target→normal seed service | Independent target fingerprint/topology/TLS/DB/bindings/provenance/schema/index; explicit absent-or-matching ownerless active Pro sample, publication disabled | NOT RUN | T002/T003; no first workspace/public selector/private borrowing/force repair |
| P11-S02-GATE-003 | before each new missing step | Frozen manifest+whole known state→original descriptor | Recognized unchanged prefix/evidence and current dependencies under genuine controls; accepted original identity before new gates; no holes/rebase | NOT RUN | T001/T003/T009; unsafe/unproven/unknown stops dependent writes, preserves prior commits |
| P11-S02-GATE-004 | before exact sample acceptance | All normal adapters→ordered executor/verifier | S00–S12 exact interleaving, source conservation/full literal baseline/current query oracles, each action separately atomic | NOT RUN | T004–T009; verifier develops/runs before its own earned result |
| P11-S02-GATE-005 | before serialization/positive read | Finite transforms+valid fixed binding→public DTO | D30 exact allowlist/recursive schema/query/no-write/no-session/no private fallback; prospective-public mode only on isolated non-public qualification target | NOT RUN | T011/T012/T015; full live safe result not a stub/helper or raw record dump |
| P11-S02-GATE-006 | before scope/callback consumption | Current principal/context epoch→demo/private clients | Retire old data/forms/tokens/queries, hidden original markers only, no private server logout from browse, resolve owner/CSRF on return | NOT RUN | T013/T014; abort not rollback/automatic replay |
| P11-S02-GATE-007 | before external public enablement/final captures | SG-06 complete unpublished real sample+redaction/live qualification→authorized binding/S03 | Exact current source/private preservation/projection/bundle/direct no-write/read/UI evidence complete, actual same sample safe; no ready field/fake completion post | NOT RUN; earned output, not prerequisite to first verifier execution | T017 after current producers; isolated qualification may test prospective state without external publication |
| P11-S02-GATE-008 | exit | T001–T018→current S02 handoff | Every required current branch/layer/consumer and actual records/evidence agree; later scopes precise/open | NOT RUN | No current FAIL/NOT RUN waived into whole-app/release phase |
| P11-S02-GATE-009 | downstream | S02→S03; S01+S03→P12-S01 | S03 actual safe implemented sample screens before captures; central hard pair for P12 retained | Actual receiving task associations UNBOUND where absent | No source label, local verifier or elapsed estimate becomes capture/global/release PASS |
| P11-S02-GATE-010 | downstream before scoped action/promotion | SG-07/SG-08 real target readiness→P13 earned results | Authority/config/tools/custody/capacity/owned target before host/recovery; actual bytes/native/restore/session/accepted-tail results after. R36-06 conditional explicit target/backup/quiescence/fresh capability if reset invoked | NOT RUN; actual operator target unqualified here | No reset/deploy/restore authority from filename; no successful future restore self-gate or readiness-as-result |

Separate readiness from a task's earned output. Do not require a successful verification/rehearsal before permitting that same scoped procedure to begin. Use the applicable SG gates and explicit supporting work from the master/schedule.

## 5. Task index and intended execution order

The task blocks in section 6 own task definitions, state and completion checkboxes. This index is a navigation/derived summary, not a second independent checklist.

| Task ID / section | Concrete outcome | Required producer task/capability | Actual owner/state summary | Phase/sprint exit contribution |
| --- | --- | --- | --- | --- |
| [P11-S02-T001](#p11-s02-t001) | Compile the exact server-only sample manifest and identities | Actual P10-S02/prior normal services and source contracts, evidence required | Unassigned; NOT STARTED | Own AC/VERIFY and exact phase contribution; no execution by authoring |
| [P11-S02-T002](#p11-s02-t002) | Build the guarded operator target and mode entry | P11-S02-T001; exact consumed external capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and exact phase contribution; no execution by authoring |
| [P11-S02-T003](#p11-s02-t003) | Analyze complete known state and preserve resumable intent | P11-S02-T001, P11-S02-T002; exact consumed external capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and exact phase contribution; no execution by authoring |
| [P11-S02-T004](#p11-s02-t004) | Integrate normal sample masters and the single opening action | P11-S02-T001, P11-S02-T002, P11-S02-T003; exact consumed external capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and exact phase contribution; no execution by authoring |
| [P11-S02-T005](#p11-s02-t005) | Integrate exact purchasing and partial-receipt adapters | P11-S02-T001, P11-S02-T003, P11-S02-T004; exact consumed external capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and exact phase contribution; no execution by authoring |
| [P11-S02-T006](#p11-s02-t006) | Integrate exact sales, reservation and fulfillment adapters | P11-S02-T001, P11-S02-T003, P11-S02-T004, P11-S02-T005; exact consumed external capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and exact phase contribution; no execution by authoring |
| [P11-S02-T007](#p11-s02-t007) | Integrate exact transfer and unavailable-transit adapters | P11-S02-T001, P11-S02-T003, P11-S02-T004, P11-S02-T006; exact consumed external capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and exact phase contribution; no execution by authoring |
| [P11-S02-T008](#p11-s02-t008) | Integrate count, durable-zero and historical-price adapters | P11-S02-T001, P11-S02-T003, P11-S02-T004, P11-S02-T005, P11-S02-T006, P11-S02-T007; exact consumed external capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and exact phase contribution; no execution by authoring |
| [P11-S02-T009](#p11-s02-t009) | Deliver ordered apply and independent full read-only verification | P11-S02-T001, P11-S02-T002, P11-S02-T003, P11-S02-T004, P11-S02-T005, P11-S02-T006, P11-S02-T007, P11-S02-T008; exact consumed external capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and exact phase contribution; no execution by authoring |
| [P11-S02-T010](#p11-s02-t010) | Qualify rerun, interruption, preserved edits and seed contention | P11-S02-T003, P11-S02-T009; exact consumed external capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and exact phase contribution; no execution by authoring |
| [P11-S02-T011](#p11-s02-t011) | Implement finite recursive public projections and search policy | P11-S02-T001, P11-S02-T009; exact consumed external capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and exact phase contribution; no execution by authoring |
| [P11-S02-T012](#p11-s02-t012) | Compose the fixed sample-only read router and direct denials | P11-S02-T002, P11-S02-T009, P11-S02-T011; exact consumed external capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and exact phase contribution; no execution by authoring |
| [P11-S02-T013](#p11-s02-t013) | Build the real read-only demo shell and operational views | P11-S02-T009, P11-S02-T011, P11-S02-T012; exact consumed external capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and exact phase contribution; no execution by authoring |
| [P11-S02-T014](#p11-s02-t014) | Qualify private-demo-private state and unknown-operation lifetimes | P11-S02-T012, P11-S02-T013; exact consumed external capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and exact phase contribution; no execution by authoring |
| [P11-S02-T015](#p11-s02-t015) | Qualify live isolation, bundle privacy and bounded public reads | P11-S02-T010, P11-S02-T011, P11-S02-T012, P11-S02-T013, P11-S02-T014; exact consumed external capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and exact phase contribution; no execution by authoring |
| [P11-S02-T016](#p11-s02-t016) | Qualify real demo browsing across current UI and AT layers | P11-S02-T012, P11-S02-T013, P11-S02-T014, P11-S02-T015; exact consumed external capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and exact phase contribution; no execution by authoring |
| [P11-S02-T017](#p11-s02-t017) | Earn publication readiness and define the real capture handoff | P11-S02-T009, P11-S02-T010, P11-S02-T011, P11-S02-T012, P11-S02-T013, P11-S02-T014, P11-S02-T015, P11-S02-T016; exact consumed external capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and exact phase contribution; no execution by authoring |
| [P11-S02-T018](#p11-s02-t018) | Reconcile full demo acceptance and the receiving handoff | P11-S02-T010, P11-S02-T015, P11-S02-T016, P11-S02-T017; exact consumed external capability in task | Unassigned; NOT STARTED | Own AC/VERIFY and exact phase contribution; no execution by authoring |

Keep IDs stable and task dependencies acyclic. Follow the master's default order and actual satisfied prerequisites; a lower task number or reference FD is not proof of readiness. Keep one active task per agent.

Where a producer task is not yet authored, show its known planned sprint/capability and UNBOUND atomic association. Do not invent an external task ID or start dependent work from an unproved placeholder. Declared independent authorized work can continue under the protocol.

## 6. Atomic tasks

### P11-S02-T001

**Compile the exact server-only sample manifest and identities**

- [ ] P11-S02-T001 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Produce the complete immutable v1 definitions and trusted ID/command factory consumed by T002–T010. Copy the exact owning manifest, operation registry and original input revisions into server-only definitions; do not invent a smaller sample or reconstruct past intent from current data.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Produce the complete immutable v1 definitions and trusted ID/command factory consumed by T002–T010. Copy the exact owning manifest, operation registry and original input revisions into server-only definitions; do not invent a smaller sample or reconstruct past intent from current data. | FR-SED-001/002; BR-023/BR-025; AS-016-C01/C03; V32-06/V32-07 |
| Explicit remaining boundary | T002/T003 and T004–T009 consume this full frozen server manifest. Pure factory tests do not prove domain posting, current safe publication or accepted replay. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SED-001/002; BR-023/BR-025; AS-016-C01/C03; V32-06/V32-07 | D32 §§4–12; D29 provenance/indexes; D30 request/identity contracts; D31 §5; D04 scripts/contracts boundaries | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T001-AC-001–P11-S02-T001-AC-004 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T001-AC-001–P11-S02-T001-AC-004 | T002/T003 and T004–T009 consume this full frozen server manifest. Pure factory tests do not prove domain posting, current safe publication or accepted replay. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| Exact target/operator or isolated test/browser resources and current instructions | before actual write/test/public response action | Explicit safe scope/topology/schema/index/session/private separation/publication state and genuine D31 controls as affected | NOT RUN; no target/action executed by this request | No private/deployed fallback, public selector authority or sample login | Qualify readiness before actual action; verification's own future output is earned after procedure |
| P11-S02-T001 required AC/VERIFY and records | exit | All declared implementation/consumer/independent required layers and owning records agree | NOT RUN; NONE RECORDED | No hidden required FAIL/NOT RUN or scope promotion | Execute/fix/record within actual authorization; mark only earned scope |
| T002/T003 and T004–T009 consume this full frozen server manifest. Pure factory tests do not prove domain posting, current safe publication or accepted replay. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
6. Run independent pure literal/known-vector/import-boundary checks, and name T003/T004–T009 as the actual production consumers still requiring integration.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S02-T001-AC-001 | Same explicit target v1 definitions compiled repeatedly or after permitted current master edits | Identical original descriptors/IDs/keys/array order and V1 canonical intent; no current queries rebuilding old revisions/prices or version-derived identity | V32-06/V32-07; D32 §4 | P11-S02-T001-VERIFY-001 |
| P11-S02-T001-AC-002 | Different/null-provenance or manifest-internal ID/code/tuple/source collision | Preflight identifies conflict; no salting, adoption, overwrite, alternate identity or version bump | V32-01/V32-06; D29/D32 §4 | P11-S02-T001-VERIFY-002 |
| P11-S02-T001-AC-003 | Master/source/embedded and operation/effect mapping inspected | Complete exact D32 recipes, all 34 fixed keys and original action/source/input/revisions; actual HumanRefs derive from source ObjectIds, not PO01/SO01 aliases | V32-06/V32-07; D32 §§4/12 | P11-S02-T001-VERIFY-003 |
| P11-S02-T001-AC-004 | Planned dates/currency and compilation graph inspected | Fixed December 2026 Days, whole units and exact INR minor units; actual accepted/capture times not backdated. No manifest/registry/Node/test-clock code enters client/contracts/public assets | D32 §§4.3/15; AS-018-C01 | P11-S02-T001-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S02-T001-VERIFY-001 — planned assertion | P11-S02-T001-AC-001; V32-06/V32-07; D32 §4 | Independent literal/vector tests; later real accepted replay T010. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Identical original descriptors/IDs/keys/array order and V1 canonical intent; no current queries rebuilding old revisions/prices or version-derived identity | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T001-VERIFY-002 — planned assertion | P11-S02-T001-AC-002; V32-01/V32-06; D29/D32 §4 | Independent generated identity/index inputs plus real collision cases T002/T010. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Preflight identifies conflict; no salting, adoption, overwrite, alternate identity or version bump | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T001-VERIFY-003 — planned assertion | P11-S02-T001-AC-003; V32-06/V32-07; D32 §§4/12 | Literal expected manifests distinct from implementation factory. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Complete exact D32 recipes, all 34 fixed keys and original action/source/input/revisions; actual HumanRefs derive from source ObjectIds, not PO01/SO01 aliases | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T001-VERIFY-004 — planned assertion | P11-S02-T001-AC-004; D32 §§4.3/15; AS-018-C01 | Pure fields/import graph and actual build graph later T015. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Fixed December 2026 Days, whole units and exact INR minor units; actual accepted/capture times not backdated. No manifest/registry/Node/test-clock code enters client/contracts/public assets | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one task, record state/owner/context and single checkbox only after full acceptance | P11-S02-T001; actual AC/VERIFY assertions and sanitized evidence | Planned during authorized implementation; no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S02 contribution/phase-local gates and consolidated status | Actual task/P11-V/exit/consumer/result association | NONE RECORDED; no other sprint or whole phase completed |
| ../../37_Requirements_Traceability_Matrix.md | Bind existing requirement/AS child to actual task/assertion/procedure/evidence | FR-SED-001/002; BR-023/BR-025; AS-016-C01/C03; V32-06/V32-07 | Cross-file actual bindings UNBOUND until recorded |
| Existing ../Evidence/ guide and ../HANDOFF.md | Real revision/date/target/procedure/independent expected-observed/result/limitations and next action | Sanitized actual artifact links; no operation keys/digests/bodies/credentials/session/private dumps | NONE RECORDED; no evidence generated by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/scope decision/blocker is updated at its owner | Exact task/contract/AC impact, preserve prior evidence/history | Conditional later execution; no sibling created/edited now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/runtime/seed/publication/capture executed by authoring | P11-S02-T001-AC-001–P11-S02-T001-AC-004 | Expected assertions planned; no actual runtime observation | NOT RUN | Unassigned/no actual run context; inspect prerequisites before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task execution | NOT STARTED; unassigned; no earned implementation/verification | P11-S02-T001; dependencies and AC/VERIFY above | Full current task scope remains open | Claim only when authorized and dependency-ready; inspect actual implementation/results |
| Receiving owner/current integration | T002/T003 and T004–T009 consume this full frozen server manifest. Pure factory tests do not prove domain posting, current safe publication or accepted replay. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later target/global branches not passed | After earning current scope, record exact interface/evidence/next ready task or precise missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S02-T002

**Build the guarded operator target and mode entry**

- [ ] P11-S02-T002 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Deliver the strict seedDemo operator front door and target-admission interface. Read-only target planning/verification never repairs anything. T009 later wires the complete executor/verifier; apply fails closed before any write until its required complete implementation and recognized plan are present.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Deliver the strict seedDemo operator front door and target-admission interface. Read-only target planning/verification never repairs anything. T009 later wires the complete executor/verifier; apply fails closed before any write until its required complete implementation and recognized plan are present. | FR-SED-001/002; AS-016-C04/C05; V32-01; V35-07 |
| Explicit remaining boundary | T003 analyzes admissible targets; T009 supplies actual ordered apply/full verify. No public binding or script invocation is created by authoring. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SED-001/002; AS-016-C04/C05; V32-01; V35-07 | D32 §3; D35 §10 target descriptor/modes/publication; D12 private provisioning; D31 trusted operator boundary | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T002-AC-001–P11-S02-T002-AC-005 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T002-AC-001–P11-S02-T002-AC-005 | T003 analyzes admissible targets; T009 supplies actual ordered apply/full verify. No public binding or script invocation is created by authoring. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T001 | entry | Compile the exact server-only sample manifest and identities | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| Exact target/operator or isolated test/browser resources and current instructions | before actual write/test/public response action | Explicit safe scope/topology/schema/index/session/private separation/publication state and genuine D31 controls as affected | NOT RUN; no target/action executed by this request | No private/deployed fallback, public selector authority or sample login | Qualify readiness before actual action; verification's own future output is earned after procedure |
| P11-S02-T002 required AC/VERIFY and records | exit | All declared implementation/consumer/independent required layers and owning records agree | NOT RUN; NONE RECORDED | No hidden required FAIL/NOT RUN or scope promotion | Execute/fix/record within actual authorization; mark only earned scope |
| T003 analyzes admissible targets; T009 supplies actual ordered apply/full verify. No public binding or script invocation is created by authoring. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
7. Run real guarded CLI/target/read-only tests on isolated replica fixtures, preserving complete before/after private/auth-session/schema/business/control snapshots without logging secrets.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S02-T002-VERIFY-001 — planned assertion | P11-S02-T002-AC-001; V32-01; V35-07; AS-016-C05 | Actual CLI/owned target guard tests. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Safe exit 2 target/config failure before writes; self-hashed current config or DB-name substring is insufficient proof | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T002-VERIFY-002 — planned assertion | P11-S02-T002-AC-002; V32-01; D32 §3 | Real isolated root/schema/index/collision fixtures. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Preserve actual state and fail before new dependent writes; no auto-upgrade/reactivate/adopt/reprice or fallback workspace | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T002-VERIFY-003 — planned assertion | P11-S02-T002-AC-003; AS-016-C05; V32-01/V32-03 | Actual entry/CLI and coherent metadata/state before-after. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | No business/index/control/credential/auth-session write or implicit provision/seed/reset; missing apply capability fails closed, not partial success | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T002-VERIFY-004 — planned assertion | P11-S02-T002-AC-004; AS-016-C04/C05; D31 §6 | Real target/context admission; normal write integration T009. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Trusted explicit target and seed actor userId=null admitted only to declared normal services; no sample owner/session/login or private mutation | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T002-VERIFY-005 — planned assertion | P11-S02-T002-AC-005; D35 §10; AS-018-C05 | Actual CLI outcomes and synthetic secret sentinels. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Exit 0 only requested assertions met; 3 drift/conflict; 1 other execution failure; sanitized fingerprint/category output, no URI/password/key/payload/session dump | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one task, record state/owner/context and single checkbox only after full acceptance | P11-S02-T002; actual AC/VERIFY assertions and sanitized evidence | Planned during authorized implementation; no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S02 contribution/phase-local gates and consolidated status | Actual task/P11-V/exit/consumer/result association | NONE RECORDED; no other sprint or whole phase completed |
| ../../37_Requirements_Traceability_Matrix.md | Bind existing requirement/AS child to actual task/assertion/procedure/evidence | FR-SED-001/002; AS-016-C04/C05; V32-01; V35-07 | Cross-file actual bindings UNBOUND until recorded |
| Existing ../Evidence/ guide and ../HANDOFF.md | Real revision/date/target/procedure/independent expected-observed/result/limitations and next action | Sanitized actual artifact links; no operation keys/digests/bodies/credentials/session/private dumps | NONE RECORDED; no evidence generated by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/scope decision/blocker is updated at its owner | Exact task/contract/AC impact, preserve prior evidence/history | Conditional later execution; no sibling created/edited now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/runtime/seed/publication/capture executed by authoring | P11-S02-T002-AC-001–P11-S02-T002-AC-005 | Expected assertions planned; no actual runtime observation | NOT RUN | Unassigned/no actual run context; inspect prerequisites before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task execution | NOT STARTED; unassigned; no earned implementation/verification | P11-S02-T002; dependencies and AC/VERIFY above | Full current task scope remains open | Claim only when authorized and dependency-ready; inspect actual implementation/results |
| Receiving owner/current integration | T003 analyzes admissible targets; T009 supplies actual ordered apply/full verify. No public binding or script invocation is created by authoring. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later target/global branches not passed | After earning current scope, record exact interface/evidence/next ready task or precise missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S02-T003

**Analyze complete known state and preserve resumable intent**

- [ ] P11-S02-T003 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Implement the read-only whole-known-state analyzer before any new seed step. Recognize exact completed state or unchanged prefix, distinguish preserved legitimate drift from integrity failure and uncertain or unprovable history, and produce only the original next descriptors. This is the safety producer for T009, not a baseline-restoring upsert loop.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Implement the read-only whole-known-state analyzer before any new seed step. Recognize exact completed state or unchanged prefix, distinguish preserved legitimate drift from integrity failure and uncertain or unprovable history, and produce only the original next descriptors. This is the safety producer for T009, not a baseline-restoring upsert loop. | FR-SED-002; AS-016-C03/C04/C05; V32-03/V32-04/V32-05/V32-07 |
| Explicit remaining boundary | T009 may write only after this analyzer approves its exact current target/prefix. T010 earns comprehensive interruption/drift/concurrency proof. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SED-002; AS-016-C03/C04/C05; V32-03/V32-04/V32-05/V32-07 | D32 §14; D29 immutable provenance/source/effect constraints; D31 §§5–7/15–16 | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T003-AC-001–P11-S02-T003-AC-005 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T003-AC-001–P11-S02-T003-AC-005 | T009 may write only after this analyzer approves its exact current target/prefix. T010 earns comprehensive interruption/drift/concurrency proof. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T001 | entry | Compile the exact server-only sample manifest and identities | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T002 | entry | Build the guarded operator target and mode entry | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| Exact target/operator or isolated test/browser resources and current instructions | before actual write/test/public response action | Explicit safe scope/topology/schema/index/session/private separation/publication state and genuine D31 controls as affected | NOT RUN; no target/action executed by this request | No private/deployed fallback, public selector authority or sample login | Qualify readiness before actual action; verification's own future output is earned after procedure |
| P11-S02-T003 required AC/VERIFY and records | exit | All declared implementation/consumer/independent required layers and owning records agree | NOT RUN; NONE RECORDED | No hidden required FAIL/NOT RUN or scope promotion | Execute/fix/record within actual authorization; mark only earned scope |
| T009 may write only after this analyzer approves its exact current target/prefix. T010 earns comprehensive interruption/drift/concurrency proof. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S02-T003-VERIFY-001 — planned assertion | P11-S02-T003-AC-001; V32-03; D32 §14 | Independent scoped state/hash/control before-after and full verifier T009. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | No missing work and no business/control/timestamp/seed/provenance writes to certify; report exact only after all required literal/source checks | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T003-VERIFY-002 — planned assertion | P11-S02-T003-AC-002; V32-04/V32-07; D32 §14 | Real normal prefixes plus labeled targeted integrity anomalies. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Only original missing next steps eligible; hole/mismatch stops new dependent writes and reports integrity; no effect-by-effect repair | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T003-VERIFY-003 — planned assertion | P11-S02-T003-AC-003; V32-05; AS-016-C03/C04 | Actual trusted synthetic operator/private-owner services; no sample login. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Preserve credentials/plan/currency/user edits and history; classify baseline drift separately from invariant failure; incomplete edited dependencies block resume | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T003-VERIFY-004 — planned assertion | P11-S02-T003-AC-004; V32-05; D32 §14.1 | Independent surviving-history/no-history vectors and real edit sequence. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Historical completion remains unproven; preserve current price, no forced 2000/rebase/new marker or exact-baseline completion claim | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T003-VERIFY-005 — planned assertion | P11-S02-T003-AC-005; V32-07; D31 §§15–16 | Real lookup/transaction/response-loss cases; pure vectors separately labeled. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Unknown remains unresolved; only authorized original frozen reconciliation/replay allowed, never replacement key or absence/time-based rollback claim | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one task, record state/owner/context and single checkbox only after full acceptance | P11-S02-T003; actual AC/VERIFY assertions and sanitized evidence | Planned during authorized implementation; no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S02 contribution/phase-local gates and consolidated status | Actual task/P11-V/exit/consumer/result association | NONE RECORDED; no other sprint or whole phase completed |
| ../../37_Requirements_Traceability_Matrix.md | Bind existing requirement/AS child to actual task/assertion/procedure/evidence | FR-SED-002; AS-016-C03/C04/C05; V32-03/V32-04/V32-05/V32-07 | Cross-file actual bindings UNBOUND until recorded |
| Existing ../Evidence/ guide and ../HANDOFF.md | Real revision/date/target/procedure/independent expected-observed/result/limitations and next action | Sanitized actual artifact links; no operation keys/digests/bodies/credentials/session/private dumps | NONE RECORDED; no evidence generated by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/scope decision/blocker is updated at its owner | Exact task/contract/AC impact, preserve prior evidence/history | Conditional later execution; no sibling created/edited now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/runtime/seed/publication/capture executed by authoring | P11-S02-T003-AC-001–P11-S02-T003-AC-005 | Expected assertions planned; no actual runtime observation | NOT RUN | Unassigned/no actual run context; inspect prerequisites before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task execution | NOT STARTED; unassigned; no earned implementation/verification | P11-S02-T003; dependencies and AC/VERIFY above | Full current task scope remains open | Claim only when authorized and dependency-ready; inspect actual implementation/results |
| Receiving owner/current integration | T009 may write only after this analyzer approves its exact current target/prefix. T010 earns comprehensive interruption/drift/concurrency proof. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later target/global branches not passed | After earning current scope, record exact interface/evidence/next ready task or precise missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S02-T004

**Integrate normal sample masters and the single opening action**

- [ ] P11-S02-T004 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Provide complete trusted normal-service adapters for sample root/masters/unused archives and the one 19-line opening. T009 is the actual ordered production consumer; adapter tests use isolated prefixes/normal services and never run later workflow families out of D32 stage order.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Provide complete trusted normal-service adapters for sample root/masters/unused archives and the one 19-line opening. T009 is the actual ordered production consumer; adapter tests use isolated prefixes/normal services and never run later workflow families out of D32 stage order. | FR-SED-001; FR-INV-004; AS-016-C01/C04; V32-02/V32-06/V32-08 |
| Explicit remaining boundary | T009 consumes these adapters only in S01/S02; full seed baseline/rerun/public readiness remain separate earned outcomes. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SED-001; FR-INV-004; AS-016-C01/C04; V32-02/V32-06/V32-08 | D32 §§5–6/11 S01–S02; D14–17; D29–31; D31 §13 | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T004-AC-001–P11-S02-T004-AC-004 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T004-AC-001–P11-S02-T004-AC-004 | T009 consumes these adapters only in S01/S02; full seed baseline/rerun/public readiness remain separate earned outcomes. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T001 | entry | Compile the exact server-only sample manifest and identities | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T002 | entry | Build the guarded operator target and mode entry | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T003 | entry | Analyze complete known state and preserve resumable intent | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| Exact target/operator or isolated test/browser resources and current instructions | before actual write/test/public response action | Explicit safe scope/topology/schema/index/session/private separation/publication state and genuine D31 controls as affected | NOT RUN; no target/action executed by this request | No private/deployed fallback, public selector authority or sample login | Qualify readiness before actual action; verification's own future output is earned after procedure |
| P11-S02-T004 required AC/VERIFY and records | exit | All declared implementation/consumer/independent required layers and owning records agree | NOT RUN; NONE RECORDED | No hidden required FAIL/NOT RUN or scope promotion | Execute/fix/record within actual authorization; mark only earned scope |
| T009 consumes these adapters only in S01/S02; full seed baseline/rerun/public readiness remain separate earned outcomes. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S02-T004-VERIFY-001 — planned assertion | P11-S02-T004-AC-001; AS-016-C01/C04; D32 §5 | Real services/replica and literal independent expected entities. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Exact D32 fields/IDs/status/revisions/parent-scoped bins and synthetic contact books; no user/session or copied private values | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T004-VERIFY-002 — planned assertion | P11-S02-T004-AC-002; FR-INV-004; V32-02/V32-08; D31 §13 | Real replica transaction and independent contribution/source arithmetic. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | 19 real positive balances/movements and immutable accepted OP01; correct sourceLine/contribution identity, whole units, original currency lock, grouped unitLocked changes | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T004-VERIFY-003 — planned assertion | P11-S02-T004-AC-003; V32-03/V32-07; D31 §13 | Actual exact frozen replay against real accepted history. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Existing accepted result and no new balance/movement/control/currency effect; no new key/virgin-check stock rebuild | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T004-VERIFY-004 — planned assertion | P11-S02-T004-AC-004; V32-01/V32-11; D31 | Actual normal negative/fault cases, not raw positive fixtures. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Normal validation/stock/use guards apply, definite failed action no partial effect; prior committed master prefix remains | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one task, record state/owner/context and single checkbox only after full acceptance | P11-S02-T004; actual AC/VERIFY assertions and sanitized evidence | Planned during authorized implementation; no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S02 contribution/phase-local gates and consolidated status | Actual task/P11-V/exit/consumer/result association | NONE RECORDED; no other sprint or whole phase completed |
| ../../37_Requirements_Traceability_Matrix.md | Bind existing requirement/AS child to actual task/assertion/procedure/evidence | FR-SED-001; FR-INV-004; AS-016-C01/C04; V32-02/V32-06/V32-08 | Cross-file actual bindings UNBOUND until recorded |
| Existing ../Evidence/ guide and ../HANDOFF.md | Real revision/date/target/procedure/independent expected-observed/result/limitations and next action | Sanitized actual artifact links; no operation keys/digests/bodies/credentials/session/private dumps | NONE RECORDED; no evidence generated by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/scope decision/blocker is updated at its owner | Exact task/contract/AC impact, preserve prior evidence/history | Conditional later execution; no sibling created/edited now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/runtime/seed/publication/capture executed by authoring | P11-S02-T004-AC-001–P11-S02-T004-AC-004 | Expected assertions planned; no actual runtime observation | NOT RUN | Unassigned/no actual run context; inspect prerequisites before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task execution | NOT STARTED; unassigned; no earned implementation/verification | P11-S02-T004; dependencies and AC/VERIFY above | Full current task scope remains open | Claim only when authorized and dependency-ready; inspect actual implementation/results |
| Receiving owner/current integration | T009 consumes these adapters only in S01/S02; full seed baseline/rerun/public readiness remain separate earned outcomes. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later target/global branches not passed | After earning current scope, record exact interface/evidence/next ready task or precise missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S02-T005

**Integrate exact purchasing and partial-receipt adapters**

- [ ] P11-S02-T005 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Implement the seven PO/four receipt scenario adapters using normal purchasing services. T009 interleaves SO01/count work and CT06 review at their exact stages; this task must not bulk-run all purchasing before sales/counts or bypass frozen receipt placements.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Implement the seven PO/four receipt scenario adapters using normal purchasing services. T009 interleaves SO01/count work and CT06 review at their exact stages; this task must not bulk-run all purchasing before sales/counts or bypass frozen receipt placements. | FR-SED-001; AS-016-C01/C02; V32-02/V32-08 |
| Explicit remaining boundary | T009 owns exact cross-family ordering. Normal P05 purchasing services retain operation semantics and immediate independent verification. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SED-001; AS-016-C01/C02; V32-02/V32-08 | D32 §§7/11 S03/S05–S07; D18; D29/D30 §9; D31 §9 | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T005-AC-001–P11-S02-T005-AC-004 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T005-AC-001–P11-S02-T005-AC-004 | T009 owns exact cross-family ordering. Normal P05 purchasing services retain operation semantics and immediate independent verification. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T001 | entry | Compile the exact server-only sample manifest and identities | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T003 | entry | Analyze complete known state and preserve resumable intent | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T004 | entry | Integrate normal sample masters and the single opening action | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| Exact target/operator or isolated test/browser resources and current instructions | before actual write/test/public response action | Explicit safe scope/topology/schema/index/session/private separation/publication state and genuine D31 controls as affected | NOT RUN; no target/action executed by this request | No private/deployed fallback, public selector authority or sample login | Qualify readiness before actual action; verification's own future output is earned after procedure |
| P11-S02-T005 required AC/VERIFY and records | exit | All declared implementation/consumer/independent required layers and owning records agree | NOT RUN; NONE RECORDED | No hidden required FAIL/NOT RUN or scope promotion | Execute/fix/record within actual authorization; mark only earned scope |
| T009 owns exact cross-family ordering. Normal P05 purchasing services retain operation semantics and immediate independent verification. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
6. Run normal service/real replica source/amount/snapshot/contribution checks; expose only exact stage callbacks to T009, not a reordered family-wide writer.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S02-T005-AC-001 | Full seven PO/four receipt definitions executed at declared stages | Exact D32 lifecycle/source revisions/quantities/money/header snapshots and generated references; received/closed history never rewritten | AS-016-C02; V32-02 | P11-S02-T005-VERIFY-001 |
| P11-S02-T005-AC-002 | PO01 receipt 60 split 40/20 then close 40 | Two receipt movements plus retained ordered/received/closed quantities; closure no physical effect and no fake ordered 60 rewrite | D32 §7; D18 | P11-S02-T005-VERIFY-002 |
| P11-S02-T005-AC-003 | CT06 reviewed before PO02 received 5 | Receipt changes P02 H 40→45 / revision 2→3; CT06 retains old Reviewed capture39 and becomes stale with no automatic recount/post | D32 §§7/10–11; V32-08 | P11-S02-T005-VERIFY-003 |
| P11-S02-T005-AC-004 | PO06 two distinct receipts, issued-only/Draft/cancelled branches | Four receipts/five positive receipt contributions total; only PO02 P02/SRT 15 and PO03 P04/AMD 12 incoming; other histories zero expected supply | V32-02/V32-10 | P11-S02-T005-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S02-T005-VERIFY-001 — planned assertion | P11-S02-T005-AC-001; AS-016-C02; V32-02 | Independent literal source and BSON/DTO arithmetic on real services. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Exact D32 lifecycle/source revisions/quantities/money/header snapshots and generated references; received/closed history never rewritten | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T005-VERIFY-002 — planned assertion | P11-S02-T005-AC-002; D32 §7; D18 | Real receipt/closure source/effect linkage and replay. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Two receipt movements plus retained ordered/received/closed quantities; closure no physical effect and no fake ordered 60 rewrite | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T005-VERIFY-003 — planned assertion | P11-S02-T005-AC-003; D32 §§7/10–11; V32-08 | T008/T009 composed normal services and independent timestamps/revisions. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Receipt changes P02 H 40→45 / revision 2→3; CT06 retains old Reviewed capture39 and becomes stale with no automatic recount/post | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T005-VERIFY-004 — planned assertion | P11-S02-T005-AC-004; V32-02/V32-10 | Independent source remaining arithmetic; domain query checks later T009/T013. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Four receipts/five positive receipt contributions total; only PO02 P02/SRT 15 and PO03 P04/AMD 12 incoming; other histories zero expected supply | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one task, record state/owner/context and single checkbox only after full acceptance | P11-S02-T005; actual AC/VERIFY assertions and sanitized evidence | Planned during authorized implementation; no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S02 contribution/phase-local gates and consolidated status | Actual task/P11-V/exit/consumer/result association | NONE RECORDED; no other sprint or whole phase completed |
| ../../37_Requirements_Traceability_Matrix.md | Bind existing requirement/AS child to actual task/assertion/procedure/evidence | FR-SED-001; AS-016-C01/C02; V32-02/V32-08 | Cross-file actual bindings UNBOUND until recorded |
| Existing ../Evidence/ guide and ../HANDOFF.md | Real revision/date/target/procedure/independent expected-observed/result/limitations and next action | Sanitized actual artifact links; no operation keys/digests/bodies/credentials/session/private dumps | NONE RECORDED; no evidence generated by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/scope decision/blocker is updated at its owner | Exact task/contract/AC impact, preserve prior evidence/history | Conditional later execution; no sibling created/edited now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/runtime/seed/publication/capture executed by authoring | P11-S02-T005-AC-001–P11-S02-T005-AC-004 | Expected assertions planned; no actual runtime observation | NOT RUN | Unassigned/no actual run context; inspect prerequisites before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task execution | NOT STARTED; unassigned; no earned implementation/verification | P11-S02-T005; dependencies and AC/VERIFY above | Full current task scope remains open | Claim only when authorized and dependency-ready; inspect actual implementation/results |
| Receiving owner/current integration | T009 owns exact cross-family ordering. Normal P05 purchasing services retain operation semantics and immediate independent verification. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later target/global branches not passed | After earning current scope, record exact interface/evidence/next ready task or precise missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S02-T006

**Integrate exact sales, reservation and fulfillment adapters**

- [ ] P11-S02-T006 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Implement eight SO paths with exact normal greedy reservations, pick acknowledgements, full shipments and cancellation returns. Preserve saved Draft shortage/shipping examples without deliberately posting invalid confirmations or fabricating failure records.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Implement eight SO paths with exact normal greedy reservations, pick acknowledgements, full shipments and cancellation returns. Preserve saved Draft shortage/shipping examples without deliberately posting invalid confirmations or fabricating failure records. | FR-SED-001; AS-016-C01/C02; V32-02/V32-08 |
| Explicit remaining boundary | T009 interleaves SO01 then CT01 and later S08. Partial sales shipments/split fulfillment/returns remain excluded. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SED-001; AS-016-C01/C02; V32-02/V32-08 | D32 §§8/11 S04/S08; D19/D20; D29/D30 §10; D31 §10 | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T006-AC-001–P11-S02-T006-AC-004 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T006-AC-001–P11-S02-T006-AC-004 | T009 interleaves SO01 then CT01 and later S08. Partial sales shipments/split fulfillment/returns remain excluded. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T001 | entry | Compile the exact server-only sample manifest and identities | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T003 | entry | Analyze complete known state and preserve resumable intent | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T004 | entry | Integrate normal sample masters and the single opening action | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T005 | entry | Integrate exact purchasing and partial-receipt adapters | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| Exact target/operator or isolated test/browser resources and current instructions | before actual write/test/public response action | Explicit safe scope/topology/schema/index/session/private separation/publication state and genuine D31 controls as affected | NOT RUN; no target/action executed by this request | No private/deployed fallback, public selector authority or sample login | Qualify readiness before actual action; verification's own future output is earned after procedure |
| P11-S02-T006 required AC/VERIFY and records | exit | All declared implementation/consumer/independent required layers and owning records agree | NOT RUN; NONE RECORDED | No hidden required FAIL/NOT RUN or scope promotion | Execute/fix/record within actual authorization; mark only earned scope |
| T009 interleaves SO01 then CT01 and later S08. Partial sales shipments/split fulfillment/returns remain excluded. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
6. Prove two shipments, seven reservation statuses, 22 source events and preserved SO01 price 1800 after later catalog edit. T009 supplies final exact ordered context.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S02-T006-AC-001 | SO01/SO07 confirm/pick/full ship and other exact SO paths | Eight SO final revisions/states; seven reservations active 3 / consumed 2 / released 2, two shipments and 22 events with exact source/quantity identity | AS-016-C02; V32-02/V32-08 | P11-S02-T006-VERIFY-001 |
| P11-S02-T006-AC-002 | SO04 shortage and SO08 no shipping saved Drafts | No allocations/reservations/invalid accepted command/failure row; real read preview reflects shortage/setup; no locally simulated acceptance | D32 §8; D19 | P11-S02-T006-VERIFY-002 |
| P11-S02-T006-AC-003 | SO05 unpicked and SO06 picked cancellation | Exact release/return acknowledgements and source history, H unchanged by return/release/pick, no pseudo physical movements | D32 §8; D20 | P11-S02-T006-VERIFY-003 |
| P11-S02-T006-AC-004 | SO01 price snapshot versus final P01 catalog edit | Historical 1800 price retained with exact totals/INR; no future default lookup or snapshot rewrite | D32 §§8/11; AS-016-C02 | P11-S02-T006-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S02-T006-VERIFY-001 — planned assertion | P11-S02-T006-AC-001; AS-016-C02; V32-02/V32-08 | Real normal services/replica with independent literal allocation/event expectations. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Eight SO final revisions/states; seven reservations active 3 / consumed 2 / released 2, two shipments and 22 events with exact source/quantity identity | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T006-VERIFY-002 — planned assertion | P11-S02-T006-AC-002; D32 §8; D19 | Independent complete stock/commitment/source before-after. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | No allocations/reservations/invalid accepted command/failure row; real read preview reflects shortage/setup; no locally simulated acceptance | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T006-VERIFY-003 — planned assertion | P11-S02-T006-AC-003; D32 §8; D20 | Real reservation/event/physical source reconciliation. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Exact release/return acknowledgements and source history, H unchanged by return/release/pick, no pseudo physical movements | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T006-VERIFY-004 — planned assertion | P11-S02-T006-AC-004; D32 §§8/11; AS-016-C02 | Independent source fields/money values before-after T008/T009. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Historical 1800 price retained with exact totals/INR; no future default lookup or snapshot rewrite | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one task, record state/owner/context and single checkbox only after full acceptance | P11-S02-T006; actual AC/VERIFY assertions and sanitized evidence | Planned during authorized implementation; no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S02 contribution/phase-local gates and consolidated status | Actual task/P11-V/exit/consumer/result association | NONE RECORDED; no other sprint or whole phase completed |
| ../../37_Requirements_Traceability_Matrix.md | Bind existing requirement/AS child to actual task/assertion/procedure/evidence | FR-SED-001; AS-016-C01/C02; V32-02/V32-08 | Cross-file actual bindings UNBOUND until recorded |
| Existing ../Evidence/ guide and ../HANDOFF.md | Real revision/date/target/procedure/independent expected-observed/result/limitations and next action | Sanitized actual artifact links; no operation keys/digests/bodies/credentials/session/private dumps | NONE RECORDED; no evidence generated by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/scope decision/blocker is updated at its owner | Exact task/contract/AC impact, preserve prior evidence/history | Conditional later execution; no sibling created/edited now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/runtime/seed/publication/capture executed by authoring | P11-S02-T006-AC-001–P11-S02-T006-AC-004 | Expected assertions planned; no actual runtime observation | NOT RUN | Unassigned/no actual run context; inspect prerequisites before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task execution | NOT STARTED; unassigned; no earned implementation/verification | P11-S02-T006; dependencies and AC/VERIFY above | Full current task scope remains open | Claim only when authorized and dependency-ready; inspect actual implementation/results |
| Receiving owner/current integration | T009 interleaves SO01 then CT01 and later S08. Partial sales shipments/split fulfillment/returns remain excluded. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later target/global branches not passed | After earning current scope, record exact interface/evidence/next ready task or precise missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S02-T007

**Integrate exact transfer and unavailable-transit adapters**

- [ ] P11-S02-T007 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Provide normal Pro transfer descriptors for all four sample states with real dispatch/full receipt and source/placement identity. Keep unresolved TR02 transit unavailable at both warehouses and retain TR03 Draft; the sample intentionally blocks downgrade.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Provide normal Pro transfer descriptors for all four sample states with real dispatch/full receipt and source/placement identity. Keep unresolved TR02 transit unavailable at both warehouses and retain TR03 Draft; the sample intentionally blocks downgrade. | FR-SED-001; AS-016-C02; V32-02/V32-08 |
| Explicit remaining boundary | T009 consumes S09 callbacks; full inter-warehouse semantics remain owned by P08 and must already be independently verified. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SED-001; AS-016-C02; V32-02/V32-08 | D32 §§9/11 S09; D21; D29/D30 §11; D31 §11 | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T007-AC-001–P11-S02-T007-AC-004 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T007-AC-001–P11-S02-T007-AC-004 | T009 consumes S09 callbacks; full inter-warehouse semantics remain owned by P08 and must already be independently verified. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T001 | entry | Compile the exact server-only sample manifest and identities | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T003 | entry | Analyze complete known state and preserve resumable intent | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T004 | entry | Integrate normal sample masters and the single opening action | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T006 | entry | Integrate exact sales, reservation and fulfillment adapters | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| Exact target/operator or isolated test/browser resources and current instructions | before actual write/test/public response action | Explicit safe scope/topology/schema/index/session/private separation/publication state and genuine D31 controls as affected | NOT RUN; no target/action executed by this request | No private/deployed fallback, public selector authority or sample login | Qualify readiness before actual action; verification's own future output is earned after procedure |
| P11-S02-T007 required AC/VERIFY and records | exit | All declared implementation/consumer/independent required layers and owning records agree | NOT RUN; NONE RECORDED | No hidden required FAIL/NOT RUN or scope promotion | Execute/fix/record within actual authorization; mark only earned scope |
| T009 consumes S09 callbacks; full inter-warehouse semantics remain owned by P08 and must already be independently verified. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S02-T007-VERIFY-001 — planned assertion | P11-S02-T007-AC-001; D32 §9; V32-08 | Real normal transfer services/replica; independent per-bin signed contributions. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Two genuine immutable opposite legs conserve eight P03 units, source/destination identity and current source revision exact; no double receipt or sales reservation consumption | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T007-VERIFY-002 — planned assertion | P11-S02-T007-AC-002; D32 §9; V32-02/V32-10 | Independent source/transit/balance/report observations. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | P06 source reduces five; one unresolved transit 5 counted once; AMD physical 10 unaffected and transit unavailable at both locations | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T007-VERIFY-003 — planned assertion | P11-S02-T007-AC-003; D32 §9; AS-016-C02 | Real services and complete changed-set projection. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | No physical movement/reservation/transit/receipt record; exact state/revisions/unused placements | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T007-VERIFY-004 — planned assertion | P11-S02-T007-AC-004; D24/D32 §9; V32-08 | Normal domain/history review; equivalent private policy test separate. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Preserve valid combined downgrade blockers and domain archive guards; no source rewrite or illegal archive to make sample eligible | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one task, record state/owner/context and single checkbox only after full acceptance | P11-S02-T007; actual AC/VERIFY assertions and sanitized evidence | Planned during authorized implementation; no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S02 contribution/phase-local gates and consolidated status | Actual task/P11-V/exit/consumer/result association | NONE RECORDED; no other sprint or whole phase completed |
| ../../37_Requirements_Traceability_Matrix.md | Bind existing requirement/AS child to actual task/assertion/procedure/evidence | FR-SED-001; AS-016-C02; V32-02/V32-08 | Cross-file actual bindings UNBOUND until recorded |
| Existing ../Evidence/ guide and ../HANDOFF.md | Real revision/date/target/procedure/independent expected-observed/result/limitations and next action | Sanitized actual artifact links; no operation keys/digests/bodies/credentials/session/private dumps | NONE RECORDED; no evidence generated by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/scope decision/blocker is updated at its owner | Exact task/contract/AC impact, preserve prior evidence/history | Conditional later execution; no sibling created/edited now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/runtime/seed/publication/capture executed by authoring | P11-S02-T007-AC-001–P11-S02-T007-AC-004 | Expected assertions planned; no actual runtime observation | NOT RUN | Unassigned/no actual run context; inspect prerequisites before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task execution | NOT STARTED; unassigned; no earned implementation/verification | P11-S02-T007; dependencies and AC/VERIFY above | Full current task scope remains open | Claim only when authorized and dependency-ready; inspect actual implementation/results |
| Receiving owner/current integration | T009 consumes S09 callbacks; full inter-warehouse semantics remain owned by P08 and must already be independently verified. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later target/global branches not passed | After earning current scope, record exact interface/evidence/next ready task or precise missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S02-T008

**Integrate count, durable-zero and historical-price adapters**

- [ ] P11-S02-T008 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Provide exact normal count create/entry/review/post/cancel and final P01 price-edit adapters. T009 calls them at S04, S05 and S10–S11, never reorders all counts to the end. Preserve stale/floor-blocked Reviewed work and distinguish real durable zero from absent derived zero.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Provide exact normal count create/entry/review/post/cancel and final P01 price-edit adapters. T009 calls them at S04, S05 and S10–S11, never reorders all counts to the end. Preserve stale/floor-blocked Reviewed work and distinguish real durable zero from absent derived zero. | FR-SED-001/002; AS-016-C01/C02; V32-02/V32-08 |
| Explicit remaining boundary | T009 composes all count stages in exact D32 order; T003/T010 preserve historically unprovable overwritten final metadata edits. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SED-001/002; AS-016-C01/C02; V32-02/V32-08 | D32 §§10–11; D22/D14; D29/D30 §§8/11; D31 §§12/14 | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T008-AC-001–P11-S02-T008-AC-005 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T008-AC-001–P11-S02-T008-AC-005 | T009 composes all count stages in exact D32 order; T003/T010 preserve historically unprovable overwritten final metadata edits. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T001 | entry | Compile the exact server-only sample manifest and identities | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T003 | entry | Analyze complete known state and preserve resumable intent | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T004 | entry | Integrate normal sample masters and the single opening action | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T005 | entry | Integrate exact purchasing and partial-receipt adapters | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T006 | entry | Integrate exact sales, reservation and fulfillment adapters | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T007 | entry | Integrate exact transfer and unavailable-transit adapters | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| Exact target/operator or isolated test/browser resources and current instructions | before actual write/test/public response action | Explicit safe scope/topology/schema/index/session/private separation/publication state and genuine D31 controls as affected | NOT RUN; no target/action executed by this request | No private/deployed fallback, public selector authority or sample login | Qualify readiness before actual action; verification's own future output is earned after procedure |
| P11-S02-T008 required AC/VERIFY and records | exit | All declared implementation/consumer/independent required layers and owning records agree | NOT RUN; NONE RECORDED | No hidden required FAIL/NOT RUN or scope promotion | Execute/fix/record within actual authorization; mark only earned scope |
| T009 composes all count stages in exact D32 order; T003/T010 preserve historically unprovable overwritten final metadata edits. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
7. Run exact normal service/replica source/snapshot/freshness/no-effect assertions; never set revisions/counters to match table literals.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S02-T008-VERIFY-001 — planned assertion | P11-S02-T008-AC-001; D32 §10; V32-08 | Real services/replica with independent prior source and signed effect. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Normal -1 adjustment only, exact source/line/reason/review and H 9 / revision 5; no unreviewed count or copied baseline stock row | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T008-VERIFY-002 — planned assertion | P11-S02-T008-AC-002; D32 §10; V32-02/V32-10 | Actual normal absent tuple controls and source/accepted evidence. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Both post normally with no movement; CT08 creates one real P11/AMD balance revision 2 / firstUse=count.post, product use locked; P11/SRT stays absent | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T008-VERIFY-003 — planned assertion | P11-S02-T008-AC-003; AS-016-C02; D32 §10 | Literal independent source/reservation/freshness cases, normal reads later. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Fresh Reviewed, unentered Draft, floor-blocked Reviewed with SO03 link, historically Reviewed-now-stale and cancelled states exact; no fake failure record/automatic review/recount/stock edit | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T008-VERIFY-004 — planned assertion | P11-S02-T008-AC-004; D32 §11 S11; V32-02/V32-05 | Real normal metadata edit and independent historical money fields. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Current default 2000/product revision 3; SO01 snapshot 1800 unchanged; no movement/source-event/currency-lock rewrite | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T008-VERIFY-005 — planned assertion | P11-S02-T008-AC-005; V32-03/V32-07; D31 §12 | Real exact replay and negative new-action cases. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Exact accepted identity reconciles without duplicate effect/freshness; new invalid command rejected; no counter/snapshot/firstUse reset or forced baseline | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one task, record state/owner/context and single checkbox only after full acceptance | P11-S02-T008; actual AC/VERIFY assertions and sanitized evidence | Planned during authorized implementation; no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S02 contribution/phase-local gates and consolidated status | Actual task/P11-V/exit/consumer/result association | NONE RECORDED; no other sprint or whole phase completed |
| ../../37_Requirements_Traceability_Matrix.md | Bind existing requirement/AS child to actual task/assertion/procedure/evidence | FR-SED-001/002; AS-016-C01/C02; V32-02/V32-08 | Cross-file actual bindings UNBOUND until recorded |
| Existing ../Evidence/ guide and ../HANDOFF.md | Real revision/date/target/procedure/independent expected-observed/result/limitations and next action | Sanitized actual artifact links; no operation keys/digests/bodies/credentials/session/private dumps | NONE RECORDED; no evidence generated by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/scope decision/blocker is updated at its owner | Exact task/contract/AC impact, preserve prior evidence/history | Conditional later execution; no sibling created/edited now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/runtime/seed/publication/capture executed by authoring | P11-S02-T008-AC-001–P11-S02-T008-AC-005 | Expected assertions planned; no actual runtime observation | NOT RUN | Unassigned/no actual run context; inspect prerequisites before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task execution | NOT STARTED; unassigned; no earned implementation/verification | P11-S02-T008; dependencies and AC/VERIFY above | Full current task scope remains open | Claim only when authorized and dependency-ready; inspect actual implementation/results |
| Receiving owner/current integration | T009 composes all count stages in exact D32 order; T003/T010 preserve historically unprovable overwritten final metadata edits. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later target/global branches not passed | After earning current scope, record exact interface/evidence/next ready task or precise missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S02-T009

**Deliver ordered apply and independent full read-only verification**

- [ ] P11-S02-T009 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Wire the actual CLI to the complete analyzer, normal-service adapters and independent literal verifier. Apply is verify-or-resume under exact S00–S12 order, each action separately atomic; plan/verify and complete exact rerun write nothing. Complete baseline means every required field/source/identity/invariant, not only counts.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Wire the actual CLI to the complete analyzer, normal-service adapters and independent literal verifier. Apply is verify-or-resume under exact S00–S12 order, each action separately atomic; plan/verify and complete exact rerun write nothing. Complete baseline means every required field/source/identity/invariant, not only counts. | FR-SED-001/002; FR-DEM-001; AS-016-C01–C05; V32-01–V32-10 |
| Explicit remaining boundary | T010 expands every-boundary interruption/fault/concurrency/preservation proof. T011/T012/T017 consume verified sample only within explicit current scope. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SED-001/002; FR-DEM-001; AS-016-C01–C05; V32-01–V32-10 | D32 §§5–14/17; D35 §10; D29/D31; P11-V08–P11-V17 | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T009-AC-001–P11-S02-T009-AC-006 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T009-AC-001–P11-S02-T009-AC-006 | T010 expands every-boundary interruption/fault/concurrency/preservation proof. T011/T012/T017 consume verified sample only within explicit current scope. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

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
| Exact target/operator or isolated test/browser resources and current instructions | before actual write/test/public response action | Explicit safe scope/topology/schema/index/session/private separation/publication state and genuine D31 controls as affected | NOT RUN; no target/action executed by this request | No private/deployed fallback, public selector authority or sample login | Qualify readiness before actual action; verification's own future output is earned after procedure |
| P11-S02-T009 required AC/VERIFY and records | exit | All declared implementation/consumer/independent required layers and owning records agree | NOT RUN; NONE RECORDED | No hidden required FAIL/NOT RUN or scope promotion | Execute/fix/record within actual authorization; mark only earned scope |
| T010 expands every-boundary interruption/fault/concurrency/preservation proof. T011/T012/T017 consume verified sample only within explicit current scope. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
8. Run complete actual CLI/API-service/replica baseline/read/no-effect checks while unpublished; successful local seed is not published demo/capture/restore or release proof.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S02-T009-VERIFY-001 — planned assertion | P11-S02-T009-AC-001; V32-02/V32-06/V32-08; AS-016-C01/C02 | Actual CLI/normal services/replica with independent literal tables. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | All D32 master/source/status/revision/money/identity/BSON/actor/time/use/lock fields exact and independently reconciled; 34 accepted only, 30 movements, 23 balances, no fake completion/source state | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T009-VERIFY-002 — planned assertion | P11-S02-T009-AC-002; V32-08; D32 §13 | Independent arithmetic/relation queries, not reports compared with themselves. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | H=sum accepted signed contributions, R=active matching reservations, no double shipment/receipt/transit, exact immutable source/result IDs/stamps and historical snapshots | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T009-VERIFY-003 — planned assertion | P11-S02-T009-AC-003; V32-10; D32 §13 | Actual canonical API/query outputs and independent expected IDs/quantities. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | 25 rows=23 real including P11/AMD zero+P01/AMD and P11/SRT derived zero; low6 SKU/7 pairs/SRT1/AMD6; receipt2(1/1), awaiting dispatch 2 (2/0), incoming 15/12, P06 transit 5 separate | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T009-VERIFY-004 — planned assertion | P11-S02-T009-AC-004; V32-10; D32 §§4.3/13/16 | Actual scoped reads and independently recorded execution instants. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | 30 movements pages 25 + 5, correct source/warehouse filters, recent≤10 postedAt/ID; no assumed hash chronology, arbitrary Today fixture or static26/three-movement illustration equality | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T009-VERIFY-005 — planned assertion | P11-S02-T009-AC-005; V32-03; AS-016-C03/C05 | Complete before-after scoped projections/hashes/material and control fields. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | No added/updated/deleted business/control/time/revision/provenance/key/stock/schema/auth-session rows; exit0 means only requested assertions, no repair or seal write | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T009-VERIFY-006 — planned assertion | P11-S02-T009-AC-006; V32-04/V32-05/V32-11; D32 §14 | Real action faults/normal edits plus T003 analyzer. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Earlier committed prefix remains, no whole-run rollback claim/reset/upsert restoration; exact classification/next original step or blocker, unsafe/incomplete sample not published | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one task, record state/owner/context and single checkbox only after full acceptance | P11-S02-T009; actual AC/VERIFY assertions and sanitized evidence | Planned during authorized implementation; no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S02 contribution/phase-local gates and consolidated status | Actual task/P11-V/exit/consumer/result association | NONE RECORDED; no other sprint or whole phase completed |
| ../../37_Requirements_Traceability_Matrix.md | Bind existing requirement/AS child to actual task/assertion/procedure/evidence | FR-SED-001/002; FR-DEM-001; AS-016-C01–C05; V32-01–V32-10 | Cross-file actual bindings UNBOUND until recorded |
| Existing ../Evidence/ guide and ../HANDOFF.md | Real revision/date/target/procedure/independent expected-observed/result/limitations and next action | Sanitized actual artifact links; no operation keys/digests/bodies/credentials/session/private dumps | NONE RECORDED; no evidence generated by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/scope decision/blocker is updated at its owner | Exact task/contract/AC impact, preserve prior evidence/history | Conditional later execution; no sibling created/edited now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/runtime/seed/publication/capture executed by authoring | P11-S02-T009-AC-001–P11-S02-T009-AC-006 | Expected assertions planned; no actual runtime observation | NOT RUN | Unassigned/no actual run context; inspect prerequisites before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task execution | NOT STARTED; unassigned; no earned implementation/verification | P11-S02-T009; dependencies and AC/VERIFY above | Full current task scope remains open | Claim only when authorized and dependency-ready; inspect actual implementation/results |
| Receiving owner/current integration | T010 expands every-boundary interruption/fault/concurrency/preservation proof. T011/T012/T017 consume verified sample only within explicit current scope. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later target/global branches not passed | After earning current scope, record exact interface/evidence/next ready task or precise missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S02-T010

**Qualify rerun, interruption, preserved edits and seed contention**

- [ ] P11-S02-T010 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Earn complete integrated seed resumption/preservation/failure evidence over actual normal services, beyond immediate adapter tests. Cover every committed boundary including non-keyed steps and zeros; preserve unknown original outcomes and legitimate private/sample edits without weakening history.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Earn complete integrated seed resumption/preservation/failure evidence over actual normal services, beyond immediate adapter tests. Cover every committed boundary including non-keyed steps and zeros; preserve unknown original outcomes and legitimate private/sample edits without weakening history. | FR-SED-002; NFR-005/012/014/015; AS-016-C03–C05; V32-03–V32-07/V32-11 |
| Explicit remaining boundary | P12 later global/driver topology qualification remains separate; all required current normal seed cases must pass here before S02 completion. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SED-002; NFR-005/012/014/015; AS-016-C03–C05; V32-03–V32-07/V32-11 | D32 §14/17; D31 §§4–7/13/15–17; D34 V34-20/V34-21; P11-V12–P11-V16 | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T010-AC-001–P11-S02-T010-AC-006 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T010-AC-001–P11-S02-T010-AC-006 | P12 later global/driver topology qualification remains separate; all required current normal seed cases must pass here before S02 completion. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T003 | entry | Analyze complete known state and preserve resumable intent | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T009 | entry | Deliver ordered apply and independent full read-only verification | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| Exact target/operator or isolated test/browser resources and current instructions | before actual write/test/public response action | Explicit safe scope/topology/schema/index/session/private separation/publication state and genuine D31 controls as affected | NOT RUN; no target/action executed by this request | No private/deployed fallback, public selector authority or sample login | Qualify readiness before actual action; verification's own future output is earned after procedure |
| P11-S02-T010 required AC/VERIFY and records | exit | All declared implementation/consumer/independent required layers and owning records agree | NOT RUN; NONE RECORDED | No hidden required FAIL/NOT RUN or scope promotion | Execute/fix/record within actual authorization; mark only earned scope |
| P12 later global/driver topology qualification remains separate; all required current normal seed cases must pass here before S02 completion. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/seed.rerun.test.ts; seed.resume.test.ts; seed.preservation.test.ts; seed.concurrency.test.ts | Planned, inspect existing test naming/harness first | Full normal CLI/driver/source prefix, replay, drift/private/no-effect/fault/overlap assertions | Owned isolated replica, genuine normal producer services |
| backend/src/scripts/seedData/ analyzer/orchestrator/adapters as affected | Implementation from T001–T009 | Fix actual source/control/identity/outcome defects exposed by integrated assertions | One canonical executor, no test-only repair |
| backend/tests/support/replicaSet.ts; existing fault/target helpers | Existing concurrent foundation work; preserve | Separate sessions/pre-exclusive barriers/commit response faults/settled guarded cleanup | Never private/deployed data |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect current real replica harness/constraints/normal producers and safe synthetic ownership. Use independent literal source/effect/private baselines and preserve prior valid scoped evidence.
2. Interrupt after each committed manifest boundary, including root/master/Draft/create/capture/save/review, original keyed commit-before-response, zero post and final metadata save; restart actual CLI with same definitions/target.
3. Verify only original frozen descriptors/IDs/CAS/revisions are used, accepted evidence reconciled before new gates, duplicates add no effect/control and missing key/time does not prove failure.
4. Repeat complete unchanged modes and later permitted edits/archives/additional valid source work; protect private owner credentials/name/plan/currency/history and classify overwritten non-keyed completion as unprovable.
5. Inject faults at every affected required control/source/balance/reservation/movement/use/currency/accepted boundary, unknown commit/store outage and malformed/integrity holes; assert action atomicity, earlier prefix retained and no repair.
6. Overlap two normal setup/resume writers before genuine exclusive boundary with separate sessions, both legal orders and at least ten fresh critical repetitions under D34. Assert canonical root/identity/effect uniqueness, no unbounded retry/deadlock/false publish.
7. Measure required action limits, settle all in-flight work before isolated cleanup, fix and rerun affected failures, record exact context/expected-observed/limits without keys, payloads or secrets.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S02-T010-AC-001 | Every declared committed boundary interrupted, including commit-before-response/count review/zero/final price | Explicit rerun reaches same valid accepted manifest from recognized unchanged prefix, no replacement key/duplicate source/stock/reservation/movement/freshness or whole-run rollback claim | V32-04/V32-07; AS-016-C03 | P11-S02-T010-VERIFY-001 |
| P11-S02-T010-AC-002 | Exact complete apply/plan/verify repeated under quiescence | Full scoped records/counters/revisions/time/provenance/schema/auth-session unchanged, no hidden completion marker or no-op fence write | V32-03 | P11-S02-T010-VERIFY-002 |
| P11-S02-T010-AC-003 | Normal permitted sample/private edits and incomplete edited dependency | All accepted changes/credentials/private Pro/locks/history preserved; completed drift distinct from exact baseline, unsafe public content unavailable, incomplete dependency stops new writes | V32-05; AS-016-C03/C04 | P11-S02-T010-VERIFY-003 |
| P11-S02-T010-AC-004 | Final non-keyed metadata postcondition overwritten or original store outcome unavailable | Unprovable/unknown remains honest, no restore-to-2000/rebase/adopt/force completion or absence-based no-effect claim | V32-05/V32-07; D32 §14 | P11-S02-T010-VERIFY-004 |
| P11-S02-T010-AC-005 | Two valid normal setup/resume attempts overlap and required action fault occurs | One canonical identity/effect, genuine controls/unique constraints/order; definite failed action fully aborts while prior prefix survives; unknown not mislabeled aborted | V32-11; V34-20/V34-21 | P11-S02-T010-VERIFY-005 |
| P11-S02-T010-AC-006 | Hole/accepted-source-effect mismatch/collision/version/control limit detected | No catch-skip-repair/reset/new key/extra opening or partial public success; bounded fail-safe plan/next action and cleanup after active work settles | V32-01/V32-11 | P11-S02-T010-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S02-T010-VERIFY-001 — planned assertion | P11-S02-T010-AC-001; V32-04/V32-07; AS-016-C03 | Actual CLI/real replica/driver-normal service faults; per-boundary case register. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Explicit rerun reaches same valid accepted manifest from recognized unchanged prefix, no replacement key/duplicate source/stock/reservation/movement/freshness or whole-run rollback claim | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T010-VERIFY-002 — planned assertion | P11-S02-T010-AC-002; V32-03 | Independent complete before-after hashes/projections, not dry-run label. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Full scoped records/counters/revisions/time/provenance/schema/auth-session unchanged, no hidden completion marker or no-op fence write | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T010-VERIFY-003 — planned assertion | P11-S02-T010-AC-003; V32-05; AS-016-C03/C04 | Trusted isolated operator/owner services, protected boolean/hash comparisons. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | All accepted changes/credentials/private Pro/locks/history preserved; completed drift distinct from exact baseline, unsafe public content unavailable, incomplete dependency stops new writes | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T010-VERIFY-004 — planned assertion | P11-S02-T010-AC-004; V32-05/V32-07; D32 §14 | Actual edit/response-loss sequence with independent surviving evidence. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Unprovable/unknown remains honest, no restore-to-2000/rebase/adopt/force completion or absence-based no-effect claim | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T010-VERIFY-005 — planned assertion | P11-S02-T010-AC-005; V32-11; V34-20/V34-21 | Real separate sessions/pre-gate overlap/≥10 critical repetitions and write-boundary faults. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | One canonical identity/effect, genuine controls/unique constraints/order; definite failed action fully aborts while prior prefix survives; unknown not mislabeled aborted | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T010-VERIFY-006 — planned assertion | P11-S02-T010-AC-006; V32-01/V32-11 | Independent labeled targeted anomaly and actual runner/resource failure cases. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | No catch-skip-repair/reset/new key/extra opening or partial public success; bounded fail-safe plan/next action and cleanup after active work settles | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one task, record state/owner/context and single checkbox only after full acceptance | P11-S02-T010; actual AC/VERIFY assertions and sanitized evidence | Planned during authorized implementation; no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S02 contribution/phase-local gates and consolidated status | Actual task/P11-V/exit/consumer/result association | NONE RECORDED; no other sprint or whole phase completed |
| ../../37_Requirements_Traceability_Matrix.md | Bind existing requirement/AS child to actual task/assertion/procedure/evidence | FR-SED-002; NFR-005/012/014/015; AS-016-C03–C05; V32-03–V32-07/V32-11 | Cross-file actual bindings UNBOUND until recorded |
| Existing ../Evidence/ guide and ../HANDOFF.md | Real revision/date/target/procedure/independent expected-observed/result/limitations and next action | Sanitized actual artifact links; no operation keys/digests/bodies/credentials/session/private dumps | NONE RECORDED; no evidence generated by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/scope decision/blocker is updated at its owner | Exact task/contract/AC impact, preserve prior evidence/history | Conditional later execution; no sibling created/edited now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/runtime/seed/publication/capture executed by authoring | P11-S02-T010-AC-001–P11-S02-T010-AC-006 | Expected assertions planned; no actual runtime observation | NOT RUN | Unassigned/no actual run context; inspect prerequisites before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task execution | NOT STARTED; unassigned; no earned implementation/verification | P11-S02-T010; dependencies and AC/VERIFY above | Full current task scope remains open | Claim only when authorized and dependency-ready; inspect actual implementation/results |
| Receiving owner/current integration | P12 later global/driver topology qualification remains separate; all required current normal seed cases must pass here before S02 completion. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later target/global branches not passed | After earning current scope, record exact interface/evidence/next ready task or precise missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S02-T011

**Implement finite recursive public projections and search policy**

- [ ] P11-S02-T011 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Deliver exact server-side demo schemas/mappers and public contact-search predicates for every enabled read family. Apply explicit finite transformations before serialization, including all nested historical addresses/actors/source/count rows and safe summaries. A synthetic database record is not permission to dump it.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Deliver exact server-side demo schemas/mappers and public contact-search predicates for every enabled read family. Apply explicit finite transformations before serialization, including all nested historical addresses/actors/source/count rows and safe summaries. A synthetic database record is not permission to dump it. | FR-DEM-003; NFR-003/014; AS-010-C04; AS-016-C04; V32-09 |
| Explicit remaining boundary | T012 can serialize only these exact projections. T015 independently verifies full live JSON/DOM/bundle/private separation. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-DEM-003; NFR-003/014; AS-010-C04; AS-016-C04; V32-09 | D25 §7; D30 §15 exact transformations; D29 source fields; D32 §15 | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T011-AC-001–P11-S02-T011-AC-005 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T011-AC-001–P11-S02-T011-AC-005 | T012 can serialize only these exact projections. T015 independently verifies full live JSON/DOM/bundle/private separation. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T001 | entry | Compile the exact server-only sample manifest and identities | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T009 | entry | Deliver ordered apply and independent full read-only verification | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| Exact target/operator or isolated test/browser resources and current instructions | before actual write/test/public response action | Explicit safe scope/topology/schema/index/session/private separation/publication state and genuine D31 controls as affected | NOT RUN; no target/action executed by this request | No private/deployed fallback, public selector authority or sample login | Qualify readiness before actual action; verification's own future output is earned after procedure |
| P11-S02-T011 required AC/VERIFY and records | exit | All declared implementation/consumer/independent required layers and owning records agree | NOT RUN; NONE RECORDED | No hidden required FAIL/NOT RUN or scope promotion | Execute/fix/record within actual authorization; mark only earned scope |
| T012 can serialize only these exact projections. T015 independently verifies full live JSON/DOM/bundle/private separation. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
6. Prove exact nested raw JSON/search/count/error/summary/option schemas with independent sentinels and normal verified sample; unsafe preserved content blocks readiness rather than baseline repair. T012 consumes this production port.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S02-T011-VERIFY-001 — planned assertion | P11-S02-T011-AC-001; V32-09; D30 §15 | Independent schema/sentinel assertions and actual normal source read output. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Only exact D30 finite output before serialization; forbidden revisions/controls/schema/seed/keys/digests/payloads/user/session/operation/reservation/balance mutation identities absent recursively | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T011-VERIFY-002 — planned assertion | P11-S02-T011-AC-002; AS-016-C04; D30 §15 | Raw JSON deep independent expected shape, not CSS hiding. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Approved synthetic aliases/labels/city/region/country/detailsOmitted only; no email/phone/street/postal/primary-default address IDs in any nested DTO | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T011-VERIFY-003 — planned assertion | P11-S02-T011-AC-003; FR-DEM-003; D25 §7; D30 §15 | Actual read service/query with independent result ID/count expectations. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Hidden value does not match/count/reveal a record; approved alias search works with normal escaped text and exact query semantics | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T011-VERIFY-004 — planned assertion | P11-S02-T011-AC-004; V32-09/V32-10; D30 §15 | Normal verified sample and independent finite result schema. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Correct stock displayKey and quantities/kind without raw balance/review/generation identity; replayed/changed null and assignments empty as specified | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T011-VERIFY-005 — planned assertion | P11-S02-T011-AC-005; D30 §15; AS-017-C12 | Independent response/UI-safe type and malicious text sentinel tests. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Fixed sample Pro/readOnly/csvAvailable=false/catalog usage only; ownerSeats1 is catalog, no login/private provenance; plain text, no live/active links or injected HTML | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one task, record state/owner/context and single checkbox only after full acceptance | P11-S02-T011; actual AC/VERIFY assertions and sanitized evidence | Planned during authorized implementation; no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S02 contribution/phase-local gates and consolidated status | Actual task/P11-V/exit/consumer/result association | NONE RECORDED; no other sprint or whole phase completed |
| ../../37_Requirements_Traceability_Matrix.md | Bind existing requirement/AS child to actual task/assertion/procedure/evidence | FR-DEM-003; NFR-003/014; AS-010-C04; AS-016-C04; V32-09 | Cross-file actual bindings UNBOUND until recorded |
| Existing ../Evidence/ guide and ../HANDOFF.md | Real revision/date/target/procedure/independent expected-observed/result/limitations and next action | Sanitized actual artifact links; no operation keys/digests/bodies/credentials/session/private dumps | NONE RECORDED; no evidence generated by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/scope decision/blocker is updated at its owner | Exact task/contract/AC impact, preserve prior evidence/history | Conditional later execution; no sibling created/edited now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/runtime/seed/publication/capture executed by authoring | P11-S02-T011-AC-001–P11-S02-T011-AC-005 | Expected assertions planned; no actual runtime observation | NOT RUN | Unassigned/no actual run context; inspect prerequisites before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task execution | NOT STARTED; unassigned; no earned implementation/verification | P11-S02-T011; dependencies and AC/VERIFY above | Full current task scope remains open | Claim only when authorized and dependency-ready; inspect actual implementation/results |
| Receiving owner/current integration | T012 can serialize only these exact projections. T015 independently verifies full live JSON/DOM/bundle/private separation. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later target/global branches not passed | After earning current scope, record exact interface/evidence/next ready task or precise missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S02-T012

**Compose the fixed sample-only read router and direct denials**

- [ ] P11-S02-T012 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Implement the exact finite public read API over normal domain queries, bound only to the configured safe active synthetic Pro sample. Reuse and complete existing early demo write/export guards; do not generically proxy private controllers. Publicly enabling any real target still waits for T017/SG-06.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Implement the exact finite public read API over normal domain queries, bound only to the configured safe active synthetic Pro sample. Reuse and complete existing early demo write/export guards; do not generically proxy private controllers. Publicly enabling any real target still waits for T017/SG-06. | FR-DEM-001/002/003; BR-024; AS-010-C01–C04; AS-016-C05; V32-09/V32-10; V34-17 |
| Explicit remaining boundary | T013 uses these actual safe read APIs. T015 qualifies whole live isolation; T017 earns external enablement/capture readiness separately. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-DEM-001/002/003; BR-024; AS-010-C01–C04; AS-016-C05; V32-09/V32-10; V34-17 | D25 §§6/8; D30 §§2–5/15; D35 sample binding/publication; D13 | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T012-AC-001–P11-S02-T012-AC-005 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T012-AC-001–P11-S02-T012-AC-005 | T013 uses these actual safe read APIs. T015 qualifies whole live isolation; T017 earns external enablement/capture readiness separately. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T002 | entry | Build the guarded operator target and mode entry | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T009 | entry | Deliver ordered apply and independent full read-only verification | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T011 | entry | Implement finite recursive public projections and search policy | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| Exact target/operator or isolated test/browser resources and current instructions | before actual write/test/public response action | Explicit safe scope/topology/schema/index/session/private separation/publication state and genuine D31 controls as affected | NOT RUN; no target/action executed by this request | No private/deployed fallback, public selector authority or sample login | Qualify readiness before actual action; verification's own future output is earned after procedure |
| P11-S02-T012 required AC/VERIFY and records | exit | All declared implementation/consumer/independent required layers and owning records agree | NOT RUN; NONE RECORDED | No hidden required FAIL/NOT RUN or scope promotion | Execute/fix/record within actual authorization; mark only earned scope |
| T013 uses these actual safe read APIs. T015 qualifies whole live isolation; T017 earns external enablement/capture readiness separately. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
7. Test prospective enabled configuration only in owned isolated non-public qualification to earn positive read assertions; no external publication/captures before T017's full SG-06 output.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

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

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S02-T012-VERIFY-001 — planned assertion | P11-S02-T012-AC-001; FR-DEM-001/002; V32-09/V32-10 | Actual router/API/replica and independent route register/source identities. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Same constrained sample-only context/data; all allowed GET/HEAD families work with exact query/observation/DTO metadata; no owner token/session creation/refresh/destruction | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T012-VERIFY-002 — planned assertion | P11-S02-T012-AC-002; AS-016-C05; V32-01/V32-09; D35 | Actual config/startup/router failures and no-effect baseline. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Business reads unavailable safely; no auto seed/upgrade/repair/private/static success fallback; public landing independent | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T012-VERIFY-003 — planned assertion | P11-S02-T012-AC-003; BR-024; AS-010-C01/C03; D30 §15 | Direct methods/API with service-call and coherent no-effect assertions. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Exact 403 DEMO_READ_ONLY or DEMO_EXPORT_DISABLED before mutation/export preparation; no source/stock/evidence/session change | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T012-VERIFY-004 — planned assertion | P11-S02-T012-AC-004; AS-010-C02/C04; D30 §15 | Finite route/query/method corpus and independent foreign IDs/sentinels. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | No private proxy/operation lookup/options/preview/controller exposure; exact non-disclosing 404/422/405 as owning contract, no broadened failed filter | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T012-VERIFY-005 — planned assertion | P11-S02-T012-AC-005; V32-09/V32-10; D30 §§2–5 | Full before-after sample/private business/control/session/schema and raw headers/body. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | No GET materialized balances/counters/provenance/credentials/auth-session writes; no-store/safe problem/media and exact read bounds, infrastructure counters/logs distinguished | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one task, record state/owner/context and single checkbox only after full acceptance | P11-S02-T012; actual AC/VERIFY assertions and sanitized evidence | Planned during authorized implementation; no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S02 contribution/phase-local gates and consolidated status | Actual task/P11-V/exit/consumer/result association | NONE RECORDED; no other sprint or whole phase completed |
| ../../37_Requirements_Traceability_Matrix.md | Bind existing requirement/AS child to actual task/assertion/procedure/evidence | FR-DEM-001/002/003; BR-024; AS-010-C01–C04; AS-016-C05; V32-09/V32-10; V34-17 | Cross-file actual bindings UNBOUND until recorded |
| Existing ../Evidence/ guide and ../HANDOFF.md | Real revision/date/target/procedure/independent expected-observed/result/limitations and next action | Sanitized actual artifact links; no operation keys/digests/bodies/credentials/session/private dumps | NONE RECORDED; no evidence generated by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/scope decision/blocker is updated at its owner | Exact task/contract/AC impact, preserve prior evidence/history | Conditional later execution; no sibling created/edited now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/runtime/seed/publication/capture executed by authoring | P11-S02-T012-AC-001–P11-S02-T012-AC-005 | Expected assertions planned; no actual runtime observation | NOT RUN | Unassigned/no actual run context; inspect prerequisites before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task execution | NOT STARTED; unassigned; no earned implementation/verification | P11-S02-T012; dependencies and AC/VERIFY above | Full current task scope remains open | Claim only when authorized and dependency-ready; inspect actual implementation/results |
| Receiving owner/current integration | T013 uses these actual safe read APIs. T015 qualifies whole live isolation; T017 earns external enablement/capture readiness separately. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later target/global branches not passed | After earning current scope, record exact interface/evidence/next ready task or precise missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S02-T013

**Build the real read-only demo shell and operational views**

- [ ] P11-S02-T013 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Replace the current demo-unavailable placeholder with the actual sample entry/shell and reused operational read views. Every supported route remains sample-only; saved Drafts display facts without mutable forms or simulated accepted actions. No copied stock engine or hard-coded dashboard replaces real source-backed reads.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Replace the current demo-unavailable placeholder with the actual sample entry/shell and reused operational read views. Every supported route remains sample-only; saved Drafts display facts without mutable forms or simulated accepted actions. No copied stock engine or hard-coded dashboard replaces real source-backed reads. | FR-DEM-001/002; AS-016-C02; AS-017-C01/C06/C07/C12; V32-09/V32-10 |
| Explicit remaining boundary | T014 guards transition privacy; T016 earns actual current supported browser/AT/style coverage. Public landing and final captures stay S03. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-DEM-001/002; AS-016-C02; AS-017-C01/C06/C07/C12; V32-09/V32-10 | D25 §6/9; D07; D26/D27/D28; D23; D30 §15 | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T013-AC-001–P11-S02-T013-AC-004 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T013-AC-001–P11-S02-T013-AC-004 | T014 guards transition privacy; T016 earns actual current supported browser/AT/style coverage. Public landing and final captures stay S03. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T009 | entry | Deliver ordered apply and independent full read-only verification | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T011 | entry | Implement finite recursive public projections and search policy | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T012 | entry | Compose the fixed sample-only read router and direct denials | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| Exact target/operator or isolated test/browser resources and current instructions | before actual write/test/public response action | Explicit safe scope/topology/schema/index/session/private separation/publication state and genuine D31 controls as affected | NOT RUN; no target/action executed by this request | No private/deployed fallback, public selector authority or sample login | Qualify readiness before actual action; verification's own future output is earned after procedure |
| P11-S02-T013 required AC/VERIFY and records | exit | All declared implementation/consumer/independent required layers and owning records agree | NOT RUN; NONE RECORDED | No hidden required FAIL/NOT RUN or scope promotion | Execute/fix/record within actual authorization; mark only earned scope |
| T014 guards transition privacy; T016 earns actual current supported browser/AT/style coverage. Public landing and final captures stay S03. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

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
7. Run normal actual API-backed browse/linked-source/query/state assertions and independent exact D32 quantities; T014/T016 cover full lifetimes/matrix.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S02-T013-AC-001 | Initial /demo and supported deep routes/reload/back/forward across both warehouses | Actual fixed sample dashboard/views/queries and persistent synthetic read-only Pro notice; safe navigation grouping and source/detail/filter links never switch to /app/private API | AS-017-C01/C12; V32-09 | P11-S02-T013-VERIFY-001 |
| P11-S02-T013-AC-002 | Search/filter/pagination/warehouse/product/bin/date/type/card drilldown and four reports | Canonical facts match D32: inventory25 vs balances23, low SKU6/pairs7, correct scoped cards/incoming/transit/history; no client recompute/materialization or current-page totals | AS-017-C06/C12; V32-10 | P11-S02-T013-VERIFY-002 |
| P11-S02-T013-AC-003 | Saved Draft/Reviewed/Picked/terminal sources and supported pick/event/history views | Read-only stored facts and safe links, no mutable form/preview/action mount/local stock edit/fake success/CSV/reset capability | FR-DEM-002; AS-017-C12 | P11-S02-T013-VERIFY-003 |
| P11-S02-T013-AC-004 | Resolving/empty/zero/invalid/foreign/offline/unavailable/stale responses | Distinct truthful feedback with notice throughout and retry/Return to site; no fake zeros, owner credentials prompt/private/static fallback or seed-on-retry | AS-017-C07/C12; D25 §9 | P11-S02-T013-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S02-T013-VERIFY-001 — planned assertion | P11-S02-T013-AC-001; AS-017-C01/C12; V32-09 | Real browser/server with independent routes/API IDs. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Actual fixed sample dashboard/views/queries and persistent synthetic read-only Pro notice; safe navigation grouping and source/detail/filter links never switch to /app/private API | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T013-VERIFY-002 — planned assertion | P11-S02-T013-AC-002; AS-017-C06/C12; V32-10 | Real normal API/browser and independent literal query oracles. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Canonical facts match D32: inventory25 vs balances23, low SKU6/pairs7, correct scoped cards/incoming/transit/history; no client recompute/materialization or current-page totals | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T013-VERIFY-003 — planned assertion | P11-S02-T013-AC-003; FR-DEM-002; AS-017-C12 | Actual DOM/network and source facts. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Read-only stored facts and safe links, no mutable form/preview/action mount/local stock edit/fake success/CSV/reset capability | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T013-VERIFY-004 — planned assertion | P11-S02-T013-AC-004; AS-017-C07/C12; D25 §9 | Actual slow/fault/offline/filter states with server no-effect baseline. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Distinct truthful feedback with notice throughout and retry/Return to site; no fake zeros, owner credentials prompt/private/static fallback or seed-on-retry | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one task, record state/owner/context and single checkbox only after full acceptance | P11-S02-T013; actual AC/VERIFY assertions and sanitized evidence | Planned during authorized implementation; no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S02 contribution/phase-local gates and consolidated status | Actual task/P11-V/exit/consumer/result association | NONE RECORDED; no other sprint or whole phase completed |
| ../../37_Requirements_Traceability_Matrix.md | Bind existing requirement/AS child to actual task/assertion/procedure/evidence | FR-DEM-001/002; AS-016-C02; AS-017-C01/C06/C07/C12; V32-09/V32-10 | Cross-file actual bindings UNBOUND until recorded |
| Existing ../Evidence/ guide and ../HANDOFF.md | Real revision/date/target/procedure/independent expected-observed/result/limitations and next action | Sanitized actual artifact links; no operation keys/digests/bodies/credentials/session/private dumps | NONE RECORDED; no evidence generated by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/scope decision/blocker is updated at its owner | Exact task/contract/AC impact, preserve prior evidence/history | Conditional later execution; no sibling created/edited now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/runtime/seed/publication/capture executed by authoring | P11-S02-T013-AC-001–P11-S02-T013-AC-004 | Expected assertions planned; no actual runtime observation | NOT RUN | Unassigned/no actual run context; inspect prerequisites before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task execution | NOT STARTED; unassigned; no earned implementation/verification | P11-S02-T013; dependencies and AC/VERIFY above | Full current task scope remains open | Claim only when authorized and dependency-ready; inspect actual implementation/results |
| Receiving owner/current integration | T014 guards transition privacy; T016 earns actual current supported browser/AT/style coverage. Public landing and final captures stay S03. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later target/global branches not passed | After earning current scope, record exact interface/evidence/next ready task or precise missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S02-T014

**Qualify private-demo-private state and unknown-operation lifetimes**

- [ ] P11-S02-T014 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Integrate real private→demo→private access lifetimes with pending normal operations, old callbacks and hidden original-context unresolved stock markers. Reuse the same P02/S01 mechanisms; the minimal marker is never a public result lookup or authority to reconstruct a lost command.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Integrate real private→demo→private access lifetimes with pending normal operations, old callbacks and hidden original-context unresolved stock markers. Reuse the same P02/S01 mechanisms; the minimal marker is never a public result lookup or authority to reconstruct a lost command. | NFR-007/008/014; AS-010-C05/C06; AS-017-C07/C08/C12; V34-19 |
| Explicit remaining boundary | S01 current plan lifetime proof reused when valid; this task earns full actual sample transition. P12 global recovery and P13 restored-session/accepted-tail scope remain separate. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-007/008/014; AS-010-C05/C06; AS-017-C07/C08/C12; V34-19 | D07 §§3–11; D12/D13; D25 §9; D31 §16 | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T014-AC-001–P11-S02-T014-AC-005 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T014-AC-001–P11-S02-T014-AC-005 | S01 current plan lifetime proof reused when valid; this task earns full actual sample transition. P12 global recovery and P13 restored-session/accepted-tail scope remain separate. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T012 | entry | Compose the fixed sample-only read router and direct denials | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T013 | entry | Build the real read-only demo shell and operational views | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| Exact target/operator or isolated test/browser resources and current instructions | before actual write/test/public response action | Explicit safe scope/topology/schema/index/session/private separation/publication state and genuine D31 controls as affected | NOT RUN; no target/action executed by this request | No private/deployed fallback, public selector authority or sample login | Qualify readiness before actual action; verification's own future output is earned after procedure |
| P11-S02-T014 required AC/VERIFY and records | exit | All declared implementation/consumer/independent required layers and owning records agree | NOT RUN; NONE RECORDED | No hidden required FAIL/NOT RUN or scope promotion | Execute/fix/record within actual authorization; mark only earned scope |
| S01 current plan lifetime proof reused when valid; this task earns full actual sample transition. P12 global recovery and P13 restored-session/accepted-tail scope remain separate. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/app/providers/AppProviders.tsx; AccessContext.ts; shared query/API/outcome modules | Existing concurrent P02 context retirement source; inspect current implementation/evidence | Principal/scope epoch retirement and all callback/notification guards across actual sample entry/exit | Private and demo QueryClients/forms/tokens/navigation |
| frontend/src/features/demo/ entry and return flows; existing private recovery consumer | Planned/current T013 and actual P04+ recovery producer required | No marker enumeration/reconciliation in demo, return fresh current access/CSRF before writes | Known/unknown normal private actions |
| tests/e2e/demo.access-lifetimes.spec.ts | Planned; reuse valid P02 scoped browser evidence only at its scope | Actual tabs/storage/delayed requests/commit/no-replay/privacy/source assertions | Full verified-sample transition |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect current QueryClient/CSRF/form/mutation/selected-ID/provider epochs and real keyed/non-keyed application outcome coordinators.
2. On entering demo stop outgoing command admission, hide/retire private rendering, advance epoch, cancel/detach reads and retire private query/form/mutation/selection/CSRF state.
3. Keep only permitted minimal original-principal unresolved stock markers hidden; no body reconstruction, public lookup/enumeration, query-key reuse, browser DTO persistence or automatic replay.
4. Preserve private server cookie/session while browsing demo, which uses no owner/bootstrap token. On return resolve current owner/context and bootstrap current CSRF before writes; cookie alone is not authority.
5. Guard delayed reads/mutations/401 handlers/toasts/navigation and cross-tab auth notifications by captured epoch/principal; abort does not reverse an admitted/accepted original command.
6. Test actual accepted/unknown normal private intents through demo/reload/back/return/matching and nonmatching users/workspaces/storage failures. Keep plan non-keyed uncertainty distinct from keyed stock recovery.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S02-T014-AC-001 | Private form/data/query/token/selected record exists when entering demo | Outgoing state retired before sample rendering; distinct demo QueryClient/keys, no private data/CSRF/selection/private link resurrection or persistence | AS-010-C05/C06; D07 §3 | P11-S02-T014-VERIFY-001 |
| P11-S02-T014-AC-002 | Old read/mutation/401/toast/nav/auth notification completes in demo/new scope | Captured principal/epoch prevents any new-context data/redirect/retirement/toast; late commit remains original business result, not sample success | AS-010-C06; AS-017-C07/C08 | P11-S02-T014-VERIFY-002 |
| P11-S02-T014-AC-003 | Original unresolved stock marker survives reload/transition | Minimal original-principal marker hidden and not enumerated/resolved in demo; no raw body/key/digest exposure or lost-intent reconstruction/new key/automatic replay | D31 §16; D25 §9 | P11-S02-T014-VERIFY-003 |
| P11-S02-T014-AC-004 | Browse sample signed in then return to private | Server private session preserved without demo allocation/refresh/destruction; fresh owner/context/CSRF resolve before writes, no mutation replay or stale cookie-derived authority | AS-010-C06; D12/D13/D25 | P11-S02-T014-VERIFY-004 |
| P11-S02-T014-AC-005 | Offline/close/abort/reauth or plan-change uncertainty during transition | Unknown original outcome honest, abort/navigation not rollback; current-authorized inspection/recovery only in original context, non-keyed plan never gains stock marker/replay | AS-017-C07/C08; D07/D24 | P11-S02-T014-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S02-T014-VERIFY-001 — planned assertion | P11-S02-T014-AC-001; AS-010-C05/C06; D07 §3 | Actual browser/storage/network with independent secret/ID sentinels. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Outgoing state retired before sample rendering; distinct demo QueryClient/keys, no private data/CSRF/selection/private link resurrection or persistence | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T014-VERIFY-002 — planned assertion | P11-S02-T014-AC-002; AS-010-C06; AS-017-C07/C08 | Actual delayed server/browser and cross-tab notifications. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Captured principal/epoch prevents any new-context data/redirect/retirement/toast; late commit remains original business result, not sample success | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T014-VERIFY-003 — planned assertion | P11-S02-T014-AC-003; D31 §16; D25 §9 | Genuine normal original operation and current private recovery consumer, not mock marker alone. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Minimal original-principal marker hidden and not enumerated/resolved in demo; no raw body/key/digest exposure or lost-intent reconstruction/new key/automatic replay | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T014-VERIFY-004 — planned assertion | P11-S02-T014-AC-004; AS-010-C06; D12/D13/D25 | Actual server cookie/session and browser lifecycle observations. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Server private session preserved without demo allocation/refresh/destruction; fresh owner/context/CSRF resolve before writes, no mutation replay or stale cookie-derived authority | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T014-VERIFY-005 — planned assertion | P11-S02-T014-AC-005; AS-017-C07/C08; D07/D24 | Real accepted/uncertain server paths and independent canonical facts. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Unknown original outcome honest, abort/navigation not rollback; current-authorized inspection/recovery only in original context, non-keyed plan never gains stock marker/replay | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one task, record state/owner/context and single checkbox only after full acceptance | P11-S02-T014; actual AC/VERIFY assertions and sanitized evidence | Planned during authorized implementation; no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S02 contribution/phase-local gates and consolidated status | Actual task/P11-V/exit/consumer/result association | NONE RECORDED; no other sprint or whole phase completed |
| ../../37_Requirements_Traceability_Matrix.md | Bind existing requirement/AS child to actual task/assertion/procedure/evidence | NFR-007/008/014; AS-010-C05/C06; AS-017-C07/C08/C12; V34-19 | Cross-file actual bindings UNBOUND until recorded |
| Existing ../Evidence/ guide and ../HANDOFF.md | Real revision/date/target/procedure/independent expected-observed/result/limitations and next action | Sanitized actual artifact links; no operation keys/digests/bodies/credentials/session/private dumps | NONE RECORDED; no evidence generated by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/scope decision/blocker is updated at its owner | Exact task/contract/AC impact, preserve prior evidence/history | Conditional later execution; no sibling created/edited now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/runtime/seed/publication/capture executed by authoring | P11-S02-T014-AC-001–P11-S02-T014-AC-005 | Expected assertions planned; no actual runtime observation | NOT RUN | Unassigned/no actual run context; inspect prerequisites before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task execution | NOT STARTED; unassigned; no earned implementation/verification | P11-S02-T014; dependencies and AC/VERIFY above | Full current task scope remains open | Claim only when authorized and dependency-ready; inspect actual implementation/results |
| Receiving owner/current integration | S01 current plan lifetime proof reused when valid; this task earns full actual sample transition. P12 global recovery and P13 restored-session/accepted-tail scope remain separate. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later target/global branches not passed | After earning current scope, record exact interface/evidence/next ready task or precise missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S02-T015

**Qualify live isolation, bundle privacy and bounded public reads**

- [ ] P11-S02-T015 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Independently verify the whole live seed/demo/private boundary and production build, beyond mapper/route unit tests. Exercise all direct methods/foreign selectors and hidden-field search/DOM/asset paths, plus real bounded read/limiter/error behavior and safe evidence. No normal or public path may become a repair/reset/session writer.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Independently verify the whole live seed/demo/private boundary and production build, beyond mapper/route unit tests. Exercise all direct methods/foreign selectors and hidden-field search/DOM/asset paths, plus real bounded read/limiter/error behavior and safe evidence. No normal or public path may become a repair/reset/session writer. | FR-DEM-003; BR-024; NFR-003/004/010/014/017; AS-010-C01–C06; AS-018-C01/C04/C05 |
| Explicit remaining boundary | T016 earns required current UI layers; T017/T018 consume precise live safety/read/resource results. P13 actual provider/native/edge/recovery remains NOT RUN until earned. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-DEM-003; BR-024; NFR-003/004/010/014/017; AS-010-C01–C06; AS-018-C01/C04/C05 | D25 §§7–9; D30 §§2–5/14–15; D32 §§15/17; D34 §§13–16; D35 | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T015-AC-001–P11-S02-T015-AC-006 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T015-AC-001–P11-S02-T015-AC-006 | T016 earns required current UI layers; T017/T018 consume precise live safety/read/resource results. P13 actual provider/native/edge/recovery remains NOT RUN until earned. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T010 | entry | Qualify rerun, interruption, preserved edits and seed contention | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T011 | entry | Implement finite recursive public projections and search policy | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T012 | entry | Compose the fixed sample-only read router and direct denials | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T013 | entry | Build the real read-only demo shell and operational views | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T014 | entry | Qualify private-demo-private state and unknown-operation lifetimes | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| Exact target/operator or isolated test/browser resources and current instructions | before actual write/test/public response action | Explicit safe scope/topology/schema/index/session/private separation/publication state and genuine D31 controls as affected | NOT RUN; no target/action executed by this request | No private/deployed fallback, public selector authority or sample login | Qualify readiness before actual action; verification's own future output is earned after procedure |
| P11-S02-T015 required AC/VERIFY and records | exit | All declared implementation/consumer/independent required layers and owning records agree | NOT RUN; NONE RECORDED | No hidden required FAIL/NOT RUN or scope promotion | Execute/fix/record within actual authorization; mark only earned scope |
| T016 earns required current UI layers; T017/T018 consume precise live safety/read/resource results. P13 actual provider/native/edge/recovery remains NOT RUN until earned. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/demo.isolation.test.ts; demo.resources.test.ts; tests/e2e/demo.privacy.spec.ts | Planned; existing P02 denial evidence preserved within scope | Full direct route/method/sentinel/source/private/no-effect/finite-output assertions | Actual API/replica/current browser |
| packages/contracts/; frontend build/API/query graph; backend demo logging/projection boundaries | Existing/planned T011–T014 integration | Fix actual import/DTO/cache/log/resource defects; keep seed/operator/test registry server-only | Public JSON/DOM/bundle/assets/evidence |
| backend/tests/support/ and named D34 workload inputs | Actual support must be inspected, no private data fallback | Owned synthetic private+demo+foreign contexts, recorded budgets and independent expected rows | Current local profile; actual host P13 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Build a complete independent route/method/DTO/query matrix and distinct synthetic private/contact/control/credential sentinels; use real normal sample and separate private/foreign workspaces.
2. Probe every supported/recognized forbidden/unknown/method route, cookie/token/actor/workspace/plan claims, foreign detail/bin/filter/source/result IDs and malformed/bounded input cases. Verify all denials occur at correct boundary.
3. Inspect actual raw JSON, nested snapshots, options/errors/counts/search results, DOM/tooltips/accessible names, cached/query/storage state and served assets for every forbidden field and hidden-channel match.
4. Inspect actual built API/contracts/web graph and public output for Node-only seed descriptors/registry/operation keys/digests/test clocks/operator config/private DTOs/Vite secrets/service-worker caches; no raw fixture dump in assets/evidence.
5. Measure relevant D34 named local read/query/summary/filter/response/admission/deadline profiles with actual topology/index/runtime/limiter context; use applicable 3 warmups/20 paced reads at concurrency1 and owning budgets, not a new SLA/security-disabled benchmark.
6. Verify safe logs/CLI/health/problems/no-store/media/API-SPA separation and coherent no-business/control/auth-session effects for public reads/denials and read-only modes; ordinary infrastructure counters/logs are distinguished.
7. Fix defects/rerun affected checks, record actual independent expected-observed/results/revision/limits and leave actual proxy/cache/provider/deployed/native/edge scope to real P13 qualification.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S02-T015-AC-001 | All direct recognized writes/export/result/foreign-selector/privilege probes with and without owner cookie | Exact no-elevation 403/404/422/405 outcomes per contract, no service/preparation/private name/count/existence leak or source/stock/control/effect change | AS-010-C01–C04; V32-09; V34-17 | P11-S02-T015-VERIFY-001 |
| P11-S02-T015-AC-002 | Raw nested JSON/DOM/tooltip/accessible name/options/errors/search/caches/assets inspected | Forbidden channels/address/control/mutation/seed/user/session/key/payload fields absent; hidden q cannot reveal/count contacts; plain synthetic text only | AS-010-C04/C05; V32-09 | P11-S02-T015-VERIFY-002 |
| P11-S02-T015-AC-003 | Built production graphs/public files/network/storage inspected | No server-only manifest/registry/test builders/Node/config/secrets/private persistence or public downloadable fixtures; exports resolve and affected strict build/type/lint checks pass | AS-018-C01; D32 §15 | P11-S02-T015-VERIFY-003 |
| P11-S02-T015-AC-004 | Representative/boundary public read workloads and failures measured | Exact existing query/page/count/example/JSON/read/admission/deadline budgets and release/cleanup behavior; invalid/unavailable not fake zero/Pro or broadened query | AS-018-C04; D30/D34/D35 | P11-S02-T015-VERIFY-004 |
| P11-S02-T015-AC-005 | Public GET/HEAD/context/read errors, denied write/CSV, plan/verify and logs observed | No sample/private business/control/credential/auth-session/schema changes or secret/raw payload/key/digest dump; no-store and safe error/API media, no HTML success fallback | AS-018-C05; V32-03/V32-09 | P11-S02-T015-VERIFY-005 |
| P11-S02-T015-AC-006 | Local result compared with actual hosted/private operational scope | Evidence labels exact current target/revision/layer/limits; no implicit deployment/paid service or claim of actual host cache/TLS/proxy/edge/native/multi-member/recovery success | AS-018-C04/C07; D35/D36 | P11-S02-T015-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S02-T015-VERIFY-001 — planned assertion | P11-S02-T015-AC-001; AS-010-C01–C04; V32-09; V34-17 | Actual API/replica current contexts plus independent complete changed-set oracle. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Exact no-elevation 403/404/422/405 outcomes per contract, no service/preparation/private name/count/existence leak or source/stock/control/effect change | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T015-VERIFY-002 — planned assertion | P11-S02-T015-AC-002; AS-010-C04/C05; V32-09 | Live normal API/browser/sentinel tests, independent expected schema rather than mapper. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Forbidden channels/address/control/mutation/seed/user/session/key/payload fields absent; hidden q cannot reveal/count contacts; plain synthetic text only | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T015-VERIFY-003 — planned assertion | P11-S02-T015-AC-003; AS-018-C01; D32 §15 | Actual inspected scripts/build graph/output; static source alone insufficient. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | No server-only manifest/registry/test builders/Node/config/secrets/private persistence or public downloadable fixtures; exports resolve and affected strict build/type/lint checks pass | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T015-VERIFY-004 — planned assertion | P11-S02-T015-AC-004; AS-018-C04; D30/D34/D35 | Actual owned replica/runtime/limiter profiles, independent result sets and resources. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Exact existing query/page/count/example/JSON/read/admission/deadline budgets and release/cleanup behavior; invalid/unavailable not fake zero/Pro or broadened query | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T015-VERIFY-005 — planned assertion | P11-S02-T015-AC-005; AS-018-C05; V32-03/V32-09 | Coherent full before-after projections/hashes and actual raw diagnostics. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | No sample/private business/control/credential/auth-session/schema changes or secret/raw payload/key/digest dump; no-store and safe error/API media, no HTML success fallback | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T015-VERIFY-006 — planned assertion | P11-S02-T015-AC-006; AS-018-C04/C07; D35/D36 | Recorded qualification boundary/handoff review. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Evidence labels exact current target/revision/layer/limits; no implicit deployment/paid service or claim of actual host cache/TLS/proxy/edge/native/multi-member/recovery success | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one task, record state/owner/context and single checkbox only after full acceptance | P11-S02-T015; actual AC/VERIFY assertions and sanitized evidence | Planned during authorized implementation; no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S02 contribution/phase-local gates and consolidated status | Actual task/P11-V/exit/consumer/result association | NONE RECORDED; no other sprint or whole phase completed |
| ../../37_Requirements_Traceability_Matrix.md | Bind existing requirement/AS child to actual task/assertion/procedure/evidence | FR-DEM-003; BR-024; NFR-003/004/010/014/017; AS-010-C01–C06; AS-018-C01/C04/C05 | Cross-file actual bindings UNBOUND until recorded |
| Existing ../Evidence/ guide and ../HANDOFF.md | Real revision/date/target/procedure/independent expected-observed/result/limitations and next action | Sanitized actual artifact links; no operation keys/digests/bodies/credentials/session/private dumps | NONE RECORDED; no evidence generated by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/scope decision/blocker is updated at its owner | Exact task/contract/AC impact, preserve prior evidence/history | Conditional later execution; no sibling created/edited now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/runtime/seed/publication/capture executed by authoring | P11-S02-T015-AC-001–P11-S02-T015-AC-006 | Expected assertions planned; no actual runtime observation | NOT RUN | Unassigned/no actual run context; inspect prerequisites before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task execution | NOT STARTED; unassigned; no earned implementation/verification | P11-S02-T015; dependencies and AC/VERIFY above | Full current task scope remains open | Claim only when authorized and dependency-ready; inspect actual implementation/results |
| Receiving owner/current integration | T016 earns required current UI layers; T017/T018 consume precise live safety/read/resource results. P13 actual provider/native/edge/recovery remains NOT RUN until earned. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later target/global branches not passed | After earning current scope, record exact interface/evidence/next ready task or precise missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S02-T016

**Qualify real demo browsing across current UI and AT layers**

- [ ] P11-S02-T016 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Earn the required changed-scope browser/keyboard/AT/visual qualification on the actual full sample. Reuse valid P02 results only for unchanged scope; an earlier placeholder/private settings run cannot qualify actual demo navigation/data/lifetimes.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Earn the required changed-scope browser/keyboard/AT/visual qualification on the actual full sample. Reuse valid P02 results only for unchanged scope; an earlier placeholder/private settings run cannot qualify actual demo navigation/data/lifetimes. | NFR-006/007/008; AS-017-C01/C06–C10/C12; V34-17/V34-18/V34-24 |
| Explicit remaining boundary | P12-S02 owns the full-app matrix; native extension support requires actual corresponding clients/AT. Current required failures cannot be waived into a future phase. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-006/007/008; AS-017-C01/C06–C10/C12; V34-17/V34-18/V34-24 | D08/D26/D27/D28; D34 §13; D25 §9; P11-V25 | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T016-AC-001–P11-S02-T016-AC-004 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T016-AC-001–P11-S02-T016-AC-004 | P12-S02 owns the full-app matrix; native extension support requires actual corresponding clients/AT. Current required failures cannot be waived into a future phase. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T012 | entry | Compose the fixed sample-only read router and direct denials | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T013 | entry | Build the real read-only demo shell and operational views | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T014 | entry | Qualify private-demo-private state and unknown-operation lifetimes | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T015 | entry | Qualify live isolation, bundle privacy and bounded public reads | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| Exact target/operator or isolated test/browser resources and current instructions | before actual write/test/public response action | Explicit safe scope/topology/schema/index/session/private separation/publication state and genuine D31 controls as affected | NOT RUN; no target/action executed by this request | No private/deployed fallback, public selector authority or sample login | Qualify readiness before actual action; verification's own future output is earned after procedure |
| P11-S02-T016 required AC/VERIFY and records | exit | All declared implementation/consumer/independent required layers and owning records agree | NOT RUN; NONE RECORDED | No hidden required FAIL/NOT RUN or scope promotion | Execute/fix/record within actual authorization; mark only earned scope |
| P12-S02 owns the full-app matrix; native extension support requires actual corresponding clients/AT. Current required failures cannot be waived into a future phase. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| tests/e2e/demo.browse.spec.ts; demo.access-lifetimes.spec.ts; current matrix cases | Planned actual demo suites | Semantic real search/filter/source/navigation/notice/error/retired-state assertions | Current supported native Windows browsers and Playwright engines |
| frontend/src/features/demo/ and reused read components/styles | T013/T014 implementation; inspect actual changed code | Fix real focus/label/reflow/contrast/lifetime defects at owner, no duplicate theme/gallery | Actual operational read-only experience |
| Documents/Implementation/Evidence/ task-scoped matrix records | Planned under existing guide, none authored now | Actual OS/browser/AT/version/viewport/DPR/input/style/procedure/expected-observed/limits | P12 whole-app/native extensions remain separate |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Expand exact changed demo routes/common states and private-demo transitions into actual D34 §13 required lanes; use real data/normal APIs, not mocked rendered tables.
2. Run current stable Windows Chrome/Edge/Firefox plus Playwright Chromium/Firefox/WebKit at changed-scope widths 390 / 1440 and applicable 320×800/390×844/768×1024/1024×768/1440×900.
3. Exercise Chromium/WebKit touch portrait/landscape emulation explicitly as emulation; record actual browser/OS/AT versions and scope rather than guessing release numbers.
4. Use actual keyboard and NVDA+Edge on shell/notice/navigation/table/filter/selector/source links/error/empty/known zero; prove labels/focus/close/restore/one announcement and reachable readonly explanation.
5. Inspect actual normal/hover/focus/error/disabled contrast and targets, long content, 200% text/browser zoom, 320-CSS-pixel reflow, spacing/forced colors/reduced motion. No CSS-transform or screenshot-only AT substitute.
6. Verify deep/reload/back/forward/app-controlled dirty/lifetime outcomes and exact supported native warning limits. Missing required current lane stays open; native Safari/mobile/other OS claims need their own actual extension tests.
7. Fix/retest affected failures and bind actual sanitized results; full-app/P13 host/global qualifications remain separately owned.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S02-T016-AC-001 | Supported demo routes and source/filter/report contexts at all required current lanes | Actual scoped data/navigation/query/readonly notice and loading/error/zero/stale states usable at widths; no private fallback or omitted essential content | AS-017-C01/C06/C07/C12; D34 §13 | P11-S02-T016-VERIFY-001 |
| P11-S02-T016-AC-002 | Keyboard and actual NVDA with Edge operate controls/source/error/notice states | Semantic labels/order/focus/restore/close/status/one announcement and reachable disabled explanation; no false local action or hidden sample context | AS-017-C09/C12 | P11-S02-T016-VERIFY-002 |
| P11-S02-T016-AC-003 | Actual contrast/targets/long content/200% text/320-CSS-pixel reflow/user styles | Required evaluated WCAG 2.2 AA scope works with usable labeled table scroll/reflow and no color-only/focus clipping; persistent notice does not cover content | AS-017-C10; D08/D26 | P11-S02-T016-VERIFY-003 |
| P11-S02-T016-AC-004 | Touch emulation, native history/unload, current missing tools or extension claim | Emulation/native limits truthful; required current missing lane NOT RUN and acceptance open, full native Safari/mobile/AT not inferred from WebKit/screenshots | D34 §13; AS-017-C08/C09/C10 | P11-S02-T016-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S02-T016-VERIFY-001 — planned assertion | P11-S02-T016-AC-001; AS-017-C01/C06/C07/C12; D34 §13 | Actual stable Windows browsers and Playwright engines/current APIs. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Actual scoped data/navigation/query/readonly notice and loading/error/zero/stale states usable at widths; no private fallback or omitted essential content | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T016-VERIFY-002 — planned assertion | P11-S02-T016-AC-002; AS-017-C09/C12 | Real keyboard/AT versioned observations, not DOM-only pass. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Semantic labels/order/focus/restore/close/status/one announcement and reachable disabled explanation; no false local action or hidden sample context | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T016-VERIFY-003 — planned assertion | P11-S02-T016-AC-003; AS-017-C10; D08/D26 | Actual pixels/computed contrast/browser zoom/OS settings. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Required evaluated WCAG 2.2 AA scope works with usable labeled table scroll/reflow and no color-only/focus clipping; persistent notice does not cover content | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T016-VERIFY-004 — planned assertion | P11-S02-T016-AC-004; D34 §13; AS-017-C08/C09/C10 | Actual current lane matrix and exact environment limitations. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Emulation/native limits truthful; required current missing lane NOT RUN and acceptance open, full native Safari/mobile/AT not inferred from WebKit/screenshots | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one task, record state/owner/context and single checkbox only after full acceptance | P11-S02-T016; actual AC/VERIFY assertions and sanitized evidence | Planned during authorized implementation; no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S02 contribution/phase-local gates and consolidated status | Actual task/P11-V/exit/consumer/result association | NONE RECORDED; no other sprint or whole phase completed |
| ../../37_Requirements_Traceability_Matrix.md | Bind existing requirement/AS child to actual task/assertion/procedure/evidence | NFR-006/007/008; AS-017-C01/C06–C10/C12; V34-17/V34-18/V34-24 | Cross-file actual bindings UNBOUND until recorded |
| Existing ../Evidence/ guide and ../HANDOFF.md | Real revision/date/target/procedure/independent expected-observed/result/limitations and next action | Sanitized actual artifact links; no operation keys/digests/bodies/credentials/session/private dumps | NONE RECORDED; no evidence generated by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/scope decision/blocker is updated at its owner | Exact task/contract/AC impact, preserve prior evidence/history | Conditional later execution; no sibling created/edited now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/runtime/seed/publication/capture executed by authoring | P11-S02-T016-AC-001–P11-S02-T016-AC-004 | Expected assertions planned; no actual runtime observation | NOT RUN | Unassigned/no actual run context; inspect prerequisites before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task execution | NOT STARTED; unassigned; no earned implementation/verification | P11-S02-T016; dependencies and AC/VERIFY above | Full current task scope remains open | Claim only when authorized and dependency-ready; inspect actual implementation/results |
| Receiving owner/current integration | P12-S02 owns the full-app matrix; native extension support requires actual corresponding clients/AT. Current required failures cannot be waived into a future phase. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later target/global branches not passed | After earning current scope, record exact interface/evidence/next ready task or precise missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S02-T017

**Earn publication readiness and define the real capture handoff**

- [ ] P11-S02-T017 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Qualify the complete unpublished seed and real safe public experience before external enablement or S03 captures. Supply exact actual view/ID/scope/provenance inputs for later real WebP capture. Keep normal seed modes separate from destructive replacement and actual host/restore outcomes; no asset, publication or reset action is implied by this authoring.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Qualify the complete unpublished seed and real safe public experience before external enablement or S03 captures. Supply exact actual view/ID/scope/provenance inputs for later real WebP capture. Keep normal seed modes separate from destructive replacement and actual host/restore outcomes; no asset, publication or reset action is implied by this authoring. | FR-DEM-001/003; FR-PUB-003 supporting; AS-016-C05; AS-017-C12; V32-09/V32-12; V35-07 |
| Explicit remaining boundary | S03 hard-consumes this verified S02 output before final actual WebP captures. P13 actual copy/restore/session/tail and applicable reset qualifications remain independent. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-DEM-001/003; FR-PUB-003 supporting; AS-016-C05; AS-017-C12; V32-09/V32-12; V35-07 | D25 §§8/10–11; D32 §§14–15/17; D35 §10; D36 R36-06; SG-06/SG-07/SG-08 | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T017-AC-001–P11-S02-T017-AC-005 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T017-AC-001–P11-S02-T017-AC-005 | S03 hard-consumes this verified S02 output before final actual WebP captures. P13 actual copy/restore/session/tail and applicable reset qualifications remain independent. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T009 | entry | Deliver ordered apply and independent full read-only verification | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T010 | entry | Qualify rerun, interruption, preserved edits and seed contention | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T011 | entry | Implement finite recursive public projections and search policy | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T012 | entry | Compose the fixed sample-only read router and direct denials | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T013 | entry | Build the real read-only demo shell and operational views | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T014 | entry | Qualify private-demo-private state and unknown-operation lifetimes | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T015 | entry | Qualify live isolation, bundle privacy and bounded public reads | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T016 | entry | Qualify real demo browsing across current UI and AT layers | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| Exact target/operator or isolated test/browser resources and current instructions | before actual write/test/public response action | Explicit safe scope/topology/schema/index/session/private separation/publication state and genuine D31 controls as affected | NOT RUN; no target/action executed by this request | No private/deployed fallback, public selector authority or sample login | Qualify readiness before actual action; verification's own future output is earned after procedure |
| P11-S02-T017 required AC/VERIFY and records | exit | All declared implementation/consumer/independent required layers and owning records agree | NOT RUN; NONE RECORDED | No hidden required FAIL/NOT RUN or scope promotion | Execute/fix/record within actual authorization; mark only earned scope |
| S03 hard-consumes this verified S02 output before final actual WebP captures. P13 actual copy/restore/session/tail and applicable reset qualifications remain independent. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/config/env.ts; backend/src/modules/demo/demo.binding.ts; backend/src/scripts/seedData/verify.ts and actual startup composition | T002/T009/T012 implementation; inspect exact deployment/runtime integration | Publication switch plus current complete safe fixed binding/readiness validation, no new ready field/collection/fake completion action | Actual authorized target enablement only after SG-06 |
| frontend implemented dashboard/inventory/sales pick-or-shipment demo routes | T013 actual normal read views required | Exact same sample/generated source IDs/scope/current facts and provenance handoff | Planned P11-S03 real dashboard.webp/inventory.webp/sales-order.webp |
| Existing deployment/operations/evidence/handoff records under D35/D36 | Existing owners, no new reset command or record created now | Normal mode reset denial/separation and exact later operator/restore/capture branches | P13 real target/recovery and conditional separately scoped reset |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Reconcile actual complete D32 source/stock/accepted/current read/private-preservation/redaction/bundle/no-write results while STOCKROOM_DEMO_ENABLED=false; no future PASS required before developing/running the verifier itself.
2. Verify startup/runtime fixed binding fails safely for missing/private/ambiguous/disabled/non-Pro/incomplete/unsafe sample; current public entry remains available independently, full final landing copy stays S03.
3. Establish actual release/change context, dataset/manifest/schema/intent identity and safe target fingerprint. Readiness is actual current complete safety evidence, not config flag alone or a business ready field/seed-complete post.
4. Test prospective published-mode behavior only on owned isolated non-public qualification targets. Enable an actual public/deployment binding only within its existing target authorization after earned SG-06; do not auto-enable from apply/GET.
5. Hand S03 the actual all-active dashboard6/2/2, SRT inventory P01 bins9/20 or P03 R10 and SO03 pick/source or SO01 shipment route/generatedID/scope/revision/observed time. S03 captures real WebP; drift requires truthful review/recapture, not repaint/reset.
6. Prove normal plan/apply/verify never reset/delete or invoke backup/provision/credential repair. If a later separate R36-06 reset is actually scoped, retain exact target/quiescence/publication-off/qualified backup/private-user-session separation/2000-record single-transaction ceiling/protected fresh single-use capability requirements.
7. Carry actual capture, qualified reset rehearsal if applicable, actual host/security/custody/restore/session/accepted-tail procedures to their precise S03/P13 owners with readiness-before-action and earned-results-afterward; no circular future-restore prerequisite.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S02-T017-AC-001 | Actual complete seed/current safe projections/reads/private preservation qualified unpublished | SG-06 readiness earned only from full actual independent evidence, no partial/inconsistent/unsafe sample exposed; no ready field/completion operation or flag-only proof | V32-09/V32-11; V35-07; SG-06 | P11-S02-T017-VERIFY-001 |
| P11-S02-T017-AC-002 | Bad binding or publication disabled; prospective enabled mode under isolated qualification | Business reads fail unavailable safely while public entry independent; isolated tests earn behavior without external publication. No startup/GET/apply-side auto-enable/seed/repair | D25 §8; D35 §10; AS-016-C05 | P11-S02-T017-VERIFY-002 |
| P11-S02-T017-AC-003 | S03 consumes capture-ready view inputs | Same actual verified dataset/target/revision/routes/generated source IDs/scopes/observation provenance, exact expected baseline when unedited; actual screenshots not generated/claimed here | FR-PUB-003; V32-12 capture branch | P11-S02-T017-VERIFY-003 |
| P11-S02-T017-AC-004 | Normal modes given reset/force/upgrade/repair expectations or later reset considered | No implicit deletion/reset/private/session/credential changes. Separate R36-06 scope/guards/single-use capability and qualified backup required only if that destructive operation is actually invoked | AS-016-C05; D32 §14.3; D36 R36-06 | P11-S02-T017-VERIFY-004 |
| P11-S02-T017-AC-005 | Actual host/capture/restore/reset qualification not yet executed | Later V32-12 actual captures/restore, V36-12 conditional reset, native/provider/security/accepted-tail/host branches remain explicitly owned and NOT RUN until earned; no full release from seed safety | V32-12; V36-12; SG-07/SG-08 | P11-S02-T017-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S02-T017-VERIFY-001 — planned assertion | P11-S02-T017-AC-001; V32-09/V32-11; V35-07; SG-06 | Actual real normal target/verifier/API/browser/bundle scope with recorded revision. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | SG-06 readiness earned only from full actual independent evidence, no partial/inconsistent/unsafe sample exposed; no ready field/completion operation or flag-only proof | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T017-VERIFY-002 — planned assertion | P11-S02-T017-AC-002; D25 §8; D35 §10; AS-016-C05 | Actual config/startup/router and no-effect tests. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Business reads fail unavailable safely while public entry independent; isolated tests earn behavior without external publication. No startup/GET/apply-side auto-enable/seed/repair | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T017-VERIFY-003 — planned assertion | P11-S02-T017-AC-003; FR-PUB-003; V32-12 capture branch | Actual normal running read views and sanitized handoff; real image capture S03. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Same actual verified dataset/target/revision/routes/generated source IDs/scopes/observation provenance, exact expected baseline when unedited; actual screenshots not generated/claimed here | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T017-VERIFY-004 — planned assertion | P11-S02-T017-AC-004; AS-016-C05; D32 §14.3; D36 R36-06 | Actual normal-entry denial/no-effect and operator contract review; no reset rehearsal performed by this task alone. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | No implicit deletion/reset/private/session/credential changes. Separate R36-06 scope/guards/single-use capability and qualified backup required only if that destructive operation is actually invoked | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T017-VERIFY-005 — planned assertion | P11-S02-T017-AC-005; V32-12; V36-12; SG-07/SG-08 | Handoff/evidence scope review; real operational tests only at qualified authorized targets. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Later V32-12 actual captures/restore, V36-12 conditional reset, native/provider/security/accepted-tail/host branches remain explicitly owned and NOT RUN until earned; no full release from seed safety | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one task, record state/owner/context and single checkbox only after full acceptance | P11-S02-T017; actual AC/VERIFY assertions and sanitized evidence | Planned during authorized implementation; no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S02 contribution/phase-local gates and consolidated status | Actual task/P11-V/exit/consumer/result association | NONE RECORDED; no other sprint or whole phase completed |
| ../../37_Requirements_Traceability_Matrix.md | Bind existing requirement/AS child to actual task/assertion/procedure/evidence | FR-DEM-001/003; FR-PUB-003 supporting; AS-016-C05; AS-017-C12; V32-09/V32-12; V35-07 | Cross-file actual bindings UNBOUND until recorded |
| Existing ../Evidence/ guide and ../HANDOFF.md | Real revision/date/target/procedure/independent expected-observed/result/limitations and next action | Sanitized actual artifact links; no operation keys/digests/bodies/credentials/session/private dumps | NONE RECORDED; no evidence generated by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/scope decision/blocker is updated at its owner | Exact task/contract/AC impact, preserve prior evidence/history | Conditional later execution; no sibling created/edited now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/runtime/seed/publication/capture executed by authoring | P11-S02-T017-AC-001–P11-S02-T017-AC-005 | Expected assertions planned; no actual runtime observation | NOT RUN | Unassigned/no actual run context; inspect prerequisites before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task execution | NOT STARTED; unassigned; no earned implementation/verification | P11-S02-T017; dependencies and AC/VERIFY above | Full current task scope remains open | Claim only when authorized and dependency-ready; inspect actual implementation/results |
| Receiving owner/current integration | S03 hard-consumes this verified S02 output before final actual WebP captures. P13 actual copy/restore/session/tail and applicable reset qualifications remain independent. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later target/global branches not passed | After earning current scope, record exact interface/evidence/next ready task or precise missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P11-S02-T018

**Reconcile full demo acceptance and the receiving handoff**

- [ ] P11-S02-T018 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Run the scoped normal operator-to-public-demo acceptance journey and reconcile all actual tasks, independent assertions, evidence and remaining branches. Hand off an earned current S02 sample/read experience rather than a checked plan or seed label. No S01/S03/P12/P13 or global requirement is completed by this task alone.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Run the scoped normal operator-to-public-demo acceptance journey and reconcile all actual tasks, independent assertions, evidence and remaining branches. Hand off an earned current S02 sample/read experience rather than a checked plan or seed label. No S01/S03/P12/P13 or global requirement is completed by this task alone. | FR-SED-001/002; FR-DEM-001–003; NFR-018; AS-016-C01–C05; AS-017-C12; AS-018-C07 |
| Explicit remaining boundary | Earn S02 only. S03 final real captures/public copy and P12/P13 actual integrated/host/recovery/release acceptance remain independently required. | P11 parent/master/schedule; D29–32/D35/D36 |
| Current authoring scope | This task definition only; no implementation/seed/DB/publication/test/capture/control action performed | User request; root documentation mode |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SED-001/002; FR-DEM-001–003; NFR-018; AS-016-C01–C05; AS-017-C12; AS-018-C07 | D32 §17; D34/D37; agent protocol; parent P11-V08–P11-V21/P11-V25–P11-V29 | Every independent trigger/result below is an owned branch, not a family-only check | P11-S02-T018-AC-001–P11-S02-T018-AC-004 | Later named consumer/target qualifications remain separately open |
| AS-018-C07; affected AS-016/AS-017 children | D34/D37; protocol; exact branch refs in each AC | Actual independent fixture/layer/result/evidence and precise handoff mapping | P11-S02-T018-AC-001–P11-S02-T018-AC-004 | Earn S02 only. S03 final real captures/public copy and P12/P13 actual integrated/host/recovery/release acceptance remain independently required. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 and prior normal domain/read/report/transaction/current shared plan/access services | entry | Central S02←P10-S02; inspect actual producer capability/results, including exact P10-S02 scope and all consumed domain services | Plans/models/partial P02 source and scoped evidence exist; no full P10/P11 producer qualification from authoring | P11-S01 billing UI completion is not a hard S02 prerequisite or a seed bypass | Verify actual normal consumed interfaces/evidence; no invented external task ID or unsafe fixture |
| P11-S02-T010 | entry | Qualify rerun, interruption, preserved edits and seed contention | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T015 | entry | Qualify live isolation, bundle privacy and bounded public reads | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T016 | entry | Qualify real demo browsing across current UI and AT layers | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| P11-S02-T017 | entry | Earn publication readiness and define the real capture handoff | NOT STARTED; required runtime evidence NONE RECORDED | Consume exact earned interface, not checkbox or filename | Inspect actual producer proof; preserve already valid results/current unrelated code |
| Exact target/operator or isolated test/browser resources and current instructions | before actual write/test/public response action | Explicit safe scope/topology/schema/index/session/private separation/publication state and genuine D31 controls as affected | NOT RUN; no target/action executed by this request | No private/deployed fallback, public selector authority or sample login | Qualify readiness before actual action; verification's own future output is earned after procedure |
| P11-S02-T018 required AC/VERIFY and records | exit | All declared implementation/consumer/independent required layers and owning records agree | NOT RUN; NONE RECORDED | No hidden required FAIL/NOT RUN or scope promotion | Execute/fix/record within actual authorization; mark only earned scope |
| Earn S02 only. S03 final real captures/public copy and P12/P13 actual integrated/host/recovery/release acceptance remain independently required. | downstream | Qualified current producer/interface plus explicit remaining owner/target | Actual receiving evidence association UNBOUND until recorded | No future/global PASS inferred | Bind exact receiving task/capability and next ready action |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| tests/e2e/demo.portfolio-integration.spec.ts; actual CLI/API/replica/seed suites | Planned final scoped integration, valid unchanged evidence reused | Fresh complete sample, exact rerun/preserved drift, actual safe browse/no-write/private return | Current S02 end-to-end outcome |
| This sprint; 00_Phase_Plan.md; ../PROGRESS.md; ../../37_Requirements_Traceability_Matrix.md | Existing owning records, only this sprint authored now | Real task/AS/AC/procedure/result/evidence/state and exact consumer bindings | Current phase/progress/traceability |
| ../HANDOFF.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md; ../DECISIONS_LOG.md; existing evidence guide | Existing owners, no sibling updated now | Actual revision/branch/target/results/limits/remaining owner and precise next action | S03/P12/P13 receiving work |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Re-inspect current branch/source/contracts/target/producer evidence and every task's required results; preserve concurrent work and valid prior context.
2. Execute actual guarded plan/apply/verify on owned synthetic target, exact baseline/current reads and zero-write complete rerun; preserve real private credentials/plan/data and legitimate drift/unprovable history.
3. Browse every supported public family/both warehouses/source history/four reports with and without private cookie, verify direct writes/export/result/foreign denial and actual private-demo-private lifetimes.
4. Reconcile independent target/identity/frozen source/effect/conservation/prefix/fault/race/privacy/bundle/log/resource/current UI/AT assertions; fix affected defects and rerun failed/changed scope.
5. During authorized implementation synchronize task/phase/progress/D37/evidence and existing handoff/decision/blocker/spec owners. Keep exactly one canonical task checkbox and real associations; never fabricate runtime evidence.
6. Record exact same-sample S03 capture handoff and P12/P13 remaining qualifications. S02's hard predecessor remains P10-S02, not completed S01 billing UI; S03 consumes S02, P12-S01 consumes S01 and S03.
7. Mark this task/sprint DONE only when all current required acceptance and record updates agree. Missing current layer/producer or unsafe/unresolved sample remains open, not a global release PASS.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S02-T018-AC-001 | Actual complete operator-to-public-demo scoped journey executed | Exact normal source-backed sample and same real safe linked read experience; all target/identity/conservation/oracle/no-write/private separation outcomes agree across CLI/API/UI | AS-016-C01/C02/C04/C05; AS-017-C12 | P11-S02-T018-VERIFY-001 |
| P11-S02-T018-AC-002 | Rerun/prefix/drift/unknown/negative/race/fault and current UI/resource branches reconciled | All current required assertions pass at stated layer/context; no family-only/checkbox/dry-run/schedule mock substitute, original unknown business outcome not erased by later exchange | AS-016-C03; AS-018-C07 | P11-S02-T018-VERIFY-002 |
| P11-S02-T018-AC-003 | Owning task/phase/progress/traceability/handoff and contract differences inspected | Real records agree with implemented interfaces/results and preserved evidence history; one checkbox per task; actual next owner/context recorded | AS-018-C07; agent protocol | P11-S02-T018-VERIFY-003 |
| P11-S02-T018-AC-004 | S03 and later receiving scopes inspected | Verified same-sample routes/IDs/provenance ready for actual captures; S01/published landing/global/native/host/backup/custody/coherent restore/reset/session/tail/release claims remain separately owned/open | Master/schedule; SG-06/SG-07/SG-08; V32-12 | P11-S02-T018-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P11-S02-T018-VERIFY-001 — planned assertion | P11-S02-T018-AC-001; AS-016-C01/C02/C04/C05; AS-017-C12 | Actual owned replica/normal services/API/browser with independent intermediate/final state. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Exact normal source-backed sample and same real safe linked read experience; all target/identity/conservation/oracle/no-write/private separation outcomes agree across CLI/API/UI | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T018-VERIFY-002 — planned assertion | P11-S02-T018-AC-002; AS-016-C03; AS-018-C07 | Actual assertion/evidence review plus affected checks. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | All current required assertions pass at stated layer/context; no family-only/checkbox/dry-run/schedule mock substitute, original unknown business outcome not erased by later exchange | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T018-VERIFY-003 — planned assertion | P11-S02-T018-AC-003; AS-018-C07; agent protocol | Actual existing-record readback after implementation. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Real records agree with implemented interfaces/results and preserved evidence history; one checkbox per task; actual next owner/context recorded | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |
| P11-S02-T018-VERIFY-004 — planned assertion | P11-S02-T018-AC-004; Master/schedule; SG-06/SG-07/SG-08; V32-12 | Exact receiving bindings or UNBOUND with planned locator, no invented evidence. Inspect actual scripts/fixtures/target; run-owned synthetic isolation, no private fallback. | Verified same-sample routes/IDs/provenance ready for actual captures; S01/published landing/global/native/host/backup/custody/coherent restore/reset/session/tail/release claims remain separately owned/open | NOT RUN | NONE RECORDED; actual revision/environment/date/result unearned | Use required independent layer; preserve FAIL/unknown context; reuse valid unchanged evidence only at its actual scope |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block; section 5 derived index | Claim one task, record state/owner/context and single checkbox only after full acceptance | P11-S02-T018; actual AC/VERIFY assertions and sanitized evidence | Planned during authorized implementation; no task started now |
| 00_Phase_Plan.md; ../PROGRESS.md | Reconcile earned S02 contribution/phase-local gates and consolidated status | Actual task/P11-V/exit/consumer/result association | NONE RECORDED; no other sprint or whole phase completed |
| ../../37_Requirements_Traceability_Matrix.md | Bind existing requirement/AS child to actual task/assertion/procedure/evidence | FR-SED-001/002; FR-DEM-001–003; NFR-018; AS-016-C01–C05; AS-017-C12; AS-018-C07 | Cross-file actual bindings UNBOUND until recorded |
| Existing ../Evidence/ guide and ../HANDOFF.md | Real revision/date/target/procedure/independent expected-observed/result/limitations and next action | Sanitized actual artifact links; no operation keys/digests/bodies/credentials/session/private dumps | NONE RECORDED; no evidence generated by authoring |
| Owning specs; ../DECISIONS_LOG.md; ../BLOCKERS_AND_OPEN_QUESTIONS.md | Only actual affected discrepancy/scope decision/blocker is updated at its owner | Exact task/contract/AC impact, preserve prior evidence/history | Conditional later execution; no sibling created/edited now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation/runtime/seed/publication/capture executed by authoring | P11-S02-T018-AC-001–P11-S02-T018-AC-004 | Expected assertions planned; no actual runtime observation | NOT RUN | Unassigned/no actual run context; inspect prerequisites before authorized execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task execution | NOT STARTED; unassigned; no earned implementation/verification | P11-S02-T018; dependencies and AC/VERIFY above | Full current task scope remains open | Claim only when authorized and dependency-ready; inspect actual implementation/results |
| Receiving owner/current integration | Earn S02 only. S03 final real captures/public copy and P12/P13 actual integrated/host/recovery/release acceptance remain independently required. | Actual producer evidence NONE RECORDED; receiving binding UNBOUND if not recorded | Later target/global branches not passed | After earning current scope, record exact interface/evidence/next ready task or precise missing capability |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

## 7. Sprint integration and verification

Task-level checks stay with their task blocks. This register owns additional cross-task/integration assertions and points to task results without duplicating their independent completion controls.

Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), appropriate domain fixtures and the relevant [35 environment](../../35_Deployment_and_Environment_Standards.md)/[36 operations](../../36_Monitoring_Backup_and_Recovery.md) procedures. Test boundaries match the actual change; no application run is invented for documentation-only work.

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| P11-S02-VERIFY-001 — planned integration: Independent target/modes/private separation | T001–T003/T009; AS-016-C04/C05; V32-01; V35-07; P11-V08/V16 | Actual guarded CLI and independently protected descriptor, real isolated target/topology/schema/index/private/sample bindings | Wrong/missing/private/ambiguous/drift/collision target fails before writes; exact mode exit meaning; no owner/session/default borrowing/startup/GET seed or hidden repair | NOT RUN | NONE RECORDED; actual independent assertion/revision/environment/date/artifact and limits required; source description is not execution. |
| P11-S02-VERIFY-002 — planned integration: Frozen full definitions and source identity | T001/T004–T009; V32-06/V32-07; P11-V09 | Independent literal full registry/input/ID vectors and actual accepted source/effect constraints, no current-state factory oracle | Exact stable version-independent document/embedded IDs, original keys/actions/source/revisions/arrays/digests under server-only boundary; canonical references/provenance | NOT RUN | NONE RECORDED; actual independent assertion/revision/environment/date/artifact and limits required; source description is not execution. |
| P11-S02-VERIFY-003 — planned integration: Exact normal S00–S12 source construction | T004–T009; AS-016-C01/C02; V31-09/V32-02/V32-08/V34-07; P11-V10 | Actual normal trusted services/CLI/real replica; independent literal D32 field/status/money/revision/identity/BSON tables | One opening 19, receipt 5, shipment 2, transfer dispatch 2 / receipt 1 and count adjustment 1 = 30 movements, 34 accepted; exact masters/source states, no fake completion or positive row/effect imports | NOT RUN | NONE RECORDED; actual independent assertion/revision/environment/date/artifact and limits required; source description is not execution. |
| P11-S02-VERIFY-004 — planned integration: Independent balances/reservations/source conservation | T006–T009; V32-08; P11-V10 | Coherent per-product/bin raw source/effect/reservation/accepted projection and independent whole-unit/minor arithmetic | 23 real balances including P11/AMD durable zero, R from matching active reservations, H from complete signed contributions, exact firstUse/currency lock/result/time/source stamps; no mixed-unit grand sum | NOT RUN | NONE RECORDED; actual independent assertion/revision/environment/date/artifact and limits required; source description is not execution. |
| P11-S02-VERIFY-005 — planned integration: Canonical sample read/known-zero/card/report oracle | T009/T012/T013; V32-10; P11-V11 | Full exact normal sample and actual API/browser with independently enumerated expected IDs/scopes | 25 active rows = 23 real + 2 derived; low 6 SKU / 7 pairs (SRT 1 / AMD 6), open receipts 2 (1/1), awaiting dispatch 2 (2/0), incoming P02/SRT 15 P04/AMD 12, P06 transit 5 once, movements 25 + 5 / total 30; date/order uses actual instants | NOT RUN | NONE RECORDED; actual independent assertion/revision/environment/date/artifact and limits required; source description is not execution. |
| P11-S02-VERIFY-006 — planned integration: Exact complete rerun and read-only entry no-effect | T002/T003/T009/T010; AS-016-C03/C05; V32-03; P11-V12 | Quiescent complete normal target plan/apply/verify and import/startup/read, independent full seed/private/control/schema/session projections | Zero added/updated/deleted/time/revision/control/stock/key/provenance write on exact rerun; no seal/index/owner/reset repair or dry-run-label proof | NOT RUN | NONE RECORDED; actual independent assertion/revision/environment/date/artifact and limits required; source description is not execution. |
| P11-S02-VERIFY-007 — planned integration: Every-boundary original resume and honest uncertainty | T003/T009/T010; V32-04/V32-07; P11-V13 | Actual CLI/real domain/driver/transport interruption after each committed keyed and non-keyed boundary, including count zero/final metadata | Only recognized unchanged original prefix resumes; accepted history before new gates, no replacement key/duplicate effect or whole-run rollback claim; missing lookup/time does not settle prior outcome | NOT RUN | NONE RECORDED; actual independent assertion/revision/environment/date/artifact and limits required; source description is not execution. |
| P11-S02-VERIFY-008 — planned integration: Edits/private credentials/unprovable metadata preservation | T003/T010; AS-016-C03/C04; V32-05; P11-V14/V16 | Actual trusted isolated sample/private-owner edit services and protected private source/credential/plan/lock baseline | Preserve names/threshold/defaults/archives/accepted plan/credentials/history; drift distinct from exact baseline/integrity; incomplete edited dependency blocks, overwritten non-keyed completion unproven, no restore-to-2000 | NOT RUN | NONE RECORDED; actual independent assertion/revision/environment/date/artifact and limits required; source description is not execution. |
| P11-S02-VERIFY-009 — planned integration: Real setup contention/fault/limits/integrity cases | T010; V32-11; V34-20/V34-21; P11-V15 | Real separate-session normal setup/resume pre-gate overlap, both legal orders/≥10 critical fresh repetitions, every required write fault and labeled hole anomalies | One canonical identity/effect, full definite-action abort/previous prefix retained, unknown honest, no repair/catch-skip/new opening/unbounded retry or partial advertised sample | NOT RUN | NONE RECORDED; actual independent assertion/revision/environment/date/artifact and limits required; source description is not execution. |
| P11-S02-VERIFY-010 — planned integration: Exact recursive projection/search/privacy | T011/T015; AS-010-C04; V32-09; P11-V19 | Independent finite expected schemas/sentinels in actual raw JSON/nested snapshots/options/errors/summary/contact search/DOM/assets | All forbidden channel/address/control/revision/operation/reservation/balance/seed/user/session fields absent; public q only published aliases, plain text/no active links; safe sample overviews only | NOT RUN | NONE RECORDED; actual independent assertion/revision/environment/date/artifact and limits required; source description is not execution. |
| P11-S02-VERIFY-011 — planned integration: Finite fixed public reads and no-write denial | T012/T015; AS-010-C01–C04; V31-13/V32-09/V34-17; P11-V18/V20 | Actual route/method/query corpus with private/foreign IDs, no cookie and valid owner cookie/CSRF, coherent business/session baseline | Only D30 GET/HEAD families; exact 403 write/CSV before services/prep, no operations/auth/me/preview/result private proxy; exact 404 / 422 / 405/no-store; no business/control/auth-session effects | NOT RUN | NONE RECORDED; actual independent assertion/revision/environment/date/artifact and limits required; source description is not execution. |
| P11-S02-VERIFY-012 — planned integration: Real demo browse and current lifetime | T013/T014; AS-010-C05/C06; AS-017-C01/C06/C07/C08/C12; P11-V18/V21 | Actual normal sample browser/source links/URL/warehouse state plus genuine private pending accepted/unknown command and late callbacks/tabs | Persistent synthetic read-only Pro notice in every state, no mutable Draft/fake acceptance/private fallback; private clients/tokens retired and hidden original markers safe, server session preserved/return fresh owner-CSRF/no replay | NOT RUN | NONE RECORDED; actual independent assertion/revision/environment/date/artifact and limits required; source description is not execution. |
| P11-S02-VERIFY-013 — planned integration: Current browser/keyboard/AT/style qualification | T016; AS-017-C09/C10/C12; V34-24; P11-V25 | Actual current Windows Chrome/Edge/Firefox+Playwright Chromium/Firefox/WebKit, changed screen widths 390 / 1440 and D34 representative/touch/keyboard/NVDA+Edge/style/zoom matrix | Current required lanes pass on recorded scope, no clipped essential content/hidden context/false AT-native claim; missing current lane NOT RUN, native extensions separately unqualified | NOT RUN | NONE RECORDED; actual independent assertion/revision/environment/date/artifact and limits required; source description is not execution. |
| P11-S02-VERIFY-014 — planned integration: Bounded local production graph/resources/log/no-effect | T015; AS-018-C01/C04/C05; V34-22; P11-V26/V27 | Actual built API/contracts/web/bundle, owned named local workloads/limits/limiter/query plans and raw diagnostics/storage/network sentinels | No server seed/registry/operator/test/private secrets or DTO persistence; existing read/response/admission/time budgets measured, safe no-store/media/log/health/evidence; no invented SLA or local-host promotion | NOT RUN | NONE RECORDED; actual independent assertion/revision/environment/date/artifact and limits required; source description is not execution. |
| P11-S02-VERIFY-015 — planned integration: SG-06 earned readiness/capture/conditional operational boundary | T017; V32-12/V35-07/V36-12 conditional; P11-V17/V28; SG-06/07/08 | Actual complete unpublished source/private-preservation/projection/live/API/bundle/current UI evidence and real implemented read routes | Only fully safe actual sample earns external enablement/capture readiness within target authority; S03 actual WebP and P13 host/restore/session/tail/reset results remain separately NOT RUN, normal modes never destructive | NOT RUN | NONE RECORDED; actual independent assertion/revision/environment/date/artifact and limits required; source description is not execution. |
| P11-S02-VERIFY-016 — planned integration: True current task/phase/receiving records | T018; AS-018-C07; P11-V29 | Actual 18 task / 85 AC / 85 VERIFY/source/consumer/result/revision/environment/evidence/progress/phase/D37/handoff readback | All current required branches agree without hidden FAIL/NOT RUN/family-only pass; S02 independent P10 predecessor, S03→sample and P12 S01+S03 retained; later exact owner/target or UNBOUND explicit | NOT RUN | NONE RECORDED; actual independent assertion/revision/environment/date/artifact and limits required; source description is not execution. |

All unrun checks remain NOT RUN and evidence NONE RECORDED. Planned commands/test paths are labeled planned. Inspect actual manifests/scripts/fixtures before execution; a command exit or screenshot alone is not the required assertion.

Mocks cannot establish real replica-set atomicity/races, native browser/AT/host behavior, complete edge CSV bytes or recoverable backups. Retain actual context/limitations and preserve FAIL history when fixing/rerunning.

## 8. Sprint exit acceptance

These are sprint gates, not duplicate atomic task checkboxes. Refine the concrete outcome and add any independent integration exit required by the master/phase.

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P11-S02-EXIT-001 | The exact guarded normal-service sample, preserve/resume/no-write modes, independently reconciled stock/source/read oracles and fixed finite redacted read-only public experience work together at all required current layers, with safe private lifetimes, earned SG-06 readiness and truthful separate capture/host/recovery/reset/release scope. | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P11-S02-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P11-S02-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P11-S02-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P11-S02-EXIT-005 | Wrong/missing/private/ambiguous/drift/collision target fails before writes; exact mode exit meaning; no owner/session/default borrowing/startup/GET seed or hidden repair | T001–T003/T009; AS-016-C04/C05; V32-01; V35-07; P11-V08/V16; P11-S02-VERIFY-001 | NONE RECORDED | NOT RUN | Earn independent target/modes/private separation at required layer; retain separate actual capture/host/recovery and unqualified extension scope. |
| P11-S02-EXIT-006 | Exact stable version-independent document/embedded IDs, original keys/actions/source/revisions/arrays/digests under server-only boundary; canonical references/provenance | T001/T004–T009; V32-06/V32-07; P11-V09; P11-S02-VERIFY-002 | NONE RECORDED | NOT RUN | Earn frozen full definitions and source identity at required layer; retain separate actual capture/host/recovery and unqualified extension scope. |
| P11-S02-EXIT-007 | One opening 19, receipt 5, shipment 2, transfer dispatch 2 / receipt 1 and count adjustment 1 = 30 movements, 34 accepted; exact masters/source states, no fake completion or positive row/effect imports | T004–T009; AS-016-C01/C02; V32-02/V32-08; P11-V10; P11-S02-VERIFY-003 | NONE RECORDED | NOT RUN | Earn exact normal s00–s12 source construction at required layer; retain separate actual capture/host/recovery and unqualified extension scope. |
| P11-S02-EXIT-008 | 23 real balances including P11/AMD durable zero, R from matching active reservations, H from complete signed contributions, exact firstUse/currency lock/result/time/source stamps; no mixed-unit grand sum | T006–T009; V32-08; P11-V10; P11-S02-VERIFY-004 | NONE RECORDED | NOT RUN | Earn independent balances/reservations/source conservation at required layer; retain separate actual capture/host/recovery and unqualified extension scope. |
| P11-S02-EXIT-009 | 25 active rows = 23 real + 2 derived; low 6 SKU / 7 pairs (SRT 1 / AMD 6), open receipts 2 (1/1), awaiting dispatch 2 (2/0), incoming P02/SRT 15 P04/AMD 12, P06 transit 5 once, movements 25 + 5 / total 30; date/order uses actual instants | T009/T012/T013; V32-10; P11-V11; P11-S02-VERIFY-005 | NONE RECORDED | NOT RUN | Earn canonical sample read/known-zero/card/report oracle at required layer; retain separate actual capture/host/recovery and unqualified extension scope. |
| P11-S02-EXIT-010 | Zero added/updated/deleted/time/revision/control/stock/key/provenance write on exact rerun; no seal/index/owner/reset repair or dry-run-label proof | T002/T003/T009/T010; AS-016-C03/C05; V32-03; P11-V12; P11-S02-VERIFY-006 | NONE RECORDED | NOT RUN | Earn exact complete rerun and read-only entry no-effect at required layer; retain separate actual capture/host/recovery and unqualified extension scope. |
| P11-S02-EXIT-011 | Only recognized unchanged original prefix resumes; accepted history before new gates, no replacement key/duplicate effect or whole-run rollback claim; missing lookup/time does not settle prior outcome | T003/T009/T010; V32-04/V32-07; P11-V13; P11-S02-VERIFY-007 | NONE RECORDED | NOT RUN | Earn every-boundary original resume and honest uncertainty at required layer; retain separate actual capture/host/recovery and unqualified extension scope. |
| P11-S02-EXIT-012 | Preserve names/threshold/defaults/archives/accepted plan/credentials/history; drift distinct from exact baseline/integrity; incomplete edited dependency blocks, overwritten non-keyed completion unproven, no restore-to-2000 | T003/T010; AS-016-C03/C04; V32-05; P11-V14/V16; P11-S02-VERIFY-008 | NONE RECORDED | NOT RUN | Earn edits/private credentials/unprovable metadata preservation at required layer; retain separate actual capture/host/recovery and unqualified extension scope. |
| P11-S02-EXIT-013 | One canonical identity/effect, full definite-action abort/previous prefix retained, unknown honest, no repair/catch-skip/new opening/unbounded retry or partial advertised sample | T010; V32-11; V34-20/V34-21; P11-V15; P11-S02-VERIFY-009 | NONE RECORDED | NOT RUN | Earn real setup contention/fault/limits/integrity cases at required layer; retain separate actual capture/host/recovery and unqualified extension scope. |
| P11-S02-EXIT-014 | All forbidden channel/address/control/revision/operation/reservation/balance/seed/user/session fields absent; public q only published aliases, plain text/no active links; safe sample overviews only | T011/T015; AS-010-C04; V32-09; P11-V19; P11-S02-VERIFY-010 | NONE RECORDED | NOT RUN | Earn exact recursive projection/search/privacy at required layer; retain separate actual capture/host/recovery and unqualified extension scope. |
| P11-S02-EXIT-015 | Only D30 GET/HEAD families; exact 403 write/CSV before services/prep, no operations/auth/me/preview/result private proxy; exact 404 / 422 / 405/no-store; no business/control/auth-session effects | T012/T015; AS-010-C01–C04; V31-13/V32-09/V34-17; P11-V18/V20; P11-S02-VERIFY-011 | NONE RECORDED | NOT RUN | Earn finite fixed public reads and no-write denial at required layer; retain separate actual capture/host/recovery and unqualified extension scope. |
| P11-S02-EXIT-016 | Persistent synthetic read-only Pro notice in every state, no mutable Draft/fake acceptance/private fallback; private clients/tokens retired and hidden original markers safe, server session preserved/return fresh owner-CSRF/no replay | T013/T014; AS-010-C05/C06; AS-017-C01/C06/C07/C08/C12; P11-V18/V21; P11-S02-VERIFY-012 | NONE RECORDED | NOT RUN | Earn real demo browse and current lifetime at required layer; retain separate actual capture/host/recovery and unqualified extension scope. |
| P11-S02-EXIT-017 | Current required lanes pass on recorded scope, no clipped essential content/hidden context/false AT-native claim; missing current lane NOT RUN, native extensions separately unqualified | T016; AS-017-C09/C10/C12; V34-24; P11-V25; P11-S02-VERIFY-013 | NONE RECORDED | NOT RUN | Earn current browser/keyboard/at/style qualification at required layer; retain separate actual capture/host/recovery and unqualified extension scope. |
| P11-S02-EXIT-018 | No server seed/registry/operator/test/private secrets or DTO persistence; existing read/response/admission/time budgets measured, safe no-store/media/log/health/evidence; no invented SLA or local-host promotion | T015; AS-018-C01/C04/C05; V34-22; P11-V26/V27; P11-S02-VERIFY-014 | NONE RECORDED | NOT RUN | Earn bounded local production graph/resources/log/no-effect at required layer; retain separate actual capture/host/recovery and unqualified extension scope. |
| P11-S02-EXIT-019 | Only fully safe actual sample earns external enablement/capture readiness within target authority; S03 actual WebP and P13 host/restore/session/tail/reset results remain separately NOT RUN, normal modes never destructive | T017; V32-12/V35-07/V36-12 conditional; P11-V17/V28; SG-06/07/08; P11-S02-VERIFY-015 | NONE RECORDED | NOT RUN | Earn sg-06 earned readiness/capture/conditional operational boundary at required layer; retain separate actual capture/host/recovery and unqualified extension scope. |
| P11-S02-EXIT-020 | All current required branches agree without hidden FAIL/NOT RUN/family-only pass; S02 independent P10 predecessor, S03→sample and P12 S01+S03 retained; later exact owner/target or UNBOUND explicit | T018; AS-018-C07; P11-V29; P11-S02-VERIFY-016 | NONE RECORDED | NOT RUN | Earn true current task/phase/receiving records at required layer; retain separate actual capture/host/recovery and unqualified extension scope. |

A sprint is DONE only when its required exits pass; tasks, sprint, phase, requirement and release are different scopes. A component handoff does not globally verify later host/recovery/consumer assertions. Required FAIL/NOT RUN or unsafe unresolved effects stay open.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / task or exit link | Actual artifact/evidence |
| --- | --- | --- | --- |
| This canonical 18 task/85 AC/85 procedure sprint | Authored planning only; all unassigned/NOT STARTED | Stable unique task/AC/VERIFY IDs, one checkbox/task, exact source/phase mapping and acyclic dependencies | This Markdown; content/path/contract/consistency review only |
| backend/src/scripts/seedDemo.ts and server-only seedData definitions/adapters/analyzer/orchestrator/verifier | Planned T001–T010; no seed entry/data observed initially | Exact independently targeted modes/normal full manifest/no-write rerun/original resume/preservation/full independent baseline | NONE RECORDED; no script/data/DB/source files created now |
| Finite demo schema/projection/search/binding/read router | Existing early deny guards only; planned complete T011/T012 | Exact D30 supported read/no-session/private-safe transforms and direct mutation/CSV/result denial | NONE RECORDED; sample not created/published |
| Actual reusable demo entry/shell/read views/query/lifetime integration | Existing unavailable placeholder and early provider retirement; planned T013/T014 | Real linked normal sample across both warehouses/four reports with notice/true states/no writable forms/private leak | NONE RECORDED; no UI/component scaffolds written |
| Actual seed/API/replica/race/fault/privacy/bundle/resource/browser/AT evidence | Planned T009/T010/T015/T016; existing unrelated P02 evidence preserved at scope | All current required independent assertions and exact no-effect/private preservation pass | NONE RECORDED for S02; no test/evidence/run generated |
| SG-06 qualified sample and actual S03 capture input handoff | Planned T017; no external binding change or screenshot | Same actual verified sample/revision/manifest/route/generatedID/scope/current facts, no partial publication/fake ready flag | NONE RECORDED; final dashboard.webp/inventory.webp/sales-order.webp belong S03 |
| Actual phase/progress/traceability/receiving records | Planned T018 and per-task execution updates | Earned source/contracts/consumers/required results/evidence/records agree and all later branches owned | Cross-file task/evidence associations UNBOUND; no sibling update by authoring |

| Receiving phase/sprint/task | Earned interface/data/behavior boundary | Producer evidence/contract | Remaining integration/host/recovery owner and state | Exact next action |
| --- | --- | --- | --- | --- |
| Planned P11-S03 landing/screenshots | Full actual safe verified sample plus real dashboard/inventory/sales pick-or-shipment routes/generated IDs/scope/facts and current privacy provenance | T009/T011–T017 actual evidence NONE RECORDED; SG-06; V32-12 capture branch | S03 final public copy/catalog/FAQ/entries and actual WebP pixels/metadata/alt/captions/legibility/recapture NOT RUN; atomic bindings UNBOUND | Verify current same sample/revision, then capture actual views only; never repaint/reset data/mockup/private images to match planned slots |
| P11-S01 shared plan/lifetime consumer | Same genuine current Pro/domain services and private preservation; fixed sample two active / two unfinished intentionally blocked downgrade | T002/T007/T010/T014/T015; D24/D31/D32 | S01 billing UI/cross-feature cap/downgrade/history/CSV cases remain own requirement; no hard S01 completion dependency introduced | Share exact scoped policy/ports/results, no sample plan patch or illegal warehouse archive for downgrade |
| Planned P12-S01 integrated candidate | Current S02 source/effect/read/private separation interfaces and precise seed/route/privacy/lifetime evidence | T018; actual producer results NONE RECORDED; central P12 requires S01+S03 | Whole app workflow/concurrency/security/accepted unknown recovery NOT RUN; receiving task UNBOUND | Reuse valid unchanged S02 evidence at actual scope after hard prerequisites, execute remaining global assertions independently |
| Planned P12-S02 full UI/workload | Actual changed-scope current browser/AT/visual/resource results and unsupported lane limitations | T015/T016; D34 | Whole-app matrix/native extension claims and global workload qualification NOT RUN | Do not hide current missing AT/browser behind future phase; earn unqualified client/platform scope before claim |
| Planned P13 actual target/public/private/seed deployment | Guarded strict modes/independent descriptor/binding/no startup writes, current local safe built public API/UI and exact sample baseline | T002/T009/T012/T015/T017; D35 | Actual target/proxy/TLS/cookie/API-SPA/cache/rate/deployed resources/native/multi-member/release smoke NOT RUN; tasks UNBOUND | Establish SG-07 readiness then actual qualified target assertions; local config/header/sample safety not hosted PASS |
| Planned P13 backup/custody/coherent restore/session/accepted-tail | Independent current dataset/source/accepted/no-repair oracles and private/sample separation, no fake completion marker | V32-12 restore branch; D36; T017; SG-08 | Actual qualified backup/copies/key recovery/restore/session preparation/rewound accepted-tail/one-open-instance results NOT RUN; target/task bindings UNBOUND | Establish concrete owned authorized target/custody/capacity/readiness before procedure, then earn actual results; no future-success self-gate |
| Conditional separately scoped R36-06 synthetic reset consumer | Normal modes never reset/delete; protected exact scope/quiescence/backup/private-user-session separation/2000 ceiling/one transaction/fresh single-use capability retained | T017; D35/D36; V36-12 conditional | Actual reset rehearsal NOT RUN unless applicable and separately authorized; no implicit replacement command or capability | If invoked, prove exact protected target/plan/backup/capability and inspect uncertain deletion; never replay against recreated sample; reapply/full verify before publish |
| Existing sprint/phase/progress/D37/handoff owners | S02 current contribution only, each existing child→actual task/independent assertion/procedure/evidence/result bound honestly | T018 and per-task record rows | Other sprint/phase/global/host/recovery/release scope remains open; current tasks unassigned/unexecuted | During authorized implementation update actual owners and precise next ready task; current request writes this sprint only |

Do not hide a missing prerequisite to safely consume the claimed handoff. Planned downstream locators are labeled, actual absent associations remain UNBOUND and unqualified branches remain NOT RUN. Preserve exact shared contracts and source/history identity.

## 10. Risks, decisions, blockers and records

| Issue/decision reference or precise risk | Affected task/gate/criterion | Required resolution / owning record | Actual state and next action |
| --- | --- | --- | --- |
| P10 normal producer availability and early shared service | T001–T009/T012; entry gates | Inspect complete normal services/source/read/report/accepted controls, not models or P02 checked record. S02 needs P10 independently of private billing UI | NOT STARTED; only inspected partial source/scoped P02 evidence |
| Exact manifest versus a competing simplified seed | T001/T004–T009; V32-02/V32-06/V32-08 | D32 owns every entity/input/field/identity/revision/quantity/date/amount/operation; independent verifier uses literal source oracles | NOT RUN; no raw balance/import/fake history/extra opening/test anomaly public dataset |
| Cross-family ordering and own unit-use changes | T004–T009; D32 §11 | Adapters are bounded service capabilities, actual executor alone sequences S00–S12: SO01/CT01 interleaving and CT06 before PO02 receipt; no bulk families reordered | NOT RUN; grouped repeated opening product use and frozen reviewed versions preserved |
| Target authority/root active versus publication switch | T002/T012/T017; SG-06 | Independent descriptor/current topology/bindings; active Pro sample for domain admission while STOCKROOM_DEMO_ENABLED=false; no first workspace/private defaults | NOT RUN; full safety before external enable/capture; isolated prospective-state tests do not publish |
| Stable IDs/version/provenance and frozen V1 original intent | T001/T003/T009/T010 | IDs exclude version, no collision adoption/salting/seed-tag rewrite; exact original full input/revisions/array order and accepted identity before new gates | NOT RUN; registry/digests/payloads server-only, no current-state descriptor reconstruction |
| Complete rerun, edits and overwritten non-keyed history | T003/T009/T010; V32-03/V32-05 | Exact complete rerun zero writes; preserve legitimate edits/private credentials/plan/locks/source snapshots/soft archives. Unprovable S11 remains unproven | NOT RUN; no restored 2000/counter reset/completion seal/rebase/equal-value ordinary POST deduplication |
| Unknown/hole/fault/concurrent setup outcome | T003/T010; V32-04/V32-07/V32-11 | Real original accepted reconciliation, genuine controls/unique constraints, bounded attempts; no missing-lookup/time rollback proof or whole-run atomicity claim | NOT RUN; prior commits retained, integrity failures stop/unpublish without effect-by-effect repair |
| Finite public DTO and hidden-field search side channels | T011/T012/T015; D30 §15 | Independent allowlisted recursive schemas before serialize; q only published aliases, no raw source/population/UI-only hiding/private result proxy | NOT RUN; stored synthetic channels/addresses are still excluded, unsafe preserved content not silently reset |
| Owner cookie/session/CSRF/context and hidden original markers | T012/T014/T015 | Demo never elevates/allocates/refreshes/destroys private auth session; retire local private clients/data/tokens and guard all delayed callbacks/notifications, resolve owner/CSRF on return | NOT RUN; abort not rollback, original marker hidden/no public lookup or auto replay |
| Current browser/AT/real-replica/resources and concurrent P02 evidence | T010/T015/T016; DEC-021 | Reuse only actual valid unchanged scoped producer proof; qualify current sample/API/UI/AT layers independently and keep missing required lane open | P02 manual NVDA/current desktop Firefox remain open in inspected record; no emulation/native/global inference |
| Readiness/capture versus actual asset proof | T017 and S03 | Real same sample/current view/ID/scope/provenance first; actual captures and metadata/pixels/alt/legibility later in S03 | NOT RUN; no sample reset to fit old image, mockup/private capture/AI/repaint/final placeholder |
| Normal seed versus destructive reset/upgrade/recovery | T002/T003/T017; R36-06/V36-12 | No reset mode/force/drop/upgrade repair in normal modes. Conditional later exact target/backup/quiescence/private separation/fresh capability and actual rehearsal owned | NOT RUN; no implicit deletion or private/session/history reset; lost reset response not replayed on reseeded sample |
| Core contract changes and concurrent work | All tasks/baseline | Re-inspect current AGENTS/source/branch/docs/status before implementation, preserve existing P02/untracked user plans; resolve real incompatible owner changes before affected action | No parallel writers/agents authorized; only this file now |
| Effort/global target/operator scope inflation | T018 and exits/handoff | 3/4/5 relative allowance never reduces acceptance. SG-07/08 target/tool/custody readiness before action and earned host/restore/security/tail results after | No extra staffing/paid service/deploy/seed/publish/reset/restore/commit/external message authority from authoring |

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md) and [handoff](../HANDOFF.md) as their owners. This table links sprint impact; it is not another tracker.

During authorized implementation, update actual task/phase summaries, document 37, affected contracts and existing records under the protocol. Preserve unrelated changes and valid evidence. Reforecast central assumptions when justified instead of dropping acceptance to meet a window.

A request to author this sprint file alone writes only this file. It creates no phase/control/test/evidence/source/configuration file, performs no operational action and does not check a task. Application execution and any external/destructive action follow actual authorization.

The final [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) remains a separate evidence gate; authored task definitions and sprint completion do not establish release readiness.

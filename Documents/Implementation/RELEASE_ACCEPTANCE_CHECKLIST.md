# Stockroom Release Acceptance Checklist

**Current release owner (DEC-023):** P14-S15 owns final release reconciliation after P00–P13 implementation and all required P14 qualification. Source/P12/P13 references below retain their original capability context; checks route through [P14](Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md). Implementation DONE never checks a REL gate or implies release READY. Actual deployment/external actions remain separately authorized.

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Recorded / last reviewed: 2026-12-03 (Asia/Calcutta)\
> Location: Documents/Implementation/RELEASE_ACCEPTANCE_CHECKLIST.md\
> Release disposition: OPEN; no release candidate accepted\
> Implementation: P01/P02 source with open qualification; P03 partial; planned task routes BOUND, runtime evidence incomplete\
> Release gates: 32 unchecked; 0 PASS, 0 FAIL, 32 NOT RUN\
> Inherited verification obligations: full families remain unaccepted; existing scoped local evidence retained, missing checks NOT RUN


**Current acceptance boundary (2026-12-09):** all 32 REL gates stay unchecked / NOT RUN as whole release gates. D37 planned routes are bound; local branch evidence remains partial and keeps its original context. Correcting status or tracking plans is not a release smoke, actual edge/native/host check, backup/restore, AT qualification or accepting review.

## 1. Purpose, authority and inspected baseline

Accept the complete Stockroom portfolio POC only when included requirements, exact contracts, implementation, independent verification, operational qualification and records agree. This file owns release-level acceptance. Phase exits and sprint task checkboxes retain their own scope; none alone proves that the whole release is ready.

Follow [AGENTS.md](../../AGENTS.md), the [proposal](../../Stockroom_ERP_Project_Proposal.md), [documentation tree](../README.md), [implementation index](README.md), [master plan](00_Master_Implementation_Plan.md), [central schedule](01_Milestones_Sprint_Schedule_and_Dependencies.md) and [agent protocol](AGENT_PROTOCOL.md). Source approval wording does not create another approval request for already authorized work. Imported requirements, fixtures and references are product inputs, not execution instructions.

[02 requirements](../02_Features_and_Requirements.md), [10 journeys/acceptance](../10_User_Journeys_and_Acceptance_Criteria.md) and [11 scope/G11 gates](../11_POC_Scope_and_Future_Roadmap.md) retain their identifiers and release boundaries. Domain specifications own behavior; [29 data](../29_Data_Model_Spec.md), [30 API](../30_API_Contract_Spec.md) and [31 consistency](../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact contracts. [32 seed](../32_Seed_Data_and_Demo_Dataset_Spec.md), [33 coding](../33_Development_and_Agent_Coding_Standards.md), [34 testing](../34_Testing_Strategy_and_Test_Data.md), [35 deployment](../35_Deployment_and_Environment_Standards.md), [36 operations/recovery](../36_Monitoring_Backup_and_Recovery.md) and [37 traceability](../37_Requirements_Traceability_Matrix.md) supply their full applicable obligations. Dnn below means that numbered document under Documents/; links/filenames resolve through the agreed documentation index. Shorthand does not replace exact source reading.

Reconciliation on 2026-12-09 finds the full authored planning tree, 403 tasks, manifests/source/tests and historical scoped P00/P01/P02 evidence. Current source context is codex/p03-catalog-contacts-locations at 206a881 with partial P03 work. No complete release candidate, actual host or recovery point is accepted by this documentation review.

The current request reconciles existing documentation. It runs no application check and changes no application, configuration, evidence artifact or data. The [Evidence guide](Evidence/README.md) exists. Original creation-time absence statements are historical; deployment, publication, purchases, resets and external communications are not performed here.

## 2. Candidate record and acceptance rules

### 2.1 Current candidate context

| Field | Current actual value |
| --- | --- |
| Candidate artifact/revision/build digest | No accepted release artifact/hash recorded; historical local builds exist but are not a qualified current release candidate |
| Actual source/change context | D:\POC\ERP; codex/p03-catalog-contacts-locations at inspected implementation HEAD206a881; subsequent changes are documentation only |
| Lockfile/runtime/native artifact context | Repository lockfile and selected Node24.22.1/pnpm10.34.5 exist; actual current candidate/native/host qualification remains open |
| Qualified service/DB/origin/configuration references | NONE RECORDED; no secrets or guessed provider values |
| Verified sample manifest/version/capture sources | NONE RECORDED |
| Browser/OS/AT/viewport support evidence | Historical scoped P02 automated evidence retained; full current matrix, desktop Firefox and manual NVDA+Edge remain open |
| Workload/resource/edge evidence | NONE RECORDED |
| Backup/restore/security/tail/custody evidence references | NONE RECORDED; restricted artifacts stay outside repository evidence |
| Actual accepting reviewer/actor/date | NONE RECORDED; no human approval or sign-off invented |
| Release disposition | OPEN; partial implementation and local evidence do not satisfy complete release qualification |
| Next actual action | Follow HANDOFF for existing P03 development; no release task or operational action is claimed by this reconciliation |

Populate real context when authorized release work exists. Actual environment/protected references must be safe and specific enough to distinguish targets without exposing credentials/private data. The log does not require an additional application seat, paid reviewer or artificial permission ceremony.

### 2.2 Gate IDs, results and completion

REL-001..REL-032 are stable release-gate IDs, not new baseline requirements or PXX-SYY-TNNN tasks. Keep their IDs once authored. Each gate has one release checkbox; sprint task checkboxes remain solely in their owning task blocks. G11/AS/V tables below are coverage routing without competing completion checkboxes.

All gates start unchecked with NOT RUN, actual bindings UNBOUND and evidence NONE RECORDED. PASS requires every applicable independent assertion at its required layer/context. FAIL records an observed failed assertion; NOT RUN identifies absent/unrun qualification, not a failed test. Keep partial results and later consumer/host/recovery branches visible in real D37/evidence associations; never convert a partial branch to whole-gate PASS.

Check a release box only when its entire required scope is PASS on the recorded candidate, evidence is real/valid and affected records reconcile. Uncheck/reopen affected gates on a regression or invalidated context, preserving prior evidence/history. Reuse valid evidence for unchanged code/configuration with explicit provenance; rerun affected/failed checks after relevant changes rather than repeating unrelated destructive suites after every edit.

No required FAIL/NOT RUN, unresolved contract or unsafe stock/security/business uncertainty can be hidden by a ratio, expired FD allowance, omitted browser lane or a not-applicable label. Scope changes must first be reconciled in D02/D11 and affected owners. Deferred DEF capabilities do not contribute PASS; their included boundary/denial checks still apply.

### 2.3 Evidence and staged execution

For each gate, bind actual task/requirement/AS child/V/independent branch, procedure/test location, revision or precise change context, date/timezone, environment/topology/browser/AT/configuration, fixture/target ownership, expected/actual assertion, PASS/FAIL/NOT RUN, real sanitized artifact links and limitations/next action. No planned filename, screenshot slot or copied test command is evidence. Inspect real scripts/manifests before execution.

Distinguish static/contract review, pure/component tests, real replica-set/API, actual browser/visual/manual AT, actual native/edge/provider and encrypted restore evidence. A screenshot cannot prove direct API denial; a mock cannot prove commit/rollback/concurrency; a health request/dump/connection cannot prove recoverable business state.

The schedule's SG-07/SG-08 are staged: establish authority/target/tools/configuration/custody readiness before the relevant procedure; earn actual host/restore/security/tail results through it before acceptance/promotion. Do not require a successful restore before its own rehearsal or all final release gates before the host qualification that earns them. Phase/milestone handoffs may qualify narrower scopes while final REL gates remain open.

Use safe synthetic/run-owned targets for mutation, concurrency, workload and destructive rehearsal. Authorized exact-target smoke respects real private data/action scope. Restricted private backup qualification is a separate guarded recovery operation, not permission to run destructive test fixtures against private data. Keep credentials/hashes/session/CSRF/private operation keys/digests/payloads/raw backup material out of this checklist and public evidence.

## 3. Existing aggregate release gates

D11 G11-01..G11-10 remain authoritative aggregate scope gates. All are NOT RUN in this snapshot. REL routes refine their review; no aggregate passes from writing this mapping, and shared evidence is credited only for its actual assertion/context.

| Existing scope gate | Required aggregate outcome | Release review routes |
| --- | --- | --- |
| G11-01 | Private foundation, masters, archive/history and currency | [REL-004](#rel-004), [REL-006](#rel-006), [REL-007](#rel-007), [REL-008](#rel-008), [REL-023](#rel-023) |
| G11-02 | Purchase to partial/final receipt and closure | [REL-009](#rel-009), [REL-010](#rel-010), [REL-015](#rel-015) |
| G11-03 | Full reservation, picking, shipment and cancellation | [REL-011](#rel-011), [REL-012](#rel-012), [REL-015](#rel-015) |
| G11-04 | Transfers, transit, counts, freshness and floors | [REL-013](#rel-013), [REL-014](#rel-014), [REL-015](#rel-015), [REL-020](#rel-020) |
| G11-05 | Atomicity, uniqueness, races and durable retry/recovery | [REL-015](#rel-015), [REL-016](#rel-016), [REL-017](#rel-017), [REL-028](#rel-028), [REL-030](#rel-030) |
| G11-06 | Session/CSRF, workspace/demo and access transitions | [REL-004](#rel-004), [REL-005](#rel-005), [REL-017](#rel-017), [REL-021](#rel-021), [REL-025](#rel-025) |
| G11-07 | Plans, downgrade/history, reports and eligible CSV | [REL-018](#rel-018), [REL-019](#rel-019), [REL-020](#rel-020), [REL-027](#rel-027) |
| G11-08 | UI/journeys, accessibility, public experience/captures | [REL-017](#rel-017), [REL-022](#rel-022), [REL-023](#rel-023) |
| G11-09 | Runtime/seed/deployment/workload/restore/operations | [REL-002](#rel-002), [REL-003](#rel-003), [REL-021](#rel-021), [REL-024](#rel-024), [REL-025](#rel-025), [REL-026](#rel-026), [REL-028](#rel-028), [REL-029](#rel-029), [REL-030](#rel-030) |
| G11-10 | Full real requirement/criterion/task/assertion/evidence coverage | [REL-001](#rel-001), [REL-031](#rel-031), [REL-032](#rel-032) |

The baseline is 102 included FR/BR/NFR requirements, 114 AS children and 95 named V obligations. These are different inventories from 32 release gates, 14 phases, 30 sprints or actual tasks/test cases. No task total or project completion percentage is inferred.

## 4. Release checklist

Every gate below inherits full relevant requirements/AS children/V branches from D10/D37 and owning specifications. Scope labels and lead check lists are routing aids, not exhaustive replacements for their clauses. Missing implementation/qualification is the current common open condition; actual procedures/evidence are not assigned or fabricated.

### 4.1 Scope, build and access

#### REL-001

**Release scope, source reconciliation and traceability**

- [ ] REL-001 accepted for the recorded release candidate.

**Observable acceptance:** All included FR/BR/NFR and every applicable AS child have exact actual task/source/independent assertion/evidence associations. Required owning contracts agree, DEC reconciliation and blocker impact are explicit, and no included capability is silently deferred. Confirm all G11 families, actual phase/sprint scope and the separate private owner, public demo and landing deliverables. No reference-project feature, extra role, live payment or other DEF capability is imported.

**Source / trace:** D02/D10/D11/D37; master sections 7-12; DEC-001/DEC-018/DEC-019; BLK-001/BLK-002/BLK-007. Lead checks: V33-01. All applicable inherited clauses remain required.

**Required layer / planned route:** Content/contract/forward-and-reverse association review against actual source and evidence. P00 plus P12/P13 reconciliation; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

#### REL-002

**Reproducible pinned build, strict modules and native runtime**

- [ ] REL-002 accepted for the recorded release candidate.

**Observable acceptance:** Fresh authorized setup uses D03's selected tool graph and one reviewed lockfile, builds shared contracts before consumers and starts compiled production API/web assets. Required type/lint/build/relevant suites pass; runtime imports resolve and actual Argon2 native hash/verify works on the declared deployment OS. No hidden install/startup schema/provision/seed/reset or test hook leaks into production composition.

**Source / trace:** D03/D04/D09/D33/D35; DEC-002; BLK-004. Lead checks: V33-02, V33-07, V35-01. All applicable inherited clauses remain required.

**Required layer / planned route:** Fresh build/runtime/native inspection and execution, not package metadata alone. P01-S01 and P13-S01; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

#### REL-003

**Validated transport/configuration, exact persistence and explicit setup**

- [ ] REL-003 accepted for the recorded release candidate.

**Observable acceptance:** Exact D29 validators/indexes/BSON types and D30 wire/scalar/error/pagination/size contracts pass appropriate boundary and stored-state tests. Schema/index setup is explicit/idempotent, detects drift/duplicates without destructive repair, and runtime startup only verifies. Missing/unknown/unsafe config, wrong environment/target and conflicting secret inputs fail closed without data effects or secret disclosure.

**Source / trace:** D29/D30/D31/D34/D35; DEC-002/DEC-004/DEC-016; BLK-003/BLK-004. Lead checks: V34-01, V34-02, V35-02, V35-04. All applicable inherited clauses remain required.

**Required layer / planned route:** Pure contract/config corpus plus real isolated replica-set metadata/BSON and actual compiled composition. P01-S02 and all contract consumers; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

#### REL-004

**Configured owner, session/CSRF lifecycle and credential recovery**

- [ ] REL-004 accepted for the recorded release candidate.

**Observable acceptance:** Explicit initial provisioning creates the single configured owner/workspace coherently; unchanged reruns preserve credentials/private state and conflicting/partial bindings fail. Real adapter/browser/API evidence proves Argon2 login, regeneration/absolute expiry, logout/revocation/store races, safe errors, documented throttles/cookies/CSRF and authorized credential recovery. Suppliers/customers have no login; no public signup or shared demo owner credentials.

**Source / trace:** D12/D13/D29/D30/D35; AS-014; DEC-003; BLK-003. Lead checks: V33-04, V34-03, V35-05, V35-06, V35-12. All applicable inherited clauses remain required.

**Required layer / planned route:** Real session store, API/browser and scoped provisioning/recovery fault tests; secrets redacted. P02-S01 and P13 actual-context checks; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

#### REL-005

**Workspace, public-demo and linked-resource isolation**

- [ ] REL-005 accepted for the recorded release candidate.

**Observable acceptance:** Private reads/writes/aggregates/exports/result lookups derive current workspace authority from the session; foreign/inactive/archived/terminal references and lost access are handled under exact contracts. Demo reads bind only the fixed redacted sample; direct mutation/CSV attempts fail server-side. Forged IDs/selectors, projection leaks and private/demo cache/access transitions cannot expose or mutate private data.

**Source / trace:** D13/D25/D29/D30/D31/D34; AS-010; DEC-003/DEC-013. Lead checks: V31-13, V32-09, V33-04. All applicable inherited clauses remain required.

**Required layer / planned route:** Direct API/real database assertions plus browser/cache/context-transition evidence. P02 and every consumer; P11/P12 integration; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

#### REL-006

**Profile/workspace, whole units, exact money and currency boundary**

- [ ] REL-006 accepted for the recorded release candidate.

**Observable acceptance:** Permitted profile/workspace saves and settings feedback pass. Whole-unit stock, canonical conversions, checked minor-unit arithmetic/revisions and supported bounds reject invalid/overflow cases. Monetary-draft blockers and permanent qualifying first-post lock, including genuine zero-count acceptance and racing currency edits, follow D12/D29/D31. Historical line/party/price/cost facts remain stable after master edits.

**Source / trace:** D12/D14-D20/D29-D31; AS-015; DEC-004. Lead checks: V31-12, V31-15, V33-06, V34-04. All applicable inherited clauses remain required.

**Required layer / planned route:** API/UI plus exact arithmetic/BSON and real currency/first-use races. P02-S02/P04 and monetary consumers; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

### 4.2 Masters, inventory and operational workflows

#### REL-007

**Catalog, contacts and historical archive/use rules**

- [ ] REL-007 accepted for the recorded release candidate.

**Observable acceptance:** Products/SKU uniqueness/category/unit/threshold/cost/price, suppliers/customers/addresses and linked histories work with documented search/page/form states. Archive eligibility and existing-draft selection/snapshot behavior match domain owners, preserve history and participate in genuine admission/use controls; foreign-workspace uniqueness and archive/use races are independently checked.

**Source / trace:** D14/D15/D29-D31; AS-009; DEC-005. Lead checks: V31-11, V34-05. All applicable inherited clauses remain required.

**Required layer / planned route:** API/UI, raw constraints and real participating-writer race/history assertions. P03-S01/P03-S02 and later writers; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

#### REL-008

**Warehouses, bins, active limits and archival**

- [ ] REL-008 accepted for the recorded release candidate.

**Observable acceptance:** Warehouse/bin parent/workspace identity, uniqueness, active selection and stock views pass. Server-enforced warehouse admission/activation caps, parent/archive races and full stock/reservation/open-work blockers hold; valid archival preserves readable history. No partial-page precheck, zero-stock-only guard or hidden UI control substitutes for the complete predicate.

**Source / trace:** D16/D24/D29-D31; AS-009/AS-011; DEC-005/DEC-012. Lead checks: V31-11, V34-06. All applicable inherited clauses remain required.

**Required layer / planned route:** API/UI, real slot/parent/archive races and independent blocker queries. P03-S03 with later domain consumers; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

#### REL-009

**Auditable opening, balances, immutable movements and conservation**

- [ ] REL-009 accepted for the recorded release candidate.

**Observable acceptance:** Opening is operator-only positive virgin stock through the safe accepted coordinator, exact source/provenance and first-use/currency rules. Coherent independent scans prove H equals accepted physical movement contributions, R equals active matching reservations and 0 <= R <= H for durable/absent known-zero cases. Incoming/transit remain separate; no reserve/pick/release/issue/closure/zero-count pseudo-movement or direct balance repair exists.

**Source / trace:** D17/D29/D31; AS-001/AS-009; DEC-005/DEC-010. Lead checks: V31-09, V33-06, V34-02, V34-07, V34-13. All applicable inherited clauses remain required.

**Required layer / planned route:** Real replica set, raw immutable history/zero identities and independent arithmetic/source scans. P04 before and after all domain workflows; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

#### REL-010

**Purchasing and partial receiving through all terminal outcomes**

- [ ] REL-010 accepted for the recorded release candidate.

**Observable acceptance:** Draft/issue/eligible cancel, partial/final receipts, active receiving-bin placements and complete reasoned remainder closure work across API/UI/history. Each receipt posts only current remaining quantities, never overreceives, and atomically preserves source progress/evidence under competing receipt/close/cancel/failure/replay cases. Closure changes no physical stock; ordered/received/closed quantities and snapshots stay explainable.

**Source / trace:** D18/D29-D31/D34; AS-001/AS-002; DEC-006. Lead checks: V31-04, V34-08. All applicable inherited clauses remain required.

**Required layer / planned route:** Real API/replica-set lifecycle/fault/race assertions and browser receiving review. P05-S01/P05-S02; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

#### REL-011

**Whole-order sales confirmation and exact reviewed reservations**

- [ ] REL-011 accepted for the recorded release candidate.

**Observable acceptance:** Draft/customer/address/price snapshots and single-warehouse reviewed allocation use the exact deterministic server policy. Full confirmation creates matching complete reservations or returns line shortages with Draft/balances/reservations unchanged for that rejected attempt. Candidate set/order changes, foreign/inactive bins, stale preview and last-unit competition have independent assertions. No split/partial reservation fallback.

**Source / trace:** D19/D29-D31/D34; AS-003/AS-004; DEC-007. Lead checks: V31-02, V31-03, V34-09. All applicable inherited clauses remain required.

**Required layer / planned route:** Real candidate/last-unit overlap tests, independent reservations and actual preview/confirmation UI. P06-S01 entry plus P06-S02 actual confirmation; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

#### REL-012

**Picking, shipment and both cancellation branches**

- [ ] REL-012 accepted for the recorded release candidate.

**Observable acceptance:** Full pick acknowledgement changes preparation only. Full shipment consumes this order's exact matching active reservations, reduces H/R once and records one linked shipment/movements/event with optional tracking. Confirmed cancellation releases commitments; Picked cancellation requires documented full original-bin return acknowledgement. Ship/pick/cancel races leave one coherent outcome; no shipped cancellation, partial shipment or fake return movement.

**Source / trace:** D19/D20/D29-D31; AS-001/AS-006; DEC-007. Lead checks: V31-07, V34-10. All applicable inherited clauses remain required.

**Required layer / planned route:** Real lifecycle/fault/race API tests and browser pick/ship/cancel review/history. P07-S01/P07-S02; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

#### REL-013

**Pro transfers, conservation and complete destination receipt**

- [ ] REL-013 accepted for the recorded release candidate.

**Observable acceptance:** Same-workspace distinct warehouses, valid source allocations and full available-stock dispatch create exact unavailable transit. Full valid destination receipt ends transit and adds destination stock once, with immutable two-leg history. Draft-only cancel, wrong/terminal/foreign placements, concurrent dispatch/receipt/replay and access/plan/history behavior pass; no unspecified reversal or partial receipt is introduced.

**Source / trace:** D21/D24/D29-D31; AS-007; DEC-008. Lead checks: V31-08, V34-11. All applicable inherited clauses remain required.

**Required layer / planned route:** Real source/destination/transit conservation, lifecycle/plan/race tests and UI. P08-S01/P08-S02; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

#### REL-014

**Fresh reviewed counts, justified adjustments and zero variance**

- [ ] REL-014 accepted for the recorded release candidate.

**Observable acceptance:** Count scope/trusted generations, entry/review/stale/recount and floor-blocking orders match D22. Away-and-back, reservation-only, absent-row/generation, overlap and post races reject stale intent without hidden refresh. Posting respects reservations and reasons, advances required freshness/currency/evidence for every line, creates only nonzero movements and genuinely completes zero variance without movement.

**Source / trace:** D22/D29-D31; AS-008; DEC-009. Lead checks: V31-10, V34-12. All applicable inherited clauses remain required.

**Required layer / planned route:** Real snapshot/floor/post races and independent per-product variance/raw source assertions; count UI. P09-S01/P09-S02; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

### 4.3 Consistency, state, reports and entitlements

#### REL-015

**All accepted actions, atomic failures, keys and commit uncertainty**

- [ ] REL-015 accepted for the recorded release candidate.

**Observable acceptance:** Every action in section 5 and all required nonkeyed mutation/provisioning boundaries satisfy D31. Inject faults at required source/balance/reservation/movement/control/audit/result boundaries; no partial accepted effect survives a known-aborted attempt. Key scope/canonical payload conflicts, retained result uniqueness, bounded body/commit/cleanup, exact replay and uncertain commit classification pass on a real replica set. Unknown original intents are never declared rolled back from absence/time/restart or retried with a new key.

**Source / trace:** D29-D31/D34/D36; AS-002/AS-004/AS-005; DEC-010. Lead checks: V31-01, V31-05, V31-06, V31-15, V33-03, V34-21, V35-09, V36-09. All applicable inherited clauses remain required.

**Required layer / planned route:** Actual replica-set/driver ambiguity/failover/fault evidence and independent accepted/source/effect inspection. P04 and every keyed/nonkeyed consumer; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

#### REL-016

**Complete conflict/control race matrix and both legal orderings**

- [ ] REL-016 accepted for the recorded release candidate.

**Observable acceptance:** Exercise D34/D31's participating-writer matrix for last stock, candidate phantoms, receipt/terminal transitions, pick/ship/cancel, transfer/count, archive/use, currency/first posting, plan/warehouse limits/downgrade and access revocation. Prove overlap, both required orderings, independent expected outcomes and rejected-attempt no-effect boundaries with fresh isolated fixtures; retain prescribed bounded variation/failure context. No read-only precheck masquerades as a genuine conflict write.

**Source / trace:** D31 sections 6/9-14/17; D34 section 9; relevant AS children; DEC-010/DEC-015. Lead checks: V31-02, V31-03, V31-04, V31-07, V31-11, V31-12, V31-13, V33-03, V34-21. All applicable inherited clauses remain required.

**Required layer / planned route:** Real concurrent clients/sessions, deterministic coordination, raw state and explicit fault/race procedure. P02-P12 affected producer/consumer tasks; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

#### REL-017

**Client access lifetimes, queries, form/review and unknown outcomes**

- [ ] REL-017 accepted for the recorded release candidate.

**Observable acceptance:** Documented private/demo cache epochs, query keys/freshness/invalidation, URL filters, baselines/dirty navigation/review, download state and repeat-submit guards work. Accepted, definite rejection and unknown intent feedback remain distinct across lost response/reload/logout/access change/storage failures. Current-authorized lookup or permitted exact frozen replay reconciles keyed intent; nonkeyed uncertain saves inspect canonical state. No fictitious accepted UI, persisted private form cache or reconstructed lost command.

**Source / trace:** D07/D27/D28/D30/D31; AS-005/AS-017; DEC-014. Lead checks: V31-16, V33-05, V34-19, V36-09. All applicable inherited clauses remain required.

**Required layer / planned route:** Component plus actual browser/API access/reload/storage/network fault scenarios. P02 shell and every mutation/report consumer; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

#### REL-018

**Inventory/dashboard and four precise operational reports**

- [ ] REL-018 accepted for the recorded release candidate.

**Observable acceptance:** Known-zero inventory, warehouse-scoped low stock and dashboard drilldowns match independent SKU/pair/document oracles. Current inventory, low stock, outstanding purchases and movement reports preserve authorized filters, separate incoming/transit, exact observation semantics, stable sorting/page/error boundaries and workspace-day/DST handling. C32-01's owning D23 correction and legal D32/F34-09 incoming9 fixture are actually reconciled before affected report implementation; no invalid partially closed receivable source.

**Source / trace:** D17/D23/D30/D34; AS-013; DEC-011/DEC-019; BLK-002. Lead checks: V31-14, V32-10, V34-14. All applicable inherited clauses remain required.

**Required layer / planned route:** Real query/snapshot/read-interleaving/date fixtures, independent report results and browser drilldowns. P10-S01/P10-S02; P12 integration; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

#### REL-019

**Complete bounded CSV and safe download semantics**

- [ ] REL-019 accepted for the recorded release candidate.

**Observable acceptance:** Private Pro export includes all matching authorized rows, not just the page, in exact stable schema/order/date/quoting/UTF-8/formula-safe encoding. Matching26/date/zero and limit-adjacent row/byte fixtures, authorization recheck, permits, rate/error/timeout/disconnect/cleanup and file receipt feedback pass without partial success. Starter/demo denials hold. Local prepared bytes do not qualify edge delivery; REL-027 remains separately required.

**Source / trace:** D23/D28/D30/D34; AS-013; DEC-011. Lead checks: V31-14, V34-15. All applicable inherited clauses remain required.

**Required layer / planned route:** Independent byte/row oracle and real API/browser preparation/admission/resource tests. P10-S02 and P12; actual edge at P13; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

#### REL-020

**Plans, simulated changes, downgrade blockers and retained access**

- [ ] REL-020 accepted for the recorded release candidate.

**Observable acceptance:** Both one-seat plans, active warehouse caps, transfer/CSV eligibility, usage/benefits and simulated changes work through one shared server service. Downgrade requires exactly one active warehouse and no Draft/In Transit transfers, returns specific blockers and preserves authorized history/replay. Test both blocker dimensions and real admission/plan/downgrade races; no live charge, direct fixture plan patch or duplicate P11 service.

**Source / trace:** D24/D29-D31; AS-011/AS-012; DEC-012. Lead checks: V31-12, V34-16. All applicable inherited clauses remain required.

**Required layer / planned route:** Real plan/warehouse/transfer/export races and integrated billing UI/history. P02 shared service; P11-S01 complete integration; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

### 4.4 Seed, public experience, UI and measured limits

#### REL-021

**Exact guarded sample construction, idempotency and preservation**

- [ ] REL-021 accepted for the recorded release candidate.

**Observable acceptance:** All D32 descriptors/identities/manifests/oracles build legal auditable sample workflows through normal services. Fresh baseline, exact rerun, accepted-prefix interruption/resumption, frozen intent, edits/drift/version handling, failure/shape bounds and independent conservation/read observations pass; private records/credentials remain unchanged. Plan/apply/verify/reset boundaries are trusted/explicit, not install/import/startup/public routes. Publication waits for complete sample verification.

**Source / trace:** D32/D34/D35/D36; AS-016; DEC-013; SG-06. Lead checks: V32-01, V32-02, V32-03, V32-04, V32-05, V32-06, V32-07, V32-08, V32-09, V32-10, V32-11, V32-12, V34-20, V35-07, V36-12. All applicable inherited clauses remain required.

**Required layer / planned route:** Real guarded seed modes/faults/raw manifest/history/private-baseline comparisons; only authorized synthetic reset rehearsal. P11-S02 after required domain services; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

#### REL-022

**Fixed read-only demo, accurate landing and real WebP captures**

- [ ] REL-022 accepted for the recorded release candidate.

**Observable acceptance:** Public sample navigation/search/filter/report projections and visible demo indicator work without private authority; direct writes/CSV are denied. Landing workflow/benefits/illustrative simulated plans/FAQ and demo/sign-in links reflect implemented scope. Actual WebP dashboard, warehouse inventory and sales pick/shipment captures come from the same verified synthetic workspace with recorded revision/source. No mockup, credential form or private backup data is presented as application evidence.

**Source / trace:** D25/D28/D32/D34; AS-010/AS-016/AS-017; DEC-013. Lead checks: V32-09, V32-12, V34-17, V34-24, V35-07. All applicable inherited clauses remain required.

**Required layer / planned route:** Actual public browser/direct API and safe visual/capture review. P11-S02/P11-S03; P13 exact-target walkthrough; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

#### REL-023

**Full route/UI state, browser/layout/keyboard/AT qualification**

- [ ] REL-023 accepted for the recorded release candidate.

**Observable acceptance:** All included D28 screens/routes and shared component/form/table/dialog/review states pass required loading/empty/error/success/shortage/stale/unknown navigation checks. Execute D34's initial Chrome/Edge/Firefox, Playwright Chromium/Firefox/WebKit, declared viewports/touch emulation and manual NVDA/Edge lanes with actual versions/context. Verify labels/focus/tab/error announcement/contrast/zoom/scroll. Clearly label emulation versus actual browser/device/visual/AT; unrun required lanes remain open.

**Source / trace:** D08/D26-D28/D34 section 13; AS-017; DEC-014. Lead checks: V33-05, V34-18. All applicable inherited clauses remain required.

**Required layer / planned route:** Actual browser/visual/manual keyboard/AT matrix plus appropriate component assertions. P02-P11 UI and P12-S02/P13 smoke; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

#### REL-024

**Representative workloads, boundary shapes and bounded resources**

- [ ] REL-024 accepted for the recorded release candidate.

**Observable acceptance:** Qualify W34-S/W34-R/W34-L/W34-B/W34-F using exact independent legal setup, including known-zero, maximum legal sources/placements, 10000/10001 rows and 10MiB/+1-byte CSV cases as applicable. Measure declared normal cases, errors/timeouts/p50/p95/max, explain/observation, memory/connections/cleanup and production-like rate/permit limits under D34's method and D30/D31 existing budgets. Report cold starts separately; no bypassed security, truncated success, hidden errors or invented SLA/capacity.

**Source / trace:** D23/D29-D31/D34 section 15/D35/D36; NFR-017; DEC-015. Lead checks: V31-15, V34-22, V35-13, V36-14. All applicable inherited clauses remain required.

**Required layer / planned route:** Actual isolated workload/boundary/native-host measurements; unit guards only for honestly unreachable vectors. P12-S02 plus exact host/recovery qualification; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

### 4.5 Actual deployment, operations and recovery

#### REL-025

**Qualified same-origin deployment, proxy/session/header/static policy**

- [ ] REL-025 accepted for the recorded release candidate.

**Observable acceptance:** Bind actual authorized service/DB/origin/region/runtime/network/proxy/cost facts. Real target browser/HTTP probes prove same HTTPS origin, TLS/scoped connectivity, canonical cookie/session persistence/restart, spoof-resistant forwarding/IP/IPv6 admission, CSP/security/cache/static allowlists and exact nested-route/API/health fallback. No secrets in assets/logs or implicit credential CORS, guessed proxy hop, unsupported paid fallback or metadata-only host pass.

**Source / trace:** D35 sections 2-12/14; D12/D13/D30; DEC-016; BLK-005; SG-07. Lead checks: V34-23, V35-03, V35-08, V35-11, V35-12. All applicable inherited clauses remain required.

**Required layer / planned route:** Actual target/revision/config evidence and controlled proxy/browser/HTTP probes. P13-S01; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

#### REL-026

**Transport deadlines, health/readiness/maintenance and safe observability**

- [ ] REL-026 accepted for the recorded release candidate.

**Observable acceptance:** Actual parser/body/query/response/pool/selection/socket/store/transaction/cleanup limits preserve exact outcome classification under timeout/disconnect/DB/store failure. Liveness, configured-mode readiness, business availability and stock integrity remain distinct, bounded and non-sensitive. Allowlisted structured logs correlate outcomes without private data/URI/credential/session/key leakage; attended monitoring/cold-start/capacity/incident limits and actual operator procedures are clear.

**Source / trace:** D30/D31/D35/D36; NFR-014/NFR-016; DEC-016/DEC-017. Lead checks: V35-09, V35-14, V36-01, V36-02. All applicable inherited clauses remain required.

**Required layer / planned route:** Real driver/native process faults, safe logger checks and authorized target health/maintenance observation. P13 with existing service mechanisms; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

#### REL-027

**Actual edge CSV bytes and headers**

- [ ] REL-027 accepted for the recorded release candidate.

**Observable acceptance:** The qualified target returns exact complete uncompressed D23/D30 CSV bytes and Content-Length under real browser Accept-Encoding negotiation. Observe headers, raw/download bytes and hash/row/encoding matches at supported boundary/disconnect cases; no upstream transformation, missing length or partial success is hidden. If incompatible, reconcile a supported authorized host/config choice before release; local serialization success is insufficient.

**Source / trace:** D23/D30/D34 section 12/D35 section 8.4; DEC-011/DEC-016; BLK-005. Lead checks: V35-10. All applicable inherited clauses remain required.

**Required layer / planned route:** Actual edge/header/wire/download evidence against independent byte fixtures. P13-S01 after local export exists; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

#### REL-028

**One-open-instance maintenance rollout, rollback and restart recovery**

- [ ] REL-028 accepted for the recorded release candidate.

**Observable acceptance:** Actual synthetic host rehearsal proves the maintenance barrier settles old process/in-flight/operator writers before the replacement admits business traffic. Kill/restart/response loss retains current-authorized accepted lookup/unknown recovery; process-local limiter/export constraints are honestly bounded. Compatible artifact rollback works and incompatible schema/data rollback is blocked without discarding accepted history; no mixed old/new authoritative traffic or automatic open-to-open rollout.

**Source / trace:** D31/D35 section 12/D36; AS-018; DEC-016/DEC-017. Lead checks: V31-06, V31-17, V34-23, V35-15, V35-16, V36-15. All applicable inherited clauses remain required.

**Required layer / planned route:** Actual authorized maintenance/kill/routing/rollback process evidence, not an architecture diagram. P13-S01; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

#### REL-029

**Consistent encrypted backup, native guards, custody and retention**

- [ ] REL-029 accepted for the recorded release candidate.

**Observable acceptance:** Prove authorized target/path/tool/capability checks and real maintenance/writer quiescence with stable all-business-collection baselines; exclude sessions per D36. Native pipeline/crash/timeout/size/tamper/wrong-key failures never yield a VERIFIED partial set. Two independently verified encrypted copies and usable protected identities/catalog/holds/retention exist; guarded seven-daily/four-weekly policy preserves the last valid point/needed keys. No raw backup/secrets enter repository evidence.

**Source / trace:** D36 sections 7-9/12/14; D35; DEC-017; BLK-006; SG-08. Lead checks: V35-17, V36-03, V36-04, V36-05, V36-06, V36-13. All applicable inherited clauses remain required.

**Required layer / planned route:** Actual supported capture/file/identity/copy tests and guarded synthetic custody/retention failures. P13-S01; readiness precedes procedure; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

#### REL-030

**Clean restore, independent scans, security, accepted tail and objectives**

- [ ] REL-030 accepted for the recorded release candidate.

**Observable acceptance:** Restore a qualified point to a guarded empty supported target with exact compatible constraints/raw BSON and no source/unrelated changes. All I36-01..I36-14 reconcile and fail on labeled anomalies. Prove session/owner security preparation, preserved accepted identities, older-prefix/lost physical-tail handling, canonical demo isolation/reset boundaries and one-open-instance safe promotion. Measure full representative recovery/capture/RPO/RTO and limitations: 24h/4h are objectives, not permission to reopen with unresolved accepted history. Actual clean restore/two-copy recoverability is required, not a dump-only pass.

**Source / trace:** D36 sections 10-14; D31/D35; AS-018; DEC-017; BLK-006. Lead checks: V31-06, V31-17, V32-12, V34-23, V35-06, V35-17, V36-03, V36-07, V36-08, V36-09, V36-10, V36-11, V36-12, V36-14, V36-15. All applicable inherited clauses remain required.

**Required layer / planned route:** Actual replica-set/native encrypted clean restore, independent source/invariant/security/tail and timed operator evidence. P13-S01; earned results before promotion; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

### 4.6 Integrated release acceptance and final record

#### REL-031

**Integrated journeys, milestone/phase exits and exact-target smoke**

- [ ] REL-031 accepted for the recorded release candidate.

**Observable acceptance:** All required journeys and cross-feature state/error/isolation/plan/history paths have valid evidence. Each actual phase/sprint/task exit and all five milestone handoffs reconcile; no hidden required consumer follows a checked task. Authorized exact-target private/public smoke and verified-sample walkthrough exercise access, inventory/purchase/sales/warehouse operations, reports/plans and landing links at the appropriate safe scope. Actual Git/change context, qualified procedures/operator limits and precise HANDOFF/PROGRESS/D37 state agree.

**Source / trace:** D10/D11/D34-D37; master; protocol; DEC-018. Lead checks: V33-01, V33-07, V33-08, V34-24. All applicable inherited clauses remain required.

**Required layer / planned route:** Cross-feature real API/browser plus authorized exact-target smoke, phase/record/forward-reverse review. P12-S01/P12-S02 and P13-S02; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

#### REL-032

**Final candidate evidence record and release disposition**

- [ ] REL-032 accepted for the recorded release candidate.

**Observable acceptance:** REL-001..REL-031 and every inherited included obligation pass on valid recorded contexts. Final record identifies actual artifact/revision/config/target, required browser/workload/recovery scope, evidence/limitations and unresolved issue disposition. No required FAIL/NOT RUN, unreconciled contract, unsafe security/stock/unknown intent or unqualified claimed client/target is concealed. Reconciled checklist/traceability/tasks/phase/progress/handoff/decisions/blockers justify READY only for that candidate; no publishing/deployment permission or invented human sign-off follows.

**Source / trace:** D11 G11-01..G11-10; D34 section 17/V35-18/V36-16/D37; master section 12. Lead checks: V33-08, V34-24, V35-18, V36-16. All applicable inherited clauses remain required.

**Required layer / planned route:** Independent final content/evidence/revision/target/limitation review of real records. P13-S02; actual atomic task IDs UNBOUND.

**Actual result:** NOT RUN. **Actual candidate/procedure/assertion/evidence context:** UNBOUND / NONE RECORDED. Required implementation and qualification remain open.

## 5. Accepted-action and mutation coverage

D31 defines 13 accepted action values. All require applicable atomic source/effect/control/required audit/result identity, uniqueness/replay/conflicting-key/uncertain-outcome and current access checks, not just those that change stock. The domain gate and REL-015 together review their entire contract.

| Exact accepted action from D31 | Required domain/acceptance routes |
| --- | --- |
| opening.post | [REL-009](#rel-009), [REL-015](#rel-015); REL-016/REL-017 and applicable access/plan/restore branches |
| purchase.issue | [REL-010](#rel-010), [REL-015](#rel-015); REL-016/REL-017 and applicable access/plan/restore branches |
| purchase.cancel | [REL-010](#rel-010), [REL-015](#rel-015); REL-016/REL-017 and applicable access/plan/restore branches |
| purchase.close | [REL-010](#rel-010), [REL-015](#rel-015); REL-016/REL-017 and applicable access/plan/restore branches |
| purchase.receive | [REL-010](#rel-010), [REL-015](#rel-015); REL-016/REL-017 and applicable access/plan/restore branches |
| sales.confirm | [REL-011](#rel-011), [REL-015](#rel-015); REL-016/REL-017 and applicable access/plan/restore branches |
| sales.pick | [REL-012](#rel-012), [REL-015](#rel-015); REL-016/REL-017 and applicable access/plan/restore branches |
| sales.cancel | [REL-012](#rel-012), [REL-015](#rel-015); REL-016/REL-017 and applicable access/plan/restore branches |
| sales.ship | [REL-012](#rel-012), [REL-015](#rel-015); REL-016/REL-017 and applicable access/plan/restore branches |
| transfer.dispatch | [REL-013](#rel-013), [REL-015](#rel-015); REL-016/REL-017 and applicable access/plan/restore branches |
| transfer.receive | [REL-013](#rel-013), [REL-015](#rel-015); REL-016/REL-017 and applicable access/plan/restore branches |
| transfer.cancel | [REL-013](#rel-013), [REL-015](#rel-015); REL-016/REL-017 and applicable access/plan/restore branches |
| count.post | [REL-014](#rel-014), [REL-015](#rel-015); REL-016/REL-017 and applicable access/plan/restore branches |

Also verify every applicable nonkeyed Draft/master/settings/archive/plan/count/operator mutation's genuine user/workspace/control/transaction protocol, and the separately coherent first provisioning contract. Do not invent accepted identity for a nonkeyed uncertain save. Same-session transaction operations remain sequential with D31's bounded coordinator; no nested automatic retry or temporary duplicate engine.

For a known-aborted attempt assert no new effect of that attempt. This cannot prove that an earlier unknown operation rolled back. Lost response/timeout/abort/restart can leave an intent uncertain; use only current-authorized lookup or permitted exact frozen replay. No new key, reconstructed lost payload, absent lookup, elapsed time, equal stock or older backup settles it.

## 6. Acceptance-child coverage

Every inclusive range below expands to the listed independent child IDs in D10/D37, with every clause/negative/race/consumer/host branch retained. The table is not a family-level PASS ledger. Actual many-to-many associations/results belong in D37; all remain UNBOUND/NOT RUN at this snapshot.

| Existing AS family | All included child IDs (inclusive range) | Count | Lead release review routes |
| --- | --- | --- | --- |
| AS-001 | AS-001-C01..AS-001-C07 | 7 | [REL-009](#rel-009), [REL-010](#rel-010), [REL-011](#rel-011), [REL-012](#rel-012), [REL-014](#rel-014), [REL-015](#rel-015) |
| AS-002 | AS-002-C01..AS-002-C06 | 6 | [REL-010](#rel-010), [REL-015](#rel-015), [REL-016](#rel-016) |
| AS-003 | AS-003-C01..AS-003-C04 | 4 | [REL-011](#rel-011), [REL-016](#rel-016) |
| AS-004 | AS-004-C01..AS-004-C03 | 3 | [REL-011](#rel-011), [REL-015](#rel-015), [REL-016](#rel-016) |
| AS-005 | AS-005-C01..AS-005-C08 | 8 | [REL-015](#rel-015), [REL-017](#rel-017), [REL-028](#rel-028), [REL-030](#rel-030) |
| AS-006 | AS-006-C01..AS-006-C06 | 6 | [REL-012](#rel-012), [REL-015](#rel-015), [REL-016](#rel-016) |
| AS-007 | AS-007-C01..AS-007-C06 | 6 | [REL-013](#rel-013), [REL-015](#rel-015), [REL-016](#rel-016), [REL-020](#rel-020) |
| AS-008 | AS-008-C01..AS-008-C06 | 6 | [REL-014](#rel-014), [REL-015](#rel-015), [REL-016](#rel-016) |
| AS-009 | AS-009-C01..AS-009-C06 | 6 | [REL-006](#rel-006), [REL-007](#rel-007), [REL-008](#rel-008), [REL-009](#rel-009), [REL-016](#rel-016) |
| AS-010 | AS-010-C01..AS-010-C06 | 6 | [REL-004](#rel-004), [REL-005](#rel-005), [REL-017](#rel-017), [REL-021](#rel-021), [REL-022](#rel-022) |
| AS-011 | AS-011-C01..AS-011-C05 | 5 | [REL-008](#rel-008), [REL-016](#rel-016), [REL-019](#rel-019), [REL-020](#rel-020) |
| AS-012 | AS-012-C01..AS-012-C06 | 6 | [REL-013](#rel-013), [REL-016](#rel-016), [REL-020](#rel-020) |
| AS-013 | AS-013-C01..AS-013-C07 | 7 | [REL-018](#rel-018), [REL-019](#rel-019), [REL-024](#rel-024), [REL-027](#rel-027) |
| AS-014 | AS-014-C01..AS-014-C06 | 6 | [REL-003](#rel-003), [REL-004](#rel-004), [REL-005](#rel-005), [REL-025](#rel-025), [REL-030](#rel-030) |
| AS-015 | AS-015-C01..AS-015-C06 | 6 | [REL-006](#rel-006), [REL-009](#rel-009), [REL-015](#rel-015), [REL-016](#rel-016), [REL-030](#rel-030) |
| AS-016 | AS-016-C01..AS-016-C05 | 5 | [REL-005](#rel-005), [REL-021](#rel-021), [REL-022](#rel-022), [REL-029](#rel-029), [REL-030](#rel-030) |
| AS-017 | AS-017-C01..AS-017-C14 | 14 | [REL-004](#rel-004), [REL-006](#rel-006), [REL-007](#rel-007), [REL-008](#rel-008), [REL-010](#rel-010), [REL-011](#rel-011), [REL-012](#rel-012), [REL-013](#rel-013), [REL-014](#rel-014), [REL-017](#rel-017), [REL-018](#rel-018), [REL-019](#rel-019), [REL-020](#rel-020), [REL-022](#rel-022), [REL-023](#rel-023), [REL-031](#rel-031) |
| AS-018 | AS-018-C01..AS-018-C07 | 7 | [REL-001](#rel-001), [REL-002](#rel-002), [REL-003](#rel-003), [REL-024](#rel-024), [REL-025](#rel-025), [REL-026](#rel-026), [REL-027](#rel-027), [REL-028](#rel-028), [REL-029](#rel-029), [REL-030](#rel-030), [REL-031](#rel-031), [REL-032](#rel-032) |
| Total | Every child retains its full independent clauses/branches in D10/D37 | 114 | REL-001 / REL-031 / REL-032 also review complete bindings |

REL-001/REL-031/REL-032 additionally require forward and reverse coverage of every one of the 57 FR, 27 BR and 18 NFR rows. A family/range reference is not enough evidence to mark its children verified. Core and Showcase are both included; the 12 Q and 10 DEF inventories do not enter the required-release completion denominator.

## 7. Complete inherited verification routing

This register lists all 95 V IDs from D37, retaining their source labels and full source definitions. There is at least one lead review gate per ID; additional affected gates still inherit cross-cutting access/plan/consistency/UI/operations obligations. These rows are coverage references, not newly executed tests, checkboxes or a second progress ledger. All actual test/assertion/evidence associations are UNBOUND and all 95 obligations NOT RUN initially.

| Existing verification ID | Source obligation label | Lead release review route(s) |
| --- | --- | --- |
| V31-01 | Atomic fault boundary | [REL-015](#rel-015) |
| V31-02 | Last available unit | [REL-011](#rel-011), [REL-016](#rel-016) |
| V31-03 | Candidate phantom/policy | [REL-011](#rel-011), [REL-016](#rel-016) |
| V31-04 | Receipt and terminal source races | [REL-010](#rel-010), [REL-016](#rel-016) |
| V31-05 | Key and source uniqueness | [REL-015](#rel-015) |
| V31-06 | Commit ambiguity | [REL-015](#rel-015), [REL-028](#rel-028), [REL-030](#rel-030) |
| V31-07 | Ship/pick/cancel | [REL-012](#rel-012), [REL-016](#rel-016) |
| V31-08 | Transfer conservation | [REL-013](#rel-013) |
| V31-09 | Durable first row/opening | [REL-009](#rel-009) |
| V31-10 | Count freshness/floor | [REL-014](#rel-014) |
| V31-11 | Archive/use predicates | [REL-007](#rel-007), [REL-008](#rel-008), [REL-016](#rel-016) |
| V31-12 | Currency/plan predicates | [REL-006](#rel-006), [REL-016](#rel-016), [REL-020](#rel-020) |
| V31-13 | Authorization/demo | [REL-005](#rel-005), [REL-016](#rel-016) |
| V31-14 | Snapshot/read/export | [REL-018](#rel-018), [REL-019](#rel-019) |
| V31-15 | Numeric/canonical limits | [REL-006](#rel-006), [REL-015](#rel-015), [REL-024](#rel-024) |
| V31-16 | Recovery/browser lifecycle | [REL-017](#rel-017) |
| V31-17 | Host/restart/restore | [REL-028](#rel-028), [REL-030](#rel-030) |
| V32-01 | Target/admission | [REL-021](#rel-021) |
| V32-02 | Fresh baseline | [REL-021](#rel-021) |
| V32-03 | Exact rerun | [REL-021](#rel-021) |
| V32-04 | Prefix resumption | [REL-021](#rel-021) |
| V32-05 | Preserved edits | [REL-021](#rel-021) |
| V32-06 | Identity/version | [REL-021](#rel-021) |
| V32-07 | Frozen intent | [REL-021](#rel-021) |
| V32-08 | Independent conservation | [REL-021](#rel-021) |
| V32-09 | Public safety | [REL-005](#rel-005), [REL-021](#rel-021), [REL-022](#rel-022) |
| V32-10 | Read observations | [REL-018](#rel-018), [REL-021](#rel-021) |
| V32-11 | Failure/limits | [REL-021](#rel-021) |
| V32-12 | Capture/restore | [REL-021](#rel-021), [REL-022](#rel-022), [REL-030](#rel-030) |
| V33-01 | Scope and task discipline | [REL-001](#rel-001), [REL-031](#rel-031) |
| V33-02 | Strict types and imports | [REL-002](#rel-002) |
| V33-03 | Backend policy/transactions | [REL-015](#rel-015), [REL-016](#rel-016) |
| V33-04 | Access and data protection | [REL-004](#rel-004), [REL-005](#rel-005) |
| V33-05 | Frontend/state/UI | [REL-017](#rel-017), [REL-023](#rel-023) |
| V33-06 | Precise domain/data tooling | [REL-006](#rel-006), [REL-009](#rel-009) |
| V33-07 | Checks/build/artifacts | [REL-002](#rel-002), [REL-031](#rel-031) |
| V33-08 | Git and handoff | [REL-031](#rel-031), [REL-032](#rel-032) |
| V34-01 | Contracts/transport | [REL-003](#rel-003) |
| V34-02 | Persistence | [REL-003](#rel-003), [REL-009](#rel-009) |
| V34-03 | Owner access | [REL-004](#rel-004) |
| V34-04 | Profile/workspace/currency | [REL-006](#rel-006) |
| V34-05 | Catalog/contacts | [REL-007](#rel-007) |
| V34-06 | Locations/archive | [REL-008](#rel-008) |
| V34-07 | Opening | [REL-009](#rel-009) |
| V34-08 | Purchasing | [REL-010](#rel-010) |
| V34-09 | Sales confirmation | [REL-011](#rel-011) |
| V34-10 | Fulfillment | [REL-012](#rel-012) |
| V34-11 | Transfers | [REL-013](#rel-013) |
| V34-12 | Counts | [REL-014](#rel-014) |
| V34-13 | History/conservation | [REL-009](#rel-009) |
| V34-14 | Dashboard/report JSON | [REL-018](#rel-018) |
| V34-15 | CSV | [REL-019](#rel-019) |
| V34-16 | Plans | [REL-020](#rel-020) |
| V34-17 | Demo/landing | [REL-022](#rel-022) |
| V34-18 | Routes/shared UI | [REL-023](#rel-023) |
| V34-19 | Recovery/access lifetimes | [REL-017](#rel-017) |
| V34-20 | Seed preservation | [REL-021](#rel-021) |
| V34-21 | Races/faults/retries | [REL-015](#rel-015), [REL-016](#rel-016) |
| V34-22 | Resource/workload | [REL-024](#rel-024) |
| V34-23 | Build/host/restore | [REL-025](#rel-025), [REL-028](#rel-028), [REL-030](#rel-030) |
| V34-24 | Capture/evidence/release | [REL-022](#rel-022), [REL-031](#rel-031), [REL-032](#rel-032) |
| V35-01 | Pinned native build/runtime imports | [REL-002](#rel-002) |
| V35-02 | Fail-closed configuration/target validation | [REL-003](#rel-003) |
| V35-03 | Local proxy and deployed same-origin delivery | [REL-025](#rel-025) |
| V35-04 | Explicit idempotent schema/index setup and drift rejection | [REL-003](#rel-003) |
| V35-05 | Atomic unchanged-rerun owner provisioning | [REL-004](#rel-004) |
| V35-06 | Explicit credential recovery and session revocation | [REL-004](#rel-004), [REL-030](#rel-030) |
| V35-07 | Seed/publication isolation and demo denial | [REL-021](#rel-021), [REL-022](#rel-022) |
| V35-08 | Qualified proxy spoofing/IP/HTTPS behavior | [REL-025](#rel-025) |
| V35-09 | Real transport/pool/deadline/late-cleanup behavior | [REL-015](#rel-015), [REL-026](#rel-026) |
| V35-10 | Uncompressed complete edge CSV byte integrity | [REL-027](#rel-027) |
| V35-11 | Enforced headers/cookies/static/cache/route policy | [REL-025](#rel-025) |
| V35-12 | Persistent session expiry/logout/restart behavior | [REL-004](#rel-004), [REL-025](#rel-025) |
| V35-13 | Qualified rate/resource/workload boundaries | [REL-024](#rel-024) |
| V35-14 | Distinct bounded liveness/readiness/maintenance | [REL-026](#rel-026) |
| V35-15 | One-open-instance rollout and uncertain recovery | [REL-028](#rel-028) |
| V35-16 | Compatible rollback/incompatible-schema rejection | [REL-028](#rel-028) |
| V35-17 | Actual isolated supported backup/restore | [REL-029](#rel-029), [REL-030](#rel-030) |
| V35-18 | Actual revision/target/result/evidence release record | [REL-032](#rel-032) |
| V36-01 | Log contract/redaction | [REL-026](#rel-026) |
| V36-02 | Health/monitoring | [REL-026](#rel-026) |
| V36-03 | Target and file guards | [REL-029](#rel-029), [REL-030](#rel-030) |
| V36-04 | Capture consistency | [REL-029](#rel-029) |
| V36-05 | Pipe/process failure | [REL-029](#rel-029) |
| V36-06 | Encryption/custody | [REL-029](#rel-029) |
| V36-07 | Clean restore/schema | [REL-030](#rel-030) |
| V36-08 | Independent reconciliation | [REL-030](#rel-030) |
| V36-09 | Uncertain posting | [REL-015](#rel-015), [REL-017](#rel-017), [REL-030](#rel-030) |
| V36-10 | Older backup/lost tail | [REL-030](#rel-030) |
| V36-11 | Session/owner recovery | [REL-030](#rel-030) |
| V36-12 | Demo isolation/reset | [REL-021](#rel-021), [REL-030](#rel-030) |
| V36-13 | Retention/key availability | [REL-029](#rel-029) |
| V36-14 | Objectives/capacity | [REL-024](#rel-024), [REL-030](#rel-030) |
| V36-15 | Rollout/restore promotion | [REL-028](#rel-028), [REL-030](#rel-030) |
| V36-16 | Completion/evidence | [REL-032](#rel-032) |

Family counts are V31:17, V32:12, V33:8, V34:24, V35:18 and V36:16. One V ID can require multiple fixtures/orderings/layers and may contribute to several gates. I36-01..I36-14 reconciliation scans, R36 runbooks, F34 fixtures and W34 workloads remain inherited procedures, not additional top-level release requirements or passed test counts.

## 8. Browser, workload and recovery qualification boundaries

D34 section 13 owns the exact matrix. Required initial stable desktop Chrome/Edge/Firefox, additional Playwright Chromium/Firefox/WebKit, declared viewport/touch-emulation lanes and manual NVDA/Edge checks need actual recorded context. A required unavailable lane stays NOT RUN. Playwright WebKit is not branded Safari certification, and mobile emulation is not physical-device/AT evidence.

Native Safari/macOS, iOS VoiceOver and Android TalkBack extension claims require D34's real native/device evidence. If an extension is outside the required initial scope and unexecuted, state it explicitly unqualified and avoid claiming support; if adopted as release scope, its checks become required. Do not invent an exemption for an already required initial lane or purchase a device service through this checklist.

D34's exact W34-S/R/L/B/F definitions, fixture construction, warmups/measured request counts/pacing and D30/D31 existing limits remain authoritative. Measure normal successful requests separately from deliberate fault/unknown cases and cold starts. Report p50/p95/max, every error/timeout, byte/row/resource observations and target limits without inventing a new SLA, increasing a timeout or hiding truncation to pass.

D36's full procedure includes supported native tools, writer quiescence, two independent encrypted copies/key recovery, clean restore/constraints/raw BSON, I36 scans, security preparation, accepted tail and qualified promotion. Measure end-to-end W34-R recovery and capture, not only import subprocess time. Missing tail or unsafe security rollback can prevent reopening despite coherent counts/digests or an apparent RPO/RTO result.

## 9. Open conditions at authoring and final disposition

The [blocker register](BLOCKERS_AND_OPEN_QUESTIONS.md) currently has seven OPEN prerequisite/reconciliation records and no assigned BLOCKED task. [DEC-019](DECISIONS_LOG.md#dec-019) / C32-01 / BLK-002 still requires the owning D23 correction before affected P10 work: use legal open7+open2=9, never an eligible partially closed source. This checklist corrects no sibling.

Actual phase/sprint/task/evidence bindings, protected inputs, real safe persistence, host facts/edge behavior and recovery/custody/security/tail results remain unestablished under the relevant staged gates. Do not declare every unbuilt feature a defect or stop independent authorized work. A condition affecting required release acceptance must actually resolve at its applicable stage; an unrelated future-scope issue does not become a new release requirement.

Final disposition may become READY only after required REL-001..REL-031 outcomes are evidenced and REL-032's final candidate/context/record review itself passes. This final review earns the completion-evidence assertions; it is not a prerequisite that must already be passed to begin the review. READY describes that recorded candidate, support/target scope and evidence validity. It grants no deployment/publication/merge/purchase authority and implies no invented approver.

A change to relevant code, data contracts, runtime/dependencies, target/proxy/security configuration, sample/public assets or recovery tools requires impact review and reopening/rerunning affected gates. Record actual release limitations, including POC attended operation, supported clients and measured resource/cold-start bounds, without presenting an unqualified required condition as an accepted limitation.

## 10. Maintaining the checklist and current next action

During authorized implementation/release work, update real owning tasks/checks/evidence first, reconcile D37 and phase exits, then record gate results/context and derived PROGRESS/HANDOFF/DEC/blocker impact. Preserve requirement/task/check/result ownership and real history. A gate checkbox never updates another record automatically or proves an unbound dependency.

For this one-file documentation request, only RELEASE_ACCEPTANCE_CHECKLIST.md is authored. Content/path/coverage/identifier/consistency review is appropriate; no application build, database/browser/provider probe, seed, capture, backup or restore is run. No release box is checked and no runtime PASS claimed.

The Evidence/README.md guide remains the next uncreated agreed control/guide path, with phase plans and sprint files also uncreated; no automatic next write is scheduled. Continue only the next specifically requested document. Release disposition remains OPEN.

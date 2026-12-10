# P14-S04 - P03 qualification

> Implementation status: NOT STARTED
> Work mode: QUALIFICATION
> Source phase: [P03](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/00_Phase_Plan.md)

## Execution boundary

Ordinary entry requires P00–P13 implementation DONE. Earlier targeted qualification requires an explicit user request. Existing recorded results remain historical observations at their original revision/scope, not new runs. Read source tasks and current implementation before extending tests or executing procedures. Production behavior is owned by its original phase; qualification is owned here.

## Task index

| Task | Qualification outcome | Status |
| --- | --- | --- |
| [P14-S04-T001](#p14-s04-t001) | Qualify Verify the actual P02/P01 product execution handoff | NOT STARTED |
| [P14-S04-T002](#p14-s04-t002) | Qualify Implement exact product contracts, normalization and canonical persistence mapping | NOT STARTED |
| [P14-S04-T003](#p14-s04-t003) | Qualify Implement scoped product lists, details and active selection reads | NOT STARTED |
| [P14-S04-T004](#p14-s04-t004) | Qualify Implement transactional product creation and current-currency admission | NOT STARTED |
| [P14-S04-T005](#p14-s04-t005) | Qualify Implement canonical product selection, unit-use and snapshot collaborators | NOT STARTED |
| [P14-S04-T006](#p14-s04-t006) | Qualify Implement atomic product edits with unit, currency and revision guards | NOT STARTED |
| [P14-S04-T007](#p14-s04-t007) | Qualify Implement full canonical archive predicates and read-only preview | NOT STARTED |
| [P14-S04-T008](#p14-s04-t008) | Qualify Implement transactional archive, repeated archive and retained identity | NOT STARTED |
| [P14-S04-T009](#p14-s04-t009) | Qualify Implement canonical product stock and movement read composition | NOT STARTED |
| [P14-S04-T010](#p14-s04-t010) | Qualify Implement real product list, detail and create/edit screens | NOT STARTED |
| [P14-S04-T011](#p14-s04-t011) | Qualify Implement archive confirmation, blocker resolution and honest CRUD outcomes | NOT STARTED |
| [P14-S04-T012](#p14-s04-t012) | Qualify real product currency, unit, archive, read and UI invariants | NOT STARTED |
| [P14-S04-T013](#p14-s04-t013) | Reconcile product sprint evidence and exact master/stock consumer handoff | NOT STARTED |
| [P14-S04-T014](#p14-s04-t014) | Qualify P03-S01 integration and legacy sprint exits | NOT STARTED |
| [P14-S04-T015](#p14-s04-t015) | Qualify Verify the actual contact sprint prerequisites and safe execution context | NOT STARTED |
| [P14-S04-T016](#p14-s04-t016) | Qualify Implement exact separate contact, address and persistence contracts | NOT STARTED |
| [P14-S04-T017](#p14-s04-t017) | Qualify Implement scoped supplier/customer lists, details and active reads | NOT STARTED |
| [P14-S04-T018](#p14-s04-t018) | Qualify Implement atomic supplier/customer creation and address assignments | NOT STARTED |
| [P14-S04-T019](#p14-s04-t019) | Qualify Implement atomic contact edits and complete address-book replacement | NOT STARTED |
| [P14-S04-T020](#p14-s04-t020) | Qualify Implement canonical party selection, retain and snapshot collaborators | NOT STARTED |
| [P14-S04-T021](#p14-s04-t021) | Qualify Implement complete family-specific archive predicates and read-only previews | NOT STARTED |
| [P14-S04-T022](#p14-s04-t022) | Qualify Implement final contact archive, current-writer races and retained history | NOT STARTED |
| [P14-S04-T023](#p14-s04-t023) | Qualify Implement actual canonical contact-related order and shipment reads | NOT STARTED |
| [P14-S04-T024](#p14-s04-t024) | Qualify Build real contact list/detail and identity-safe address forms | NOT STARTED |
| [P14-S04-T025](#p14-s04-t025) | Qualify Build contact archive dialogs and honest nonunique save recovery | NOT STARTED |
| [P14-S04-T026](#p14-s04-t026) | Qualify real contact, address, control, read and accessible UI invariants | NOT STARTED |
| [P14-S04-T027](#p14-s04-t027) | Reconcile evidence, traceability and exact order-consumer handoff | NOT STARTED |
| [P14-S04-T028](#p14-s04-t028) | Qualify P03-S02 integration and legacy sprint exits | NOT STARTED |
| [P14-S04-T029](#p14-s04-t029) | Qualify Verify actual location, plan-service and safe test prerequisites | NOT STARTED |
| [P14-S04-T030](#p14-s04-t030) | Qualify Implement exact location contracts, canonical models and retained uniqueness | NOT STARTED |
| [P14-S04-T031](#p14-s04-t031) | Qualify Implement scoped warehouse/bin reads and canonical usage summaries | NOT STARTED |
| [P14-S04-T032](#p14-s04-t032) | Qualify Implement atomic warehouse creation and server-enforced active capacity | NOT STARTED |
| [P14-S04-T033](#p14-s04-t033) | Qualify Implement nested bin creation with genuine active-parent admission | NOT STARTED |
| [P14-S04-T034](#p14-s04-t034) | Qualify Implement atomic warehouse/bin metadata edits and snapshot preservation | NOT STARTED |
| [P14-S04-T035](#p14-s04-t035) | Qualify Implement canonical location select/retain and dependency controls | NOT STARTED |
| [P14-S04-T036](#p14-s04-t036) | Qualify Implement distinct complete bin/warehouse predicates and read-only previews | NOT STARTED |
| [P14-S04-T037](#p14-s04-t037) | Qualify Implement atomic bin archive and retained parent-scoped history | NOT STARTED |
| [P14-S04-T038](#p14-s04-t038) | Qualify Implement atomic warehouse archive with plan/usage coordination | NOT STARTED |
| [P14-S04-T039](#p14-s04-t039) | Qualify Implement canonical warehouse/bin stock and movement read composition | NOT STARTED |
| [P14-S04-T040](#p14-s04-t040) | Qualify Build real warehouse/bin routes, forms, usage and stock context | NOT STARTED |
| [P14-S04-T041](#p14-s04-t041) | Qualify Build distinct archive dialogs and honest location outcome recovery | NOT STARTED |
| [P14-S04-T042](#p14-s04-t042) | Qualify real capacity, hierarchy, archive, read and accessible UI invariants | NOT STARTED |
| [P14-S04-T043](#p14-s04-t043) | Reconcile location sprint evidence, phase scope and stock/transfer handoff | NOT STARTED |
| [P14-S04-T044](#p14-s04-t044) | Qualify P03-S03 integration and legacy sprint exits | NOT STARTED |
| [P14-S04-T045](#p14-s04-t045) | Qualify P03 phase procedures and legacy exits | NOT STARTED |

## Atomic tasks

### P14-S04-T001

**Qualify Verify the actual P02/P01 product execution handoff**

- [ ] P14-S04-T001 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S01-T001](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t001) |
| Source phase / sprint | P03 / P03-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T001/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-001..003; NFR-005/011/012/018; AS-018-C01/C07; SG-03 | P03 phase sections 2-6; P02-S01/S02 actual tasks/handoffs; P01 schema/Core/harness; master/schedule/protocol | Verify real current-owner/CSRF/control/currency/UI/query/product-contract prerequisites and exact safe synthetic context. Neither future contact/location CRUD nor successful future stock posting is an entry condition for building product masters. | P03-S01-T001-AC-001, P03-S01-T001-AC-002, P03-S01-T001-AC-003, P03-S01-T001-AC-004 | T002-T009 consume actual verified interfaces; P03-S02/S03 and full stock/history producers remain independent planned work. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual P02/P01 source/config/contracts/schema/runner/UI/harness and evidence | No application artifacts at authoring | Inspect current access, same-session controls/currency/plan, compiled web/contracts and owned real target | Reuse canonical owners; no fake producer or duplicate infrastructure |
| This sprint and existing phase/D37/PROGRESS/HANDOFF/DEC/BLK | Existing documentation | Actual task/worktree/source/input/readiness during execution | Only requested Markdown now |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

7. Run the task's independently specified checks at the required real layer; retain failures, exact target/source/limits and unresolved consumer branches. During authorized implementation only, update the task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S01-T001-VERIFY-001 - Needed producer inspected | P03-S01-T001-AC-001; P03-ENTRY-003; AS-018-C01 | Actual code/API/DB/UI/assertion inspection; authored records not proof. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Actual current authority/security/currency/control/shared UI/real harness capability matches source; missing consumed scope stays open | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T001-VERIFY-002 - Safe synthetic target established | P03-S01-T001-AC-002; D34 section 4; D35 | Compare actual target/context to independent expected values; no private/default demo fallback. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Explicit fixed inputs and independent run/app/DB descriptor/capability/constraints before action | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T001-VERIFY-003 - Future service absent | P03-S01-T001-AC-003; P03-GATE-009/011; SG-04 | Read interface/dependency/source map and distinguish missing consumed scope from future qualification. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | No false entry cycle or fake stock/history/read/owner/plan success; exact needed current implementation owner identified | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T001-VERIFY-004 - Readiness/handoff recorded | P03-S01-T001-AC-004; AS-018-C07; D37/protocol | Review real associations and missing capability. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Actual task/worktree/source/evidence/limits and concrete next ready step, no runtime result invented | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T002

**Qualify Implement exact product contracts, normalization and canonical persistence mapping**

- [ ] P14-S04-T002 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S01-T002](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t002) |
| Source phase / sprint | P03 / P03-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T002/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-001/002; BR-003/004/025; NFR-004/011; AS-017-C02; AS-015-C04 supporting | D14 sections 3-5/9-10; D29 sections 2-4/6.1/15-16; D30 sections 2/4-6/8/14; D04 module/exports | Implement meaningful product input/output/query/scalar mapping and canonical model/repository interfaces using actual installed P01 schemas/indexes. Do not duplicate the product model or create category/unit collections. | P03-S01-T002-AC-001, P03-S01-T002-AC-002, P03-S01-T002-AC-003, P03-S01-T002-AC-004, P03-S01-T002-AC-005 | T003-T011 consume the same exact product schemas/model/public ports; no category/unit API, stock field, automatic index repair or duplicate validation. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/ product/query/selection/preview public schemas and tests | PLANNED; reuse actual compiled package | Exact D30 ProductCreate/Patch/Product/ProductQuery/Expected/ArchivePreview boundaries and normalization | No copied feature Zod DTOs, server imports or invented wire fields/enums |
| backend/src/modules/products/ validation/mapper/model/repository/public owners | PLANNED on actual P01 product model/constraints | Exact scoped identity/Long/BigInt/nullable/text/currency/revision/search mapping | No request-time index setup, duplicate product store or mass assignment |
| contracts tests; backend unit/integration mapping/constraint checks | PLANNED | Independent canonical/boundary/BSON/null/precision/index oracle | Metadata/model intention alone not actual API/constraint proof |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

7. Run independent boundary/normalization/null/unknown/precision/BSON/public import/index checks, recording actual scope; real read/create/edit/archive consumers follow.
8. Run the task's independently specified checks at the required real layer; retain failures, exact target/source/limits and unresolved consumer branches. During authorized implementation only, update the task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S01-T002-VERIFY-001 - Product scalar/field parsed | P03-S01-T002-AC-001; AS-017-C02; AS-015-C04 supporting | Independent literal input/output/BSON/bounds/JPY cases with actual compiled contracts. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Exact canonical/text/null/blank versus explicit zero/money/Currency representations and independent min-max-adjacent vectors, no arbitrary normalization | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T002-VERIFY-002 - Create/Patch shape differs | P03-S01-T002-AC-002; D30 section 8; NFR-004 | Independent field-presence/null/unknown/SKU/stock/price-context vectors. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Exact currency-if-money/no-currency-otherwise, immutable/privileged fields rejected and original revision preserved | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T002-VERIFY-003 - Canonical storage/unique identity inspected | P03-S01-T002-AC-003; BR-025; D29/D34 | Raw owned metadata/type inspection plus actual boundary writes, no auto-DDL. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Actual same-workspace active+archived SKU index/types/search keys and safe mapper agree with D29 | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T002-VERIFY-004 - Runtime/owner boundary consumed | P03-S01-T002-AC-004; AS-018-C01; D04/D14 | Actual type/build/import and source/bundle review. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Public exports resolve in web/API; one canonical model and browser-safe schemas, no category/unit administration | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T002-VERIFY-005 - Error/DTO mapping used | P03-S01-T002-AC-005; NFR-003/014; D30 | Independent serializer/problem/foreign-canary assertions; real HTTP consumers later. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Finite exact safe codes/context/headers/meta and no raw controls/secret/foreign record leakage | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T003

**Qualify Implement scoped product lists, details and active selection reads**

- [ ] P14-S04-T003 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S01-T003](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t003) |
| Source phase / sprint | P03 / P03-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T003/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-002; NFR-003/004/007; AS-017-C02; AS-010-C01; V34-05/V31-13 | D14 sections 9-10; D30 sections 3-5/8/14-15; D31 section 16.1; D13 scoped queries | Implement actual GET products/list/detail and narrow active-read interfaces with exact literal search/pagination/observation behavior. Stock/context composition is separately T009, not embedded unbounded history or fabricated catalog totals. | P03-S01-T003-AC-001, P03-S01-T003-AC-002, P03-S01-T003-AC-003, P03-S01-T003-AC-004 | T004-T008 use exact safe current data; T010 UI uses real list/detail. T009 adds canonical stock/movement support without changing Product DTO. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/products/ query/repository/service/controller/routes/public mapper | PLANNED | GET /api/v1/products and /:id, active selection read and finite query/meta/headers | No invented selector endpoint, client workspace/pipeline/sort expression or mutable read |
| backend/tests/unit/ query normalization and integration/ actual scoped reads | PLANNED | Independent canonical IDs/search/accent/filter/tie-break/page/count/security/no-effect oracle | No fake static empty success or undocumented query fallback |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

6. Run real private/foreign/archived/same-name/same-SKU-other-workspace/Unicode/tie-break/25+1/beyond-page/failed-read cases and independent request/storage no-effect checks.
8. Run the task's independently specified checks at the required real layer; retain failures, exact target/source/limits and unresolved consumer branches. During authorized implementation only, update the task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S01-T003-VERIFY-001 - Authorized list/detail read | P03-S01-T003-AC-001; FR-CAT-002; AS-010-C01 | Actual authenticated API with independent current/foreign product ID oracle. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Real matching scoped records/metadata and private 404 behavior, no foreign count/record/error leakage | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T003-VERIFY-002 - Search/status/sort/page varied | P03-S01-T003-AC-002; D14 section 9; D30 | Independent explicit search/IDs/26-row/page/count/invalid filter vectors. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Exact literal case/accent/trim/NFC/status/tie-break/query/page25/max100 and out-of-range behavior, no raw operator or unfiltered fallback | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T003-VERIFY-003 - New operational selection requested | P03-S01-T003-AC-003; BR-024; D14 sections 8-9 | Public read/selector cases and real archived/missing/foreign targets. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Only active correct scoped identity; archived read remains available as history context, not new admission authority | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T003-VERIFY-004 - Read/method/query fails | P03-S01-T003-AC-004; NFR-004/007; D30/D31 | Real GET/HEAD/OPTIONS/unsupported/failed-required-query plus complete before/after relevant state. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Exact error/method/header/no-store semantics, no false empty/zero and no data/control/session mutation | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T004

**Qualify Implement transactional product creation and current-currency admission**

- [ ] P14-S04-T004 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S01-T004](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t004) |
| Source phase / sprint | P03 / P03-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T004/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-001; BR-004/005/022/025; AS-017-C02; AS-015-C03/C06 supporting; V31-12 | D14 sections 3-4; D12 section 10; D29 section 6.1; D30 sections 6/8; D31 sections 4/6/14.2/15 | Implement POST products through real current authority/currency/unique constraints in one bounded transaction. Product defaults are currency-bearing even at zero, and catalog creation never opens stock or establishes permanent posting lock. | P03-S01-T004-AC-001, P03-S01-T004-AC-002, P03-S01-T004-AC-003, P03-S01-T004-AC-004, P03-S01-T004-AC-005 | T005/T006 use real product creation; P02 settings now observes actual currency-bearing product. No inventory opening or whole-AS currency/posting proof is earned. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/products/ create service/route/controller and canonical workspaces currency/public collaborators | PLANNED | Current user/workspace/currency control and reviewed Currency, actual unique insert/201 Location | No direct workspace settings/plan patch, nested transaction or stock initializer |
| backend/tests/integration/ create/duplicate/currency-race/rollback cases; unit exact amount validation | PLANNED | Actual real API/replica and independent identity/currency/control/no-effect oracle | Both-plan eligibility; Pro fixtures through real plan service only |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

6. Exercise real same/case/space duplicate concurrent creates, distinct foreign SKU acceptance, archived retained SKU, after-write failure and product-versus-settings both legal orders under D34.
8. Run the task's independently specified checks at the required real layer; retain failures, exact target/source/limits and unresolved consumer branches. During authorized implementation only, update the task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S01-T004-VERIFY-001 - Valid product created | P03-S01-T004-AC-001; FR-CAT-001; AS-017-C02 | Real authenticated API/replica and independent raw product/workspace/control/stock state. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | One correct active canonical product/201+Location; exact values and no stock/reservation/movement/first-posting lock side effect | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T004-VERIFY-002 - Duplicate/archived/foreign SKU | P03-S01-T004-AC-002; BR-025; V34-05 | Real separate create transactions and independent canonical identity/scope oracle. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Same-workspace canonical duplicate rejected by installed constraint, archived code retained; foreign identical SKU independent/non-disclosing | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T004-VERIFY-003 - Currency admission races settings | P03-S01-T004-AC-003; BR-005/022; AS-015-C03/C06 product branch | Actual P02 currency save versus create, separate sessions/barriers/both orders/fresh variations. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | One legal ordering with original exact Currency/money and zero-default guard; no partial product/settings or relabel | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T004-VERIFY-004 - Invalid/security/after-write failure | P03-S01-T004-AC-004; NFR-004/005; D30/D31 | Independent raw/request cases and real post-insert failure; no cleanup to simulate rollback. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Exact safe validation/auth/method/key/integrity failure and full abort including controls, no partial stock/material write | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T004-VERIFY-005 - Create delivery uncertain | P03-S01-T004-AC-005; NFR-008; D14 section 10 | Real commit/response suppression plus canonical reread; frontend actual recovery T011. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | No automatic duplicate/clone/key, current authorized canonical lookup used with honest provenance limits | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T005

**Qualify Implement canonical product selection, unit-use and snapshot collaborators**

- [ ] P14-S04-T005 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S01-T005](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t005) |
| Source phase / sprint | P03 / P03-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T005/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-006/024; NFR-004/005; AS-009-C01/C06 supporting; AS-015-C05 supporting; P03-EXIT-008/015 | D14 sections 5-6/12; D29 sections 3-4/6.1; D30 section 6; D31 sections 6/14.1; D04 public module boundaries | Provide the one real product public interface for new reviewed selection, retained source snapshot and monotonic first unit use within the caller's complete transaction. Qualify the bounded collaborator without pretending later PO/SO/count/stock services already exist. | P03-S01-T005-AC-001, P03-S01-T005-AC-002, P03-S01-T005-AC-003, P03-S01-T005-AC-004, P03-S01-T005-AC-005 | T006/T008 share canonical product guard; P04-P09 must use this interface for every relevant admitted/retained/removed dependency and qualify real source/stock history. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/products/ public eligibility/read/snapshot/unit-use services and scoped repository | PLANNED | Nonoptional current workspace/actor/session/deadline, genuine product control and exact select/retain behavior | No nested commit, standalone unit-lock endpoint, client snapshot acceptance or competing product model |
| backend/tests/unit/ snapshot policy and integration/ real collaborator/control cases | PLANNED | Independent reviewed version/unit/default/snapshot/control and bounded source-witness/abort/race vectors | Coherent nonstock test composition only, no fake physical history or production temporary source writer |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

5. Qualify exact session/order/control/numeric and new/retain/stale/foreign/archived cases with independent expected snapshot objects, including saved 1250 vs new1500 default vectors.
9. Run the task's independently specified checks at the required real layer; retain failures, exact target/source/limits and unresolved consumer branches. During authorized implementation only, update the task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S01-T005-VERIFY-001 - New reviewed product selected | P03-S01-T005-AC-001; BR-024; D30 section 6/D31 section 14.1 | Real scoped collaborator/context tests plus independent snapshot/version oracle. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Current active same-workspace reviewed product/unit/currency passes and exact source-required snapshot copied; foreign/stale/archived rejected | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T005-VERIFY-002 - Retained source selected | P03-S01-T005-AC-002; BR-006; AS-009-C01 supporting | Independent 1250/1500/name/unit/currency retain-vs-select vectors and real canonical metadata edit. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Only exact saved same source/product retains frozen values despite permitted current metadata/default change, required eligibility/unit still checked | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T005-VERIFY-003 - First/repeated unit use | P03-S01-T005-AC-003; D29 section 4/D31 section 6; P03-EXIT-008 | Real same-session caller-contract witness or explicit abort-only observation, exact declared layer; no free-floating committed reference. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Monotonic true fact/proper one visible revision advance and genuine eligibility increments; own lock change does not stale/rewrite reviewed snapshot | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T005-VERIFY-004 - Unit/metadata/control conflict | P03-S01-T005-AC-004; AS-009-C06 supporting; NFR-005 | Real pre-gate barriers/after-write faults/current collaborator state; normal future source races remain assigned. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Separate real attempts yield valid ordered result/original review and complete rollback, no no-op fence/sessionless fallback or nested commit | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T005-VERIFY-005 - Interface/history/privacy reviewed | P03-S01-T005-AC-005; AS-015-C05 supporting; D04/D14 | Actual code/type/import/write-set review and exact later consumer matrix; full frozen history unverified. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | No public lock/unlock/raw snapshot/stock side effect; future producers must use same complete context and controls | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T006

**Qualify Implement atomic product edits with unit, currency and revision guards**

- [ ] P14-S04-T006 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S01-T006](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t006) |
| Source phase / sprint | P03 / P03-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T006/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-001; BR-004/005/006/022/024; AS-017-C02; AS-015-C03/C06 scoped; V34-05/V31-12 | D14 sections 3/5-6; D12 section 10; D29 section 6.1; D30 sections 6/8; D31 sections 6/14.1-14.2/15 | Implement PATCH product as one real non-keyed revision-protected atomic change with correct price-context and unit-use guards, no silent SKU/status/ownership update or historical cascade. | P03-S01-T006-AC-001, P03-S01-T006-AC-002, P03-S01-T006-AC-003, P03-S01-T006-AC-004, P03-S01-T006-AC-005 | T007/T008 operate on current exact Product revision; T010/T011 render true dirty/unit/currency/stale/outcome behavior using this service. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/products/ edit service/route/repository/mapper plus workspaces currency public collaborator | PLANNED | Current access, genuine user/workspace/product controls, original revision and exact ProductPatch | No mass assignment, independent per-field partial save, optimistic stock or code/price history rewrite |
| backend/tests/unit/ edit policy; integration/ actual edit/currency/unit/stale/no-op/rollback | PLANNED | Independent full product/workspace/source/control before/after state and real mutable-order assertions | Source-witness tests labeled; actual later order/posting integration not fabricated |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

6. Run actual price-bearing edit versus effective currency settings, unit edit versus T005 admitted-use witness, competing metadata edit/archive when available, revision exhaustion and failure after material/control writes.
9. Run the task's independently specified checks at the required real layer; retain failures, exact target/source/limits and unresolved consumer branches. During authorized implementation only, update the task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S01-T006-VERIFY-001 - Permitted material edit/no-op | P03-S01-T006-AC-001; FR-CAT-001; AS-017-C02 | Real API/replica and independent product/workspace/control/write-set oracle. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Whole correct allowed save or fresh unchanged result, proper public/internal revisions and no SKU/status/source/stock changes | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T006-VERIFY-002 - Price context absent/present/stale | P03-S01-T006-AC-002; BR-005/022; AS-015-C03/C06 product branch | Real P02 currency save versus edit with both orders/original reviewed context. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Exact conditional currency fields/current pair; actual settings conflict cannot relabel defaults or partially apply name/category | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T006-VERIFY-003 - Unit locked/unlocked/unchanged | P03-S01-T006-AC-003; BR-024; D14 section 6/D31 | Real canonical edit and explicitly labeled T005 caller-contract overlap; normal later use integration remains open. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Effective change only before use, unchanged allowed; first-use/metadata race yields valid order without clearing lock or rejecting own snapshot change | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T006-VERIFY-004 - Invalid/archived/stale/foreign/fault | P03-S01-T006-AC-004; NFR-004/005; D30/D31 | Independent one-factor raw inputs and real after-write failure/full before/after. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Safe exact 422/409/404/security/integrity mapping and complete material/control rollback, no silent field drop/rebase | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T006-VERIFY-005 - History/outcome boundary checked | P03-S01-T006-AC-005; BR-006; NFR-008 | Independent write-set/snapshot vectors and real commit/response-loss; UI T010/T011, full real order history later. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | No existing snapshot/amount cascade, accepted edit distinct from refresh failure and later error does not settle earlier unknown | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T007

**Qualify Implement full canonical archive predicates and read-only preview**

- [ ] P14-S04-T007 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S01-T007](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t007) |
| Source phase / sprint | P03 / P03-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T007/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-003; BR-020/024; AS-009-C04/C06 supporting; V31-11; P03-EXIT-012 | D14 section 8; D17-D22 lifecycle/read owners; D29 source models; D30 sections 8/14; D31 sections 6/14.1/16.1 | Implement complete product archive eligibility and GET archive-preview across canonical stock/commitment/open source scope, with exact bounded blockers and no read-side effects. Future source producer writes must consume the same controls and extend integration proof. | P03-S01-T007-AC-001, P03-S01-T007-AC-002, P03-S01-T007-AC-003, P03-S01-T007-AC-004, P03-S01-T007-AC-005 | T008 reuses the complete predicate inside real mutation controls. T009 may share canonical read owners; later P04-P09 producers extend actual physical/history/race assertions. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/products/ archive policy/preview/read composition/public service | PLANNED | Whole authorized product scope, exact finite canonical dependencies and read-only ArchivePreview DTO | No visible-page/warehouse filter clearance, preview lease or duplicate stock/history store |
| inventory/purchasing/sales/transfers/counts/ canonical public dependency query collaborators | PLANNED early read support where absent | Actual scoped complete quantity/active commitment/nonterminal source queries using caller read/transaction context | No sibling-internal import, fake static empty result, temporary business writer or unbounded document dump |
| backend/tests/unit/ independent predicate matrix; integration/ actual preview/query/failure/no-effect cases | PLANNED | All source-state branches at honest actual query/policy/available-service layer with bounded examples/counts | No orphan positive stock/fake posted/transit history; normal physical/source cases later services |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

7. Test actual canonical query code/metadata and coherent available nonstock/zero fixtures plus independent policy/query-expression vectors for unavailable physical-history cases. No fake accepted operation/count/movement/transit or direct balance patch for coverage.
8. Run real read-only preview/no-effect/failure/scope/bounded count examples; final archive T008 must re-evaluate same predicate after genuine controls, never trust this preview.
9. Run the task's independently specified checks at the required real layer; retain failures, exact target/source/limits and unresolved consumer branches. During authorized implementation only, update the task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S01-T007-VERIFY-001 - Eligible/blocking product evaluated | P03-S01-T007-AC-001; FR-CAT-003; AS-009-C04; D31 section 14.1 | Independent per-factor query/policy oracle and real coherent available fixtures; actual later physical/history proof explicitly assigned. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Complete exact stock/commitment/incoming/transit/nonterminal matrix covers full scope with correct terminal/zero-history distinction | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T007-VERIFY-002 - Hidden bin/page/warehouse or required read fails | P03-S01-T007-AC-002; BR-020/024; NFR-007 | Real canonical query/scope/failure injections and independent unchanged state; no fake stock baseline. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | No incomplete-scope clearance or zero from failure; integrity/unavailable safe denial | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T007-VERIFY-003 - Preview called/method varied | P03-S01-T007-AC-003; D30 section 8; D31 section 16.1 | Real authenticated GET/HEAD/OPTIONS/foreign/missing and complete relevant before/after counts/revisions. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Actual safe bounded read-only DTO/headers/status and no business/control/session/balance mutation | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T007-VERIFY-004 - Blocker categories/count/examples exceed display | P03-S01-T007-AC-004; D30 ArchivePreview/BlockerGroup | Independent over-page/bounded example/foreign-canary fixtures, not visible page length as count. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | All categories/true full counts retained, exact source bounds/truncation/authorized links and no raw/foreign payload | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T007-VERIFY-005 - Canonical collaborator boundary reviewed | P03-S01-T007-AC-005; P03-GATE-008/009/010; D04 | Source/type/session/read-write review and explicit later admission/race owner matrix. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Real source-owned queries/no stubs or duplicate storage; preview not a reservation and later producers must share eligibility controls | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T008

**Qualify Implement transactional archive, repeated archive and retained identity**

- [ ] P14-S04-T008 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S01-T008](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t008) |
| Source phase / sprint | P03 / P03-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T008/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-003; BR-020/022/024/025; AS-009-C04/C06 scoped; V31-11/V34-05 | D14 section 8; D29 archive/use/identity; D30 section 8; D31 sections 4/6/14.1/15 | Implement final non-keyed product archive as a genuine controlled revision-protected transaction, preserving SKU/default currency/unit-use/history/zero identity with safe no-op/stale and no force/delete/restore. | P03-S01-T008-AC-001, P03-S01-T008-AC-002, P03-S01-T008-AC-003, P03-S01-T008-AC-004, P03-S01-T008-AC-005 | T010/T011 wire actual archive effects and preview/blockers. Every future product dependency uses T005 guard and must qualify real source/stock admission races. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/products/ archive service/route/controller/public guard | PLANNED | POST /products/:id/archive exact Expected, controls then complete current predicates and atomic Archive state/provenance | No mandatory reason, cleanup action, Idempotency-Key/ledger or SKU release |
| backend/tests/integration/ actual archive/preview-stale/edit/use/control race/fault/repeat cases | PLANNED | Real available writer/guard overlap and independent identity/material/control/source preservation | Physical/posting/history/race extension through normal later services, not fabricated fixtures |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

6. Exercise real preview then competing canonical metadata/reference-witness admission, edit/archive contention, after-write failure and duplicate archived-SKU creation. Distinguish current collaborator proof from full later order/stock producer races.
9. Run the task's independently specified checks at the required real layer; retain failures, exact target/source/limits and unresolved consumer branches. During authorized implementation only, update the task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S01-T008-VERIFY-001 - Clear active product archived | P03-S01-T008-AC-001; FR-CAT-003; AS-009-C04 | Real constrained API/replica and independent full relevant before/after state. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Actual atomic archive/detail, 200 with identity/SKU/default currency/use/zero/source data retained and no stock/history cleanup | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T008-VERIFY-002 - Preview stale/blocker/current admission changed | P03-S01-T008-AC-002; BR-020/024; AS-009-C06 scoped | Real preview/interleaved metadata/coherent reference-witness and source read oracle; physical source races later. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Final same-session full recheck rejects after genuine fences; no retained preview grant or partial effect | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T008-VERIFY-003 - Fresh repeated/stale/forbidden archive | P03-S01-T008-AC-003; D30 section 8; BR-025 | Real API current/stale/repeat/unsupported methods/key and actual duplicate retained-SKU create. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Exact changed:false for current alreadyArchived, stale 409, no restore/delete/reason/key loophole or SKU reuse | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T008-VERIFY-004 - Fault/competing writer/control fails | P03-S01-T008-AC-004; NFR-005; D31 | Real separate attempts/pre-gate barriers and after-real-archive-write injection. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Whole material/provenance/control rollback or one valid ordered outcome; original revision kept, no no-op fence | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T008-VERIFY-005 - Archived reads/uncertain result consumed | P03-S01-T008-AC-005; NFR-008; D14 section 10 | Actual read/selector/commit-response-loss plus current canonical state; UI T011. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Read-only/history-safe detail/new-select denial and honest current-authorized outcome inspection; no clone/key/delete workaround | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T009

**Qualify Implement canonical product stock and movement read composition**

- [ ] P14-S04-T009 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S01-T009](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t009) |
| Source phase / sprint | P03 / P03-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T009/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-002; NFR-003/004/007; AS-017-C02/C06 supporting; P03-EXIT-014 | D14 section 7; D17/D23 bounded stock/history observations; D29 balances/movements/source models; D30 sections 5/12; D31 section 16.1 | Supply real canonical bounded stock/movement reads required by product detail, including successful known-zero/no-warehouse/error states. Reuse or complete existing exact read owners; do not add an undocumented product-stock API or depend on successful future posting to build a read interface. | P03-S01-T009-AC-001, P03-S01-T009-AC-002, P03-S01-T009-AC-003, P03-S01-T009-AC-004, P03-S01-T009-AC-005 | T010 consumes genuine product-scoped stock/movement reads. P04/P10 extend/qualify same owner with normal accepted nonzero/incoming/transit/history; no inventory write/whole report acceptance earned. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/inventory/ canonical public read/repository/mapper and exact existing D30 read routes as needed | PLANNED early supporting read code | Product-scoped calls to GET inventory/movements/detail contracts with genuine canonical rows/meta/known-zero identities | No duplicate read model, new product history endpoint, report/CSV/dashboard or stock writer |
| products/ detail read composition and frontend-compatible exact contracts | PLANNED | Explicit scoped bounded warehouse/bin/product filters and stable source/link identities | Product DTO not silently widened with unbounded stock/history arrays |
| backend/tests/integration/ current product/zero/foreign/read failure/observation and unit/query-expression oracles | PLANNED | Real coherent nonstock/zero metadata and exact independent DTO/group/page/count/query behavior | Full nonzero/accepted/incoming/transit/history integration later through real normal services |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

7. Test actual zero/no-warehouse/coherent metadata/foreign/filters/pagination/read failure/no-effect and independent policy/query-expression boundary cases. If location CRUD absent, use only guarded coherent test metadata or legitimate no-warehouse setup, not a production fixture endpoint.
9. Run the task's independently specified checks at the required real layer; retain failures, exact target/source/limits and unresolved consumer branches. During authorized implementation only, update the task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S01-T009-VERIFY-001 - Real product stock query succeeds | P03-S01-T009-AC-001; FR-CAT-002; D30 section 12 | Actual isolated read/API/DB/query oracle on coherent zero metadata; independent full before/after no-effect. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Exact scoped finite DTO/groups/meta and real eligible known-zero/no-warehouse setup, no fake balance ID/revision or write | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T009-VERIFY-002 - Warehouse/bin/page/low-stock filters apply | P03-S01-T009-AC-002; AS-017-C06 supporting; D14 section 7 | Independent exact grouping/zero/threshold/context query-expression fixtures plus actual available metadata; full nonzero service later. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Correct product/unit/warehouse scope/full matching sums and inclusive active warehouse threshold before bin narrowing | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T009-VERIFY-003 - Read/linked state fails | P03-S01-T009-AC-003; NFR-003/007; D30/D31 | Actual required-query failure and independent scope/state observations. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Unavailable/integrity/not-found/foreign/wrong-parent errors not empty or zero; archived inconsistent nonzero not hidden | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T009-VERIFY-004 - Movement/history read used | P03-S01-T009-AC-004; FR-CAT-002; D17/D30 | Real empty/scoped metadata reads plus independent mapper vectors, full accepted physical history later. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Exact bounded canonical reads/recorded labels/source links, no catalog/reservation-generated movement or new endpoint | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T009-VERIFY-005 - Canonical layer and consumer ready | P03-S01-T009-AC-005; P03-GATE-009; D04 | Actual code/type/HTTP/projection/read-effect review and exact later P04/P10 handoff. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Actual source-owned read code/no stubs/duplicate model, product/detail DTO finite and full exposed read contract upheld | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T010

**Qualify Implement real product list, detail and create/edit screens**

- [ ] P14-S04-T010 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S01-T010](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t010) |
| Source phase / sprint | P03 / P03-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T010/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-001/002; FR-APP-001/002; NFR-004/006/007/008; AS-017-C02/C07/C08/C09 | D14 section 11; D07 query/forms/epoch/outcome; D26/D27; D28 sections 5-6/8.1; D30 exact product APIs | Wire real /app/products list/new/detail/edit and current stock/history context to actual APIs/shared P02 UI, with correct SKU/unit/currency controls and no fake stock or category/unit administration. Archive UI follows T011. | P03-S01-T010-AC-001, P03-S01-T010-AC-002, P03-S01-T010-AC-003, P03-S01-T010-AC-004, P03-S01-T010-AC-005 | T011 completes real archive/blocker/non-keyed recovery interaction. T012 qualifies complete product flows/browser/AT; later feature pages remain separate. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/products/ api/queryKeys/queries/forms/components and pages/products/ thin route wrappers | PLANNED | Actual list/detail/create/edit and stock/movement reads/scoped links, exact URL/query/form baselines | No mutable global product clone, optimistic facts, stock input, category/unit registry or valuation view |
| frontend/tests/ and tests/e2e/ actual product CRUD/search/detail/error states | PLANNED | Independent API-backed results/dirty/refetch/invalid/duplicate/unit/currency/zero/setup/unknown cases | No mocked successful backend credited as full API/stock/history proof |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

8. Run actual backend/browser/keyboard/validation/dirty/method/URL/read-error/unit/currency/foreign detail cases; full matrix T012.
9. Run the task's independently specified checks at the required real layer; retain failures, exact target/source/limits and unresolved consumer branches. During authorized implementation only, update the task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S01-T010-VERIFY-001 - Actual list/query/page navigated | P03-S01-T010-AC-001; FR-CAT-002; AS-017-C02/C07 | Actual isolated browser/API with independent product IDs/order/26-row query oracle. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Correct server results/scope/count/URL/default/reset/back-forward/IME and no false zero/old-filter rows | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T010-VERIFY-002 - Create product submitted | P03-S01-T010-AC-002; FR-CAT-001; AS-017-C02 | Real provision/current-context/browser/DB create and invalid/duplicate/blank versus explicit zero/precision cases. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Canonical SKU/value/currency consequence and exact payload, no stock/category/unit admin, real 201 success or useful safe feedback | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T010-VERIFY-003 - Edit dirty/stale/locked/current value | P03-S01-T010-AC-003; AS-017-C02/C08; D14 section 5-6 | Real edit API/metadata and clearly labeled use/snapshot fixture layer with independent request/persisted state. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Original baseline retained, immutable SKU absent, effective unit/currency rules visible, rejection atomic/no silent rebase | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T010-VERIFY-004 - Product detail stock/history consumed | P03-S01-T010-AC-004; FR-CAT-002; NFR-007 | Real read/no-warehouse/zero/error cases and request/link/meta oracle; populated history later. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Actual bounded read/setup/known-zero/error/recorded-vs-current labels and correct scoped links, no fake IDs/page totals | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T010-VERIFY-005 - Known acceptance and scope retire | P03-S01-T010-AC-005; AS-017-C07/C08; AS-010-C05 | Real save/read-failure plus captured-epoch/browser component cases; T011/T012 full outcome integration. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Current correct DTO reset/invalidation; refresh warning separate, old callback/401/toast/nav cannot change newer context | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T011

**Qualify Implement archive confirmation, blocker resolution and honest CRUD outcomes**

- [ ] P14-S04-T011 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S01-T011](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t011) |
| Source phase / sprint | P03 / P03-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T011/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-003; NFR-006/007/008/014; AS-009-C04; AS-017-C02/C07/C08/C09 | D14 sections 8/10-11; D07/D13 access/outcome; D27 dialogs/blockers; D28 products/archive routes; D30 section 8 | Complete actual product archive dialog and product create/edit/archive response-loss/review behavior using shared route-lived nonphysical outcome infrastructure. No blind duplicate create, force archive, mandatory reason or stock-key recovery promise. | P03-S01-T011-AC-001, P03-S01-T011-AC-002, P03-S01-T011-AC-003, P03-S01-T011-AC-004, P03-S01-T011-AC-005 | T012 verifies complete real product service/UI scope. P03-S02/S03 reuse shared UI/guard patterns only where contracts match; future source/stock histories remain separate. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/products/ archive dialog/hooks/outcome consumers and actual detail/list actions | PLANNED | Read-only preview/current-blocker display plus deliberate final revision-based submit and retained identity UI | No stale preview grant, cleanup/reset/restore/SKU rename or invented browser archive route |
| frontend/tests/ and tests/e2e/ actual archive/dirty/unknown/current-scope scenarios | PLANNED | Real backend preview/final/blocked/no-op/stale/commit-response-loss/refresh failure | Pure future-history blocker display fixtures labeled; no fake accepted stock result |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

7. Run actual preview then state-change-final rejection, accepted/no-op/stale/unknown/refresh-failed/dialog/keyboard/access-retirement journeys. Full required engine/AT/style/control qualification T012.
9. Run the task's independently specified checks at the required real layer; retain failures, exact target/source/limits and unresolved consumer branches. During authorized implementation only, update the task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S01-T011-VERIFY-001 - Archive dialog opened/read fails/blocked | P03-S01-T011-AC-001; FR-CAT-003; AS-009-C04 | Real preview API/browser; independent category/bounded example oracle and read failure. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Correct identity/effect and all current safe blockers/counts/links, no eligible-from-error or hidden force/reset/reason requirement | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T011-VERIFY-002 - Final action changed after preview | P03-S01-T011-AC-002; BR-020; AS-017-C08 | Actual preview/interleaved canonical edit/witness/blocker with persisted state. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Actual service recheck surfaced, original revision retained and atomic safe denial; no preview lease/automatic rebase | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T011-VERIFY-003 - Archive accepted/repeated/stale | P03-S01-T011-AC-003; AS-017-C02/C07; D30 | Real service/dialog/list/selector/query/DB observations. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Authoritative retained archived detail/selector/list behavior and exact no-op/conflict; no code reuse/delete/restore | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T011-VERIFY-004 - Create/edit/archive response uncertain | P03-S01-T011-AC-004; NFR-008; D14 section 10 | Real commit/response-suppression/read/history inspection and request-count oracle. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Current identity/state/revision inspection before deliberate next intent, no automatic duplicate/clone/key or false prior-no-effect claim | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T011-VERIFY-005 - Close/refresh/scope changes | P03-S01-T011-AC-005; AS-017-C07/C08/C09; AS-010-C05 | Real browser modal/navigation/response/refetch/epoch cases and storage/log privacy review. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Route-lived known/unknown outcome and accessible focus/reachable close remain, accepted-refresh warning separate and no retired private callback | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T012

**Qualify real product currency, unit, archive, read and UI invariants**

- [ ] P14-S04-T012 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S01-T012](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t012) |
| Source phase / sprint | P03 / P03-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T012/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CAT-001..003; NFR-003..008/011/012/014; AS-009/AS-015 product branches; AS-017-C02/C07..C10; V34-05/V31-11/12/13/15 | P03 phase sections 3/8-9; D14 section 13; D34 sections 3-5/7/9/11/13/16-17; D35/Evidence | Qualify the complete exposed product service/UI/control/read behavior at its real layers, including meaningful current races and exact later source-history limits. Required unavailable product browser/AT lanes stay open rather than waived. | P03-S01-T012-AC-001, P03-S01-T012-AC-002, P03-S01-T012-AC-003, P03-S01-T012-AC-004, P03-S01-T012-AC-005, P03-S01-T012-AC-006 | T013 reconciles actual S01/phase contribution and precise next/current future consumer; no full P03, order/stock, published demo or host/release proof from product tests. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual product/contracts/workspaces/read-owner/frontend source and changed unit/API/real DB/browser suites | PLANNED prior task outputs | Fix introduced boundary/control/precision/identity/read/privacy/UI defects and run required meaningful assertions | Reuse valid unchanged P02 proof, not unrelated whole business suites after every task |
| backend/tests/support/ existing owned fixture/clock/fault/barrier and tests/e2e/ product procedures | PLANNED P01/P02 continuation | Coherent exact target/setup, real safe mutable overlap and after-write/response-loss/resource observations | No public fixture/fault route, orphan stock/free-floating use fact or fake accepted history |
| Actual keyboard/browser/AT/style/query measurements and task-owned safe evidence | PLANNED | Exact OS/versions/topology/browser/binary/viewport/input/NVDA/layer/oracle/result/limitations | No raw credentials/hash/session/token/private payload/capture or visual proof from static review |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Qualify the complete exposed product service/UI/control/read behavior at its real layers, including meaningful current races and exact later source-history limits. Required unavailable product browser/AT lanes stay open rather than waived.

1. Inspect actual scripts/graph/code/evidence and run affected format:check/lint/typecheck/build/test:unit/test:integration/browser selectors with nonempty assertions; missing real target/binary/suite stays failed/unrun, not allow-no-tests.
2. Use actual provision/current-session/product/settings/plan services in independent owned real replica target. Keep metadata/source-witness/policy/query-expression fixtures coherent and explicitly labeled; no implicit P03-S02/S03 or future posting dependency.
3. Prove real canonical SKU uniqueness/retention, exact scalar/null/currency/unit/active/revision/no-op/foreign/demo-write/read-only and full material/control rollback with independent source/state snapshots.
4. Exercise actual product-versus-currency settings, duplicate creates, edit/archive and current canonical collaborator/reference-witness races with separate ClientSessions/requests, barriers before serialized fences, both legal orders and D34 bounded 10-iteration fresh-fixture overlap variation.
5. Verify all archive predicates/query code and honest available metadata/policy/source-state corpus, actual final recheck and no stale preview; full normal PO/SO/stock/count/transfer accepted-history/admission cases stay P04-P09/P12.
6. Exercise actual stock/movement read setup/zero/failure/scope/full-count/metadata cases, low-stock/query-expression boundaries and current-versus-recorded DTO mapping. No physical nonzero/history proof from a synthetic orphan row.
7. Qualify actual product list/detail/new/edit/archive/search/error/stale/blocked/pending/unknown/accepted-refresh/late access flows in D34 required stable Windows Chrome/Edge/Firefox and matching Playwright Chromium/Firefox/WebKit. Cover applicable 320x800, 390x844, 768x1024, 1024x768 and 1440x900 CSS-pixel states; every product screen at least 390 and 1440 widths. Exercise Chromium/WebKit 390x844 portrait/landscape touch emulation and label it as emulation.
8. Run real keyboard/NVDA+Edge/label/ref/focus/IME/dialog/summary/status and actual token contrast/reflow, 200% text, 320 CSS px/user-spacing/forced-colors/reduced-motion checks. Required unavailable current lane stays NOT RUN; native/device/host claims need their own proof.
9. Review API method/security/error/no-store/graph/test-hook/public-asset/log/storage boundaries; actual local/profile/isolated secure delivery and deployed proxy/native-host are separately named.
10. Record actual source/revision-or-worktree/environment/constraint/target/layer/fault/expected/observed/results/privacy/limits, preserving FAIL history and settled/quiesced revalidated cleanup; pass only required exposed scope, not global AS/V/phase.
11. Run the task's independently specified checks at the required real layer; retain failures, exact target/source/limits and unresolved consumer branches. During authorized implementation only, update the task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S01-T012-AC-001 | Required source/contracts/API/persistence corpus runs | Actual strict exports/nonempty real product/constraint/security/scalar/current-state/read assertions pass exact scope | AS-018-C01; V34-05/V31-13/15 | P03-S01-T012-VERIFY-001 |
| P03-S01-T012-AC-002 | Mutable race/fault exercised | Genuine current controls/original reviewed context yield legal outcome/full definite rollback, no stale preview/no-op fence/partial catalog effect | NFR-005; V31-11/12; D34 section 9 | P03-S01-T012-VERIFY-002 |
| P03-S01-T012-AC-003 | Read/history/fixture proof bounded | Actual queries/known-zero/error/DTO/guard matrix qualified at named layer; normal future source/physical/posted/incoming/transit cases not fabricated or globally passed | P03-EXIT-012/014/015 | P03-S01-T012-VERIFY-003 |
| P03-S01-T012-AC-004 | Actual product UI/lifetimes checked | Real search/forms/unit/currency/archive/blocker/dirty/unknown/accepted-refresh/retirement outcomes and correct scoped links | AS-017-C02/C07/C08; V34-18/19 | P03-S01-T012-VERIFY-004 |
| P03-S01-T012-AC-005 | Required responsive/keyboard/AT lane evaluated | Correct actual labels/focus/IME/targets/contrast/complete review/reflow/user settings and named engines/NVDA; missing required remains open | AS-017-C09/C10; D34 section 13 | P03-S01-T012-VERIFY-005 |
| P03-S01-T012-AC-006 | Evidence/privacy/context and later limits reviewed | No secret/test/server/public payload leak or fake native/host/history result; real safe records and unqualified branches explicit | NFR-014/018; Evidence/D37 | P03-S01-T012-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S01-T012-VERIFY-001 - Required source/contracts/API/persistence corpus runs | P03-S01-T012-AC-001; AS-018-C01; V34-05/V31-13/15 | Inspected real commands/assertions/independent oracle with exact safe target/context. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Actual strict exports/nonempty real product/constraint/security/scalar/current-state/read assertions pass exact scope | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Keep each required real engine/AT/control/fault lane separate and open until run. |
| P03-S01-T012-VERIFY-002 - Mutable race/fault exercised | P03-S01-T012-AC-002; NFR-005; V31-11/12; D34 section 9 | Separate actual sessions/pre-gate barriers/both orders/bounded 10-iteration fresh-fixture overlap cases and after-write faults. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Genuine current controls/original reviewed context yield legal outcome/full definite rollback, no stale preview/no-op fence/partial catalog effect | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Keep each required real engine/AT/control/fault lane separate and open until run. |
| P03-S01-T012-VERIFY-003 - Read/history/fixture proof bounded | P03-S01-T012-AC-003; P03-EXIT-012/014/015 | Actual read + independent policy/query/source-witness evidence and exact remaining consumer assertions. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Actual queries/known-zero/error/DTO/guard matrix qualified at named layer; normal future source/physical/posted/incoming/transit cases not fabricated or globally passed | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Keep each required real engine/AT/control/fault lane separate and open until run. |
| P03-S01-T012-VERIFY-004 - Actual product UI/lifetimes checked | P03-S01-T012-AC-004; AS-017-C02/C07/C08; V34-18/19 | Actual isolated app/browser/API/DB plus labeled controlled seams; no mocked-auth completed flow. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Real search/forms/unit/currency/archive/blocker/dirty/unknown/accepted-refresh/retirement outcomes and correct scoped links | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Keep each required real engine/AT/control/fault lane separate and open until run. |
| P03-S01-T012-VERIFY-005 - Required responsive/keyboard/AT lane evaluated | P03-S01-T012-AC-005; AS-017-C09/C10; D34 section 13 | Actual recorded stable channels/matching engines/viewports/input/AT and manual/computed observations. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Correct actual labels/focus/IME/targets/contrast/complete review/reflow/user settings and named engines/NVDA; missing required remains open | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Keep each required real engine/AT/control/fault lane separate and open until run. |
| P03-S01-T012-VERIFY-006 - Evidence/privacy/context and later limits reviewed | P03-S01-T012-AC-006; NFR-014/018; Evidence/D37 | Source/artifact/log/storage/resource/evidence review with retained prior FAIL/NOT RUN. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | No secret/test/server/public payload leak or fake native/host/history result; real safe records and unqualified branches explicit | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Keep each required real engine/AT/control/fault lane separate and open until run. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T013

**Reconcile product sprint evidence and exact master/stock consumer handoff**

- [ ] P14-S04-T013 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S01-T013](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t013) |
| Source phase / sprint | P03 / P03-S01 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T013/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C07; P03-EXIT-007/008/012..018 contribution; SG-03/04 | P03 phase sections 8-12; master/schedule/protocol; D37 section 14; Evidence/PROGRESS/HANDOFF/DEC/BLK | Reconcile actual required product scope/code/assertions/records and give the exact next task or missing context. A completed product sprint is not a completed P03 phase or all snapshot/archive/currency/stock requirements. | P03-S01-T013-AC-001, P03-S01-T013-AC-002, P03-S01-T013-AC-003, P03-S01-T013-AC-004 | Actual dependency-ready task under central order or precise UNBOUND locator/context; product capability alone does not complete contacts/locations/stock/source/history/public/host work. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; existing Evidence/README | Truthful per-assertion results, actual dependency/target/context and record synchronization | All applicable AC/procedure rows below | Implementation records updated only during authorized execution; this document supplies planned definitions |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| This sprint; parent phase; existing D37/PROGRESS/HANDOFF and relevant DEC/BLK | Existing documentation | Actual task/localAC/procedure/source/AS/V/evidence/status/phase contribution and precise next action | No sibling record update by this one-file authoring request |
| Safe actual task-run evidence and receiving master/stock/source task contexts | Runtime evidence absent; future receiving atomic IDs UNBOUND | Real revision/OS/target/layer/result/limits/consumer identity and reuse context | No fabricated commit/run/test/target or automatic next file/feature/private action |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Reconcile actual required product scope/code/assertions/records and give the exact next task or missing context. A completed product sprint is not a completed P03 phase or all snapshot/archive/currency/stock requirements.

1. Inspect actual T001-T012 earned output/evidence and sprint exits; this review earns its own evidence and does not require its own prior DONE or phase acceptance as entry.
2. Reconcile exact product/storage/wire/API/UI/currency/unit/archive/read/session/predicate/selection consumers and every required independent assertion; resolve true conflicts in owning spec/DEC/BLK during actual implementation.
3. Bind actual source/localAC/procedure/AS/V/constraint/environment/evidence through D37 section 14, preserve real failure history and explicit later normal source/race/history/host obligations.
4. Derive sprint index/phase/PROGRESS counts/state from actual required outcomes; no product helper/table/source-witness passed as full BR-006/BR-020/AS/V or final release.
5. Update existing HANDOFF with branch/worktree/task, completed/pending checks, exact block/resource/outcome uncertainty and concrete next action. Authoring this file performs none of those sibling updates.
6. Hand P03-S02/S03 actual independent P02/shared product/read interfaces as needed without inventing hard product dependency; P04 hard entry still requires actual products+locations and complete keyed protocol before opening.
7. Give P04-P09 exact canonical product guard/monotonic use/snapshot/retain/currency/archive/read ports plus precise normal source admission/freeze/posted-history/race tests still required; P10/P11/P12/P13 own actual remaining report/public/integrated/host/recovery work.
8. Check task/sprint only when full assigned implementation/verification/evidence/records agree. State actual next ready task or exact UNBOUND locator/input/authority, no automatic advancement.
9. Run the task's independently specified checks at the required real layer; retain failures, exact target/source/limits and unresolved consumer branches. During authorized implementation only, update the task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S01-T013-AC-001 | S01 scope/record review complete | Actual required product code/assertions/results/checkbox/index/phase contribution/PROGRESS agree, unresolved required remains open | AS-018-C07; completion rule | P03-S01-T013-VERIFY-001 |
| P03-S01-T013-AC-002 | Traceability/evidence associations valid | Exact source/localAC/procedure/AS/V/context/safe existing artifact and retained failure history bound honestly | D37 section 14; Evidence | P03-S01-T013-VERIFY-002 |
| P03-S01-T013-AC-003 | Receiving task/capability assessed | Actual next ready task or precise missing file/context/authority; no invented external atomic ID or reversed future posting dependency | Master/schedule/P03-GATE-015; SG-04 | P03-S01-T013-VERIFY-003 |
| P03-S01-T013-AC-004 | Later consumer/global obligations retained | Same product guard/read code reused and full source/snapshot/unit/archive/stock/public/host qualification remains assigned/open | NFR-018; P03 phase | P03-S01-T013-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S01-T013-VERIFY-001 - S01 scope/record review complete | P03-S01-T013-AC-001; AS-018-C07; completion rule | Real source/task/exit/record comparison, not authored/checkmark percentage. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Actual required product code/assertions/results/checkbox/index/phase contribution/PROGRESS agree, unresolved required remains open | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T013-VERIFY-002 - Traceability/evidence associations valid | P03-S01-T013-AC-002; D37 section 14; Evidence | Actual artifact/revision-or-worktree/target/layer/privacy/source-hash review. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Exact source/localAC/procedure/AS/V/context/safe existing artifact and retained failure history bound honestly | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T013-VERIFY-003 - Receiving task/capability assessed | P03-S01-T013-AC-003; Master/schedule/P03-GATE-015; SG-04 | Inspect actual receiving record or exact planned UNBOUND locator and required source evidence. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Actual next ready task or precise missing file/context/authority; no invented external atomic ID or reversed future posting dependency | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |
| P03-S01-T013-VERIFY-004 - Later consumer/global obligations retained | P03-S01-T013-AC-004; NFR-018; P03 phase | Review complete consumer matrix/status/remaining assertions; no automatic next work or full phase/global PASS. Inspect actual applicable paths/scripts first; use D34's independent owned synthetic target and actual layer. No fallback to private/deployed data. | Same product guard/read code reused and full source/snapshot/unit/archive/stock/public/host qualification remains assigned/open | NOT RUN | NONE RECORDED; no executing revision, environment or run date | Planned procedure, not executed proof. Current collaborator/query/fixture checks do not prove later normal source/physical history or deployed/native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T014

**Qualify P03-S01 integration and legacy sprint exits**

- [ ] P14-S04-T014 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source sprint | [P03-S01](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md) |

#### Required procedures

Execute inherited integration/exit procedures after the source qualification tasks. Legacy dependency and future-owner wording is contextual; P14 owns all qualification. Validate source capabilities and action-specific target permissions before running. Preserve each independent row and result.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P03-S01-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P03-S01-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P03-S01-ENTRY-003 | Actual consumed owner/session/security/workspace/currency/plan/public UI/query/contract/runner and exact product index capability | Actual P02-S01/P02-S02 and P01 tasks; [P03-S01-T001](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t001) | NONE RECORDED | NOT RUN | Verify real producer/source/assertions; missing consumed capability is a precise blocker, not a fake handoff |
| P03-S01-ENTRY-004 | Independent safe synthetic target/run/app/worker/origin/session/DB/installed constraints and cleanup capability before any mutable test | P01/P02 actual harness; D34 sections 4/9; D35 section 6; [P03-S01-T001](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t001) | NONE RECORDED | NOT RUN | Establish exact owned context; no ordinary development/private/deployed/demo database fallback |
| P03-S01-ENTRY-005 | Needed exact product/read/archive/source contracts reconciled; first required action has satisfied dependencies | D14/D29-D31; phase gates; source/read owners; [P03-S01-T001](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md#p03-s01-t001) | NONE RECORDED | NOT RUN | No future successful posting is needed to begin product masters; no missing read code replaced by static success |

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P03-S01-EXIT-001 | Actual private product create/edit/search/list/detail/archive workflow and exact category/unit/threshold/default-price fields work with retained canonical SKU, real stock context and authoritative server behavior on both plans | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P03-S01-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P03-S01-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P03-S01-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P03-S01-EXIT-005 | Actual product versus currency-save and canonical use/unit/select/retain controls preserve exact original review, same-session boundaries and one legal outcome | INT-002/003; P03-EXIT-008/015 contribution | NONE RECORDED | NOT RUN | Real required currency/use/control assertions pass; normal source/freeze/history obligations remain explicitly later |
| P03-S01-EXIT-006 | Complete canonical archive predicates/read-only preview, genuine final recheck, current writer/rollback/no-op/stale and retained identity all pass | INT-004; P03-EXIT-012/013 product contribution | NONE RECORDED | NOT RUN | No unimplemented predicate or failed-read clearance; no fake accepted physical history as proof |
| P03-S01-EXIT-007 | Actual canonical stock/movement read support, scope/identity/known-zero/error/count/filter behavior and current UI consumers pass | INT-005; P03-EXIT-014/016 product contribution | NONE RECORDED | NOT RUN | Implement exact current reads; assign remaining populated/history/low-stock/report integration precisely |
| P03-S01-EXIT-008 | Required actual API/security/real replica/concurrency/fault/browser/keyboard/AT/style checks for exposed product scope pass and later normal-source/host boundaries are honest | INT-001..007; P03-EXIT-017 contribution; D34 | NONE RECORDED | NOT RUN | Any required current FAIL/NOT RUN prevents sprint completion; no mock-to-real credit |
| P03-S01-EXIT-009 | Task/procedure/requirement/evidence bindings and actual next master/stock consumer agree without completing unrelated phase/release scope | T013/INT-008; P03-EXIT-018 contribution; SG-03/04 | NONE RECORDED | NOT RUN | S02/S03 and downstream atomic associations remain UNBOUND until authored; earn and record real capability before handoff |

Create per-task P14 evidence for new assertions. DONE requires all required result-bearing checks PASS and their evidence, including review of every linked source task.


### P14-S04-T015

**Qualify Verify the actual contact sprint prerequisites and safe execution context**

- [ ] P14-S04-T015 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S02-T001](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t001) |
| Source phase / sprint | P03 / P03-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T015/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; NFR-003/004/018; AS-018-C01/C07; SG-03 | P03 sections 3.3/4-7; master/schedule; protocol; D04/D12/D13/D29-D31/D34/D35 | Required independent branches below | P03-S02-T001-AC-001, P03-S02-T001-AC-002, P03-S02-T001-AC-003, P03-S02-T001-AC-004 | T002 onward consume verified P01/P02 capabilities; P03-S01/S03 remain independent scheduled masters and future P05-P07 normal-source proof remains open. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual P01/P02 source/public contracts/harness and predecessor evidence | Inspect only until an assigned implementation gap is established | Record exact verified interfaces, installed constraints and synthetic target | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| This task and existing phase/progress/traceability/handoff records | Existing documentation; runtime evidence absent | Future execution observations only; no sibling changes during authoring | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

8. Run the independent checks below at their required actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S02-T001-VERIFY-001 - Consumed predecessor inspected | P03-S02-T001-AC-001; AS-018-C01; P03-ENTRY-003 | Inspect actual source, installed schema and required producer assertions; authored plans are not evidence. Inspect actual scripts/paths; D34 independent owned synthetic context. | Required real security/control/runner/contract/UI capabilities verified or exact missing scope left open | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T001-VERIFY-002 - Safe fixture context established | P03-S02-T001-AC-002; D34 section 4; D35 section 6 | Compare independently expected app/database/run descriptors, ownership and constraints. Inspect actual scripts/paths; D34 independent owned synthetic context. | Independent target capability matches actual isolated resources before writes or cleanup | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T001-VERIFY-003 - Future producer absent | P03-S02-T001-AC-003; P03-GATE-009/011; schedule P03-S02 | Review dependency graph and available public ports; no fabricated source or stock fixture. Inspect actual scripts/paths; D34 independent owned synthetic context. | No product-first or successful-future-order cycle; actual current required read owner remains identified | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T001-VERIFY-004 - Readiness recorded | P03-S02-T001-AC-004; AS-018-C07 | Compare actual prerequisite artifacts and existing handoff associations. Inspect actual scripts/paths; D34 independent owned synthetic context. | Real context, missing producer and next action recorded without invented run/evidence | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T016

**Qualify Implement exact separate contact, address and persistence contracts**

- [ ] P14-S04-T016 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S02-T002](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t002) |
| Source phase / sprint | P03 / P03-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T016/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; BR-024; NFR-004/011; AS-017-C03; V34-05 | D15 sections 2-5/11; D29 sections 2-4/6.2/15-17; D30 sections 2-6/8/14-15; D04 | Required independent branches below | P03-S02-T002-AC-001, P03-S02-T002-AC-002, P03-S02-T002-AC-003, P03-S02-T002-AC-004 | T003-T011 consume these exact contracts; no contact-specific account, stock, currency, financial or messaging schema is added. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/contacts/index.ts and owned schemas/types/tests | PLANNED; reuse real compiled exports | Exact SupplierCreate/Patch, CustomerCreate/Patch, Contact/Row, Address/Input/Ref, ContactQuery, PartySelect/Retain and ArchivePreview | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/src/modules/suppliers/suppliers.validation.ts, suppliers.mapper.ts, models/supplier.model.ts; backend/src/modules/customers/customers.validation.ts, customers.mapper.ts, models/customer.model.ts | PLANNED on canonical P01 schema | Separate collections/models, explicit field/null/search/revision mapping; no universal party collection | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/tests/unit/contactContracts.test.ts; actual owned constraint/mapping integration cases | PLANNED | Independent scalar/address/identity/BSON/index/DTO oracle | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

8. Run the independent checks below at their required actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S02-T002-VERIFY-001 - Scalar/email/family boundary | P03-S02-T002-AC-001; AS-017-C03; NFR-004 | Independent min/max/adjacent, Unicode, email-local-case/domain, phone/postal text and unknown-field vectors. Inspect actual scripts/paths; D34 independent owned synthetic context. | Exact normalized values/nulls and permitted duplicates; invalid or privileged fields rejected whole | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T002-VERIFY-002 - Address identity/shape parsed | P03-S02-T002-AC-002; D30 section 6; D15 section 4 | Independent missing/extra/null/clientKey/ref/new-parent/existing identity corpus. Inspect actual scripts/paths; D34 independent owned synthetic context. | Exact new/existing union, complete nullable keys, distinct row keys and legal same-book refs only | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T002-VERIFY-003 - Canonical schema installed | P03-S02-T002-AC-003; D29 sections 6.2/15-16; V34-05 | Actual isolated validator/index metadata plus labeled negative constraint writes; no request-time DDL. Inspect actual scripts/paths; D34 independent owned synthetic context. | Separate supplier/customer models, correct types/search keys/nonunique indexes and bounded book/default invariants | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T002-VERIFY-004 - Safe contracts consumed | P03-S02-T002-AC-004; D04/D30; AS-018-C01 | Actual type/build/import and independent serializer/BSON/privacy checks. Inspect actual scripts/paths; D34 independent owned synthetic context. | Correct ContactRow/detail/Assignment/public exports, no raw internal field or universal party store | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T017

**Qualify Implement scoped supplier/customer lists, details and active reads**

- [ ] P14-S04-T017 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S02-T003](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t003) |
| Source phase / sprint | P03 / P03-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T017/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; NFR-003/004/007; AS-017-C03; AS-010-C01; V31-13/V34-05 | D15 sections 3.2/8-9; D30 sections 3-5/8; D31 section 16.1; D13 | Required independent branches below | P03-S02-T003-AC-001, P03-S02-T003-AC-002, P03-S02-T003-AC-003, P03-S02-T003-AC-004 | Actual typed reads feed CRUD/UI and canonical order collaborators; full purchase/sales/shipment composition remains T009. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/suppliers/suppliers.routes.ts, suppliers.controller.ts, suppliers.public.ts, repositories/supplier.repository.ts, services/listSuppliers.ts, services/getSupplier.ts | PLANNED | Canonical supplier GET list/detail and narrow scoped read interface | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/src/modules/customers/ matching routes/controller/public/repository/listCustomers.ts/getCustomer.ts | PLANNED | Canonical customer reads with correct family-specific DTO/default fields | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/tests/integration/contactReads.test.ts; backend/tests/unit/contactQueries.test.ts | PLANNED | Independent IDs/search/filter/tie-break/page/count/method/no-effect checks | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

7. Test duplicate names/emails and identical contextual values across both families/workspaces, canonical search/null/email-case/accent literals, 26-row and max-page vectors, unsupported filters and failed reads.
8. Run the independent checks below at their required actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S02-T003-VERIFY-001 - Actual current-family read | P03-S02-T003-AC-001; AS-010-C01; FR-CON-001/002 | Real authenticated API with independent same-name current/foreign/family ID oracles. Inspect actual scripts/paths; D34 independent owned synthetic context. | Only authorized matching rows/detail/counts returned; other-family/foreign/missing IDs safely inaccessible | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T003-VERIFY-002 - Search/sort/page changed | P03-S02-T003-AC-002; D15 section 8.1; D30 section 5 | Independent explicit Unicode/email/literal punctuation/null/26-row/max100/query vectors. Inspect actual scripts/paths; D34 independent owned synthetic context. | Exact literal matching, stable duplicate-name order and truthful full counts/beyond-page empty | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T003-VERIFY-003 - Archived/history selection varied | P03-S02-T003-AC-003; BR-024; D15 sections 7-8 | Actual archived detail/list and canonical public selector cases. Inspect actual scripts/paths; D34 independent owned synthetic context. | Explicit archived/all reads remain useful; new operational selection stays active correct-family only | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T003-VERIFY-004 - Read/method fails | P03-S02-T003-AC-004; NFR-007; D30/D31 | Real required-query failure, HEAD/OPTIONS/malformed/method cases and relevant state before/after. Inspect actual scripts/paths; D34 independent owned synthetic context. | Exact safe failure/headers/methods and no false empty result or business/control/session mutation | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T018

**Qualify Implement atomic supplier/customer creation and address assignments**

- [ ] P14-S04-T018 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S02-T004](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t004) |
| Source phase / sprint | P03 / P03-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T018/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; NFR-004/005; AS-017-C03; V34-05 | D15 sections 3-5/9-10; D29 sections 3/6.2; D30 sections 3/6/8; D31 sections 4/6 | Required independent branches below | P03-S02-T004-AC-001, P03-S02-T004-AC-002, P03-S02-T004-AC-003, P03-S02-T004-AC-004, P03-S02-T004-AC-005 | T005 edits the accepted identity; T006 uses canonical controlled reads. Contacts remain nonunique business records on Starter and Pro. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/suppliers/services/createSupplier.ts and customers/services/createCustomer.ts; canonical routes/controllers/repositories/mappers | PLANNED | Current protected scope, genuine user/workspace controls, one committed master and exact 201/Location | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| Shared pure address validation/identity mapping in existing canonical owners or contracts | PLANNED; reuse actual helpers | Pure common validation only; no generic party controller/address service/collection | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/tests/integration/contactCreate.test.ts; contactAddressAssignments.test.ts | PLANNED | Real API/replica independent identity/default/assignment/rollback/no-effect oracle | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

7. Exercise real after-insert failures and malformed book/default rejection with full raw relevant before/after state; no partial addresses/controls/users/stock/messages.
8. Qualify contact-only setup leaves actual P02 currency eligibility editable when otherwise clear. Lost create response stays uncertain; matching communication values cannot prove original request identity.
9. Run the independent checks below at their required actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S02-T004-VERIFY-001 - Minimal/full valid create | P03-S02-T004-AC-001; AS-017-C03; D30 section 8 | Actual API/replica with independent parent/address/ref/output expectations. Inspect actual scripts/paths; D34 independent owned synthetic context. | One active correct-family Contact with valid book/defaults/revision and exact 201/Location/assignments | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T004-VERIFY-002 - Duplicate values/concurrent create | P03-S02-T004-AC-002; D15 section 3.2; V34-05 | Separate real requests with independent accepted IDs and installed nonunique indexes. Inspect actual scripts/paths; D34 independent owned synthetic context. | Distinct accepted same-value records remain legal in same/different family; no identity merge or false conflict | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T004-VERIFY-003 - Invalid/foreign/after-write fault | P03-S02-T004-AC-003; NFR-004/005; D30/D31 | One-factor invalid/raw security cases and injected failure after actual insert. Inspect actual scripts/paths; D34 independent owned synthetic context. | Whole safe rejection or definite rollback including generated book/control changes; no partial contact | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T004-VERIFY-004 - Non-business side effect inspected | P03-S02-T004-AC-004; D15 sections 2/5.1; D12/D24 | Independent affected collection/control state and actual P02 currency-settings eligibility/save when otherwise clear. Inspect actual scripts/paths; D34 independent owned synthetic context. | No users/seats/messages/orders/stock/monetary blocker/permanent currency lock; both plans allowed | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T004-VERIFY-005 - Create response lost | P03-S02-T004-AC-005; NFR-008; D15 section 10.1 | Real commit/response suppression and current authorized read inspection; UI completion T011. Inspect actual scripts/paths; D34 independent owned synthetic context. | Uncertainty retained, no automatic retry/dedupe/key or name/email match as conclusive acceptance | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T019

**Qualify Implement atomic contact edits and complete address-book replacement**

- [ ] P14-S04-T019 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S02-T005](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t005) |
| Source phase / sprint | P03 / P03-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T019/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; BR-006/024; NFR-004/005; AS-017-C03; AS-009-C05 supporting | D15 sections 3-6; D29 sections 3-4/6.2/16; D30 sections 6/8; D31 sections 6/14.1 | Required independent branches below | P03-S02-T005-AC-001, P03-S02-T005-AC-002, P03-S02-T005-AC-003, P03-S02-T005-AC-004, P03-S02-T005-AC-005 | T006/T008 share the same contact fence; later PO/SO services preserve actual saved snapshots through explicit select/retain, not live joins. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/suppliers/services/updateSupplier.ts and customers/services/updateCustomer.ts; owned repositories/mappers | PLANNED | Genuine contact eligibility fence, original expectedRevision, complete validated field/book/default save | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| Canonical pure address replacement/ref resolution helper reused by both family services | PLANNED | Stable existing IDs and exact new assignments without cross-family persistence | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/tests/unit/contactAddressReplacement.test.ts; backend/tests/integration/contactEdit.test.ts | PLANNED | Independent book identity/default/no-op/stale/rollback/source-write-set assertions | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

8. Exercise complete positive/negative corpus, actual competing edits/archive when available, revision/control exhaustion and after-write abort; lost response uses current record inspection without automatic rebase.
9. Run the independent checks below at their required actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S02-T005-VERIFY-001 - Permitted fields/material/no-op | P03-S02-T005-AC-001; AS-017-C03; D30 section 6 | Real API/DB independent full candidate and before/after revision/provenance oracle. Inspect actual scripts/paths; D34 independent owned synthetic context. | Whole correct active save with proper public/control distinction; fresh no-op unchanged, stale conflicts | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T005-VERIFY-002 - Book omitted/null/empty/bounded | P03-S02-T005-AC-002; D15 section 4.2; D30 section 8 | Independent 0/1/10/11 and mixed valid-name/invalid-address requests. Inspect actual scripts/paths; D34 independent owned synthetic context. | Omission unchanged, [] deliberate clear with legal pointers, null/eleventh/invalid row reject all fields | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T005-VERIFY-003 - Address identity/ref changed | P03-S02-T005-AC-003; D29 section 3.2/6.2; D30 section 6 | Literal independent ID/clientKey/book/ref matrices, including new-ref-without-new-row. Inspect actual scripts/paths; D34 independent owned synthetic context. | Existing edit/reorder stable; new assignments exact; foreign/removed/duplicate/recycled IDs/labels/refs reject | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T005-VERIFY-004 - Selected defaults removed | P03-S02-T005-AC-004; AS-017-C03; D15 section 4 | Real both-family API with primary=shipping and differing/default-null/new/existing/removal cases. Inspect actual scripts/paths; D34 independent owned synthetic context. | Explicit replacement/clear required for each affected pointer; customer-only shipping enforced, no implicit fallback | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T005-VERIFY-005 - Conflict/fault/history boundary | P03-S02-T005-AC-005; NFR-005; BR-006; AS-009-C05 supporting | Actual replica after-write fault/current edit overlap plus independent write-set/snapshot policy; real saved orders later. Inspect actual scripts/paths; D34 independent owned synthetic context. | No partial master/control change, archive/foreign/stale safe denial, no source/snapshot/stock/currency cascade | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T020

**Qualify Implement canonical party selection, retain and snapshot collaborators**

- [ ] P14-S04-T020 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S02-T006](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t006) |
| Source phase / sprint | P03 / P03-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T020/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-006/024; NFR-005; AS-009-C05/C06 supporting; AS-017-C05 supporting; V31-11 | D15 sections 4.3/6/11; D18-D20 snapshots; D29 section 3.2; D30 section 6; D31 sections 6/14.1 | Required independent branches below | P03-S02-T006-AC-001, P03-S02-T006-AC-002, P03-S02-T006-AC-003, P03-S02-T006-AC-004, P03-S02-T006-AC-005 | P05 supplier and P06/P07 customer/order/fulfillment coordinators must use these controls and earn real saved/frozen/address/admission/removal/history/race proof. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/suppliers/suppliers.public.ts, services/resolveSupplierSelection.ts; customers/customers.public.ts, services/resolveCustomerSelection.ts | PLANNED | Typed trusted workspace/actor/session/deadline, genuine contact controls and source-specific snapshot facts | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| Owned pure snapshot projection helper and current family read repositories | PLANNED | Exact PartySnapshot/AddressSnapshot persisted versus public field subsets; no raw client snapshot | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/tests/unit/contactSnapshots.test.ts; backend/tests/integration/contactEligibility.test.ts | PLANNED | Real controlled caller-contract and independent select/retain/address/revision/race assertions | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

7. Test independent old/new contact/address/default vectors, same-name other identity, missing/foreign/archived/stale, removed-address new select denial versus legitimate saved retain.
8. Qualify real same-session fence/edit/archive overlap through labeled trusted isolated coherent nonstock caller/source witness or abort-only observations. No temporary production order writer, fake accepted source or stock/history fixture.
10. Run the independent checks below at their required actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S02-T006-VERIFY-001 - New reviewed party selected | P03-S02-T006-AC-001; BR-024; D30 section 6 | Independent literal snapshots plus actual scoped collaborator/session assertions. Inspect actual scripts/paths; D34 independent owned synthetic context. | Only correct active scoped current family/address selected with exact reviewed snapshots; stale/foreign/wrong-parent denied | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T006-VERIFY-002 - Saved source retained | P03-S02-T006-AC-002; BR-006; AS-009-C05 supporting | Independent old/new/address-null/removal policy vectors plus actual master edits and labeled caller witness. Inspect actual scripts/paths; D34 independent owned synthetic context. | Only exact same-source retained party/address facts survive master/default/removal edits; no live snapshot refresh | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T006-VERIFY-003 - Shipping/default context varied | P03-S02-T006-AC-003; AS-017-C05 supporting; D15 section 4.3 | Independent source-input/projection vectors; no fake SO confirmation or shipment pass. Inspect actual scripts/paths; D34 independent owned synthetic context. | Primary never substitutes for shipping default; null contact address remains valid; later completeness contract explicit | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T006-VERIFY-004 - Edit/archive/selection overlap | P03-S02-T006-AC-004; AS-009-C06 supporting; V31-11 | Separate real caller-contract attempts/barriers before fences and after-write faults; normal services later. Inspect actual scripts/paths; D34 independent owned synthetic context. | Genuine shared controls, original review and legal ordered result/full rollback; no stale substitution/nested commit | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T006-VERIFY-005 - Public/source boundary inspected | P03-S02-T006-AC-005; D04/D15; P03-EXIT-015 | Actual import/type/write-set/interface review and downstream ownership map. Inspect actual scripts/paths; D34 independent owned synthetic context. | No stock/account/source writer or public snapshot/lock endpoint; exact same interfaces and later normal-source assertions assigned | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T021

**Qualify Implement complete family-specific archive predicates and read-only previews**

- [ ] P14-S04-T021 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S02-T007](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t007) |
| Source phase / sprint | P03 / P03-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T021/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; BR-020/024; AS-009-C05/C06 scoped; V31-11 | D15 section 7; D18-D20 lifecycles; D29 source/reservation models; D30 section 8; D31 sections 14.1/16.1 | Required independent branches below | P03-S02-T007-AC-001, P03-S02-T007-AC-002, P03-S02-T007-AC-003, P03-S02-T007-AC-004 | T008 must rerun these exact current predicates after genuine fences; a preview is never admission authority or a stock/financial cleanup command. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/suppliers/services/checkSupplierArchiveEligibility.ts, getSupplierArchivePreview.ts; customers matching services | PLANNED | Distinct full authorized dependency predicates and exact ArchivePreview | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| Canonical purchasing/sales/inventory public dependency queries/read repositories | PLANNED early supporting reads if missing | Actual complete scoped PO/SO/active commitment checks in source owners | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/tests/unit/contactArchivePolicy.test.ts; backend/tests/integration/contactArchivePreview.test.ts | PLANNED | Independent lifecycle/category/count/scope/failure/read-only assertions | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

8. Test complete independent state/query-policy matrix, actual available coherent nonstock dependency witnesses, empty/read-failure/full-count/foreign canaries and preview before/after state.
10. Run the independent checks below at their required actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S02-T007-VERIFY-001 - Supplier dependencies evaluated | P03-S02-T007-AC-001; D15 section 7; D31 section 14.1 | Independent each-state/query oracle and actual available coherent nonstock metadata; real accepted history later. Inspect actual scripts/paths; D34 independent owned synthetic context. | All related nonterminal/unresolved purchase work blocks; terminal receipt history/received stock alone does not | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T007-VERIFY-002 - Customer dependencies evaluated | P03-S02-T007-AC-002; AS-009-C05; BR-020 | Independent SO/reservation relationship/state matrix and actual available canonical query proof; normal physical service later. Inspect actual scripts/paths; D34 independent owned synthetic context. | All nonterminal sales/matching active commitments block; terminal history alone clears only with resolved commitments | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T007-VERIFY-003 - Scope/read/integrity changes | P03-S02-T007-AC-003; BR-024; NFR-007 | Real scoped dependency queries/failure injection, independent source-expression and foreign-canary checks. Inspect actual scripts/paths; D34 independent owned synthetic context. | Hidden warehouse/page and invalid relationship cannot clear archive; unavailable/inconsistent dependency fails safely | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T007-VERIFY-004 - Preview/count/examples observed | P03-S02-T007-AC-004; D30 section 8; D31 section 16.1 | Actual GET/HEAD/OPTIONS/current/foreign/missing and no-effect before/after; over-page example/assignment-independent oracle. Inspect actual scripts/paths; D34 independent owned synthetic context. | Read-only exact family preview retains all true counts/categories within global bound and safe links | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T022

**Qualify Implement final contact archive, current-writer races and retained history**

- [ ] P14-S04-T022 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S02-T008](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t008) |
| Source phase / sprint | P03 / P03-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T022/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; BR-020/022/024; AS-009-C05/C06 scoped; V31-11/V34-05 | D15 sections 7/9-10; D29 archive/provenance; D30 sections 6/8; D31 sections 4/6/14.1/15 | Required independent branches below | P03-S02-T008-AC-001, P03-S02-T008-AC-002, P03-S02-T008-AC-003, P03-S02-T008-AC-004 | T011 consumes authoritative archive/no-op/blocker/unknown results. All later source admissions use the same contact eligibility boundary. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/suppliers/services/archiveSupplier.ts and customers/services/archiveCustomer.ts; canonical routes/controllers/repositories/public entries | PLANNED | Exact non-keyed Expected action and same-session guard/predicate/status/provenance | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/tests/integration/contactArchive.test.ts; contactArchiveConcurrency.test.ts | PLANNED | Real final recheck/current writer/abort/repeat/retention and safe read outcome | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

3. Run T007 complete current dependency queries in this same session after controls; discard preview/preloaded/page-filter candidate authority.
7. Qualify real edit/archive and current canonical contact-reference witness overlaps with both legal orders; after-write failure proves real rollback, not cleanup.
8. Test archived reads and active selector denial, current no-op/stale, nonunique same-name create remains legal and current authorized inspection after response loss.
10. Run the independent checks below at their required actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S02-T008-VERIFY-001 - Clear active contact archived | P03-S02-T008-AC-001; AS-009-C05; D15 section 7 | Real both-family API/replica relevant full before/after state; complete normal posted history later. Inspect actual scripts/paths; D34 independent owned synthetic context. | One correct atomic archived identity with retained book/defaults/history and independent other-family record unchanged | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T008-VERIFY-002 - Preview/reference/edit becomes stale | P03-S02-T008-AC-002; AS-009-C06 scoped; V31-11 | Actual preview/interleaved metadata/caller witness and separate-session pre-gate barriers. Inspect actual scripts/paths; D34 independent owned synthetic context. | Final current predicate/revision after genuine controls safely rejects or orders with current writer | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T008-VERIFY-003 - Fresh repeated/stale/forbidden action | P03-S02-T008-AC-003; D30 section 8; NFR-004 | Actual API repeated/current/stale/unsupported/raw-body/header and preserved provenance oracle. Inspect actual scripts/paths; D34 independent owned synthetic context. | Exact changed:false/current material no-op, stale conflict and no delete/restore/reason/key workaround | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T008-VERIFY-004 - After-write failure or lost response | P03-S02-T008-AC-004; NFR-005/008; D31 | Real archive-write failure and separate commit/response-loss cases, independent DB/current-read assertions. Inspect actual scripts/paths; D34 independent owned synthetic context. | Definite fault rolls back whole action; uncertain delivery uses current identity/state without claiming previous no-effect | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T023

**Qualify Implement actual canonical contact-related order and shipment reads**

- [ ] P14-S04-T023 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S02-T009](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t009) |
| Source phase / sprint | P03 / P03-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T023/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; NFR-003/007; AS-017-C03 supporting; AS-009-C05 supporting; V31-13 | D15 section 8.2-8.3; D18-D20 reads; D29 source models; D30 sections 4-5/9-11; D31 section 16.1; D28 section 6 | Required independent branches below | P03-S02-T009-AC-001, P03-S02-T009-AC-002, P03-S02-T009-AC-003, P03-S02-T009-AC-004 | T010 uses actual related reads; P05-P07 extend the same owners with real populated order/receipt/shipment snapshots and normal source/history acceptance. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/purchasing/purchasing.public.ts, canonical order/receipt read repositories/services/routes/mappers as needed | PLANNED early read support | Exact POQuery supplier filter, PO detail/receipt links and existing per-PO ReceiptHistoryQuery | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/src/modules/sales/sales.public.ts, canonical order/shipment read repositories/services/routes/mappers as needed | PLANNED early read support | Exact SOQuery/customer and ShipmentHistoryQuery customer/source relationship reads | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| backend/tests/integration/contactRelatedReads.test.ts; independent source-query/DTO mapper tests | PLANNED | Actual empty/coherent metadata/scope/failure/count/date/link/query oracle; full accepted source history later | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

8. Test real empty/coherent available nonstock metadata/scope/read-error paths and independent exact query/DTO/date/link vectors; no fake accepted receipt/shipment/order-operation/physical history.
10. Run the independent checks below at their required actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S02-T009-VERIFY-001 - Supplier history queried | P03-S02-T009-AC-001; FR-CON-001; D15 section 8.2 | Actual canonical empty/available metadata reads and independent PO/query/link/receipt-parent oracle. Inspect actual scripts/paths; D34 independent owned synthetic context. | Real complete scoped PO rows/counts/source receipt links; no name-based relationship or unsupported receipt filter | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T009-VERIFY-002 - Customer sales/shipment queried | P03-S02-T009-AC-002; FR-CON-002; D15 section 8.3 | Actual scoped source-owner read code and independent relationship/projection vectors; real posted shipments later. Inspect actual scripts/paths; D34 independent owned synthetic context. | Separate exact histories validate authorized customer/source relationship and retain recorded destination labels | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T009-VERIFY-003 - Pagination/date/filter varied | P03-S02-T009-AC-003; D30 section 5; D28 section 6 | Independent 25/100/beyond-page/query-expression/calendar boundary corpus and current available metadata. Inspect actual scripts/paths; D34 independent owned synthetic context. | Full matching counts/stable sorting/independent pages and exact Day versus event-date interpretation | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T009-VERIFY-004 - Query fails or source absent | P03-S02-T009-AC-004; NFR-007; P03-EXIT-014 | Real required-query failure and full relevant before/after; later normal source history explicitly unqualified. Inspect actual scripts/paths; D34 independent owned synthetic context. | Read failure/integrity not empty/unused/archivable; no stub or duplicate model/read-side mutation | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T024

**Qualify Build real contact list/detail and identity-safe address forms**

- [ ] P14-S04-T024 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S02-T010](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t010) |
| Source phase / sprint | P03 / P03-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T024/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; FR-APP-001/002; NFR-006/007/008; AS-017-C03/C07/C08/C09 | D15 sections 4/8/10; D07; D26/D27; D28 sections 5-6/8.2; D30 exact contacts | Required independent branches below | P03-S02-T010-AC-001, P03-S02-T010-AC-002, P03-S02-T010-AC-003, P03-S02-T010-AC-004 | T011 completes archive/outcome UI; later order forms must deliberately select/retain contact facts rather than share a mutable global address/default store. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/suppliers/ and customers/api.ts, queryKeys.ts, queries.ts, forms and components; actual route wrappers under pages/suppliers/ and pages/customers/ | PLANNED | Separate typed API/query/routes/DTO consumers; shared pure address UI where justified | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| Shared address-book form component and both-family thin list/detail/new/edit pages under D04 | PLANNED | RHF stable field keys distinct from addressId/clientKey; explicit pointer removal/default controls | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| frontend/tests/contacts/ContactForm.test.tsx, AddressBookForm.test.tsx; tests/e2e/contacts.spec.ts | PLANNED | Actual backend/address identity/validation/dirty/URL/history/empty/error/scope journeys | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

10. Run the independent checks below at their required actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S02-T010-VERIFY-001 - List/detail/history navigated | P03-S02-T010-AC-001; AS-017-C03/C07; D28 | Real isolated browser/API independent same-name ID/search/order/history-link oracle. Inspect actual scripts/paths; D34 independent owned synthetic context. | Correct family/stable IDs/URL/server counts and actual separated read states/links; archived detail read-only | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T010-VERIFY-002 - Minimal/full form saved | P03-S02-T010-AC-002; FR-CON-001/002; AS-017-C03 | Actual API-backed form/request/DB assertions for empty/one/10/eleventh/invalid optional cases. Inspect actual scripts/paths; D34 independent owned synthetic context. | Exact payload/null/email/phone/postal/country rules and successful real family create/edit or useful whole rejection | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T010-VERIFY-003 - Address identity/default edited | P03-S02-T010-AC-003; D15 section 4; D30 section 6 | Real both-family field-array/save/reload cases with independent persisted address IDs/clientKey mapping. Inspect actual scripts/paths; D34 independent owned synthetic context. | Reorder/edit/new assignments stable, explicit removal pointers and customer-only shipping without fallback | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T010-VERIFY-004 - Dirty/refetch/stale/scope changes | P03-S02-T010-AC-004; AS-017-C07/C08; AS-010-C05 | Actual concurrent edit/refetch/read-failure plus captured-epoch UI assertions; T011/T012 full outcome lanes. Inspect actual scripts/paths; D34 independent owned synthetic context. | Original baseline retained, accepted result survives refresh failure, no old-family/private completion overwrite | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T025

**Qualify Build contact archive dialogs and honest nonunique save recovery**

- [ ] P14-S04-T025 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S02-T011](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t011) |
| Source phase / sprint | P03 / P03-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T025/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; NFR-006/008/014; AS-009-C05; AS-017-C03/C07/C08/C09 | D15 sections 7/9-10; D07/D13; D27 dialogs/outcomes; D28 contacts; D30 section 8 | Required independent branches below | P03-S02-T011-AC-001, P03-S02-T011-AC-002, P03-S02-T011-AC-003, P03-S02-T011-AC-004 | Actual current nonphysical outcomes only; no automatic order/stock action, no contact journal or guessed unique create-result mechanism. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/suppliers/components/ArchiveSupplierDialog.tsx and customers/components/ArchiveCustomerDialog.tsx; actual query/outcome consumers | PLANNED | Controlled family/business confirmation and exact source blockers/current Expected result | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| frontend/tests/contacts/ContactArchiveDialog.test.tsx; tests/e2e/contactArchive.spec.ts, contactOutcomes.spec.ts | PLANNED | Real preview/final/response-loss/refresh/scope/keyboard observations | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

9. Run real blocked/stale/repeat/commit-response-loss/accepted-refresh/dialog/keyboard/scope-retirement paths with independent request-count and DB oracles.
10. Run the independent checks below at their required actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S02-T011-VERIFY-001 - Archive preview/dialog varies | P03-S02-T011-AC-001; AS-009-C05; D30 section 8 | Real both-family API/dialog, read failure and independent bounded example/link observations. Inspect actual scripts/paths; D34 independent owned synthetic context. | Identity/effect/current safe blockers/counts/links and no error-as-eligible or force/reason loophole | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T011-VERIFY-002 - Final/repeat/stale action | P03-S02-T011-AC-002; AS-017-C03/C08; D31 section 14.1 | Actual preview/interleaved edit/witness/final and independent current DB state. Inspect actual scripts/paths; D34 independent owned synthetic context. | Original review/current server recheck and exact authoritative archived/no-op/conflict behavior | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T011-VERIFY-003 - Create/edit/archive delivery uncertain | P03-S02-T011-AC-003; NFR-008; D15 section 10.1 | Real commit/response suppression and authorized current reads/request count; deliberate intent boundaries. Inspect actual scripts/paths; D34 independent owned synthetic context. | Nonunique match not proof, no automatic clone/retry/key/merge and no later response settling prior unknown | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T011-VERIFY-004 - Refresh/close/access retires | P03-S02-T011-AC-004; AS-017-C07/C08/C09; AS-010-C05 | Actual browser navigation/focus/refetch/epoch plus storage/log/network privacy inspection. Inspect actual scripts/paths; D34 independent owned synthetic context. | Accepted remains accepted, outcome stays route-lived/reachable, no retired private callback or storage leak | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T026

**Qualify real contact, address, control, read and accessible UI invariants**

- [ ] P14-S04-T026 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S02-T012](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t012) |
| Source phase / sprint | P03 / P03-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T026/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-CON-001/002; NFR-003..008/011/012/014/018; AS-009-C05/C06 scoped; AS-017-C03/C07..C10; V34-05/V31-11/V31-13 | P03 sections 3.3/8-9; D15 section 12; D34 sections 3-5/7/9/11/13/17; D35; Evidence/README | Required independent branches below | P03-S02-T012-AC-001, P03-S02-T012-AC-002, P03-S02-T012-AC-003, P03-S02-T012-AC-004, P03-S02-T012-AC-005, P03-S02-T012-AC-006 | T013 reconciles only earned current sprint evidence; real normal order/snapshot/fulfillment/archive-admission/populated history/public/native-host/recovery obligations stay assigned/open. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Affected canonical source/contracts/frontend/tests from T002-T011; actual scripts/graph | PLANNED prior task outputs | Relevant real checks/fixes without unrelated whole-suite repetition | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| Existing backend/tests/support/ owned harness/barriers/faults; tests/e2e/contactAccessibility.spec.ts and actual manual AT/style procedures | PLANNED | Safe independent targets, real current-writer overlap and required UI lanes | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| Actual safe task-run Evidence artifacts under existing Evidence rules | No runtime evidence at authoring | Real source/context/procedure/expected/actual/limits and retained FAIL history | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Run meaningful independent current contract/API/real-replica/control/read/browser/accessibility checks and fix introduced defects, preserving exact limits on later normal-source/history/host proof.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Run meaningful independent current contract/API/real-replica/control/read/browser/accessibility checks and fix introduced defects, preserving exact limits on later normal-source/history/host proof. | FR-CON-001/002; NFR-003..008/011/012/014/018; AS-009-C05/C06 scoped; AS-017-C03/C07..C10; V34-05/V31-11/V31-13 |
| Exact consumed contract | P03 sections 3.3/8-9; D15 section 12; D34 sections 3-5/7/9/11/13/17; D35; Evidence/README | D15/D29/D30/D31 retain authority |
| Later boundary | T013 reconciles only earned current sprint evidence; real normal order/snapshot/fulfillment/archive-admission/populated history/public/native-host/recovery obligations stay assigned/open. | Parent phase sections 3.3/6/12 |
| Current authoring | Definition only; no implementation/control/evidence action | Only requested Markdown authorized |

1. Inspect actual manifests/scripts/source/evidence; run affected format/lint/type/build/unit/API/integration/browser checks with nonempty assertions. Reuse valid unchanged P02 evidence, do not claim a planned command passed.
2. Use actual provision/login/current-context/contact/plan services on independent owned real replica/app; Pro fixture requires genuine guarded plan change, never raw plan patch.
3. Qualify both families and plans, allowed concurrent same-value creates, full text/email/phone/country/book/new-ID/assignment/default/omission/null/no-op/stale/foreign/archived corpus and exact installed nonunique constraints.
4. Prove actual after-write full rollback and contact edit/archive/new-select/retain caller-contract contention with separate requests/ClientSessions. Coordinate before genuine serialized fences, both first-writer orders and simultaneous pair, plus D34 additional bounded 10-iteration fresh-fixture overlap per affected critical race.
5. Exercise full archive query/policy/source-state/count/example/read-failure matrix and real available coherent nonstock witnesses; no fake accepted PO/receipt/shipment/reservation/movement/stock history or temporary writer.
6. Exercise actual related reads/empty/error/scope/relationships/count/query/DTO/current-recorded labels and independent date/projection vectors. Full actual saved/frozen/confirmed/posted history through normal P05-P07 services remains open.
7. Test direct method/security/scope/CSRF/origin/inactive/expired/revoked/unknown input/non-keyed key rejection/no-store/error paths; recognized demo mutations deny even with owner cookie while full demo publication remains disabled/unqualified.
8. Run real API-backed supplier/customer list/detail/new/edit/address/default/archive/blocker/dirty/search/error/pending/unknown/accepted-refresh/access-retirement journeys.
9. Cover actual stable Windows Chrome/Edge/Firefox and matching Playwright Chromium/Firefox/WebKit; applicable 320x800/390x844/768x1024/1024x768/1440x900 CSS pixels with every screen at least 390/1440; Chromium/WebKit 390x844 portrait/landscape touch emulation labeled.
10. Run actual keyboard and NVDA+Edge labels/field-array/default/error/summary/live-status/focus/dialog/reachable-close/IME checks, contrast, 200% zoom/text, 320 CSS reflow, text spacing, forced colors and reduced motion. Required unavailable current lane remains NOT RUN.
11. Record exact OS/channel/binary/viewport/DPR/input/AT/timezone/target/constraint/layer/oracle/results/source context and limitations. Emulation/static/DOM checks do not prove native device/AT/deployed host behavior.
12. Capture/quiesce/reconcile uncertain outcomes before cleanup; revalidate target ownership/capability and preserve failures/unsafe unresolved effects. Keep credentials/session/private payloads out of evidence.
13. Run the independent checks below at their required actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S02-T012-AC-001 | Exact contracts/source/API/DB exercised | Required real both-family scalar/book/ref/assignment/duplicate/current-state/security assertions pass or remain explicitly open | V34-05; AS-018-C01 | P03-S02-T012-VERIFY-001 |
| P03-S02-T012-AC-002 | Control/fault/race qualified | Genuine same-session current controls yield legal ordered results/full definite rollback with original review | AS-009-C06 scoped; V31-11; D34 section 9 | P03-S02-T012-VERIFY-002 |
| P03-S02-T012-AC-003 | Canonical reads/fixtures bounded | Actual complete source query/preview/history empty/failure/scope/count/projection proof labeled; later normal accepted history not fabricated | P03-EXIT-012/014/015 contribution | P03-S02-T012-VERIFY-003 |
| P03-S02-T012-AC-004 | Actual UI/outcome lifetimes pass | Real duplicate-sensitive address/default/dirty/stale/archive/uncertain/accepted-refresh/access transitions and scoped links | AS-017-C03/C07/C08 | P03-S02-T012-VERIFY-004 |
| P03-S02-T012-AC-005 | Required browser/accessibility lanes run | Named engines/viewports/keyboard/NVDA/style observations meet current scope; missing required lane prevents completion | AS-017-C09/C10; D34 section 13 | P03-S02-T012-VERIFY-005 |
| P03-S02-T012-AC-006 | Privacy/evidence/side effects checked | No contact-as-user/message/stock/currency effect, public/private leak, fake host/history pass or unsafe cleanup | NFR-014/018; D15/D34/D35/Evidence | P03-S02-T012-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S02-T012-VERIFY-001 - Exact contracts/source/API/DB exercised | P03-S02-T012-AC-001; V34-05; AS-018-C01 | Actual inspected nonempty scripts, independent literal/schema/API/state oracles and owned target. Inspect actual scripts/paths; D34 independent owned synthetic context. | Required real both-family scalar/book/ref/assignment/duplicate/current-state/security assertions pass or remain explicitly open | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T012-VERIFY-002 - Control/fault/race qualified | P03-S02-T012-AC-002; AS-009-C06 scoped; V31-11; D34 section 9 | Actual separate sessions/pre-gate barriers/first-A/first-B/simultaneous/10 fresh variations and after-write fault. Inspect actual scripts/paths; D34 independent owned synthetic context. | Genuine same-session current controls yield legal ordered results/full definite rollback with original review | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T012-VERIFY-003 - Canonical reads/fixtures bounded | P03-S02-T012-AC-003; P03-EXIT-012/014/015 contribution | Independent policy/query vectors plus real available coherent metadata/source witness with exact remaining consumers. Inspect actual scripts/paths; D34 independent owned synthetic context. | Actual complete source query/preview/history empty/failure/scope/count/projection proof labeled; later normal accepted history not fabricated | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T012-VERIFY-004 - Actual UI/outcome lifetimes pass | P03-S02-T012-AC-004; AS-017-C03/C07/C08 | Actual API/browser/DB/request-count with labeled controlled seams. Inspect actual scripts/paths; D34 independent owned synthetic context. | Real duplicate-sensitive address/default/dirty/stale/archive/uncertain/accepted-refresh/access transitions and scoped links | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T012-VERIFY-005 - Required browser/accessibility lanes run | P03-S02-T012-AC-005; AS-017-C09/C10; D34 section 13 | Actual versions/input/AT plus manual/computed observations; native extension claim separately qualified. Inspect actual scripts/paths; D34 independent owned synthetic context. | Named engines/viewports/keyboard/NVDA/style observations meet current scope; missing required lane prevents completion | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T012-VERIFY-006 - Privacy/evidence/side effects checked | P03-S02-T012-AC-006; NFR-014/018; D15/D34/D35/Evidence | Actual graph/public bundle/log/storage/DB/resource/evidence review and retained FAIL/NOT RUN. Inspect actual scripts/paths; D34 independent owned synthetic context. | No contact-as-user/message/stock/currency effect, public/private leak, fake host/history pass or unsafe cleanup | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T027

**Reconcile evidence, traceability and exact order-consumer handoff**

- [ ] P14-S04-T027 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S02-T013](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t013) |
| Source phase / sprint | P03 / P03-S02 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T027/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C07; P03-EXIT-009/012..018 contribution | P03 sections 8-12; master/schedule/protocol; D37 section 14; existing PROGRESS/HANDOFF/DEC/BLK/Evidence | Required independent branches below | P03-S02-T013-AC-001, P03-S02-T013-AC-002, P03-S02-T013-AC-003, P03-S02-T013-AC-004 | Actual next authorized dependency-ready task or precise missing context; P03-S03 remains separate, full P03 and all order/history/public/host/release outcomes remain separately earned. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual checks/context/results and synchronized existing records | Applicable AC/procedure rows | Future implementation only; no sibling record update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| This sprint, parent phase, Documents/37_Requirements_Traceability_Matrix.md and existing implementation PROGRESS/HANDOFF/DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Existing documentation | Actual implementation/evidence bindings and next action only during authorized execution | Canonical owners; reuse actual equivalent and exact consumer boundary below |
| Actual task evidence and receiving source/public interfaces | Runtime evidence absent; receiving atomic IDs UNBOUND until authored | Real revision-or-worktree/target/layer/procedure/result/limits without invented commit/test | Canonical owners; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Reconcile actual contact sprint code, contracts, checks and records and hand exact canonical capability plus remaining normal-source obligations to dependency-ready consumers.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Reconcile actual contact sprint code, contracts, checks and records and hand exact canonical capability plus remaining normal-source obligations to dependency-ready consumers. | NFR-018; AS-018-C07; P03-EXIT-009/012..018 contribution |
| Exact consumed contract | P03 sections 8-12; master/schedule/protocol; D37 section 14; existing PROGRESS/HANDOFF/DEC/BLK/Evidence | D15/D29/D30/D31 retain authority |
| Later boundary | Actual next authorized dependency-ready task or precise missing context; P03-S03 remains separate, full P03 and all order/history/public/host/release outcomes remain separately earned. | Parent phase sections 3.3/6/12 |
| Current authoring | Definition only; no implementation/control/evidence action | Only requested Markdown authorized |

1. Review actual T001-T012 required outcomes and sprint exits; this inspection does not require its own prior DONE or whole P03 phase completion as entry.
2. Resolve real schema/wire/query/API/UI/control/identity/address/snapshot/archive/read discrepancies in owning sources/DEC/BLK during authorized execution, not by hiding acceptance.
3. Bind every required source/requirement/AS/task/local AC/procedure/V/context/safe evidence in D37 section 14, preserving failure history and exact remaining later scope.
4. Derive index/phase/PROGRESS state/counts from canonical task records; authoring 13 tasks does not earn application progress or edit historical sibling snapshots now.
5. Update existing HANDOFF with actual branch/worktree/task, completed/pending assertions, exact blocker/resource/outcome uncertainty and next ready task or precise UNBOUND receiving locator.
6. Hand supplier interfaces to P05-S01 and customer/address interfaces to P06-S01 and P07, retaining actual P04-S02 stock/posting/recovery prerequisites; contact work alone proves no valid complete order or accepted fulfillment.
7. Assign normal saved/retained/reselected/removed/default/frozen destinations and full actual source/receipt/shipment/admission/removal/archive/control races/history to normal producers and P12; P11 owns public redacted projection and P13 actual host/recovery.
8. Complete task/sprint only when all current required implementation/checks/evidence/records agree; no automatic sibling generation, new feature, operational action or blanket phase/release completion.
9. Run the independent checks below at their required actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S02-T013-AC-001 | Current scope/records reviewed | Actual code/contracts/local checks/checkbox/index/phase contribution/PROGRESS agree or exact required gap remains open | AS-018-C07; completion rule | P03-S02-T013-VERIFY-001 |
| P03-S02-T013-AC-002 | Traceability/evidence bound | Exact source/AS/task/AC/procedure/V/safe artifact/context and retained failures associated honestly | D37 section 14; Evidence/README | P03-S02-T013-VERIFY-002 |
| P03-S02-T013-AC-003 | Next consumer ready or precise gap | Actual next dependency-ready task or exact missing file/context/authority, no invented external task ID | Master/schedule/protocol; P03 section 12 | P03-S02-T013-VERIFY-003 |
| P03-S02-T013-AC-004 | Later normal-service obligations retained | Same canonical selection/control/read code reused, full order/shipment/snapshot/archive/populated/public/host proof remains separately open | BR-006/020/024; NFR-018 | P03-S02-T013-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S02-T013-VERIFY-001 - Current scope/records reviewed | P03-S02-T013-AC-001; AS-018-C07; completion rule | Independent actual task/source/exit/control-record comparison. Inspect actual scripts/paths; D34 independent owned synthetic context. | Actual code/contracts/local checks/checkbox/index/phase contribution/PROGRESS agree or exact required gap remains open | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T013-VERIFY-002 - Traceability/evidence bound | P03-S02-T013-AC-002; D37 section 14; Evidence/README | Inspect actual artifacts/revision-or-worktree/target/layer/privacy/bindings. Inspect actual scripts/paths; D34 independent owned synthetic context. | Exact source/AS/task/AC/procedure/V/safe artifact/context and retained failures associated honestly | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T013-VERIFY-003 - Next consumer ready or precise gap | P03-S02-T013-AC-003; Master/schedule/protocol; P03 section 12 | Inspect authored receiving record or exact planned UNBOUND locator and required capability. Inspect actual scripts/paths; D34 independent owned synthetic context. | Actual next dependency-ready task or exact missing file/context/authority, no invented external task ID | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |
| P03-S02-T013-VERIFY-004 - Later normal-service obligations retained | P03-S02-T013-AC-004; BR-006/020/024; NFR-018 | Review receiving capability/assertion matrix, no primitive or completed sprint as full AS/V/phase/release PASS. Inspect actual scripts/paths; D34 independent owned synthetic context. | Same canonical selection/control/read code reused, full order/shipment/snapshot/archive/populated/public/host proof remains separately open | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure only. Caller/policy/query/empty-read proof does not establish later normal accepted source/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T028

**Qualify P03-S02 integration and legacy sprint exits**

- [ ] P14-S04-T028 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source sprint | [P03-S02](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md) |

#### Required procedures

Execute inherited integration/exit procedures after the source qualification tasks. Legacy dependency and future-owner wording is contextual; P14 owns all qualification. Validate source capabilities and action-specific target permissions before running. Preserve each independent row and result.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P03-S02-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P03-S02-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P03-S02-ENTRY-003 | Actual consumed P01/P02 protected API/UI/control/contract/runner/schema/harness capabilities usable | Central P02-S02 prerequisite; [P03-S02-T001](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t001) | NONE RECORDED | NOT RUN | Inspect actual producer code/task/assertions; authored documentation does not establish readiness |
| P03-S02-ENTRY-004 | Independent owned real synthetic resource/target/constraints and safe action/cleanup capability | D34 section 4; D35 section 6; actual P01/P02 harness | NONE RECORDED | NOT RUN | No private/deployed/ordinary development/demo fallback or hidden default configuration |
| P03-S02-ENTRY-005 | Needed current exact contact/source-read interfaces and scoped ready task identified | D15/D29-D31; parent phase sections 3.3/6; [P03-S02-T001](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md#p03-s02-t001) | NONE RECORDED | NOT RUN | No blanket product/location/future-posting prerequisite; missing needed current queries still must be implemented |

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P03-S02-EXIT-001 | Actual separate supplier/customer create/edit/search/list/detail/address/default/archive workflows work on both plans with atomic exact identities, real related reads and no account/stock/currency side effects | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P03-S02-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P03-S02-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P03-S02-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P03-S02-EXIT-005 | Exact complete address replacement/new assignments/default/null/omission/identity and real both-family API/UI assertions pass | INT-001/002; P03-EXIT-009 contribution | NONE RECORDED | NOT RUN | Required current address/default branches may not be omitted or replaced by visual form presence |
| P03-S02-EXIT-006 | Canonical select/retain/snapshot/current-control and complete family-specific archive predicate/preview/final/no-op/stale/rollback proof passes | INT-003/004; P03-EXIT-012/013/015 contribution | NONE RECORDED | NOT RUN | Keep full normal source/saved/frozen/admission/history race obligations explicitly later |
| P03-S02-EXIT-007 | Actual necessary related-source queries/counts/relationships/empty/error/links and current API/UI/security/nonunique outcomes pass | INT-005/006; P03-EXIT-014/016 contribution | NONE RECORDED | NOT RUN | No static empty success, lost-create match as proof or current required consumer gap |
| P03-S02-EXIT-008 | Required current real constraint/API/replica/control/fault/browser/keyboard/AT/style assertions pass with exact safe context | INT-001..007; P03-EXIT-017 contribution; D34 | NONE RECORDED | NOT RUN | Required FAIL/NOT RUN prevents sprint completion; no future-phase waiver of current UI lane |
| P03-S02-EXIT-009 | Actual requirement/task/AC/check/evidence/record and next consumer agree without completing unrelated scope | T013/INT-008; P03-EXIT-018 contribution | NONE RECORDED | NOT RUN | Retain P03-S03/normal orders/history/public/host obligations and actual missing receiving association |

Create per-task P14 evidence for new assertions. DONE requires all required result-bearing checks PASS and their evidence, including review of every linked source task.


### P14-S04-T029

**Qualify Verify actual location, plan-service and safe test prerequisites**

- [ ] P14-S04-T029 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S03-T001](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t001) |
| Source phase / sprint | P03 / P03-S03 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T029/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-001/002; BR-026; NFR-003/018; AS-018-C01/C07; SG-03 | P03 sections 3.3/4-7; master/schedule/protocol; D04/D12/D13/D16/D24/D29-D31/D34/D35 | Independent required branches below | P03-S03-T001-AC-001, P03-S03-T001-AC-002, P03-S03-T001-AC-003, P03-S03-T001-AC-004 | T002 onward consume actual verified P01/P02 capability; S01/S02 remain separate masters, and full normal stock/source/host proof stays later. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual P01/P02 manifests, schema/runner/harness, auth/workspaces public entries, planPolicy.ts and shared UI/transport | Inspect actual equivalents | Required safe producer capabilities and evidence | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| This task and existing control records | Existing docs; no runtime evidence | Future execution readiness only; no sibling changes now | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

9. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T001-VERIFY-001 - Actual producer inspected | P03-S03-T001-AC-001; AS-018-C01; P03-ENTRY-003 | Actual source/installed constraints/producer assertions, not authored checkbox. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Consumed security/control/runner/schema/plan/UI capability verified or exact missing scope left open | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T001-VERIFY-002 - Guarded Pro fixture prepared | P03-S03-T001-AC-002; SG-03; D24/D31 | Inspect actual P02 service/public interface and safe fresh synthetic setup. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Real plan change/canonical usage used; no raw plan patch or cached entitlement | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T001-VERIFY-003 - Independent target established | P03-S03-T001-AC-003; D34 section 4; D35 section 6 | Independent expected versus actual target/constraints/ownership. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Exact isolated resource/app/DB/worker capability verified before action/cleanup | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T001-VERIFY-004 - Readiness boundary recorded | P03-S03-T001-AC-004; AS-018-C07; P03-GATE-009/011 | Review actual dependency/interface/evidence/handoff map. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | No reversed future-posting dependency or fake read result; precise actual next step and missing context | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T030

**Qualify Implement exact location contracts, canonical models and retained uniqueness**

- [ ] P14-S04-T030 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S03-T002](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t002) |
| Source phase / sprint | P03 / P03-S03 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T030/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-001; BR-024/025; NFR-004/011; AS-017-C04; V34-06 | D16 sections 3/10-13; D29 sections 2-4/6.3/15-17; D30 sections 2-6/8/14-15; D04 | Independent required branches below | P03-S03-T002-AC-001, P03-S03-T002-AC-002, P03-S03-T002-AC-003, P03-S03-T002-AC-004 | All later task consumers use these exact canonical models/contracts; source selection/stock read fields are not independent balance or plan stores. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/warehouses/index.ts and owned schemas/types/tests | PLANNED compiled public contracts | Warehouse/Bin/Create/Patch/Query/Select/Retain/Expected/ArchivePreview exact shapes | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/src/modules/warehouses/warehouses.validation.ts, warehouses.mapper.ts, models/warehouse.model.ts, models/bin.model.ts, repositories/warehouse.repository.ts, repositories/bin.repository.ts | PLANNED on real P01 schema | One canonical warehouse owner, exact types/null/search/revision and parent scope | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/unit/locationContracts.test.ts; actual schema/index mapping integration checks | PLANNED | Independent normalization/constraint/BSON/DTO oracle | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

8. Run independent scalar/unknown/null/immutability/import/type/index/BSON mapping assertions; real API consumers follow.
9. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T002-VERIFY-001 - Exact boundary parsed | P03-S03-T002-AC-001; AS-017-C04; D30 section 8 | Independent literal min/max/adjacent/Unicode/blank/null/privileged input vectors. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Canonical code/text/null/allowed field and opaque revision shapes match authoritative contracts | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T002-VERIFY-002 - Installed identity inspected | P03-S03-T002-AC-002; BR-025; D29 section 15 | Isolated metadata/type inspection plus actual positive/negative constraint cases; no auto-DDL. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Actual workspace warehouse and workspace/parent bin unique indexes retain archived codes; duplicate names valid | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T002-VERIFY-003 - Ownership/DTO consumed | P03-S03-T002-AC-003; D04/D29/D30; AS-018-C01 | Actual graph/type/build/serialization review. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | One warehouse module owns both models; safe browser public exports/DTOs expose no internal fields | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T002-VERIFY-004 - No competing architecture introduced | P03-S03-T002-AC-004; D16 decisions 01-09; D31 section 6 | Actual schema/write surface/public interface inspection. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | No activation/reparent/code edit/default bin/stock array/usage counter or source snapshot rewrite | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T031

**Qualify Implement scoped warehouse/bin reads and canonical usage summaries**

- [ ] P14-S04-T031 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S03-T003](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t003) |
| Source phase / sprint | P03 / P03-S03 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T031/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-001/002; BR-024/026; NFR-003/007; AS-017-C04; AS-010-C01; V31-13 | D16 sections 4/6/10-12; D24 section 4; D30 sections 3-5/8; D31 section 16.1 | Independent required branches below | P03-S03-T003-AC-001, P03-S03-T003-AC-002, P03-S03-T003-AC-003, P03-S03-T003-AC-004 | T004-T013 consume exact scope/query/DTOs; actual stock/movement composition is T011, never a widened unbounded warehouse DTO. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/warehouses/warehouses.routes.ts, warehouses.controller.ts, warehouses.public.ts, canonical read repositories/services/listWarehouses.ts, getWarehouse.ts, listBins.ts, getBin.ts | PLANNED | Exact warehouse and nested-bin HTTP/public queries | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| Actual workspaces/plan public usage read collaborator and canonical warehouse count | PLANNED/reuse P02 | List summary and current plan from one bounded primary observation; no page-derived usage | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/integration/locationReads.test.ts; backend/tests/unit/locationQueries.test.ts | PLANNED | Independent parent/filter/search/page/count/usage/method/no-effect assertions | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

8. Test safe foreign/wrong-parent/same-code/different-parent IDs and 26-bin pagination; warehouse history pagination uses legitimately created/archived records, never over-cap active fixtures.
9. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T003-VERIFY-001 - Authorized hierarchy read | P03-S03-T003-AC-001; AS-010-C01; BR-024 | Real authenticated API with independent ID/parent/scope oracle. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Only scoped fixed-parent rows/detail/counts; same bin code across parents distinguishable, foreign/wrong parent safe | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T003-VERIFY-002 - Search/page/state varied | P03-S03-T003-AC-002; D16 section 10; D30 section 5 | Independent 26-bin and legitimate archived-warehouse vectors; no 26-active over-cap setup. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Exact literal matching/ties/applied query/beyond-range empty and full matching counts | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T003-VERIFY-003 - Usage list filtered | P03-S03-T003-AC-003; BR-026; D24 section 4 | Actual primary read on current plan plus independent canonical count. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | All active/binless canonical workspace usage and accepted cap unaffected by list filter/page; failure not zero | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T003-VERIFY-004 - Read versus admission classified | P03-S03-T003-AC-004; AS-017-C04; V31-13 | Real empty/archived/foreign/failed query/HEAD/OPTIONS and complete relevant before/after. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Archived history readable, active selector distinct, exact method/security/error/no-effect behavior | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T032

**Qualify Implement atomic warehouse creation and server-enforced active capacity**

- [ ] P14-S04-T032 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S03-T004](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t004) |
| Source phase / sprint | P03 / P03-S03 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T032/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-001; BR-022/025/026; AS-011-C02/C03/C04/C05; AS-017-C04; V31-12/V34-06 | D16 sections 3-5/9; D24 sections 4-7; D29 section 6.3; D30 sections 7-8; D31 sections 6/14.3/15 | Independent required branches below | P03-S03-T004-AC-001, P03-S03-T004-AC-002, P03-S03-T004-AC-003, P03-S03-T004-AC-004, P03-S03-T004-AC-005 | T005 may create bins without consuming a warehouse slot; T010/T014 use the same real plan/usage boundary and existing plan service. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/warehouses/services/createWarehouse.ts and canonical route/controller/repository/mapper | PLANNED | Actual capacity/unique insert in same bounded transaction | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| Existing workspaces plan control/public context and backend/src/policies/planPolicy.ts | Reuse actual P02 owners | Genuine workspace planControlRevision before canonical count; no competing billing coordinator | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/integration/warehouseCreate.test.ts, warehouseCapacityConcurrency.test.ts | PLANNED | Actual plan service and independent capacity/constraint/rollback oracle | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

7. Test actual same-code uniqueness with nonbinding capacity so a plan denial cannot mask missing unique protection; retained archived code cannot be reused and foreign same code remains independent.
8. Exercise genuine after-insert failure/control exhaustion, and create versus effective downgrade both legal orders with original plan review. Usage change does not masquerade as owner plan/settings revision/time edit.
10. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T004-VERIFY-001 - Valid in-capacity create | P03-S03-T004-AC-001; FR-WHS-001; AS-017-C04 | Actual real API/DB independent full relevant state. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | One correct active warehouse/201/Location, no default bin/stock/currency or plan-provenance side effect | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T004-VERIFY-002 - Cap reached/extra fields | P03-S03-T004-AC-002; AS-011-C02/C03; D30 section 8 | Actual Starter 1/Pro 3 and malformed/raw requests; failed reads not free slots. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | 403 PLAN_LIMIT or exact validation/security rejection with no partial row/control/usage effect | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T004-VERIFY-003 - Final-slot contenders | P03-S03-T004-AC-003; AS-011-C04; V31-12 | Separate real sessions/pre-gate barriers and independent count/material/control oracle. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Starter 0/Pro 2 distinct-code requests admit at most one and reconcile canonical usage | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T004-VERIFY-004 - Unique/archived/foreign/fault | P03-S03-T004-AC-004; BR-025; NFR-005 | Nonbinding-capacity duplicate race, retained-code and after-real-insert fault. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Actual scope-specific uniqueness or whole definite rollback; no code reuse or foreign disclosure | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T004-VERIFY-005 - Plan race/uncertainty | P03-S03-T004-AC-005; AS-011-C05; NFR-008 | Real P02 change-plan versus create and separate commit-response-loss/current lookup. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | One legal current plan/usage ordering; no stale plan bypass or automatic duplicate after response loss | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T033

**Qualify Implement nested bin creation with genuine active-parent admission**

- [ ] P14-S04-T033 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S03-T005](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t005) |
| Source phase / sprint | P03 / P03-S03 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T033/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-001; BR-024/025; AS-009-C06; AS-017-C04; V31-11/V34-06 | D16 sections 3/5.2/9; D29 section 6.3; D30 section 8; D31 sections 6/14.1 | Independent required branches below | P03-S03-T005-AC-001, P03-S03-T005-AC-002, P03-S03-T005-AC-003, P03-S03-T005-AC-004 | All later bin management/reference actions use this immutable parent and genuine parent eligibility; no standalone top-level bin module. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/warehouses/services/createBin.ts, canonical nested routes/controller and bin/warehouse repositories | PLANNED | Real parent gate and immutable workspace/warehouse relationship | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/integration/binCreate.test.ts, locationParentConcurrency.test.ts | PLANNED | Actual constrained hierarchy/duplicate/parent archive/rollback oracles | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

6. Test parent missing/foreign/wrong-context/archived, scalar/privileged fields and after-insert failure without partial bin/control write.
7. Qualify actual bin-create versus parent warehouse archive using shared controls: child accepted first blocks parent, parent accepted first denies child; no active orphan.
9. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T005-VERIFY-001 - Valid same-parent bin | P03-S03-T005-AC-001; AS-017-C04; D16 section 5.2 | Actual API/DB with independent parent/code/usage state. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | One correct active nested identity/Location at warehouse cap, no usage/default-stock/currency side effect | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T005-VERIFY-002 - Duplicate/retained/different parent | P03-S03-T005-AC-002; BR-025; V34-06 | Real duplicate requests and guarded Pro setup for two-parent positive case. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Installed same-parent uniqueness, archived code retained and same code in distinct legitimate warehouses valid | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T005-VERIFY-003 - Parent archive competes | P03-S03-T005-AC-003; AS-009-C06; V31-11 | Separate actual create/archive requests with barriers before shared fence. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Only one valid accepted ordering, no active child beneath archived parent or partial controls | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T005-VERIFY-004 - Invalid/foreign/fault/unknown | P03-S03-T005-AC-004; BR-024; NFR-005/008 | Real raw requests/after-write fault and separate response-loss/current-parent lookup. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Safe rejection/full definite rollback; uncertain accepted bin never automatically cloned | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T034

**Qualify Implement atomic warehouse/bin metadata edits and snapshot preservation**

- [ ] P14-S04-T034 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S03-T006](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t006) |
| Source phase / sprint | P03 / P03-S03 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T034/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-001; BR-006/024; NFR-004/005; AS-017-C04; AS-009-C06 supporting | D16 sections 3/5.3/9; D29 section 4/6.3; D30 sections 6/8; D31 sections 6/14.1 | Independent required branches below | P03-S03-T006-AC-001, P03-S03-T006-AC-002, P03-S03-T006-AC-003, P03-S03-T006-AC-004 | T007 selectors preserve reviewed recorded facts; T009/T010 share the same eligibility/revision rules and no-op distinction. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/warehouses/services/updateWarehouse.ts, updateBin.ts and owned routes/repositories/mappers | PLANNED | Current user/workspace/warehouse/bin control ordering and exact permitted PATCH | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/integration/locationEdit.test.ts; backend/tests/unit/locationSnapshots.test.ts | PLANNED | Independent material/no-op/stale/parent/fault/write-set oracle | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

6. Test nullable clear/omitted/required warehouse-name cases, archived/foreign/wrong-parent and current edit/edit or edit/archive conflicts.
9. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T006-VERIFY-001 - Permitted material/no-op save | P03-S03-T006-AC-001; AS-017-C04; D30 section 6 | Real both-target API/DB independent candidate/revision/provenance oracle. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Whole correct metadata save/public revision or fresh unchanged material result, no usage/plan intent churn | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T006-VERIFY-002 - Immutable/null/archived/parent cases | P03-S03-T006-AC-002; BR-024; NFR-004 | One-factor raw input/current hierarchy and exact typed error cases. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Invalid/forbidden/foreign/wrong-parent/archived edits safely reject whole payload; active bin parent rechecked | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T006-VERIFY-003 - Concurrent/faulted edit | P03-S03-T006-AC-003; AS-009-C06 supporting; NFR-005 | Actual separate sessions/edit/archive overlap plus after-material-write failure. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Original review and genuine controls allow legal ordering or complete definite rollback | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T006-VERIFY-004 - Historical/freshness facts inspected | P03-S03-T006-AC-004; BR-006; D16 section 9; D29/D31 | Independent write-set/snapshot vectors/current metadata; full normal posted source/count proof later. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | No source snapshot/stock/zero-identity/count freshness rewrite or automatic replay | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T035

**Qualify Implement canonical location select/retain and dependency controls**

- [ ] P14-S04-T035 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S03-T007](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t007) |
| Source phase / sprint | P03 / P03-S03 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T035/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-006/024; NFR-005; AS-009-C06 supporting; P03-EXIT-015; V31-11 | D16 sections 6/9/13; D29 section 3.2; D30 section 6; D31 sections 6/14.1 | Independent required branches below | P03-S03-T007-AC-001, P03-S03-T007-AC-002, P03-S03-T007-AC-003, P03-S03-T007-AC-004 | P04-P09 coordinators must consume these exact controls with full required business source/effect/recovery transactions; primitive proof is not full normal-source acceptance. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/warehouses/warehouses.public.ts, services/resolveWarehouseSelection.ts, resolveBinSelection.ts and canonical repositories | PLANNED | Nonoptional trusted workspace/actor/session/deadline and genuine ordered parent/bin guards | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/unit/locationSelection.test.ts; backend/tests/integration/locationEligibility.test.ts | PLANNED | Independent select/retain/parent/version/snapshot and real controlled caller proof | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

7. Test current/missing/foreign/archived/wrong-parent/stale/select-versus-retain and old recorded/new current label vectors.
8. Qualify actual same-session edit/archive/guard overlap through explicitly labeled coherent trusted nonstock caller-contract witness or abort-only observation; no temporary production posting/source writer.
10. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T007-VERIFY-001 - Current new location selected | P03-S03-T007-AC-001; BR-024; D30 section 6 | Independent literal ID/revision/parent/snapshot corpus plus actual controlled collaborator. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Correct scoped active reviewed warehouse/bin parent accepted, stale/foreign/wrong-parent denied | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T007-VERIFY-002 - Saved dependency retained | P03-S03-T007-AC-002; BR-006; D31 section 14.1 | Independent old/new name/select/retain/removal vectors and actual metadata edits. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Only same-source saved labels/relationships retained under current owning rules; no live rename/parent substitution | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T007-VERIFY-003 - Caller/control overlap | P03-S03-T007-AC-003; AS-009-C06 supporting; V31-11 | Actual separate caller-contract attempts/pre-gate barriers/after-write faults, declared witness layer. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Genuine sorted same-session controls preserve original review and legal ordering/full rollback | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T007-VERIFY-004 - No source/stock shortcut | P03-S03-T007-AC-004; P03-GATE-010/011; D04 | Actual import/type/write-set review and receiving consumer assertion map. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | No raw snapshot/stock/default location writer or new archived admission; later normal source checks owned explicitly | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T036

**Qualify Implement distinct complete bin/warehouse predicates and read-only previews**

- [ ] P14-S04-T036 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S03-T008](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t008) |
| Source phase / sprint | P03 / P03-S03 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T036/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-002; BR-020/024; AS-009-C03/C06 scoped; V31-11/V34-06 | D16 sections 7-10; D17-D22 source/read rules; D29 source/balance/reservation models; D30 section 8; D31 sections 14.1/16.1 | Independent required branches below | P03-S03-T008-AC-001, P03-S03-T008-AC-002, P03-S03-T008-AC-003, P03-S03-T008-AC-004, P03-S03-T008-AC-005 | T009/T010 must repeat these current distinct predicates after genuine controls; full actual stock/source/transit history qualification stays with normal producers. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/warehouses/services/checkBinArchiveEligibility.ts, checkWarehouseArchiveEligibility.ts, getBinArchivePreview.ts, getWarehouseArchivePreview.ts | PLANNED | Full distinct predicates and exact ArchivePreview | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| Canonical inventory/purchasing/sales/transfers/counts public dependency/read queries | PLANNED early read support if absent | Actual scoped quantity/commitment/nonterminal/child counts in owning modules | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/unit/locationArchivePolicy.test.ts; backend/tests/integration/locationArchivePreview.test.ts | PLANNED | Independent all-category/state/direct-versus-parent/scope/failure/count/no-effect oracle | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

10. Test independent complete state/predicate/query-expression corpus and actual available coherent nonstock witnesses/empty/foreign/read-failure cases; real nonzero/reserved/transit/posted-history proof through normal P04-P09/P12 later.
11. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T008-VERIFY-001 - Direct bin evaluated | P03-S03-T008-AC-001; AS-009-C03; D16 section 7 | Independent per-factor canonical query/policy vectors and actual available coherent metadata; normal physical proof later. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Every actual bin H/R/commitment/direct-reference/count blocks, warehouse-only unassigned work does not blanket-block unused bins | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T008-VERIFY-002 - Whole warehouse evaluated | P03-S03-T008-AC-002; AS-009-C03; D16 section 8 | Independent each source/state/child/hidden-page/product/archived-child matrix, actual canonical query code. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Active children and all broader stock/nonterminal/incoming/both-leg transfer/count predicates checked across full scope | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T008-VERIFY-003 - Zero/terminal/inconsistent state differs | P03-S03-T008-AC-003; BR-020/024; NFR-007 | Actual read-failure/empty/coherent witness checks plus labeled independent quantity/integrity vectors. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Zero A not clearance; terminal/zero history alone allowed; required read/relationship/reservation failure never eligible | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T008-VERIFY-004 - Preview/count bounds observed | P03-S03-T008-AC-004; D30 ArchivePreview; D31 section 16.1 | Actual GET/HEAD/OPTIONS/foreign/missing and relevant no-effect state; over-page counts/foreign-canary corpus. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Exact read-only DTO retains every true category/count, global example bound/truncation and safe links | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T008-VERIFY-005 - Canonical dependency boundary reviewed | P03-S03-T008-AC-005; P03-GATE-008/009/010; D04 | Actual import/session/query/read-write review and receiving assertion map. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Actual scoped source queries, no stub/duplicate model/preview lease, later normal producers share controls | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T037

**Qualify Implement atomic bin archive and retained parent-scoped history**

- [ ] P14-S04-T037 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S03-T009](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t009) |
| Source phase / sprint | P03 / P03-S03 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T037/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-002; BR-020/022/024/025; AS-009-C03/C06 scoped; V31-11 | D16 sections 7/9/11; D29 archive/zero identity; D30 sections 6/8; D31 sections 4/6/14.1/15 | Independent required branches below | P03-S03-T009-AC-001, P03-S03-T009-AC-002, P03-S03-T009-AC-003, P03-S03-T009-AC-004 | T010 may archive parent only after all children legitimately archived plus every broader blocker cleared; T013 displays real retained bin outcomes. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/warehouses/services/archiveBin.ts, nested routes/controller and canonical parent/bin repositories/public guard | PLANNED | Exact Expected non-keyed current-authority/fence/predicate/status action | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/integration/binArchive.test.ts, locationArchiveConcurrency.test.ts | PLANNED | Real current writer/preview-stale/fault/repeat/retention assertions | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

7. Qualify actual edit/archive/canonical caller-guard overlap and preview-then-state-change using separate attempts; normal stock/reservation/count/transfer admission races extend same code later.
8. Test archived code retention/active selector exclusion, readable parent-scoped history, no-op/stale/key/method rejection, after-write abort and separate response-loss/current state inspection.
9. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T009-VERIFY-001 - Clear bin archived | P03-S03-T009-AC-001; AS-009-C03; D16 section 7 | Real constrained API/replica full relevant state; actual durable posted history later. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Atomic correct-parent archived identity/provenance and unchanged warehouse usage/stock/history facts | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T009-VERIFY-002 - Preview/direct reference changes | P03-S03-T009-AC-002; AS-009-C06 scoped; V31-11 | Real preview/interleaved metadata/coherent caller witness and pre-gate barriers. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Final same-session full predicate/current revision rejects or orders with genuine current writer | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T009-VERIFY-003 - Repeated/stale/foreign/forbidden | P03-S03-T009-AC-003; D30 section 8; BR-024/025 | Actual nested API/current/stale/repeat/foreign/wrong-parent/header/method and retained-code cases. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Exact current changed:false or stale/scope/security denial; code reserved, no reason/restore/delete/parent bypass | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T009-VERIFY-004 - Fault/unknown outcome | P03-S03-T009-AC-004; NFR-005/008; D31 | Real after-bin-write fault and separate commit-response-loss/current read. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Definite after-write abort complete; uncertain delivery remains inspected current identity, no clone or prior-no-effect inference | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T038

**Qualify Implement atomic warehouse archive with plan/usage coordination**

- [ ] P14-S04-T038 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S03-T010](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t010) |
| Source phase / sprint | P03 / P03-S03 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T038/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-002; BR-020/022/024/026/027; AS-009-C03/C06; AS-011-C05; AS-012 scoped; V31-11/V31-12 | D16 sections 4/8-9/11; D24 sections 4-8; D29 section 6.3; D30 section 8; D31 sections 6/14.1/14.3/15 | Independent required branches below | P03-S03-T010-AC-001, P03-S03-T010-AC-002, P03-S03-T010-AC-003, P03-S03-T010-AC-004, P03-S03-T010-AC-005 | Real location capacity/plan service integration earned here feeds P04/P08; full transfer/CSV/billing/public/host acceptance remains explicitly later. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/warehouses/services/archiveWarehouse.ts, canonical routes/controller/repositories and current workspace plan public collaborator | PLANNED | Genuine workspace planControlRevision plus warehouse/applicable master controls and complete current predicates | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/integration/warehouseArchive.test.ts, warehousePlanConcurrency.test.ts, locationParentConcurrency.test.ts | PLANNED | Actual child/create/plan/archive/current revision/fault/usage/retention oracle | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

8. Exercise actual warehouse archive versus child creation/current edit and P02 effective plan change both legal orders, including archive from one to zero versus downgrade and clear two-to-one versus downgrade.
10. Prove after-real-archive-write rollback and actual response-loss/current status/usage/blocker inspection without treating later plan/auth/stale denial as earlier failure.
11. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T010-VERIFY-001 - Whole clear warehouse archived | P03-S03-T010-AC-001; AS-009-C03; D16 section 8 | Real archive/API/DB child/usage/provenance oracle and independent full predicate vectors. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Atomic retained identity and canonical slot release only after all children/broader blockers clear | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T010-VERIFY-002 - Child/current source wins | P03-S03-T010-AC-002; AS-009-C06; V31-11 | Actual child-create/edit/archive/guard ordering and canonical query proof. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Parent final recheck sees blocker or child/new admission denied after parent win, no active orphan/cascade | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T010-VERIFY-003 - Plan/usage ordering varies | P03-S03-T010-AC-003; AS-011-C05; AS-012 scoped; V31-12 | Actual P02 plan command versus archive/create, independent count/plan revision/provenance oracle. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Genuine shared plan controls yield legal canonical usage/plan, exact-one downgrade and zero setup distinction | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T010-VERIFY-004 - Fresh repeat/stale/fault | P03-S03-T010-AC-004; D30 section 8; NFR-005 | Actual repeat/stale/after-write fault and raw relevant before/after state. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Exact changed:false/current material no-op or typed conflict; failure leaves archive/usage/control whole and history intact | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T010-VERIFY-005 - Retained/downgraded/unknown read | P03-S03-T010-AC-005; BR-027; NFR-008 | Actual metadata archive/downgrade/read and response suppression; full transfer/accepted-result branch later. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Archived hierarchy remains readable after legal plan change; uncertain archive uses current reads, no automatic cleanup/replay | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T039

**Qualify Implement canonical warehouse/bin stock and movement read composition**

- [ ] P14-S04-T039 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S03-T011](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t011) |
| Source phase / sprint | P03 / P03-S03 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T039/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-002; BR-001/002; NFR-003/007; AS-017-C04/C06 supporting; V31-13 | D16 sections 6/10; D14 section 7; D17/D23; D29 balances/movements; D30 sections 5/12; D31 section 16.1 | Independent required branches below | P03-S03-T011-AC-001, P03-S03-T011-AC-002, P03-S03-T011-AC-003, P03-S03-T011-AC-004 | T012 uses real location detail reads; P04-P10/P12 own actual populated balance/commitment/transit/movement/report integration, not duplicated read implementations. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/inventory/inventory.public.ts, inventory.routes.ts/controller/mapper and actual canonical read repositories/services/listInventory.ts, listMovements.ts, getMovement.ts | PLANNED/reuse actual S01 read support if present | Exact exposed D30 inventory/movement contracts without duplicate model | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| Warehouse/bin detail composition and narrow product/location/source public read dependencies | PLANNED | Trusted stable IDs/parent/context filters, no unbounded stock arrays on location DTO | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| backend/tests/integration/locationStockContext.test.ts; independent inventory-query/projection/policy tests | PLANNED | Actual empty/known-zero/metadata/scope/error oracle; populated normal stock/history later | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

8. Test actual no-warehouse/binless/no-product/coherent known-zero/scope/filter/read-failure/no-effect paths and independent row/group/count/date/threshold/archived-query vectors without fake accepted history.
11. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T011-VERIFY-001 - Actual location read succeeds | P03-S03-T011-AC-001; FR-WHS-002; D30 section 12 | Actual isolated canonical queries/DB/API with independent metadata/ID/read-effect oracle. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Correct finite scoped rows/known-zero/setup and real/null identity, no materialization or fake balance | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T011-VERIFY-002 - Filter/count/unit/threshold applied | P03-S03-T011-AC-002; AS-017-C06 supporting; D14/D30 | Independent exact query-expression/projection/boundary vectors and actual available metadata. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Full matching visible-group totals and counts, per-product units, warehouse threshold and separate incoming/transit before bin narrowing | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T011-VERIFY-003 - Archived/foreign/failed query | P03-S03-T011-AC-003; NFR-003/007; D30/D31 | Real required-query failure/current scope checks plus labeled integrity vectors. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Scope/parent/integrity/unavailable not empty/zero/clearance; archived nonzero not hidden | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T011-VERIFY-004 - Movement/source context used | P03-S03-T011-AC-004; D16 section 6; D17/D30 | Actual empty/history-query code and independent mapper/date/source vectors; full posted proof later. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Actual bounded canonical reads and recorded-versus-current labels/links without extra endpoint or synthesized stock effect | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T040

**Qualify Build real warehouse/bin routes, forms, usage and stock context**

- [ ] P14-S04-T040 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S03-T012](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t012) |
| Source phase / sprint | P03 / P03-S03 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T040/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-001/002; FR-APP-001/002; NFR-006/007/008; AS-017-C04/C07/C08/C09 | D16 section 12; D07; D26/D27; D28 sections 5-6/8.3; D30 locations/inventory | Independent required branches below | P03-S03-T012-AC-001, P03-S03-T012-AC-002, P03-S03-T012-AC-003, P03-S03-T012-AC-004 | T013 supplies deliberate archive/blocker and uncertain outcome consumers; full inventory/movement/report pages remain their owning phases. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/warehouses/api.ts, queryKeys.ts, queries.ts, forms/WarehouseForm.tsx, BinForm.tsx, components/WarehousesTable.tsx, BinsTable.tsx, WarehouseDetail.tsx, BinDetail.tsx | PLANNED | Typed exact API/query/form/read consumers in one location feature | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| frontend/src/pages/warehouses/WarehousesPage.tsx, WarehouseCreatePage.tsx, WarehouseDetailPage.tsx, WarehouseEditPage.tsx, BinCreatePage.tsx, BinDetailPage.tsx, BinEditPage.tsx; actual router | PLANNED | Thin D28 route wrappers, no standalone bins administration | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| frontend/tests/warehouses/LocationForms.test.tsx; tests/e2e/locations.spec.ts | PLANNED | Actual backend/identity/URL/usage/dirty/parent/setup/error/stock-read assertions | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

10. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T012-VERIFY-001 - All routes/context navigated | P03-S03-T012-AC-001; AS-017-C04/C07; D28 | Real isolated browser/API IDs/parent/filter/sort/back-forward and direct/reload GET-no-effect oracle. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Actual seven protected screens, fixed parent/unambiguous bin labels and correct scoped URL/history/read links | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T012-VERIFY-002 - Create/edit payload accepted/rejected | P03-S03-T012-AC-002; FR-WHS-001; AS-017-C04 | Actual both-target forms/API/DB and scalar/foreign/archived/stale cases. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Exact canonical/nullable/immutable/revision behavior, no stock/activation/default-bin input or invalid partial save | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T012-VERIFY-003 - Usage/setup/read states vary | P03-S03-T012-AC-003; AS-011 scoped; NFR-007 | Actual guarded plan/create/archive and canonical stock/usage query failure with independent results. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Real plan cap/active usage and binless/zero/no matches/H/R/A/error distinguished; bins not warehouse slots | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T012-VERIFY-004 - Dirty/accepted/scope lifecycle | P03-S03-T012-AC-004; AS-017-C07/C08; AS-010-C05 | Actual refetch/edit/delay/response/family-parent/access epoch request and state assertions. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Original review preserved; accepted-refresh warning distinct and old parent/private callbacks cannot overwrite new context | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T041

**Qualify Build distinct archive dialogs and honest location outcome recovery**

- [ ] P14-S04-T041 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S03-T013](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t013) |
| Source phase / sprint | P03 / P03-S03 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T041/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-002; NFR-006/008/014; AS-009-C03; AS-017-C04/C07/C08/C09 | D16 sections 7-8/11-12; D07/D13; D27 dialogs/outcomes; D28 locations; D30 section 8 | Independent required branches below | P03-S03-T013-AC-001, P03-S03-T013-AC-002, P03-S03-T013-AC-003, P03-S03-T013-AC-004 | Current nonphysical location outcome only; no automatic transfer/count/balance repair, stock ledger/journal or replacement-code intent. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/warehouses/components/ArchiveBinDialog.tsx, ArchiveWarehouseDialog.tsx and actual shared outcome hooks/list/detail consumers | PLANNED | Correct target/parent/revision, all safe blocker groups/counts and actual result | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| frontend/tests/warehouses/LocationArchiveDialog.test.tsx; tests/e2e/locationArchive.spec.ts, locationOutcomes.spec.ts | PLANNED | Real backend preview/final/response-loss/accepted-refresh/access/focus checks | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

#### Deferred source steps

9. Run actual preview-then-state-change/current recheck, child blocked/clear/repeat/stale/read-error/commit-response-loss/refresh-failed/dialog/keyboard/scope cases.
10. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T013-VERIFY-001 - Distinct target preview/dialog | P03-S03-T013-AC-001; AS-009-C03; D30 section 8 | Actual bin/warehouse API/browser with independent group/count/link/no-effect oracle. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Correct parent/code/effect/full safe blockers and no error/page/zero A-as-eligible or force/cleanup/reason loophole | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T013-VERIFY-002 - Final/repeat/current state | P03-S03-T013-AC-002; AS-017-C04/C08; D31 section 14.1 | Actual preview/interleaved writer/final and persisted target/usage observations. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Original review rechecked server-side; archived/no-op/conflict and actual warehouse-versus-bin usage effect correct | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T013-VERIFY-003 - Uncertain non-keyed command | P03-S03-T013-AC-003; NFR-008; D16 section 11 | Actual commit/response suppression and independent request count/current DB/API results. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Current scoped identity/state inspected; no clone/key/retry/cleanup or later-error previous-no-effect claim | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T013-VERIFY-004 - Accepted/close/retirement | P03-S03-T013-AC-004; AS-017-C07/C08/C09; AS-010-C05 | Actual browser navigation/refetch/epoch/keyboard plus storage/log/privacy review. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Accepted-refresh warning separate, route-lived reachable outcome/focus and no retired private/storage leak | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T042

**Qualify real capacity, hierarchy, archive, read and accessible UI invariants**

- [ ] P14-S04-T042 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S03-T014](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t014) |
| Source phase / sprint | P03 / P03-S03 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T042/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-WHS-001/002; BR-020/022/024..027; NFR-003..008/011/012/014/018; AS-009-C03/C06; AS-011/AS-012 scoped; AS-017-C04/C07..C10; V34-06/V34-21/V31-11/V31-12/V31-13 | P03 sections 3.3/8-9; D16 section 13.2; D24; D34 sections 3-5/7/9/11/13/17; D35; Evidence/README | Independent required branches below | P03-S03-T014-AC-001, P03-S03-T014-AC-002, P03-S03-T014-AC-003, P03-S03-T014-AC-004, P03-S03-T014-AC-005, P03-S03-T014-AC-006 | T015 reconciles earned sprint/phase contributions; every normal source/stock/transit/populated report/public/native-host/recovery requirement remains separately owned. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Affected canonical contracts/location/workspace/source-read/frontend code/tests from T002-T013 | PLANNED prior outputs | Relevant inspected scripts/type/build/unit/API/DB/browser checks and actual fixes | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| Existing backend/tests/support/ owned harness/barriers/faults; tests/e2e/locationAccessibility.spec.ts and real manual AT/style procedures | PLANNED | Genuine safe target, separate clients, full current matrix | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| Actual task-owned Evidence artifacts under existing rules | Absent runtime evidence at authoring | Real source/target/context/layer/oracle/results/limits and retained failures | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Run required independent current contract/API/real-replica/slot-plan-parent/archive/fault/browser/AT checks, fixing introduced defects while keeping later normal-source/populated/native-host proof explicit.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Run required independent current contract/API/real-replica/slot-plan-parent/archive/fault/browser/AT checks, fixing introduced defects while keeping later normal-source/populated/native-host proof explicit. | FR-WHS-001/002; BR-020/022/024..027; NFR-003..008/011/012/014/018; AS-009-C03/C06; AS-011/AS-012 scoped; AS-017-C04/C07..C10; V34-06/V34-21/V31-11/V31-12/V31-13 |
| Exact consumed contracts | P03 sections 3.3/8-9; D16 section 13.2; D24; D34 sections 3-5/7/9/11/13/17; D35; Evidence/README | D16/D24/D29/D30/D31 retain authority |
| Later boundary | T015 reconciles earned sprint/phase contributions; every normal source/stock/transit/populated report/public/native-host/recovery requirement remains separately owned. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

1. Inspect actual scripts/lockfiles/source/evidence; run affected format/lint/typecheck/build/unit/integration/browser nonempty assertion selectors and reuse valid unchanged P02 evidence, not repeat unrelated full suites.
2. Use actual owner/session/location/guarded plan services with independent owned replica/app/worker targets and installed constraints; no raw plan/status/unit/stock patch or fake accepted history.
3. Qualify all exact scalar/code/scope/nullable/retained-index/parent/material/no-op/stale/foreign/security/header/method cases and real full after-write rollback.
4. Exercise same-code uniqueness with nonbinding capacity, Starter 0 and Pro 2 distinct-code final-slot races, actual create/archive versus guarded upgrade/downgrade, and bin create versus parent archive/current metadata.
5. Use separate requests/ClientSessions, barriers before genuine user/workspace fences, independent first-writer-A/B/simultaneous fixtures and additional bounded 10-iteration fresh-fixture overlap per affected critical race. Never wait for both past a correctly serialized fence.
6. Prove current active count from all canonical records after plan control, no persisted counter/cached page, no slot from bin archive, correct planRevision/settings provenance and legitimate zero setup/exact-one downgrade.
7. Qualify complete direct-bin versus whole-warehouse archive source/quantity/commitment/active-child/count/predicate/query/error matrix and actual available coherent nonstock witness; normal positive stock/transit/posted history/admission/removal races stay P04-P09/P12.
8. Use real legal clear metadata workflow for two-to-one archive/downgrade and last-to-zero versus downgrade ordering. Unfinished-transfer-only is labeled pure policy/anomaly, not illegal archive; actual transfer/CSV/result-history/complete billing UI remains P08/P10/P11.
9. Exercise actual canonical reads/setup/known-zero/filter/count/DTO/links/error and independent threshold/group/integrity/date vectors; no fake durable balance or hidden archived nonzero as success.
10. Test direct current access/CSRF/origin/scope/method/no-store/unknown field/non-keyed-key errors, recognized demo mutation denial even with owner cookie, and private bundle/log/storage boundaries; full public projection/seed remains disabled/unqualified until P11.
11. Run actual API-backed seven-screen/URL/forms/dirty/stale/plan/blocker/history/unknown/accepted-refresh/late-context journeys in stable Windows Chrome/Edge/Firefox and matching Playwright Chromium/Firefox/WebKit.
12. Cover applicable 320x800/390x844/768x1024/1024x768/1440x900 CSS states, every screen at least 390/1440; Chromium/WebKit 390x844 portrait/landscape touch emulation labeled. Real keyboard/NVDA+Edge, contrast, 200% zoom/text, 320 CSS px reflow, user spacing, forced colors and reduced motion required.
13. Record actual OS/browser/channel/binary/viewport/DPR/input/AT/timezone/target/constraints/oracle/source/layer/results and limits. Required unavailable current lane remains NOT RUN; static/DOM/emulation not native/device/AT/host proof.
14. Capture/quiesce/reconcile unknown effects before cleanup; revalidate exact ownership/capability, preserve FAIL history/unsafe unresolved context and redact credentials/session/private payloads.
15. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T014-AC-001 | Exact API/storage corpus runs | Required canonical uniqueness/parent/scalar/null/current state/security/no-effect assertions pass real installed contracts | V34-06; AS-018-C01 | P03-S03-T014-VERIFY-001 |
| P03-S03-T014-AC-002 | Capacity/plan contention runs | Current real controls preserve cap 1/3, canonical usage, original plan review and legal create/archive/plan ordering | AS-011-C04/C05; AS-012 scoped; V31-12 | P03-S03-T014-VERIFY-002 |
| P03-S03-T014-AC-003 | Parent/archive/fault runs | No active orphan/stale preview/incomplete predicate/no-op fence/partial material-control effects | AS-009-C03/C06; V31-11/V34-21 | P03-S03-T014-VERIFY-003 |
| P03-S03-T014-AC-004 | Read/proof scope bounded | Actual setup/known-zero/query/error/count/group/DTO/links qualified; normal posted/incoming/transit/history/source proof not fabricated | P03-EXIT-012/014/015 contribution | P03-S03-T014-VERIFY-004 |
| P03-S03-T014-AC-005 | Actual UI/matrix qualified | Seven actual routes/forms/usage/archive/outcome lifetimes and required browser/keyboard/NVDA/style lanes pass current scope | AS-017-C04/C07..C10; D34 section 13 | P03-S03-T014-VERIFY-005 |
| P03-S03-T014-AC-006 | Safe truthful evidence checked | No secret/private leak/unsafe fixture/cleanup/fake native-host-result; real current proof and later limits retained | NFR-014/018; D34/D35/Evidence | P03-S03-T014-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T014-VERIFY-001 - Exact API/storage corpus runs | P03-S03-T014-AC-001; V34-06; AS-018-C01 | Inspected actual nonempty scripts/API/DB/type/index oracles and safe target. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Required canonical uniqueness/parent/scalar/null/current state/security/no-effect assertions pass real installed contracts | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T014-VERIFY-002 - Capacity/plan contention runs | P03-S03-T014-AC-002; AS-011-C04/C05; AS-012 scoped; V31-12 | Actual P02 service/real independent counts, pre-gate first-A/B/simultaneous and 10 fresh overlap cases. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Current real controls preserve cap 1/3, canonical usage, original plan review and legal create/archive/plan ordering | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T014-VERIFY-003 - Parent/archive/fault runs | P03-S03-T014-AC-003; AS-009-C03/C06; V31-11/V34-21 | Actual current writer/caller witness/parent archive/fault plus complete independent source-state matrix. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | No active orphan/stale preview/incomplete predicate/no-op fence/partial material-control effects | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T014-VERIFY-004 - Read/proof scope bounded | P03-S03-T014-AC-004; P03-EXIT-012/014/015 contribution | Actual read/current metadata plus labeled policy/query/witness vectors and precise future consumer assertions. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Actual setup/known-zero/query/error/count/group/DTO/links qualified; normal posted/incoming/transit/history/source proof not fabricated | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T014-VERIFY-005 - Actual UI/matrix qualified | P03-S03-T014-AC-005; AS-017-C04/C07..C10; D34 section 13 | Actual app/API/browser/AT/context/request/DB and manual/computed observations; required missing lane stays open. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Seven actual routes/forms/usage/archive/outcome lifetimes and required browser/keyboard/NVDA/style lanes pass current scope | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T014-VERIFY-006 - Safe truthful evidence checked | P03-S03-T014-AC-006; NFR-014/018; D34/D35/Evidence | Actual graph/artifact/log/storage/resource/context review with retained FAIL/NOT RUN. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | No secret/private leak/unsafe fixture/cleanup/fake native-host-result; real current proof and later limits retained | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T043

**Reconcile location sprint evidence, phase scope and stock/transfer handoff**

- [ ] P14-S04-T043 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source task | [P03-S03-T015](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t015) |
| Source phase / sprint | P03 / P03-S03 |
| Qualification evidence | New runs use Evidence/P14/P14-S04-T043/; existing legacy task evidence retains its original path and scope |

#### Source contracts and implementation context

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C07; P03-EXIT-010..018 contribution; SG-03/04 | P03 sections 8-12; master/schedule/protocol; D37 section 14; existing PROGRESS/HANDOFF/DEC/BLK/Evidence | Independent required branches below | P03-S03-T015-AC-001, P03-S03-T015-AC-002, P03-S03-T015-AC-003, P03-S03-T015-AC-004 | Next actual authorized dependency-ready task or precise missing context; complete normal accepted stock path before first physical effect, and all later global scope remains separately earned. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/target/check/result/limits and synchronized records | Applicable local AC/VERIFY rows | Implementation records only during authorized execution; no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| This sprint, parent phase, Documents/37_Requirements_Traceability_Matrix.md and existing Implementation/PROGRESS.md, HANDOFF.md, DECISIONS_LOG.md, BLOCKERS_AND_OPEN_QUESTIONS.md | Existing docs | Actual execution updates only; no sibling change by this authoring request | Canonical owners; reuse actual equivalents and exact consumer boundary below |
| Actual safe task evidence and receiving canonical interfaces | Runtime evidence absent; future receiving atomic IDs UNBOUND | Source/revision-or-worktree/target/layer/procedure/result/limits and concrete next action | Canonical owners; reuse actual equivalents and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### Qualification work

Begin after P00–P13 implementation is complete, unless the user explicitly requests earlier targeted qualification. Inspect the linked source, actual scripts and existing tests first. Write or extend meaningful tests where needed, then execute these inherited procedures at their required layer. Fix discovered defects in normal owning modules; preserve failures and rerun affected assertions. Historical future-phase references identify source context; all qualification ownership is now P14. External actions retain their action-specific authorization requirements.

Reconcile actual code/contracts/task assertions/evidence/records and hand exact product-plus-location prerequisites and remaining normal stock/source/plan obligations to the next authorized consumer.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included complete outcome | Reconcile actual code/contracts/task assertions/evidence/records and hand exact product-plus-location prerequisites and remaining normal stock/source/plan obligations to the next authorized consumer. | NFR-018; AS-018-C07; P03-EXIT-010..018 contribution; SG-03/04 |
| Exact consumed contracts | P03 sections 8-12; master/schedule/protocol; D37 section 14; existing PROGRESS/HANDOFF/DEC/BLK/Evidence | D16/D24/D29/D30/D31 retain authority |
| Later boundary | Next actual authorized dependency-ready task or precise missing context; complete normal accepted stock path before first physical effect, and all later global scope remains separately earned. | Parent phase sections 3.3/6/12 |
| Current authoring | Define this task only; no implementation/other record/evidence action | Requested Markdown only |

1. Review actual T001-T014 required outcomes and sprint exits; this inspection does not require its own prior DONE or whole phase completion as entry.
2. Resolve real domain/data/wire/control/plan/parent/archive/query/UI discrepancies in owning sources/DEC/BLK during execution, not by weakening contract or hiding unrun branches.
3. Bind exact source/requirement/AS/task/local AC/VERIFY/V/context/safe artifact in D37 section 14; retain failures and every remaining normal-source/physical-history/public/host assertion.
4. Derive sprint index/phase/PROGRESS from actual canonical records. Phase DONE requires all S01/S02/S03 required exits and reconciled phase evidence; authored documents alone do not complete P03.
5. Assess actual central next-task hard prerequisites separately from whole phase status: P04-S01 needs verified products and locations, P05/P06 need contacts plus stock core, P08 needs Pro/locations/stock.
6. Hand P04-S01/S02 exact active warehouse/bin/select-retain/eligibility/read/plan controls with actual P03-S01 product capability; complete accepted identity/source/effect/marker/lookup/recovery before first physical/keyed action.
7. Hand P05-P09 normal source callers same parent/bin/current controls and retained snapshots; P08 must qualify actual both-leg transit/archive/plan/unfinished/result-history races, P10/P11 reports/billing/demo and P12 integration remain explicit.
8. Update existing HANDOFF with actual branch/worktree/task, earned/remaining checks, precise resource/block/outcome uncertainty and next ready task or UNBOUND locator/input/authority.
9. Check task/sprint only after current implementation/required verification/evidence/records agree. No automatic next document, new feature, source seed/reset/deploy or blanket release/phase PASS.
10. Run the independent checks below at their required actual layer; retain failures/limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### Inherited acceptance criteria

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P03-S03-T015-AC-001 | Actual sprint/phase record reviewed | Current required implementation/assertions/checkbox/index/progress/phase contribution agree, phase completion only on all required exits | AS-018-C07; completion rule | P03-S03-T015-VERIFY-001 |
| P03-S03-T015-AC-002 | Traceability/evidence bound | Exact source/AS/task/AC/procedure/V/context/safe actual artifact and retained failures associated | D37 section 14; Evidence/README | P03-S03-T015-VERIFY-002 |
| P03-S03-T015-AC-003 | Next consumer gate assessed | Actual ready task or exact missing context/authority/UNBOUND locator; product+location and accepted-path gate preserved | Master/schedule; P03-GATE-015; SG-04 | P03-S03-T015-VERIFY-003 |
| P03-S03-T015-AC-004 | Remaining scope retained | Same canonical controls/reads reused; full normal stock/order/transit/count/report/public/host proof remains owned/open | BR-020/024/026/027; NFR-018 | P03-S03-T015-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P03-S03-T015-VERIFY-001 - Actual sprint/phase record reviewed | P03-S03-T015-AC-001; AS-018-C07; completion rule | Independent actual code/task/check/exit/record comparison, no authored percentage as proof. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Current required implementation/assertions/checkbox/index/progress/phase contribution agree, phase completion only on all required exits | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T015-VERIFY-002 - Traceability/evidence bound | P03-S03-T015-AC-002; D37 section 14; Evidence/README | Inspect real artifact/source/worktree/target/layer/privacy and forward/reverse bindings. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Exact source/AS/task/AC/procedure/V/context/safe actual artifact and retained failures associated | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T015-VERIFY-003 - Next consumer gate assessed | P03-S03-T015-AC-003; Master/schedule; P03-GATE-015; SG-04 | Inspect real receiving record/capability; no invented external atomic ID or reversed future-posting cycle. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Actual ready task or exact missing context/authority/UNBOUND locator; product+location and accepted-path gate preserved | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |
| P03-S03-T015-VERIFY-004 - Remaining scope retained | P03-S03-T015-AC-004; BR-020/024/026/027; NFR-018 | Review exact receiving assertion matrix and phase/requirement/release boundaries. Inspect actual scripts/paths first; D34 independent owned synthetic target/context. | Same canonical controls/reads reused; full normal stock/order/transit/count/report/public/host proof remains owned/open | NOT RUN | NONE RECORDED; no executed revision/environment/date | Planned procedure. Query/policy/caller/empty-read proof does not establish later normal accepted stock/source/transit/history or native-host behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### Record updates

Bind actual revision, procedure, environment, date, result, evidence and limitations. DONE requires every required check PASS with valid evidence; no mock or aggregate run substitutes for a required independent assertion. Retain original IDs as legacy identifiers.


### P14-S04-T044

**Qualify P03-S03 integration and legacy sprint exits**

- [ ] P14-S04-T044 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source sprint | [P03-S03](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md) |

#### Required procedures

Execute inherited integration/exit procedures after the source qualification tasks. Legacy dependency and future-owner wording is contextual; P14 owns all qualification. Validate source capabilities and action-specific target permissions before running. Preserve each independent row and result.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P03-S03-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P03-S03-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P03-S03-ENTRY-003 | Actual current private/CSRF/control/runner/contracts/schema/shared UI and guarded plan service consumable | Actual P01/P02; central P02-S02 dependency; [P03-S03-T001](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md#p03-s03-t001) | NONE RECORDED | NOT RUN | Inspect real producer task/source/assertions; no checkbox-only readiness |
| P03-S03-ENTRY-004 | Independent owned safe run/app/DB/worker/ports/constraint and cleanup capability before action | D34 section 4; D35 section 6; real P01/P02 harness | NONE RECORDED | NOT RUN | No private/deployed/ordinary development/demo fallback or prefix-only cleanup |
| P03-S03-ENTRY-005 | Exact current needed location/source/read interface and ready task selected without dependency cycle | D16/D24/D29-D31; phase sections 3.3/6 | NONE RECORDED | NOT RUN | No successful future posting/product/contact blanket entry; actual consumed public contract still required |

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P03-S03-EXIT-001 | Actual protected warehouse/bin setup, list/detail/search/metadata/archive and needed stock/history context work with canonical retained identities, current parent eligibility and server capacity on both plans | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P03-S03-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P03-S03-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P03-S03-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P03-S03-EXIT-005 | Exact identity/parent/setup/metadata and real current Starter/Pro canonical capacity/guarded plan/create/archive/final-slot proof pass | INT-001/002/003; P03-EXIT-010/011 contribution | NONE RECORDED | NOT RUN | No direct plan patch, no-op fence, counter or missing actual current race |
| P03-S03-EXIT-006 | Complete distinct archive predicates/read-only preview/current final checks/child exclusion/rollback/no-op/stale/identity retention pass | INT-003/004; P03-EXIT-012/013/015 contribution | NONE RECORDED | NOT RUN | Keep full normal accepted source/stock/transit/durable history/admission races explicitly later |
| P03-S03-EXIT-007 | Actual canonical location stock/movement scope/known-zero/error/IDs/full-match group counts/threshold/context and API/UI consumers pass | INT-005/006; P03-EXIT-014/016 contribution | NONE RECORDED | NOT RUN | No read stub/error-as-zero/hidden archived stock or postponed current consumer |
| P03-S03-EXIT-008 | Required actual current API/replica/control/fault/browser/keyboard/NVDA/style lanes pass with safe exact context | INT-001..007; P03-EXIT-017 contribution; D34 | NONE RECORDED | NOT RUN | Required FAIL/NOT RUN blocks sprint; no mock/native/host substitution |
| P03-S03-EXIT-009 | Actual task/requirement/procedure/evidence/phase/progress/handoff and exact next consumer agree without overclaim | T015/INT-008; P03-EXIT-018; SG-03/04 | NONE RECORDED | NOT RUN | Whole P03 and normal source/global/public/host/release scope separately earned, missing receiving association remains UNBOUND |

Create per-task P14 evidence for new assertions. DONE requires all required result-bearing checks PASS and their evidence, including review of every linked source task.


### P14-S04-T045

**Qualify P03 phase procedures and legacy exits**

- [ ] P14-S04-T045 complete: required qualification procedures, evidence and acceptance complete.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | QUALIFICATION |
| Task status | NOT STARTED |
| Source phase | [P03](../Phase_03_Catalog_Contacts_and_Warehouse_Setup/00_Phase_Plan.md) |

#### Required procedures

These inherited phase criteria are qualification procedures. Their original IDs, results and scope are retained. Read the linked source implementation and exact specifications; apply staged external-action guards before target procedures. P14 owns all qualification formerly assigned to P00–P13.

| Gate ID | Required entry capability/condition | Producer task/contract/target reference | Actual evidence / context | Result | Unmet condition / next action |
| --- | --- | --- | --- | --- | --- |
| P03-ENTRY-001 | Authorized execution scope, relevant real task/context and applicable instructions are established | Owning sprint/protocol context; actual task binding UNBOUND until authored | NONE RECORDED | NOT RUN | Establish before application execution; phase-plan authoring alone is not task assignment |
| P03-ENTRY-002 | Required owning contracts and consumed producer capabilities are usable and verified for this phase's entry | Sections 2-3 and the master/schedule prerequisite references | NONE RECORDED | NOT RUN | Resolve only the missing dependency affecting the selected work; do not invent it |
| P03-ENTRY-003 | Actual consumed P02 current access/CSRF/mutation/currency/guarded plan and shared UI/query/forms are usable | P02-S01 actual T001-T013 and S02 actual T001-T014/handoffs; P01 actual schema/runner/harness | NONE RECORDED; prior tasks NOT STARTED | NOT RUN | Verify actual needed producer source/API/DB/UI proof before dependent work; no dummy owner or direct plan patch |
| P03-ENTRY-004 | Selected actual data/UI/test action has exact synthetic inputs and independent owned run/DB/app capability with installed constraints | D34/D35 and actual P01 harness/S01 provision/plan service | NONE RECORDED | NOT RUN | Explicit origin/identities/currency/timezone/secret/replica/profile before action; no private/deployed/sample fallback or new paid/service choice |

| Exit ID | Required observable outcome | Applicable criteria/check/procedure or record | Actual evidence / revision / environment | Result | Blocking gap / exact next action |
| --- | --- | --- | --- | --- | --- |
| P03-EXIT-001 | Actual products, separate contacts/addresses and warehouses/bins have usable scoped APIs/UI and real identity/currency/plan/parent/archive/read/control proof for their declared scope, with preserved master/snapshot/zero/history contracts and precise eligible public interfaces for the next real stock/order task; unrun later domain/public/native-host/recovery branches remain open. | Exact phase-specific criteria/checks in sections 3/8; actual task references required | NONE RECORDED | NOT RUN | Complete the defined observable phase outcome and its independent assertions |
| P03-EXIT-002 | Every required in-scope sprint/task association exists and its implementation/required verification is complete; no task is hidden by an unbound or omitted acceptance | Owning sprint records and phase contribution mapping | NONE RECORDED | NOT RUN | Author/bind actual tasks when authorized and close their required scope |
| P03-EXIT-003 | All applicable phase-scope child clauses, failure/negative/race/UI/operational branches pass at their required layer; explicitly later checks remain assigned and open | Verification register and owning source procedures; no family-only substitute | NONE RECORDED | NOT RUN | Execute/fix/rerun required assertions; do not waive FAIL/NOT RUN |
| P03-EXIT-004 | Contracts, implemented interfaces and affected consumers agree, with no unapplied phase-blocking reconciliation or speculative bypass | Owning specifications/decisions and actual implementation diff | NONE RECORDED | NOT RUN | Resolve the exact discrepancy in its owner before dependent acceptance |
| P03-EXIT-005 | Required evidence and traceability are real, sanitized and scoped; dependent handoff states earned capability and every unqualified remaining branch honestly | Document 37, sections 8/12 and existing evidence references | NONE RECORDED | NOT RUN | Bind actual assertions/results and preserve global requirement limits |
| P03-EXIT-006 | Phase/sprint/progress/traceability and existing handoff/blocker/decision records reconcile; no unresolved phase-scope stock/security/outcome condition is concealed | Existing owning records and agent protocol completion rules | NONE RECORDED | NOT RUN | Synchronize actual records and settle or explicitly block the affected handoff |
| P03-EXIT-007 | Actual product identity/CRUD/search/defaults: Canonical immutable retained workspaceSKU, strict category/unit/text/threshold/money/currency inputs, exact duplicate/no-op/stale/atomic/no-stock/no-source-side-effect APIs/UI on both plans | D14; FR-CAT-001..003; AS-017-C02; V34-05 | NONE RECORDED | NOT RUN | Implement and qualify exact required scope/assertions; bind remaining actual consumers and preserve required FAIL/NOT RUN |
| P03-EXIT-008 | Genuine product currency/unit/selection controls: Actual product-versus-settings currency race and same-session eligibility/unitLocked/select-retain primitive proof, original reviewed values and monotonic use preserved; normal dependent admission integration remains explicit later | D12/D14/D31 sections 6/14; AS-015-C03/C06 product branch; AS-009-C06 supporting | NONE RECORDED | NOT RUN | Implement and qualify exact required scope/assertions; bind remaining actual consumers and preserve required FAIL/NOT RUN |
| P03-EXIT-009 | Separate contacts/address/default workflows: Actual nonunique business-only suppliers/customers, stable bounded address replacement/new assignments/default/null/omission/family rules, atomic edits/search/read/archive and no account/message/stock/currency side effects | D15/D29/D30; FR-CON-001/002; AS-017-C03 | NONE RECORDED | NOT RUN | Implement and qualify exact required scope/assertions; bind remaining actual consumers and preserve required FAIL/NOT RUN |
| P03-EXIT-010 | Location identity/parent/metadata setup: Actual retained immutable scoped codes/parentage, correct current parent, metadata/no-op/stale and empty zero-bin/zero-warehouse setup; no activation/default-bin/stock writer | D16/D29/D30; FR-WHS-001/002; AS-017-C04 | NONE RECORDED | NOT RUN | Implement and qualify exact required scope/assertions; bind remaining actual consumers and preserve required FAIL/NOT RUN |
| P03-EXIT-011 | Server active capacity and plan integration: Real Starter/Pro final-slot and reachable create/archive/plan races using guarded service/current canonical all-active usage/genuine controls; caps 1/3, no partial usage/resource or direct plan patch | D16/D24/D31 section 14.3; BR-026/027; AS-011 scoped | NONE RECORDED | NOT RUN | Implement and qualify exact required scope/assertions; bind remaining actual consumers and preserve required FAIL/NOT RUN |
| P03-EXIT-012 | Complete archive predicate and preview coverage: Full implemented canonical per-family stock/commitment/nonterminal/direct-bin/child predicates and independent complete query/policy/available-service assertions; read-only preview/whole-scope safe categories/counts/links, no history-only blocker or failed-read clearance | D14-D16/D30/D31 section 14.1; AS-009-C03..C06 scoped | NONE RECORDED | NOT RUN | Implement and qualify exact required scope/assertions; bind remaining actual consumers and preserve required FAIL/NOT RUN |
| P03-EXIT-013 | Atomic archive/race/no-op/preservation: Final real genuine ordered control/revision recheck and current writer/parent race/abort/repeat-state proof; no cascade, code release, balance deletion/use/reset/fabricated cleanup; every future source admission assigned same protocol/integration checks | D31 sections 6/14-15; BR-020/022/024; V31-11 | NONE RECORDED | NOT RUN | Implement and qualify exact required scope/assertions; bind remaining actual consumers and preserve required FAIL/NOT RUN |
| P03-EXIT-014 | Actual needed stock/history/read context: Actual necessary canonical bounded scoped reads/links and successful absence/setup/zero/error distinction available now, no stubs/duplicate model/read-side materialization; full nonzero/posted/incoming/transit/low-stock/history consumers later | D14-D17/D30; FR-CAT-002/FR-CON-001/002/FR-WHS-002 | NONE RECORDED | NOT RUN | Implement and qualify exact required scope/assertions; bind remaining actual consumers and preserve required FAIL/NOT RUN |
| P03-EXIT-015 | Snapshot/selection preservation contract: Current master writes do not cascade into source facts, new-select/retain/address/first-use interfaces tested and safe recorded/live labels; full actual saved 1250/address/shipment/order freeze scenarios remain bound to normal later producers | D14/D15/D29/D31; BR-006; AS-009-C01/C05 and AS-015-C05 supporting | NONE RECORDED | NOT RUN | Implement and qualify exact required scope/assertions; bind remaining actual consumers and preserve required FAIL/NOT RUN |
| P03-EXIT-016 | Usable scoped master API/UI and privacy: Real list/detail/create/edit/archive/search/URL/forms/dirty/selector/blocker/known/unknown/read states and direct scope/method/security/error/demo denial pass for evaluated master features, no privileged/duplicate/private leaks | D07/D13/D26-D30; AS-010 scoped; AS-017-C01..C04/C07..C10 | NONE RECORDED | NOT RUN | Implement and qualify exact required scope/assertions; bind remaining actual consumers and preserve required FAIL/NOT RUN |
| P03-EXIT-017 | Required real verification for exposed P03 scope: Actual required strict graph/native/API/replica/currency/unique/slot/parent/archive/current-writer/rollback/browser/keyboard/AT/style assertions pass with independent oracles/context; missing required lane stays open, no mock-to-real pass | D34 sections 7/9/11/13/17; V34-05/06/V31-11/12/13/15 branches | NONE RECORDED | NOT RUN | Implement and qualify exact required scope/assertions; bind remaining actual consumers and preserve required FAIL/NOT RUN |
| P03-EXIT-018 | Exact phase records and downstream capability: Actual required task/sprint/phase/traceability/progress/handoff/DEC/BLK/evidence agree; actual next product/location/party consumer ready or precise missing context, all future producer/race/public/host/global scope explicit | D37/protocol/Evidence; AS-018-C07; section 12 | NONE RECORDED | NOT RUN | Implement and qualify exact required scope/assertions; bind remaining actual consumers and preserve required FAIL/NOT RUN |

Review every required source/sprint qualification outcome before DONE. Use actual P14 task evidence for new results; preserve historical source evidence and FAIL/NOT RUN.

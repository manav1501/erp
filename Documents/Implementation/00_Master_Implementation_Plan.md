# 00 - Master Implementation Plan

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date: 2026-12-03 (Asia/Calcutta)  
> Location: Documents/Implementation/00_Master_Implementation_Plan.md  
> Status: authored execution/dependency baseline; all phase/sprint application work is NOT STARTED and runtime verification is NOT RUN. Atomic task IDs are not created by this document.

## 1. Purpose, authority and current stage

Deliver the complete Stockroom portfolio POC through the agreed 14 phases and 30 sprints, preserving its requirements, exact contracts and evidence obligations. This plan owns the default execution order, capability prerequisites, phase outcomes and release progression. Detailed tasks/checkboxes belong to sprint files; phase plans own detailed entry/exit records.

Use the [proposal](../../Stockroom_ERP_Project_Proposal.md), [root AGENTS.md](../../AGENTS.md), [documentation index](../README.md), [implementation guide](README.md), [overview](../01_Project_Overview.md), [requirements](../02_Features_and_Requirements.md), [acceptance criteria](../10_User_Journeys_and_Acceptance_Criteria.md) and [release scope](../11_POC_Scope_and_Future_Roadmap.md). Documents [29](../29_Data_Model_Spec.md), [30](../30_API_Contract_Spec.md) and [31](../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain exact storage, HTTP and consistency authority. Plans reference those contracts rather than redefine quantities, statuses, schemas, endpoints or retry semantics.

The inspected baseline contains AGENTS.md, the proposal Markdown/PDF, Documents/README.md, authored specifications 01-37 and Implementation/README.md. This request adds only this master plan. Other control/template/phase/sprint files remain planned; application code, manifests, tests, actual hosting/database resources and execution evidence are not established.

Document 37 maps 57 functional, 27 business-rule and 18 non-functional requirements: **102 included release obligations**, with **114 independent child acceptance criteria** and **95 named verification families**. Actual task/test/evidence bindings remain UNBOUND in its authored baseline. These counts are not task totals, test runs or completion percentages.

The current stage remains one-file-at-a-time documentation authoring. This plan creates no sibling document, task record, application scaffold, environment, credential, database, seed data, evidence artifact, branch, commit or deployment. Its future execution instructions apply when that work is actually authorized; a phase title alone does not authorize external or destructive actions.

## 2. Required release outcomes and boundaries

The release must demonstrate three connected deliverables:

1. A private owner workspace and authoritative Express/MongoDB application for catalog, contacts, locations, purchase/partial receipt, complete sales reservation/pick/shipment, transfers, counts, inventory history and operational reporting.
2. A fixed separate synthetic Pro sample workspace for the office-accessories distributor in Surat/Ahmedabad, with meaningful read-only navigation and API-enforced isolation.
3. A public landing page with accurate benefits/workflow/plans/FAQ, functioning demo/sign-in links and actual verified-sample WebP captures.

Use the selected TypeScript MERN modular monolith, package boundaries and pinned graph in documents [03](../03_Tech_Stack.md), [04](../04_Project_Structure.md) and [09](../09_System_Architecture_and_Data_Flow.md). One configured real Owner/Admin signs in with persisted server sessions. Suppliers/customers are business records. Shared UI/server state follows documents [07](../07_State_Management_Architecture.md), [08](../08_UI_UX_Guidelines.md) and [26](../26_Design_Tokens.md)-[28](../28_Web_Routes_Screens_and_Form_Behavior.md).

Starter and Pro each have one owner seat; their warehouse/transfer/export rules and simulated changes follow [24](../24_Subscription_Plans_and_Simulated_Billing_Spec.md). Private Pro report CSV is supported; public demo CSV is denied under the current [23](../23_Dashboard_Reports_and_CSV_Export_Spec.md)/[25](../25_Public_Landing_Page_and_Read_Only_Demo_Spec.md)/30 contracts. No payment provider or real charge is introduced.

Whole-unit stock, checked integer minor-unit money, historical snapshots, one locked base currency and physical/commitment/transit distinctions remain mandatory. POC scope limits breadth and measured capacity; it does not waive transactional integrity, access, accessibility, complete export or recovery evidence.

DEF-001..DEF-010 remain excluded through document 11: real payments; accounting/tax/payroll; manufacturing/AI forecasting; storefront/carrier integrations; barcode/expiry/serial tracking; shipped returns; partial sales shipments/split fulfillment; extra staff roles; public signup/invitations/portals; native mobile. A future roadmap idea or reference-project feature cannot become an implementation task without scope/contract reconciliation.

## 3. Planning ownership, activation and status

| Owner | Responsibility / relation to this plan |
| --- | --- |
| [README.md](README.md) | Directory availability/navigation; its earlier snapshot is not a live progress tracker |
| This master plan | Execution order, capability prerequisites, phase outcomes and release progression |
| [01_Milestones_Sprint_Schedule_and_Dependencies.md](01_Milestones_Sprint_Schedule_and_Dependencies.md) | Milestone/sprint register, dependency summaries, estimates/calendar assumptions; no dates are assigned here |
| [AGENT_PROTOCOL.md](AGENT_PROTOCOL.md) | Session startup, task selection, execution, verification, record updates and handoff |
| [PHASE_TEMPLATE.md](PHASE_TEMPLATE.md) and phase plans | Detailed phase scope, entry checks, sprint composition and exit acceptance/evidence |
| [SPRINT_AND_TASK_TEMPLATE.md](SPRINT_AND_TASK_TEMPLATE.md) and sprint files | Atomic task definitions, dependencies, exact specs/requirements, steps, checks and checkboxes |
| [PROGRESS.md](PROGRESS.md) | Consolidated actual status/counts derived from task/phase records |
| [HANDOFF.md](HANDOFF.md) | Current implementation context, results, blockers and exact next action |
| [DECISIONS_LOG.md](DECISIONS_LOG.md) / [BLOCKERS_AND_OPEN_QUESTIONS.md](BLOCKERS_AND_OPEN_QUESTIONS.md) | Material decisions and precise unresolved dependencies with affected work/resolution conditions |
| [Evidence/README.md](Evidence/README.md) | Sanitized evidence naming/metadata, access and retention boundaries |
| [37 traceability](../37_Requirements_Traceability_Matrix.md) | Requirements/criteria to actual tasks/code/assertions/evidence |
| [RELEASE_ACCEPTANCE_CHECKLIST.md](RELEASE_ACCEPTANCE_CHECKLIST.md) | Final evidence-backed release readiness; phase/task completion alone is insufficient |

All linked implementation controls other than the existing README and this new plan are intentional planned references at this step. Do not create placeholders to make them resolve. Before executing a phase, its relevant plan/sprint tasks and required protocol/control context must actually exist or have an explicitly found equivalent.

An atomic task must state its objective, actual prerequisites, exact requirement/child/owning-spec references, expected files, ordered steps, observable acceptance, applicable checks/evidence and documentation updates. Use the stable phase/sprint/task convention in AGENTS.md; this document assigns no hypothetical atomic ID.

Use NOT STARTED, IN PROGRESS, BLOCKED and DONE for real work; PASS, FAIL and NOT RUN for check results. UNBOUND identifies a missing association. A planned file is not automatically an assigned BLOCKED task. Preserve an exact blocker while continuing independent authorized dependency-ready work.

The phase charters below establish minimum capability handoffs and verification obligations for future phase plans. They do not create a competing checkbox/status ledger. A detailed phase plan may refine these obligations but cannot remove required acceptance. Authored planning does not mark P00 or any application phase DONE.

## 4. Default execution order and capability dependencies

The default single-agent order is P00 -> P01 -> P02 -> P03 -> P04 -> P05 -> P06 -> P07 -> P08 -> P09 -> P10 -> P11 -> P12 -> P13, with the named sprints in their registered order. This is a logical progression, not a calendar estimate or requirement that one agent read all documents in every session.

The dependency graph shows where verified capabilities can support independent work. It does not authorize parallel writers or replace actual task dependencies.

~~~mermaid
flowchart TD
    P00["P00 Scope and contracts"] --> P01["P01 Tooling, database and test foundation"]
    P01 --> P02["P02 Owner, controls and application shell"]
    P02 --> P03["P03 Masters and locations"]
    P03 --> P04["P04 Inventory, accepted operations and recovery"]
    P04 --> P05["P05 Purchasing and receipts"]
    P04 --> P06["P06 Sales and reservations"]
    P06 --> P07["P07 Picking and shipment"]
    P04 --> P08["P08 Transfers"]
    P04 --> P09["P09 Counts"]
    P05 --> P10["P10 Dashboard, inventory and reports"]
    P07 --> P10
    P08 --> P10
    P09 --> P10
    P10 --> P11["P11 Plans, verified demo and landing"]
    P11 --> P12["P12 Integrated qualification"]
    P12 --> P13["P13 Deployment and portfolio release"]
~~~

P06/P08/P09 require genuine usable stock but do not inherently require a purchase receipt if valid operator opening stock supplies the fixture. The normal demonstration still follows purchase-to-shipment. P10's complete metrics need the relevant source lifecycles, even if an independent query/UI primitive can be built earlier.

Task-level entry depends on the exact consumed capabilities and completed prerequisites. Independent work may proceed while another scoped contract/check remains unresolved only when the assigned task is genuinely unaffected and its plan/dependencies allow it. This does not mark an incomplete predecessor phase DONE or permit skipping its required exits.

No subagent or parallel writer is authorized by this graph. When explicitly authorized later, assign task/file ownership, isolate changes as appropriate and coordinate shared contracts under the protocol. Otherwise keep one active task per agent.

## 5. Shared foundations that must arrive before consumers

Some controls cross phase names. Deliver their reusable implementation early; later phases complete their consumer/integration/UI obligations. This avoids a circular prerequisite or an insecure temporary path.

| Shared capability | First delivery / consumer deadline | Required scheduling consequence |
| --- | --- | --- |
| Typed exact contracts and numeric conversions | P00 baseline, P01 runtime package; before any API/persistence/form consumer | Reuse D29/D30 representations; no feature-local schema/enums or floating-point money |
| Real database transactions and explicit target proof | P01; before provisioning or any business mutation | Real replica set, exact constraints, guarded setup/fixtures and bounded connection/lifecycle |
| Current-owner/user/workspace/control ordering | P02; before settings/master/source Draft/plan/archive writes | D31 applies to all existing-workspace business mutations, not only physical posting |
| Authoritative entitlement/catalog and guarded simulated-plan service | P02 supporting foundation; before P03 Pro slot, P08 transfer or P10 export positive branches | Use the D24 service/controls for valid Starter-to-Pro setup; never patch plan or add an unrestricted test/public switch. P11 finishes complete billing/usage/downgrade integration |
| Shared shell, tokens, forms, list URL state and access epochs | P02; before affected screens | D07/D26-D28 components/state, no per-module stock authority or private/demo cache sharing |
| Master eligibility/archive/use/snapshot controls | P03 before affected source selection/admission | Implement canonical predicates now; later writer races are verified with actual consumers |
| Durable posting/accepted-result and inventory primitives | P04 before any keyed operational action | D31 same-intent ordering, bounded retries and uncertainty; no duplicated per-domain runner |
| Application-level outcome recovery | P04 with first posting UI, then every consumer | Minimal marker before dispatch, no automatic queued mutation, accepted/refresh/unknown separation |
| Test/evidence and safe operator discipline | P01/P02 onward | Each task runs relevant checks; P12/P13 provide integration/target qualification rather than first safety checks |
| Actual-host/backup qualification | Design from D35/D36 now; execution by its authorized target tasks, completed in P13 | Preserve one open process, exact CSV delivery, safe restore/tail/security gates; no implicit deployment or paid fallback |

Supporting foundational tasks may be required earlier than a requirement's primary feature route in document 37. When those actual tasks are authored, retain the primary feature owner and add the real supporting associations in 37; do not duplicate services or silently mark a requirement finished before its UI/consumer/host assertions pass. This request changes no sibling traceability/control file.

A shared mechanism gate proves only its declared scope. For example P04 verifies the accepted-operation machinery through real implemented paths, while each later action must prove its own source/effect/rollback/replay branches. The thirteen action obligations remain intact.

## 6. Milestone progression and handoff evidence

| Proposal milestone | Primary phases | Observable outcome / gate |
| --- | --- | --- |
| 1. Foundation | P00-P04 | Scoped executable tasks, reproducible tool/database foundation, owner/isolation/shell, eligible masters/locations, auditable opening and shared stock/posting/recovery primitives |
| 2. Purchase to receipt | P05 | Valid issue/partial/final receipt/closure/cancellation with exact progress and immutable effects |
| 3. Order to shipment | P06-P07 | Complete reviewed reservation or shortage rollback, pick/no-deduction, eligible release and exact full shipment |
| 4. Warehouse operations | P08-P10 | Conserved two-leg transfer/transit, fresh justified count and meaningful authorized dashboard/report/export behavior |
| 5. Portfolio release | P11-P13 | Complete simulated plans/sample/real-capture landing, integrated qualification and authorized target/recovery release evidence |

The future schedule owns duration, sequencing refinements and calendar assumptions. There is no asserted sprint length, deadline, staffing count or completion percentage here. A milestone's demonstration does not waive linked negative/race/recovery criteria.

## 7. Phase charters and all thirty sprints

Every phase and sprint below is planned. Its code work is NOT STARTED and runtime checks NOT RUN in this authoring snapshot. Phase plans own detailed exit records; sprint files own actual tasks. Named check families refer to authored obligations, not completed test runs.

### 7.1 P00 - Scope and contract baseline

[Owning phase plan](Phase_00_Scope_and_Contract_Baseline/00_Phase_Plan.md).

**Entry capabilities:** The proposal, root rules, documents 01-37 and agreed tree can be inspected. This phase begins with planning/contract work; no application capability is assumed.

**Owning specifications:** [01](../01_Project_Overview.md), [02](../02_Features_and_Requirements.md), [10](../10_User_Journeys_and_Acceptance_Criteria.md), [11](../11_POC_Scope_and_Future_Roadmap.md), [29](../29_Data_Model_Spec.md), [30](../30_API_Contract_Spec.md), [31](../31_Inventory_Transactions_Concurrency_and_Idempotency.md), [32](../32_Seed_Data_and_Demo_Dataset_Spec.md), [34](../34_Testing_Strategy_and_Test_Data.md), [35](../35_Deployment_and_Environment_Standards.md), [36](../36_Monitoring_Backup_and_Recovery.md), [37](../37_Requirements_Traceability_Matrix.md). All 102 FR/BR/NFR obligations, 114 child criteria, Q-001..Q-012 and DEF-001..DEF-010.

| Planned sprint | Required outcome scope |
| --- | --- |
| [P00-S01](Phase_00_Scope_and_Contract_Baseline/P00-S01_Requirements_Scope_and_Open_Decisions.md) | Establish included/deferred scope, requirement/criterion ownership, explicit decision dispositions and the existing G37 gap register; establish the execution-control and traceability workflow through separately authorized files. |
| [P00-S02](Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md) | Reconcile domain states, exact persisted/wire contracts, broad mutation controls, accepted-action classification, sample/fixture and verification contracts before dependent code. |

**Required capability/verification handoff:**

1. Each required capability has an owning specification and planned task destination. Actual assigned sprint tasks identify their exact prerequisites/acceptance before execution; document links alone are not assignments.
2. Material contradictions are resolved in their owning specifications before affected implementation. C32-01/G37-03 is carried as an explicit report-oracle correction dependency; unaffected foundation work need not wait for report-only authoring.
3. Root/control/master/schedule/phase/sprint responsibilities are distinct. The next executable work has a real task and dependencies, while later unrequested files are not fabricated.

**Verification bindings:** Content/contract/path/identifier review; V33-01/V33-08 and AS-018-C07 define later execution/traceability obligations. No application run can pass here.

**Output to dependent work:** A scoped baseline and known dependencies, ready for authorized foundation tasks; no completed application requirement or invented schedule.

### 7.2 P01 - Foundation and tooling

[Owning phase plan](Phase_01_Foundation_and_Tooling/00_Phase_Plan.md).

**Entry capabilities:** Assigned foundation tasks have a usable P00 contract baseline and no unresolved decision affecting their work. Actual repository/tooling/target ownership has been checked.

**Owning specifications:** [03](../03_Tech_Stack.md), [04](../04_Project_Structure.md), [05](../05_Database_Design.md), [06](../06_API_Design.md), [09](../09_System_Architecture_and_Data_Flow.md), [29](../29_Data_Model_Spec.md), [30](../30_API_Contract_Spec.md), [31](../31_Inventory_Transactions_Concurrency_and_Idempotency.md), [33](../33_Development_and_Agent_Coding_Standards.md), [34](../34_Testing_Strategy_and_Test_Data.md), [35](../35_Deployment_and_Environment_Standards.md). NFR-004/NFR-005/NFR-011/NFR-012; BR-003/BR-004/BR-025; support for all later features.

| Planned sprint | Required outcome scope |
| --- | --- |
| [P01-S01](Phase_01_Foundation_and_Tooling/P01-S01_Repository_Tooling_and_Application_Scaffolds.md) | Create the selected pnpm TypeScript workspace and compiled runtime-contract package, web/API compositions, explicit configuration/lifecycle and proportional format/lint/type/build/test entry points under document 04. |
| [P01-S02](Phase_01_Foundation_and_Tooling/P01-S02_Database_Replica_Set_and_Test_Infrastructure.md) | Establish a real isolated replica set, exact database validators/indexes and setup/verification scripts, connection/session infrastructure, safe fixture ownership and the initial transaction/read/control plumbing. |

**Required capability/verification handoff:**

1. The locked dependency graph reproduces, contracts build before consumers, compiled runtime imports resolve and the selected native password library can be qualified without copying node_modules across platforms.
2. Real replica-set tests inspect actual BSON/constraints and prove a baseline transaction/abort/unique-conflict path. Standalone/mocked storage cannot substitute. Runtime imports/startup never migrate, provision, seed or reset.
3. Config/target guards reject unsafe or missing inputs; test setup/cleanup is run-owned. The application factory is testable without implicit listening/connection. Production composition excludes test hooks and cannot open private access before owner/session prerequisites.

**Verification bindings:** V33-02/V33-06/V33-07; V34-01/V34-02/V34-23; applicable V35-01/V35-02/V35-04 and AS-018-C01/AS-018-C06. Actual deployed checks remain assigned to P13.

**Output to dependent work:** Reproducible packages, strict shared boundaries and a verified isolated persistence/transaction harness; infrastructure groundwork, not a finished domain posting engine.

### 7.3 P02 - Authentication and application shell

[Owning phase plan](Phase_02_Authentication_and_Application_Shell/00_Phase_Plan.md).

**Entry capabilities:** P01's executable app/config/database/session primitives and real isolated verification are available. Explicit synthetic owner/workspace inputs exist for tests; no live credential is assumed.

**Owning specifications:** [07](../07_State_Management_Architecture.md), [08](../08_UI_UX_Guidelines.md), [12](../12_Authentication_Workspace_and_Profile_Spec.md), [13](../13_Security_Privacy_and_Workspace_Isolation.md), [24](../24_Subscription_Plans_and_Simulated_Billing_Spec.md), [26](../26_Design_Tokens.md), [27](../27_Shared_Component_Spec.md), [28](../28_Web_Routes_Screens_and_Form_Behavior.md), [29](../29_Data_Model_Spec.md), [30](../30_API_Contract_Spec.md), [31](../31_Inventory_Transactions_Concurrency_and_Idempotency.md), [34](../34_Testing_Strategy_and_Test_Data.md), [35](../35_Deployment_and_Environment_Standards.md). FR-ACC-001..FR-ACC-004; shared FR-APP-001..FR-APP-003; NFR-001..NFR-004/NFR-006..NFR-008/NFR-014.

| Planned sprint | Required outcome scope |
| --- | --- |
| [P02-S01](Phase_02_Authentication_and_Application_Shell/P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md) | Implement explicit coherent owner provisioning, Argon2 login/logout, persisted absolute sessions/CSRF/current-owner access, private/demo context boundaries and user/workspace mutation controls. Establish the shared server entitlement/catalog and guarded simulated-plan service needed by early consumers. |
| [P02-S02](Phase_02_Authentication_and_Application_Shell/P02-S02_Design_System_Navigation_and_Workspace_Settings.md) | Implement semantic tokens/shared primitives, private shell/navigation, route/access handling, cache/access epochs, forms/list/review infrastructure and permitted profile/workspace/currency settings. |

**Required capability/verification handoff:**

1. Provision reruns preserve credentials/private records; invalid bindings fail. Real adapter tests exercise regeneration, absolute expiry, logout/invalidation/store races, secure write protection and generic denied access.
2. Every implemented existing-workspace mutation participates in document 31's real user/workspace/control boundary. Protected metadata/settings saves cannot wait for P04 to become transactional.
3. The shared authoritative plan service follows document 24 now, including safe upgrade/downgrade controls and valid initial Starter behavior; Pro-dependent test setup invokes that service rather than directly changing plan. P11 retains complete billing/usage/UI integration ownership.
4. Shell/settings/shared states are usable and keyboard-operable for implemented flows. Server state is scoped, dirty edits and accepted/unknown outcomes survive relevant navigation correctly. Currency/data guards and first-posting races remain bound to P04/consumers as needed.

**Verification bindings:** V34-03/V34-04/V34-18/V34-19; V31-12/V31-13/V31-16 where implemented; V35-05/V35-06/V35-12 as applicable. AS-010/AS-014/AS-015/AS-017 supply independent child assertions.

**Output to dependent work:** Authenticated, isolated application foundations and usable settings/shared UI, with authoritative entitlement/mutation primitives ready for features. Unimplemented screens are not presented as complete.

### 7.4 P03 - Catalog, contacts and warehouse setup

[Owning phase plan](Phase_03_Catalog_Contacts_and_Warehouse_Setup/00_Phase_Plan.md).

**Entry capabilities:** P02 owner/security/validation/control primitives and shared UI are usable. Database schemas/indexes and explicit Starter-to-Pro test service are available.

**Owning specifications:** [12](../12_Authentication_Workspace_and_Profile_Spec.md), [13](../13_Security_Privacy_and_Workspace_Isolation.md), [14](../14_Product_Catalog_Spec.md), [15](../15_Suppliers_and_Customers_Spec.md), [16](../16_Warehouses_and_Bins_Spec.md), [24](../24_Subscription_Plans_and_Simulated_Billing_Spec.md), [26](../26_Design_Tokens.md), [27](../27_Shared_Component_Spec.md), [28](../28_Web_Routes_Screens_and_Form_Behavior.md), [29](../29_Data_Model_Spec.md), [30](../30_API_Contract_Spec.md), [31](../31_Inventory_Transactions_Concurrency_and_Idempotency.md), [34](../34_Testing_Strategy_and_Test_Data.md). FR-CAT-001..FR-CAT-003, FR-CON-001/FR-CON-002, FR-WHS-001/FR-WHS-002; BR-006/BR-020/BR-024..BR-027.

| Planned sprint | Required outcome scope |
| --- | --- |
| [P03-S01](Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md) | Implement product create/edit/search/detail/archive, workspace SKU uniqueness, category/unit/threshold/cost/price constraints and saved selection/snapshot semantics. |
| [P03-S02](Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md) | Implement supplier/customer lists/forms/addresses/default references/archive and historical party selection rules; contacts never become users. |
| [P03-S03](Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md) | Implement warehouse/bin relationships, parent-scoped identities, active-warehouse cap/activation controls, stock/open-work archive predicates and readable history. |

**Required capability/verification handoff:**

1. API and UI support valid searchable/paginated master workflows and actionable invalid/duplicate/foreign/archive/plan feedback. Current names/prices/addresses do not rewrite frozen historical values.
2. Current plan/usage checks use genuine control writes; competing final-slot operations cannot bypass limits. A guessed resource ID or client plan cannot authorize a create/link.
3. Archive eligibility queries consider the full canonical related scope, including retained zero/history and unfinished source work, rather than only visible-page/first-line data.
4. Future order/transfer/count admission races are explicitly bound to their consuming tasks and P12; P03 guard/component results do not claim all cross-domain BR-020/BR-024 assertions already passed.

**Verification bindings:** V34-05/V34-06; V31-11/V31-12/V31-13/V31-15; AS-009/AS-011 and AS-017-C02..AS-017-C04. Consumer integration evidence extends these results later.

**Output to dependent work:** Eligible scoped masters and location/entitlement services, ready for genuine stock operations and preserved snapshots.

### 7.5 P04 - Inventory core and stock integrity

[Owning phase plan](Phase_04_Inventory_Core_and_Stock_Integrity/00_Phase_Plan.md).

**Entry capabilities:** P01 transaction harness, P02 private/workspace controls and P03 product/location identities/eligibility are verified for the relevant paths.

**Owning specifications:** [07](../07_State_Management_Architecture.md), [12](../12_Authentication_Workspace_and_Profile_Spec.md), [13](../13_Security_Privacy_and_Workspace_Isolation.md), [17](../17_Inventory_Balances_Movements_and_Audit_Spec.md), [29](../29_Data_Model_Spec.md), [30](../30_API_Contract_Spec.md), [31](../31_Inventory_Transactions_Concurrency_and_Idempotency.md), [32](../32_Seed_Data_and_Demo_Dataset_Spec.md), [33](../33_Development_and_Agent_Coding_Standards.md), [34](../34_Testing_Strategy_and_Test_Data.md), [35](../35_Deployment_and_Environment_Standards.md), [36](../36_Monitoring_Backup_and_Recovery.md). FR-INV-001..FR-INV-004 foundations, FR-SED-001/FR-SED-002 support; BR-001..BR-005/BR-018/BR-019/BR-021..BR-025; NFR-005/NFR-008/NFR-009/NFR-015.

| Planned sprint | Required outcome scope |
| --- | --- |
| [P04-S01](Phase_04_Inventory_Core_and_Stock_Integrity/P04-S01_Balances_Movements_and_Opening_Stock.md) | Implement balance identity/known-zero reads, whole-unit/Long arithmetic, immutable physical contributions, first-use/currency provenance and operator-only positive virgin opening stock; support minimal auditable isolated fixtures. |
| [P04-S02](Phase_04_Inventory_Core_and_Stock_Integrity/P04-S02_Atomic_Posting_Idempotency_and_Concurrency.md) | Complete the durable accepted-operation/canonical-intent coordinator, bounded body/commit protocol, conditional inventory primitives, read-only lookup and application-level recovery/marker lifecycle. |

**Required capability/verification handoff:**

1. Independent scans explain H/R/A from accepted sources and immutable physical effects; virgin-zero views create no stock row on GET. A real opening is atomic, repeatable and guarded against duplicate first use.
2. Opening/service harness tests observe actual rollback after intermediate writes, unique/conditional contention, same-key accepted replay/conflict and commit/response ambiguity. No pending/failed claim, business TTL, fake action or direct balance repair is introduced.
3. The runner obeys document 31's budgets/order and owns late in-flight cleanup. Accepted old-revision replay is distinct from new-command admission; no later denial/absent lookup declares original no-effect.
4. Client coordinator/markers, epoch isolation and accepted-versus-refresh/unknown presentation are wired for implemented paths. Each later source action must add its own atomic/effect/replay/race assertions; mechanism verification is not all-thirteen-action completion.

**Verification bindings:** V31-01/V31-05/V31-06/V31-09/V31-15/V31-16; V34-07/V34-13/V34-19/V34-21; relevant V32 identity/target assertions. AS-004/AS-005/AS-015/AS-016 are extended by consumers.

**Output to dependent work:** Verified stock/posting/recovery primitives and auditable opening fixtures. No public opening/seed/reset route or final public sample is implied.

### 7.6 P05 - Purchasing and receiving

[Owning phase plan](Phase_05_Purchasing_and_Receiving/00_Phase_Plan.md).

**Entry capabilities:** P02-P04 security/masters/stock/coordinator capabilities are ready; supplier/receiving-bin scope and private currency are explicit.

**Owning specifications:** [14](../14_Product_Catalog_Spec.md), [15](../15_Suppliers_and_Customers_Spec.md), [16](../16_Warehouses_and_Bins_Spec.md), [17](../17_Inventory_Balances_Movements_and_Audit_Spec.md), [18](../18_Purchase_Orders_and_Partial_Receiving_Spec.md), [28](../28_Web_Routes_Screens_and_Form_Behavior.md), [29](../29_Data_Model_Spec.md), [30](../30_API_Contract_Spec.md), [31](../31_Inventory_Transactions_Concurrency_and_Idempotency.md), [34](../34_Testing_Strategy_and_Test_Data.md). FR-PUR-001..FR-PUR-006; BR-002/BR-006..BR-008/BR-018/BR-021..BR-024.

| Planned sprint | Required outcome scope |
| --- | --- |
| [P05-S01](Phase_05_Purchasing_and_Receiving/P05-S01_Purchase_Order_Drafts_Issue_and_Cancellation.md) | Implement purchase Draft editing/identity/snapshots, issue/expectation/currency lock and eligible unreceived cancellation with exact API/UI lifecycle. |
| [P05-S02](Phase_05_Purchasing_and_Receiving/P05-S02_Partial_Receipts_Bin_Placement_and_Remainder_Closure.md) | Implement partial/final receipts/placement review, progress/history and complete reasoned remainder closure through the shared atomic coordinator. |

**Required capability/verification handoff:**

1. Issue records expectation without physical stock; only quantities received now become bin stock. Total intake cannot exceed remaining receivable in ordinary or overlapping requests.
2. Posted receipt/progress/movements/accepted evidence agree or all abort. Invalid/inactive/foreign/wrong-warehouse bins reject without partial effects.
3. Cancel is limited to eligible unreceived states; partial remainder closure retains original ordered/received/closed quantities and adds no physical movement. Draft/Cancelled arithmetic remainder is not falsely reported as open incoming.
4. Real UI/API assertions cover partial/final progression, immutable costs/snapshots, old accepted-key replay, close/cancel/receive races and review/error/unknown feedback.

**Verification bindings:** V34-08/V34-13/V34-19/V34-21; V31-01/V31-04/V31-05/V31-06; AS-001-C01/AS-001-C02/AS-001-C05, AS-002 and applicable AS-005/AS-017.

**Output to dependent work:** Complete auditable purchase-to-receipt workflow and real incoming facts for downstream reports; no accounting/tax invoice module.

### 7.7 P06 - Sales orders and reservations

[Owning phase plan](Phase_06_Sales_Orders_and_Reservations/00_Phase_Plan.md).

**Entry capabilities:** P02-P04 owner/customer/product/bin/allocation/control/recovery foundations are ready. Real available stock comes from auditable opening or P05 receipts, not patched fixtures.

**Owning specifications:** [07](../07_State_Management_Architecture.md), [14](../14_Product_Catalog_Spec.md), [15](../15_Suppliers_and_Customers_Spec.md), [16](../16_Warehouses_and_Bins_Spec.md), [17](../17_Inventory_Balances_Movements_and_Audit_Spec.md), [19](../19_Sales_Orders_and_Reservations_Spec.md), [20](../20_Picking_and_Shipment_Confirmation_Spec.md), [28](../28_Web_Routes_Screens_and_Form_Behavior.md), [29](../29_Data_Model_Spec.md), [30](../30_API_Contract_Spec.md), [31](../31_Inventory_Transactions_Concurrency_and_Idempotency.md), [34](../34_Testing_Strategy_and_Test_Data.md). FR-SAL-001..FR-SAL-004; BR-001/BR-006/BR-009/BR-012/BR-019/BR-021..BR-024.

| Planned sprint | Required outcome scope |
| --- | --- |
| [P06-S01](Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md) | Implement sales Draft forms, customer/address/price snapshots, single fulfillment warehouse and reviewed confirmation entry/detail flow. |
| [P06-S02](Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md) | Implement exact server allocation preview/confirmation, complete reservations/shortages/timeline and eligible cancellation/release; expose the frozen allocation contract consumed by picking. |

**Required capability/verification handoff:**

1. Full order confirmation reserves all lines from the one selected warehouse or leaves Draft and all balances/commitments unchanged with line shortages.
2. Actual deterministic allocation/preview freshness, candidate changes, bounds and first/absent balance cases match documents 19/31. No hidden cross-warehouse or partial fulfillment fallback.
3. Real last-unit overlap has one winner; source/reservations/events/lock/accepted identity reconcile with no orphan losing allocation or physical movement for confirmation.
4. Draft/Confirmed cancellation behavior releases only its own commitments. Picked-return integration is handed explicitly to P07, not omitted or simulated; commercial snapshot and recovery UI checks pass for implemented flows.

**Verification bindings:** V34-09/V34-13/V34-19/V34-21; V31-01/V31-02/V31-03/V31-05/V31-07; AS-003/AS-004, applicable AS-005/AS-006 and AS-017-C05.

**Output to dependent work:** Frozen complete order allocations/reservations and cancellation services ready for actual picking/shipment.

### 7.8 P07 - Picking and shipments

[Owning phase plan](Phase_07_Picking_and_Shipments/00_Phase_Plan.md).

**Entry capabilities:** P06's confirmed orders and exact reservations/allocation contract are ready, alongside P04 atomic/source/effect/recovery primitives.

**Owning specifications:** [15](../15_Suppliers_and_Customers_Spec.md), [17](../17_Inventory_Balances_Movements_and_Audit_Spec.md), [19](../19_Sales_Orders_and_Reservations_Spec.md), [20](../20_Picking_and_Shipment_Confirmation_Spec.md), [28](../28_Web_Routes_Screens_and_Form_Behavior.md), [29](../29_Data_Model_Spec.md), [30](../30_API_Contract_Spec.md), [31](../31_Inventory_Transactions_Concurrency_and_Idempotency.md), [34](../34_Testing_Strategy_and_Test_Data.md). FR-FUL-001..FR-FUL-004 and completion of FR-SAL-003/FR-SAL-004; BR-010..BR-012/BR-018/BR-019/BR-021..BR-023.

| Planned sprint | Required outcome scope |
| --- | --- |
| [P07-S01](Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md) | Implement pick queue/list/full acknowledgement, unchanged H/R preparation and complete original-bin return acknowledgement for picked-order cancellation. |
| [P07-S02](Phase_07_Picking_and_Shipments/P07-S02_Shipment_Posting_Tracking_and_History.md) | Implement full shipment confirmation, optional tracking, exact own-reservation consumption, linked immutable shipment/history and customer/order navigation. |

**Required capability/verification handoff:**

1. Picking changes preparation state only. Cancelled picked goods follow the real return acknowledgement contract and release only the order's reservation; there is no fake positive return movement.
2. Full shipment reduces both own reserved and on-hand exactly once and cannot consume another order's stock. Shipped cancellation/new terminal shipment is rejected.
3. Ship/cancel/pick races yield one valid source/effect outcome. Old accepted replay and response-loss recovery do not repeat software or physical shipment.
4. Pick/shipment screens and histories are usable, scoped and truthful through read/error/accepted/unknown states; full receive-to-ship arithmetic and historical price preservation can now be exercised.

**Verification bindings:** V31-01/V31-05/V31-07; V34-10/V34-13/V34-19/V34-21; AS-001-C03/AS-001-C04/AS-001-C07, AS-005/AS-006 and relevant AS-009/AS-017.

**Output to dependent work:** Complete sales-to-shipment workflow with immutable physical evidence; returns, partial shipment and split fulfillment stay excluded.

### 7.9 P08 - Inter-warehouse transfers

[Owning phase plan](Phase_08_Inter_Warehouse_Transfers/00_Phase_Plan.md).

**Entry capabilities:** P03 location/plan controls and P04 available-stock/posting primitives are ready. Real valid Pro transition/service is available before new transfer mutation; two distinct active warehouses have been lawfully created.

**Owning specifications:** [16](../16_Warehouses_and_Bins_Spec.md), [17](../17_Inventory_Balances_Movements_and_Audit_Spec.md), [21](../21_Inter_Warehouse_Transfers_Spec.md), [24](../24_Subscription_Plans_and_Simulated_Billing_Spec.md), [28](../28_Web_Routes_Screens_and_Form_Behavior.md), [29](../29_Data_Model_Spec.md), [30](../30_API_Contract_Spec.md), [31](../31_Inventory_Transactions_Concurrency_and_Idempotency.md), [34](../34_Testing_Strategy_and_Test_Data.md). FR-TRF-001..FR-TRF-004; BR-002/BR-013/BR-014/BR-021..BR-024/BR-026/BR-027.

| Planned sprint | Required outcome scope |
| --- | --- |
| [P08-S01](Phase_08_Inter_Warehouse_Transfers/P08-S01_Transfer_Drafts_Source_Allocation_and_Dispatch.md) | Implement Pro transfer Draft allocations, full source dispatch and Draft-only cancellation with current warehouse/plan/available-stock controls. |
| [P08-S02](Phase_08_Inter_Warehouse_Transfers/P08-S02_In_Transit_Stock_and_Destination_Receiving.md) | Implement unavailable in-transit state, full valid destination placement/receipt, immutable two-leg history and authorized replay/read behavior. |

**Required capability/verification handoff:**

1. Dispatch consumes available source H only and creates equivalent unavailable transit; destination H is unchanged until full receipt.
2. Receipt adds the full matching destination quantity exactly once; source/destination/bin/workspace checks and accepted contribution identities hold. Per-product H plus transit is conserved.
3. Starter direct new mutation is denied, while current-authorized historical accepted replay after valid downgrade is not treated as a new operation. Draft/In Transit both participate in unfinished/plan controls.
4. No after-dispatch cancel/delete/reverse/write-off or partial-receipt path is introduced. Real dispatch/receipt/contention/replay/failure/UI assertions pass.

**Verification bindings:** V31-01/V31-05/V31-08/V31-12; V34-11/V34-13/V34-16/V34-21; AS-007 and relevant AS-005/AS-011/AS-012.

**Output to dependent work:** Complete Pro transfer lifecycle and transit/history facts for dashboard/report/plan integration.

### 7.10 P09 - Stock counts and adjustments

[Owning phase plan](Phase_09_Stock_Counts_and_Adjustments/00_Phase_Plan.md).

**Entry capabilities:** P03 eligibility and P04 balances/first-use/freshness/control/coordinator primitives are ready; count fixtures have genuine stock/reservation provenance.

**Owning specifications:** [12](../12_Authentication_Workspace_and_Profile_Spec.md), [16](../16_Warehouses_and_Bins_Spec.md), [17](../17_Inventory_Balances_Movements_and_Audit_Spec.md), [22](../22_Stock_Counts_and_Adjustments_Spec.md), [28](../28_Web_Routes_Screens_and_Form_Behavior.md), [29](../29_Data_Model_Spec.md), [30](../30_API_Contract_Spec.md), [31](../31_Inventory_Transactions_Concurrency_and_Idempotency.md), [34](../34_Testing_Strategy_and_Test_Data.md). FR-CNT-001..FR-CNT-004; BR-003/BR-005/BR-015..BR-018/BR-021..BR-024.

| Planned sprint | Required outcome scope |
| --- | --- |
| [P09-S01](Phase_09_Stock_Counts_and_Adjustments/P09-S01_Bin_Counts_Variance_Review_and_Stale_Balances.md) | Implement bin/product scope, expected/count entry, durable balance generations, variance review, stale feedback and explicit recount without hidden refresh of owner intent. |
| [P09-S02](Phase_09_Stock_Counts_and_Adjustments/P09-S02_Adjustment_Posting_Reservation_Guards_and_Audit.md) | Implement justified posting, blocking-order reservation floors, nonzero movements and genuine zero-variance completion under the same atomic/retry protocol. |

**Required capability/verification handoff:**

1. Changes after capture/review, including away-and-back/reserved-only/absent-row cases, are detected by the defined durable freshness boundary, not just equal quantities.
2. Posting below reservations identifies authorized blockers and leaves state unchanged. Nonzero variance needs reason and exactly matching contribution; valid zero is not blank.
3. Zero-variance post has accepted source/freshness/currency-lock behavior but no zero movement. Faults/replay/cancel/review/post races preserve source and stock coherence.
4. UI review/recount/floor/unknown feedback and independent physical/timeline reconciliation pass without direct balance patching.

**Verification bindings:** V31-01/V31-05/V31-09/V31-10/V31-12; V34-12/V34-13/V34-21; AS-008 and AS-001-C06, plus relevant AS-005/AS-015.

**Output to dependent work:** Complete count/adjustment workflow and generation/evidence facts for integrated conservation and restoration.

### 7.11 P10 - Dashboard, inventory and reports

[Owning phase plan](Phase_10_Dashboard_Inventory_and_Reports/00_Phase_Plan.md).

**Entry capabilities:** P04 inventory and P05/P07/P08/P09 source/effect facts needed by the complete metrics are available; shared query/access/plan/encoding controls exist and C32-01 report-oracle reconciliation is resolved for the affected implementation.

**Owning specifications:** [07](../07_State_Management_Architecture.md), [14](../14_Product_Catalog_Spec.md), [17](../17_Inventory_Balances_Movements_and_Audit_Spec.md), [18](../18_Purchase_Orders_and_Partial_Receiving_Spec.md), [21](../21_Inter_Warehouse_Transfers_Spec.md), [23](../23_Dashboard_Reports_and_CSV_Export_Spec.md), [24](../24_Subscription_Plans_and_Simulated_Billing_Spec.md), [28](../28_Web_Routes_Screens_and_Form_Behavior.md), [29](../29_Data_Model_Spec.md), [30](../30_API_Contract_Spec.md), [31](../31_Inventory_Transactions_Concurrency_and_Idempotency.md), [32](../32_Seed_Data_and_Demo_Dataset_Spec.md), [34](../34_Testing_Strategy_and_Test_Data.md), [35](../35_Deployment_and_Environment_Standards.md). FR-INV-001..FR-INV-003, FR-DSH-001/FR-DSH-002, FR-REP-001..FR-REP-003, shared FR-APP-002; BR-001/BR-002/BR-026; NFR-010/NFR-017.

| Planned sprint | Required outcome scope |
| --- | --- |
| [P10-S01](Phase_10_Dashboard_Inventory_and_Reports/P10-S01_Inventory_Search_Dashboard_Metrics_and_Drilldowns.md) | Complete inventory known-zero/search/filter behavior, warehouse-scoped metrics/recent movements and matching drilldown navigation with correct SKU/pair/document granularities. |
| [P10-S02](Phase_10_Dashboard_Inventory_and_Reports/P10-S02_Operational_Reports_Filters_and_CSV_Export.md) | Complete current inventory/low stock/outstanding purchase/movement reports, date/time/sort/page observations and bounded private Pro matching CSV preparation/delivery. |

**Required capability/verification handoff:**

1. Independent metrics and legal incoming9/known-zero/transit fixtures match current authorized server observations; filters and dashboard links preserve their agreed meaning.
2. Matching26 produces page25+1 and complete eligible 26-row export, with stable documented order and no foreign/excluded rows. Search/date/timezone/beyond-page/invalid input handling is exact.
3. Local API/browser tests cover safe CSV encoding, Pro/Starter/demo denials, all matching rows, row/byte/time/permit bounds and final eligibility checkpoint; failure/partial download is never success.
4. Actual provider uncompressed Content-Length/transform and deployed workload assertions remain explicit P13 bindings if not yet available. They are NOT RUN until measured, and FR-REP-003 is not globally verified by local delivery alone.

**Verification bindings:** V31-14; V32-10; V34-14/V34-15/V34-18/V34-22; V35-10/V35-13 on the actual target. AS-013/AS-017 and relevant AS-010/AS-011.

**Output to dependent work:** Complete operational views/export implementation plus explicit remaining deployment-byte/workload evidence, without valuation/accounting/forecasting additions.

### 7.12 P11 - Plans, public demo and landing page

[Owning phase plan](Phase_11_Plans_Public_Demo_and_Landing_Page/00_Phase_Plan.md).

**Entry capabilities:** Earlier operational services/screens are complete enough to produce the canonical sample and real captures. Shared plan controls already protect earlier consumers; public/private route/projection boundaries exist.

**Owning specifications:** [12](../12_Authentication_Workspace_and_Profile_Spec.md), [13](../13_Security_Privacy_and_Workspace_Isolation.md), [21](../21_Inter_Warehouse_Transfers_Spec.md), [23](../23_Dashboard_Reports_and_CSV_Export_Spec.md), [24](../24_Subscription_Plans_and_Simulated_Billing_Spec.md), [25](../25_Public_Landing_Page_and_Read_Only_Demo_Spec.md), [28](../28_Web_Routes_Screens_and_Form_Behavior.md), [29](../29_Data_Model_Spec.md), [30](../30_API_Contract_Spec.md), [31](../31_Inventory_Transactions_Concurrency_and_Idempotency.md), [32](../32_Seed_Data_and_Demo_Dataset_Spec.md), [34](../34_Testing_Strategy_and_Test_Data.md), [35](../35_Deployment_and_Environment_Standards.md), [36](../36_Monitoring_Backup_and_Recovery.md). FR-PLN-001..FR-PLN-004, FR-DEM-001..FR-DEM-003, FR-PUB-001..FR-PUB-003, FR-SED-001/FR-SED-002; BR-026/BR-027; NFR-014/NFR-015.

| Planned sprint | Required outcome scope |
| --- | --- |
| [P11-S01](Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S01_Plan_Enforcement_Simulated_Changes_and_Downgrade_Guards.md) | Finish plan/benefit/usage/billing UI and end-to-end simulated changes, specific downgrade blockers, historical reads and races using the one shared foundation service. |
| [P11-S02](Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S02_Seeded_Pro_Demo_Read_Only_Access_and_Data_Redaction.md) | Complete guarded sample plan/apply/verify and fixed read-only public projections across both sample warehouses, full manifest/preservation/prefix/recovery verification and publication gating. |
| [P11-S03](Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S03_Landing_Page_Pricing_FAQ_and_Application_Screenshots.md) | Complete accurate product/benefits/workflow/plans/FAQ content, real demo/sign-in links and actual WebP dashboard/inventory/sales captures from the verified sample. |

**Required capability/verification handoff:**

1. Starter/Pro inclusion/denial and slot races are coherent across all consumers; downgrade requires exactly one active warehouse and no Draft/In Transit transfers, retains history and permits authorized accepted-result reconciliation.
2. Canonical unedited sample matches document 32's 34 accepted operations, 30 physical movements and all prescribed counts/oracles. Reruns/prefix recovery preserve edits/private credentials and never fake a completion posting.
3. Public sample uses fixed active demo/Pro identity, synthetic redaction and visible read-only context. Direct writes/CSV are denied; owner cookie/guessed ID cannot elevate demo. Seed apply runs unpublished through explicit operator mode.
4. Landing captures are real seeded application WebP evidence, not mockups. Copy accurately describes simulated billing/POC behavior and required entry points work.

**Verification bindings:** All applicable V32-01..V32-12; V31-12/V31-13; V34-16/V34-17/V34-20/V34-24; V35-07; applicable V36-12 only through authorized synthetic reset rehearsal. AS-010..AS-012/AS-016/AS-017.

**Output to dependent work:** Complete portfolio experience and coherent sample, ready for full integrated qualification. No live payment, sample owner login or automatic destructive refresh.

### 7.13 P12 - End-to-end verification and hardening

[Owning phase plan](Phase_12_End_to_End_Verification_and_Hardening/00_Phase_Plan.md).

**Entry capabilities:** Included operational/public UI/API flows and seed manifest are integrated; task-level verification exists, real assertion bindings/fixtures are available and remaining target-specific checks are identified.

**Owning specifications:** [07](../07_State_Management_Architecture.md), [08](../08_UI_UX_Guidelines.md), [10](../10_User_Journeys_and_Acceptance_Criteria.md), [13](../13_Security_Privacy_and_Workspace_Isolation.md), [26](../26_Design_Tokens.md), [27](../27_Shared_Component_Spec.md), [28](../28_Web_Routes_Screens_and_Form_Behavior.md), [29](../29_Data_Model_Spec.md), [30](../30_API_Contract_Spec.md), [31](../31_Inventory_Transactions_Concurrency_and_Idempotency.md), [32](../32_Seed_Data_and_Demo_Dataset_Spec.md), [33](../33_Development_and_Agent_Coding_Standards.md), [34](../34_Testing_Strategy_and_Test_Data.md), [35](../35_Deployment_and_Environment_Standards.md), [36](../36_Monitoring_Backup_and_Recovery.md), [37](../37_Requirements_Traceability_Matrix.md). All 102 requirements and all 114 child criteria, with particular NFR-005..NFR-012/NFR-017/NFR-018 integration responsibility.

| Planned sprint | Required outcome scope |
| --- | --- |
| [P12-S01](Phase_12_End_to_End_Verification_and_Hardening/P12-S01_Workflow_Concurrency_Security_and_Traceability_Verification.md) | Reconcile cross-feature workflows, authorization/plan/linked-resource/archive/currency races, real rollback/last-unit/idempotency/unknown recovery and requirements-to-actual-test/evidence associations. |
| [P12-S02](Phase_12_End_to_End_Verification_and_Hardening/P12-S02_Responsive_Accessibility_Performance_and_Release_Readiness.md) | Verify declared browser/layout/keyboard/AT/visual/dirty-navigation/download states and representative/boundary workload/resource behavior; fix defects and complete release-readiness review. |

**Required capability/verification handoff:**

1. All AS families have independent actual child/assertion bindings; real replica-set overlap/faults and application recovery/epoch/lifetime cases pass for implemented code. Mechanism-only mocks cannot close acceptance.
2. Applicable browser/native/AT/layout/reflow/contrast/focus cases have actual recorded matrix coverage, including meaningful loading/empty/error/dirty/accepted-refresh-failed/unknown behavior.
3. W34-S/W34-R/W34-L and relevant transport/export boundaries are measured against owning budgets on their named environments. No arbitrary capacity/SLA or free-tier assumption is used.
4. Required phase-scope defects and checks pass. Only explicitly identified P13 target/operator/release obligations may remain open for the handoff; no unclassified product defect or waived FAIL/NOT RUN is a release candidate.

**Verification bindings:** Applicable V31-01..V31-17, V32-01..V32-12, V33-01..V33-08 and V34-01..V34-24, with D35/D36 checks executed or explicitly carried to P13. AS-001..AS-018 remain independent.

**Output to dependent work:** A qualified integration candidate, actual defect/evidence record and precise remaining deployed/operational checks; no release-ready claim before P13.

### 7.14 P13 - Deployment and portfolio release

[Owning phase plan](Phase_13_Deployment_and_Portfolio_Release/00_Phase_Plan.md).

**Entry capabilities:** P12 candidate and valid unchanged evidence exist; actual deployment/operator actions are authorized and the target/network/secrets/cost/custody choices required by documents 35/36 have been established.

**Owning specifications:** [03](../03_Tech_Stack.md), [04](../04_Project_Structure.md), [12](../12_Authentication_Workspace_and_Profile_Spec.md), [13](../13_Security_Privacy_and_Workspace_Isolation.md), [24](../24_Subscription_Plans_and_Simulated_Billing_Spec.md), [25](../25_Public_Landing_Page_and_Read_Only_Demo_Spec.md), [29](../29_Data_Model_Spec.md), [30](../30_API_Contract_Spec.md), [31](../31_Inventory_Transactions_Concurrency_and_Idempotency.md), [32](../32_Seed_Data_and_Demo_Dataset_Spec.md), [33](../33_Development_and_Agent_Coding_Standards.md), [34](../34_Testing_Strategy_and_Test_Data.md), [35](../35_Deployment_and_Environment_Standards.md), [36](../36_Monitoring_Backup_and_Recovery.md), [37](../37_Requirements_Traceability_Matrix.md). NFR-001/NFR-002/NFR-005/NFR-011..NFR-018 and all requirements' remaining actual-host/release branches.

| Planned sprint | Required outcome scope |
| --- | --- |
| [P13-S01](Phase_13_Deployment_and_Portfolio_Release/P13-S01_Production_Configuration_Deployment_Backup_and_Restore.md) | Qualify same-origin compiled native deployment, explicit owner/schema/seed procedures, proxy/session/headers/CSV byte integrity and one-open-instance maintenance rollout; perform supported encrypted backup/clean restore/security/tail and rollback rehearsal. |
| [P13-S02](Phase_13_Deployment_and_Portfolio_Release/P13-S02_Release_Smoke_Checks_Demo_Walkthrough_and_Handoff.md) | Run authorized release smoke/demo walkthrough, finish exact-target private/public/screenshot checks, reconcile all task/criterion/check/evidence records and provide operator/developer handoff. |

**Required capability/verification handoff:**

1. One authoritative open API instance serves one verified HTTPS origin with actual proxy/IP/session/CSRF/header/static/API behavior and persistent DB state. No automatic open-to-open overlap violates process-local admission assumptions.
2. CSV is complete and uncompressed with byte-verifiable Content-Length through the actual edge; resource/rate/deadline/cold-start limits are recorded. Unsupported transformation/target behavior blocks that release, not the contract.
3. Actual encrypted backup with independent custody and clean guarded restoration passes full source/stock/accepted-identity/security reconciliation. RPO/RTO are measured, not inferred; old-prefix equality cannot authorize posting while later accepted/physical tail remains unresolved.
4. Compatible rollback, credential/session handling, supported operator procedures and safe logs/health are verified on appropriate isolated targets. No destructive test/reset runs on private data.
5. Every included requirement/child/task/required check and phase exit agrees with actual evidence and consolidated records. Required FAIL/NOT RUN, missing ownership, unsafe target or unresolved stock/security state remains open; no deployment/portfolio completion is claimed around it.

**Verification bindings:** Applicable V35-01..V35-18 and V36-01..V36-16, carried V31/V32/V33/V34 obligations and AS-018-C01..AS-018-C07; actual smoke includes relevant AS-010/AS-014/AS-016/AS-017.

**Output to dependent work:** The authorized POC release plus complete actual operational/evidence/dependency handoff, or an explicit scoped remaining blocker if qualification cannot complete.

## 8. Release requirement coverage by capability

This is a routing summary, not a second traceability matrix. D02 owns requirement text, D10 child criteria and D37 actual associations. Every listed feature still inherits current authorization, exact validation, D31 controls, truthful UI and appropriate verification.

### 8.1 Functional coverage

| Requirement family | Primary implementation / supporting gates |
| --- | --- |
| FR-ACC-001..FR-ACC-004 | P02 owner/session/settings; P04 first-posting/currency integration; P13 actual provisioning/session target |
| FR-CAT-001..FR-CAT-003 | P03-S01; downstream snapshot/use/archive races in consumers/P12 |
| FR-CON-001..FR-CON-002 | P03-S02; purchasing/sales/shipment historical links and P12 |
| FR-WHS-001..FR-WHS-002 | P03-S03; P02 shared plan service, downstream archive/usage races and P11 integration |
| FR-INV-001..FR-INV-004 | P04 authoritative core/opening; P05/P08 facts; P10 complete queries; P11 sample |
| FR-PUR-001..FR-PUR-006 | P05; P04 shared controls and P10 expectation/report integration |
| FR-SAL-001..FR-SAL-004 | P06; P07 picked-return/shipment integration |
| FR-FUL-001..FR-FUL-004 | P07; P06 allocation contract and preserved history |
| FR-TRF-001..FR-TRF-004 | P08; early Pro/slot controls, P11 history/downgrade integration |
| FR-CNT-001..FR-CNT-004 | P09; P04 freshness/first-use/retry, P12 conservation |
| FR-DSH-001..FR-DSH-002 | P10-S01; real source lifecycle and scoped navigation |
| FR-REP-001..FR-REP-003 | P10-S02; P11 plan/demo integration and P13 actual CSV edge/workload |
| FR-PLN-001..FR-PLN-004 | P02 supporting authoritative service, early consumer guards; P11 complete UI/usage/changes/history/races |
| FR-PUB-001..FR-PUB-003 | P11-S03 real content/captures/entry points; P12/P13 actual release checks |
| FR-DEM-001..FR-DEM-003 | Early fixed projection/access boundaries; P11 complete manifest/read-only public experience; P13 publication |
| FR-APP-001..FR-APP-003 | P02 shared shell/list/form/review/outcome patterns; every domain consumer; P12 complete route/UI matrix |
| FR-SED-001..FR-SED-002 | P04 auditable setup support; P11 exact sample modes/reruns/prefix preservation; P13 actual operator/restore checks |

### 8.2 Business-rule coverage

| Rule group | First implementation and integrated responsibility |
| --- | --- |
| BR-001/BR-002 | P04 stock definitions; P05/P08 expectation/transit; P10 metrics and P12 reconciliation |
| BR-003/BR-004 | P01 contracts/Long/conversion boundary; every form/service/write and P12 numeric vectors |
| BR-005 | P02 settings/monetary-data guards; P04 and each qualifying posting/currency race; zero count in P09 |
| BR-006 | P03 master/snapshot primitives; P05/P06/P07 saved historical values |
| BR-007/BR-008 | P05 partial bounds, eligible cancellation/full remainder closure and races |
| BR-009..BR-012 | P06/P07 whole reservation, preparation/no deduction, own shipment and release/return boundaries |
| BR-013/BR-014 | P08 complete legs/conservation/Draft-only cancellation, P11 historical access |
| BR-015..BR-017 | P09 durable freshness/reservation floor/accepted zero count |
| BR-018/BR-019 | P04 immutable physical evidence/separate commitments, every source consumer and D36 reconciliation |
| BR-020 | P03 archive predicates; every source admission/use writer and P12 real overlaps |
| BR-021..BR-023 | P01/P02 transaction/control foundation, P04 durable runner, all thirteen actions and non-keyed mutation protocol |
| BR-024/BR-025 | P01 actual constraints; P02 scope, P03 linked identity, P04 first-row controls, every consumer |
| BR-026/BR-027 | P02 service, P03/P08/P10 early enforcement and P11 complete usage/downgrade/replay integration |

### 8.3 Quality and operational coverage

| Requirements | First delivery and required later qualification |
| --- | --- |
| NFR-001..NFR-004 | P01 typed boundaries; P02 real sessions/CSRF/access/config; every feature; P13 proxy/native/target |
| NFR-005 | P01 real replica set, P04 runner and all consumer races/faults; P12 integrated evidence |
| NFR-006..NFR-008 | P02 UI/state/access epochs; every screen; P12 browser/layout/keyboard/AT/recovery |
| NFR-009/NFR-010 | P04 history, source consumers and P10 reports/CSV; P13 actual transfer bytes |
| NFR-011/NFR-012 | P01 selected strict package/test architecture, all implementation tasks, P12 actual integrated verification |
| NFR-013/NFR-014 | P01/P02 fail-closed secret/config/isolation; P11 redacted sample; P13 actual same-origin/operational hygiene |
| NFR-015 | P04 setup controls, P11 seed preservation/identity/prefix, P13 operator publication/restore |
| NFR-016 | Recovery architecture with P04; P13 D35/D36 health/log/custody/clean restore/security/tail checks |
| NFR-017 | D34 declared data/budgets; P10 bounds, P12/P13 measured workload/native/host/recovery limits |
| NFR-018 | P00 traceability/control plan, every task's real evidence/records, P12/P13 full release reconciliation |

A requirement remains open until all its applicable supporting/primary/integration/operational bindings pass. Completing a feature sprint does not turn a still-unrun deployed CSV, native browser, restored-session or tail-resolution check into PASS.

## 9. Verification strategy and acceptance progression

Use [34_Testing_Strategy_and_Test_Data.md](../34_Testing_Strategy_and_Test_Data.md) for independent oracles, isolated real targets, suite scope and exact browser/workload definitions. Selected Vitest/Supertest/Playwright are executed only through actual implemented scripts/configs; inspect them first. No package install/build/test runs occur in this document request.

| Verification layer | Progression and required evidence |
| --- | --- |
| Contract/pure/component | P01 onward: runtime schemas/serialization/arithmetic/selection/state and accessible component behavior; mocks labeled and not substituted for DB/host/layout proof |
| Real persistence/API | P01 onward: raw BSON/validators/indexes/unique identities, authentic scope/session/plan/state and full transactional effects/abort |
| Contention/fault/retry | P04 and every action: actual overlap and failures after intermediate writes, unique/CAS controls, response loss/commit ambiguity and safe exact replay |
| Browser/manual experience | P02 and every consumer: real navigation/form/query/lifetime/outcome, loading/empty/error/keyboard/responsive behavior; P12 full matrix/AT scope |
| Seed/public safety | P04 support/P11 complete: fixed manifest/keys, no duplicate stock, preserved private/edit state, finite public projection and direct write/export denial |
| Workload/transport/native | P10/P12/P13: D34 representative/boundary profiles and actual D35 connection/request/CSV/native settings, with cold start separate |
| Backup/restore/security | P13: supported D36 route, trusted two-copy custody, actual clean isolated restore, independent invariants, fresh session/credential handling and coherent tail disposition |

Do not add arbitrary coverage percentages, throughput promises, default timeouts or broader browser claims. Use D34's independent F34 fixtures, canonical sample and W34-S/W34-R/W34-L profiles; actual current private data is not a destructive test fixture.

The proposal arithmetic fixture F34-01 is a useful integrated gate after P09: issue100, receive60, reserve/pick/ship30, close40, count29 yields H29/R0/A29/openPO0 and exactly +60/-30/-1 physical contributions, without an opening contribution in that fixture. It does not replace last-unit, transfer, fresh-zero/floor, scope/plan or failure branches.

All V31-01..V31-17, V32-01..V32-12, V33-01..V33-08, V34-01..V34-24, V35-01..V35-18 and V36-01..V36-16 retain their owning assertions and context. All AS-001..AS-018 child criteria require actual independent bindings under document 37. Family-level green status cannot hide missing branches.

Passing component/feature checks permits only the declared handoff. Missing required phase-scope checks keep that phase/task open. Later-environment checks must be explicitly assigned to their actual integration/release task, not silently waived. No release is DONE with applicable FAIL/NOT RUN or unresolved integrity/security conditions.

## 10. Known dependencies and risk handling

Use existing future control records, not this table as another status tracker. The current G37 register remains authoritative about its planning gaps. These are dependency constraints for task authors and later operators, not tasks checked by writing this plan.

| Dependency / risk | Required resolution and containment |
| --- | --- |
| Protocol/control/assigned sprint files absent | Author required files when requested; bind real tasks before execution. Do not fabricate IDs, scaffold placeholder trackers or claim documentation completed implementation |
| C32-01 / G37-03 | Correct the owning D23 report illustration before affected report implementation; use D32's legal incoming7+2=9 fixture, never a partially closed receivable PO |
| Shared plan/mutation controls delivered too late | P02 supporting foundation and real task associations precede consumers; no permissive temporary middleware, direct plan patch or duplicate P11 service |
| Archive/snapshot predicates without participating writers | Implement canonical full-scope guards and then test actual consumer races; a precheck or partial page cannot establish safety |
| Transaction/commit uncertainty hidden by retry | Follow D31 exact key/payload/read-result ordering and bounded cleanup; no replacement posting, fake rollback or operation TTL |
| Canonical sample applied before modules/public gating are ready | Keep unpublished, use exact guarded modes/prefix identities and normal services; preserve drift/private data, no startup reset |
| Browser/host/native/capacity assumed from metadata | Record actual D34/D35 evidence; unsupported checks stay NOT RUN, no unapproved dependency/provider/tier substitution |
| Upstream CSV compression/length behavior unqualified | Qualify actual edge bytes/encoding/Content-Length; if incompatible, reconcile supported configuration/target before release rather than weaken D23/D30 |
| Two open instances during rollout | Use D35's maintenance barrier and observed old-process/in-flight settlement; local limiter/export permits are not distributed safety |
| Missing keys/copies/consistent restore or lost accepted tail | D36 actual custody/clean restore/reconciliation/security/tail procedure; a coherent older prefix cannot authorize duplicate physical work |
| Secrets/private artifacts in evidence | Safe serializers/projections and restricted operator custody; no raw credentials/session/CSRF/keys/DTOs/dumps in Git or public screenshots |
| Scope creep or unsupported external action | Resolve scope/contracts first; keep cloud creation, deploy/push/merge/reset/purchase/messages within actual authorization and independent work moving |

For C32-01 specifically, the legal incoming9 case has one PO ordered10/received3/closed0 (open7) plus another ordered2/received0/closed0 (open2). Draft100 and genuinely Closed ordered8/received3/closed5 contribute zero. D29's lifecycle is not relaxed to preserve an older example. This request records that dependency and edits no D23/32/37 content.

A blocker identifies exact affected work, evidence needed to remove it and the next action. Continue unaffected authorized tasks when their dependencies are satisfied; do not mark a requirement DONE to make percentages green. Ask only for a material unresolved decision outside available sources/authorization, not repeated approval for routine reversible implementation.

## 11. Task authoring, evidence and session handoff

For each actual sprint task, bind requirement/child IDs, exact owning sections, prerequisites, implementation files and independent verification in document 37. Reuse services/contracts/UI primitives before introducing another module. Source layout, strict types and selected dependencies follow documents 03/04/[33](../33_Development_and_Agent_Coding_Standards.md).

A complete task crosses the relevant boundaries: authoritative service/storage/HTTP behavior plus its actual UI/operator consumer, errors, validation, access/plan and outcome handling. Avoid disconnected helper-only “completion,” hidden required TODOs or a duplicate domain engine in React.

Use the assigned branch/worktree and inspect Git status before edits. Preserve unrelated changes and existing secrets/data. No assumed main branch, automatic commit/push/merge, history rewrite, branch deletion or deployment policy is imported from the reference repositories. One active task per agent; delegation requires explicit authorization.

Run task-relevant checks and required exits, fix introduced failures and retain precise actual results. Reuse valid unchanged evidence with its revision/environment context; broaden/repeat only for a change, failure or unresolved gate. A mock/planned command/screenshot slot is not a passed check.

Sanitized evidence under the planned [Evidence guide](Evidence/README.md) records phase/task/requirement/assertion, revision/change context, date/environment, procedure/command, expected/actual and limitations. Private backup/config/session/credential material stays outside repository evidence under D35/D36. No evidence file is created by this authoring request.

During authorized implementation, update the owning sprint, phase summary, consolidated PROGRESS.md, affected specifications/decisions and document 37 as applicable. Before ending that session, update existing HANDOFF.md with active task, completed/remaining work, results/evidence, blockers, branch/worktree/revision and exact next action. This record-update requirement does not authorize creating those sibling files during current master-plan authoring.

## 12. Completion gate and current next work

The eventual release completion gate requires:

1. All included requirements and child criteria have real task/code/assertion/evidence associations, with no hidden unmet branch or contract reconciliation.
2. All thirteen accepted actions and the non-keyed mutation/access protocols meet their applicable atomicity/concurrency/replay/unknown-outcome rules.
3. Required private/public/plan/route/UI/browser/workload behaviors pass on their recorded contexts, including real sample captures and direct API denials.
4. Actual target/session/proxy/CSV/native/one-writer/backup/restore/security/tail requirements pass, with measured operational limits and honest POC restrictions.
5. Phase exits, sprint checkboxes, PROGRESS.md, decisions/blockers, release checklist, handoff and document 37 agree. Any required unrun/failed/unsafe/unknown condition remains explicit and open.

The next documentation work is to author the agreed protocol/schedule/templates/control/phase/sprint files as individually requested and establish their real atomic dependencies/bindings. This plan supplies their execution baseline; it does not generate them, start application work or choose an unbound task for an agent.

At this step, only this master plan is authored. Content/path/identifier/dependency consistency review is appropriate verification; no application check is claimed PASS. Its creation does not change phase status, satisfy release readiness or alter earlier documents' historical availability snapshots.


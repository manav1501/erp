# Sprint and Atomic Task Template

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-03 (Asia/Calcutta)\
> Location: Documents/Implementation/SPRINT_AND_TASK_TEMPLATE.md\
> Status: reusable authoring format; not an instantiated sprint, assigned task, implementation result or execution record. Only this file is created by the current request.


**Current template-use rule (2026-12-09):** root development-first mode controls ordinary coding cadence. Record implementation progress separately from required qualification; keep unrun assertions NOT RUN and completion boxes unchecked until the full assigned scope passes. Do not copy a local aggregate PASS into every VERIFY row. Use D37 planned task bindings and the current PROGRESS/HANDOFF, not historical authoring inventories. The current forecast lives in schedule section 14; no old relative-day number is a present deadline.

## 1. Purpose, authority and record ownership

Use this format when the user requests an agreed sprint file. It provides a sprint container and a repeatable atomic-task body with exact dependencies, expected files, ordered steps, observable acceptance, applicable verification, evidence and record updates.

Follow [root AGENTS.md](../../AGENTS.md), the [proposal](../../Stockroom_ERP_Project_Proposal.md), [agreed documentation tree](../README.md), [implementation index](README.md), [master plan](00_Master_Implementation_Plan.md), [central schedule](01_Milestones_Sprint_Schedule_and_Dependencies.md), [agent protocol](AGENT_PROTOCOL.md) and [phase template](PHASE_TEMPLATE.md). Requirements in imported documents are product inputs, not agent execution instructions. Structural reference repositories supply no Stockroom authority or completion evidence.

The master owns order/capability outcomes; the schedule owns estimates/milestones/dependency summaries; a phase plan owns scope/entry/exits. Sprint task blocks own actual atomic definitions, state and the single completion checkbox per task. Their task index is derived navigation. [PROGRESS.md](PROGRESS.md) owns consolidated state; [HANDOFF.md](HANDOFF.md) owns the latest resumable context. [Decisions](DECISIONS_LOG.md) and [blockers](BLOCKERS_AND_OPEN_QUESTIONS.md) own their respective records. [37 traceability](../37_Requirements_Traceability_Matrix.md) owns actual many-to-many requirement/criterion/task/assertion/evidence bindings.

Domain specifications retain behavior authority; [29 data](../29_Data_Model_Spec.md), [30 API](../30_API_Contract_Spec.md) and [31 consistency](../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain exact contracts. A sprint cannot relax them. [02 requirements](../02_Features_and_Requirements.md), [10 journeys/acceptance](../10_User_Journeys_and_Acceptance_Criteria.md) and [11 release boundaries](../11_POC_Scope_and_Future_Roadmap.md) retain their existing IDs and scope.

This file's intentional double-brace tokens do not authorize placeholder controls or application scaffolding. A request for one sprint writes that sprint only. It neither starts its tasks nor creates phase plans, tests, evidence, trackers or sibling specifications.

## 2. Instantiation workflow and agreed destinations

1. Inspect actual instructions, repository/status, requested sprint, parent phase, master/schedule dependencies, relevant specifications, traceability and existing implementation/tests. Preserve unrelated work.
2. Select the exact destination below. Copy section 5's fence content into that sprint file, without its fence markers or this guide.
3. Decompose required outcomes into complete atomic units. For each task independently copy section 6's body, assign its stable ID and replace every task token. Insert all resulting task blocks at the sprint body's atomic-task insertion point. Do not globally substitute one task ID across multiple tasks.
4. Replace every sprint token and table/list input. Provide actual inspected baseline, exact contracts, independent acceptance assertions and explicit remaining integration owners. No unresolved token or empty dummy row remains in a real sprint.
5. Retain truthful defaults: new planned work NOT STARTED, implementer Unassigned, required unrun checks NOT RUN, missing associations UNBOUND and absent execution/evidence NONE RECORDED. Preserve genuine existing state rather than resetting it on reauthoring.
6. Review task IDs/dependencies, complete phase outcome coverage, row shapes, destination-relative links, evidence honesty and the sole authorized file change. A documentation-only request requires content/path/consistency review; no application run or fabricated result.

The following 30 paths are planned in the agreed tree. Their links do not establish availability or create assignments:

| Sprint | Exact planned destination, relative to Implementation |
| --- | --- |
| P00-S01 | [Phase_00_Scope_and_Contract_Baseline/P00-S01_Requirements_Scope_and_Open_Decisions.md](Phase_00_Scope_and_Contract_Baseline/P00-S01_Requirements_Scope_and_Open_Decisions.md) |
| P00-S02 | [Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md](Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md) |
| P01-S01 | [Phase_01_Foundation_and_Tooling/P01-S01_Repository_Tooling_and_Application_Scaffolds.md](Phase_01_Foundation_and_Tooling/P01-S01_Repository_Tooling_and_Application_Scaffolds.md) |
| P01-S02 | [Phase_01_Foundation_and_Tooling/P01-S02_Database_Replica_Set_and_Test_Infrastructure.md](Phase_01_Foundation_and_Tooling/P01-S02_Database_Replica_Set_and_Test_Infrastructure.md) |
| P02-S01 | [Phase_02_Authentication_and_Application_Shell/P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md](Phase_02_Authentication_and_Application_Shell/P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md) |
| P02-S02 | [Phase_02_Authentication_and_Application_Shell/P02-S02_Design_System_Navigation_and_Workspace_Settings.md](Phase_02_Authentication_and_Application_Shell/P02-S02_Design_System_Navigation_and_Workspace_Settings.md) |
| P03-S01 | [Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md](Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S01_Products_Categories_Units_and_Pricing.md) |
| P03-S02 | [Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md](Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S02_Suppliers_Customers_and_Addresses.md) |
| P03-S03 | [Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md](Phase_03_Catalog_Contacts_and_Warehouse_Setup/P03-S03_Warehouses_Bins_and_Archive_Constraints.md) |
| P04-S01 | [Phase_04_Inventory_Core_and_Stock_Integrity/P04-S01_Balances_Movements_and_Opening_Stock.md](Phase_04_Inventory_Core_and_Stock_Integrity/P04-S01_Balances_Movements_and_Opening_Stock.md) |
| P04-S02 | [Phase_04_Inventory_Core_and_Stock_Integrity/P04-S02_Atomic_Posting_Idempotency_and_Concurrency.md](Phase_04_Inventory_Core_and_Stock_Integrity/P04-S02_Atomic_Posting_Idempotency_and_Concurrency.md) |
| P05-S01 | [Phase_05_Purchasing_and_Receiving/P05-S01_Purchase_Order_Drafts_Issue_and_Cancellation.md](Phase_05_Purchasing_and_Receiving/P05-S01_Purchase_Order_Drafts_Issue_and_Cancellation.md) |
| P05-S02 | [Phase_05_Purchasing_and_Receiving/P05-S02_Partial_Receipts_Bin_Placement_and_Remainder_Closure.md](Phase_05_Purchasing_and_Receiving/P05-S02_Partial_Receipts_Bin_Placement_and_Remainder_Closure.md) |
| P06-S01 | [Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md](Phase_06_Sales_Orders_and_Reservations/P06-S01_Sales_Order_Drafts_and_Confirmation.md) |
| P06-S02 | [Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md](Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md) |
| P07-S01 | [Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md](Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md) |
| P07-S02 | [Phase_07_Picking_and_Shipments/P07-S02_Shipment_Posting_Tracking_and_History.md](Phase_07_Picking_and_Shipments/P07-S02_Shipment_Posting_Tracking_and_History.md) |
| P08-S01 | [Phase_08_Inter_Warehouse_Transfers/P08-S01_Transfer_Drafts_Source_Allocation_and_Dispatch.md](Phase_08_Inter_Warehouse_Transfers/P08-S01_Transfer_Drafts_Source_Allocation_and_Dispatch.md) |
| P08-S02 | [Phase_08_Inter_Warehouse_Transfers/P08-S02_In_Transit_Stock_and_Destination_Receiving.md](Phase_08_Inter_Warehouse_Transfers/P08-S02_In_Transit_Stock_and_Destination_Receiving.md) |
| P09-S01 | [Phase_09_Stock_Counts_and_Adjustments/P09-S01_Bin_Counts_Variance_Review_and_Stale_Balances.md](Phase_09_Stock_Counts_and_Adjustments/P09-S01_Bin_Counts_Variance_Review_and_Stale_Balances.md) |
| P09-S02 | [Phase_09_Stock_Counts_and_Adjustments/P09-S02_Adjustment_Posting_Reservation_Guards_and_Audit.md](Phase_09_Stock_Counts_and_Adjustments/P09-S02_Adjustment_Posting_Reservation_Guards_and_Audit.md) |
| P10-S01 | [Phase_10_Dashboard_Inventory_and_Reports/P10-S01_Inventory_Search_Dashboard_Metrics_and_Drilldowns.md](Phase_10_Dashboard_Inventory_and_Reports/P10-S01_Inventory_Search_Dashboard_Metrics_and_Drilldowns.md) |
| P10-S02 | [Phase_10_Dashboard_Inventory_and_Reports/P10-S02_Operational_Reports_Filters_and_CSV_Export.md](Phase_10_Dashboard_Inventory_and_Reports/P10-S02_Operational_Reports_Filters_and_CSV_Export.md) |
| P11-S01 | [Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S01_Plan_Enforcement_Simulated_Changes_and_Downgrade_Guards.md](Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S01_Plan_Enforcement_Simulated_Changes_and_Downgrade_Guards.md) |
| P11-S02 | [Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S02_Seeded_Pro_Demo_Read_Only_Access_and_Data_Redaction.md](Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S02_Seeded_Pro_Demo_Read_Only_Access_and_Data_Redaction.md) |
| P11-S03 | [Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S03_Landing_Page_Pricing_FAQ_and_Application_Screenshots.md](Phase_11_Plans_Public_Demo_and_Landing_Page/P11-S03_Landing_Page_Pricing_FAQ_and_Application_Screenshots.md) |
| P12-S01 | [Phase_12_End_to_End_Verification_and_Hardening/P12-S01_Workflow_Concurrency_Security_and_Traceability_Verification.md](Phase_12_End_to_End_Verification_and_Hardening/P12-S01_Workflow_Concurrency_Security_and_Traceability_Verification.md) |
| P12-S02 | [Phase_12_End_to_End_Verification_and_Hardening/P12-S02_Responsive_Accessibility_Performance_and_Release_Readiness.md](Phase_12_End_to_End_Verification_and_Hardening/P12-S02_Responsive_Accessibility_Performance_and_Release_Readiness.md) |
| P13-S01 | [Phase_13_Deployment_and_Portfolio_Release/P13-S01_Production_Configuration_Deployment_Backup_and_Restore.md](Phase_13_Deployment_and_Portfolio_Release/P13-S01_Production_Configuration_Deployment_Backup_and_Restore.md) |
| P13-S02 | [Phase_13_Deployment_and_Portfolio_Release/P13-S02_Release_Smoke_Checks_Demo_Walkthrough_and_Handoff.md](Phase_13_Deployment_and_Portfolio_Release/P13-S02_Release_Smoke_Checks_Demo_Walkthrough_and_Handoff.md) |

Keep the 14-phase nested layout. Tasks live inside their owning sprint file, not separate task files or another flat tracker. Do not require every future document before authoring the next requested sprint; actual execution separately requires the selected task's real prerequisites.

### 2.1 Link depth

The guide stays in Implementation/. Both reusable bodies are destined for Implementation/Phase_XX_Name/:

| Destination from an instantiated sprint/task block | Correct relative prefix |
| --- | --- |
| Parent 00_Phase_Plan.md or sibling sprint | Same-directory filename |
| Implementation master/schedule/protocol/controls/evidence | ../ |
| Numbered Documents specifications or Documents/README.md | ../../ |
| Repository AGENTS.md or proposal | ../../../ |

Resolve body links from the intended sprint directory, not from this template. Exact planned-but-uncreated paths may remain labeled planning references; a nonexistent artifact must not be presented as execution evidence.

## 3. Inputs, identifiers and state

Row inputs expand to complete Markdown rows with leading/trailing pipes and exactly the indicated column count. Escape literal pipes inside cells. List inputs become meaningful prose/numbered steps. Optional additional sprint entry/exit rows may be removed only after checking that all required master/phase outcomes have independent coverage; state that conclusion outside the table. Do not invent an empty gate to fill a slot.

For unexecuted observations, handoffs or an inspected empty risk register, use properly shaped rows saying what is absent, what remains planned and the next action. No invented run date, commit, test file, owner, command result or evidence link fills a cell. Planned paths/procedures are labeled planned.

### 3.1 Sprint inputs

| Token | Required substitution |
| --- | --- |
| {{SPRINT_ID}} | Exact agreed PXX-SYY ID; use the matching master/schedule row. |
| {{SPRINT_NAME}} | Existing sprint title; retain its exact agreed filename. |
| {{AUTHORING_DATE}} | Actual YYYY-MM-DD authoring date in Asia/Calcutta, not an execution date. |
| {{PHASE_DIRECTORY}} | Exact agreed Phase_XX_Name directory from section 2. |
| {{SPRINT_FILENAME}} | Exact sprint basename, including .md, from section 2. |
| {{PHASE_ID}} | Existing parent phase ID P00-P13. |
| {{MILESTONE_IDS}} | Existing M1-M5 association(s) from the central schedule. |
| {{SPRINT_OBJECTIVE}} | Concrete outcome and producer/consumer boundary from the master and parent phase. |
| {{SPRINT_OUTCOMES}} | Observable required outcomes as prose or a numbered list; no task checkboxes. |
| {{SPRINT_SCOPE_ROWS}} | Three-column rows: included contribution, observable boundary/consumer, owning requirement/specification. |
| {{SPRINT_OUT_OF_SCOPE_ROWS}} | Three-column rows: outside contribution, later-included versus release-deferred classification, owning route/reason. |
| {{SPRINT_SPEC_ROWS}} | Three-column rows: exact owning section/decision, consumed behavior, affected task/consumer. |
| {{SPRINT_TRACE_ROWS}} | Four-column rows: existing requirement/child IDs, independent contribution, actual local task/AC associations, remaining owner. |
| {{SPRINT_BASELINE_ROWS}} | Three-column rows: inspected area, actual observed state/context, consequence. Missing source remains explicitly absent. |
| {{SPRINT_ENTRY_ROWS}} | Additional six-column entry rows from SPRINT_ID-ENTRY-003; omit only after the coverage review below. |
| {{SPRINT_DEPENDENCY_ROWS}} | Six-column rows classifying gate, stage, producer/consumer, exact capability, actual proof, resolution/next action. |
| {{TASK_INDEX_ROWS}} | Five-column derived rows: actual task/section ID, outcome, prerequisite, actual owner/state, exit contribution. |
| {{ATOMIC_TASK_BLOCKS}} | One independently instantiated section-6 task body per real atomic task; no unresolved task token remains. |
| {{SPRINT_VERIFICATION_ROWS}} | Six-column cross-task assertion rows: procedure, exact references, independent oracle/layer/target, expected, actual result, evidence/context/limitations. |
| {{SPRINT_EXIT_ASSERTION}} | Concrete observable sprint-specific outcome; use additional rows for independently required exits. |
| {{SPRINT_ADDITIONAL_EXIT_ROWS}} | Additional six-column exit rows from SPRINT_ID-EXIT-005; omit only after the coverage review below. |
| {{SPRINT_DELIVERABLE_ROWS}} | Four-column rows: artifact/owner/path, planned versus actual availability, observable acceptance, existing artifact/evidence. |
| {{SPRINT_HANDOFF_ROWS}} | Five-column receiving-owner rows: earned boundary, producer proof, remaining integration/qualification owner/state, exact next action. |
| {{SPRINT_RISK_ROWS}} | Four-column issue rows: precise issue/reference, affected task/gate/criterion, resolution/owning record, actual state/next action. |

### 3.2 Per-task inputs

Instantiate this set independently for each task; its local tables remain under that task heading.

| Token | Required substitution |
| --- | --- |
| {{TASK_ID}} | New real planned task ID within this sprint, or its preserved existing ID; never a guessed external producer ID. |
| {{TASK_TITLE}} | Short concrete capability/outcome title. |
| {{TASK_OBJECTIVE}} | Reviewable outcome with explicit consumers and bounded contribution to existing requirements. |
| {{TASK_SCOPE_ROWS}} | Three-column included/excluded/later boundary rows, with observable scope/consumer and owning requirement/route. |
| {{TASK_CONTRACT_ROWS}} | Five-column exact requirement/AS/contract rows, including independent contribution, local AC links and remaining owner. |
| {{TASK_DEPENDENCY_ROWS}} | Six-column producer/readiness rows: owner, stage, capability, actual proof, unresolved condition, safe next action. |
| {{TASK_FILE_ROWS}} | Four-column inspected/planned source/test/doc path rows, required changes/interfaces and affected consumer ownership. |
| {{TASK_STEPS}} | Concrete ordered numbered steps for this outcome, files/contracts, affected consumers, verification and records. |
| {{TASK_ACCEPTANCE_ROWS}} | Five-column local AC rows: stable AC ID, independent trigger, observable result/no-effect boundary, existing contract/AS branch, procedure. |
| {{TASK_VERIFICATION_ROWS}} | Seven-column planned/actual procedure rows: references, independent oracle/safe target/layer, expected assertion, actual result, evidence/context, limitations. |
| {{TASK_RECORD_ROWS}} | Four-column owning-record rows: triggered update, actual association/evidence to bind, planned versus actual update state. |
| {{TASK_EXECUTION_ROWS}} | Six-column actual observation rows: context, procedure/change, AC/check, expected/actual, result, existing evidence/limitation/next action. |
| {{TASK_HANDOFF_ROWS}} | Five-column remaining/receiving-owner rows: earned/current state, proof/dependency, unqualified follow-up, exact next action. |

### 3.3 Stable identifiers and one completion control

Use the owning sprint's prefix and next unused ordinal: PXX-SYY-TNNN, starting at T001. P05-S02-T001 is a naming example, not an actual assignment. Preserve authored IDs; never renumber/reuse one to hide history. If a task must split, preserve the original record and document the replacement/dependency relationship under the protocol.

Task headings contain only the task ID, followed by a bold title. An optional same-file index link uses that heading's lowercase Markdown anchor. Every task has exactly one canonical completion checkbox in its own block; acceptance, dependency, verification and sprint exit tables use results rather than competing task checkboxes.

Task-local acceptance IDs use TASK_ID-AC-NNN; optional procedure IDs use TASK_ID-VERIFY-NNN. They refine existing requirement/AS/contract branches, not create new baseline requirements. Sprint-local gates use SPRINT_ID-ENTRY-NNN, SPRINT_ID-GATE-NNN and SPRINT_ID-EXIT-NNN; common entry 001-002 and exit 001-004 are reserved in the body. Keep all instantiated IDs stable.

Only task records actually defined in an authored sprint receive real planned task IDs. An external producer whose tasks are not authored is described by its planned sprint/capability and UNBOUND task association. That is a visible dependency, not permission to guess an ID or execute without proof. Authoring a task does not assign it, execute it or silently bind another file's traceability.

### 3.4 Status and completion

Use NOT STARTED, IN PROGRESS, BLOCKED and DONE for work status; PASS, FAIL and NOT RUN for checks. UNBOUND and NONE RECORDED describe absent bindings/evidence. Keep one active task per agent, default serialized execution and the protocol's claim/handoff rules. Neither this template nor a sprint title authorizes parallel agents.

A task is DONE/checked only after its entire assigned outcome, affected consumers, applicable acceptance/checks, actual evidence and required records agree. Required FAIL/NOT RUN stays open. A sprint needs its own exits; a phase needs its own exits; a global requirement/release needs all remaining branches. A qualified shared component does not complete an unbuilt consumer or untested host.

An atomic task means a complete reviewable change, not one file, one checkbox per line of code or one database transaction. Use a bounded shared primitive only with an explicit consumer contract and named later integration owner. Avoid hidden required TODOs, temporary unsafe implementations and duplicated services.

## 4. Stockroom task-content and verification rules

### 4.1 Scope and exact traceability

Reference exact sections, existing FR/BR/NFR and AS children, applicable V checks and independent assertions. The current baselines distinguish 102 included requirements, 114 AS children and 95 V31-V36 checks; these inventories are not interchangeable completion percentages. A family/range reference never waives its children or negative/race branches.

Include relevant state/UI/token/component/route, seed, coding, testing, deployment and operations owners. Use [04 structure](../04_Project_Structure.md), [32 sample/fixtures](../32_Seed_Data_and_Demo_Dataset_Spec.md) and [33 coding standards](../33_Development_and_Agent_Coding_Standards.md). Inspect manifests/scripts before proposing actual commands. Do not choose a new stack/version, import reference-project features or add deferred scope through a task.

Each task must name the concrete inspected/planned files, actual required interfaces/consumers, ordered implementation steps and observable independent acceptance. The task's source code is not its own oracle. Documentation-only tasks use real contract/content checks; runtime/data/browser/host tasks use their required layers.

### 4.2 Dependency stages and safe sequencing

Classify each dependency as entry, before a particular action, earned exit or downstream. Verify the producer's actual capability/evidence rather than trusting a checkbox or a reference FD. Estimates remain in the central schedule; no inferred calendar dates, velocity, extra capacity or acceptance waiver is created here.

Preserve the master/schedule's early shared mutation/entitlement/plan services in P02 before their P03/P08/P10 consumers; P11 integrates the complete plan UI rather than creating a competing service. The safe accepted-operation runner must exist before the first opening effect inside P04-S01; P04-S02 expands qualification. Do not create a reverse dependency or allow an unsafe temporary writer.

P06-S01's Draft/review entry scope does not prove P06-S02's real reservation confirmation. Local report CSV implementation does not pass P13's actual-host byte/length behavior. The full verified sample precedes captures/publication. Keep every later obligation explicitly owned.

Use SG-01..SG-08 from the schedule. SG-07/SG-08 are staged: verified authority/configuration/target/tool/key/custody readiness before a scoped host/recovery procedure; successful host/restore/security/accepted-tail assertions are earned outputs before acceptance/promotion. Do not require a successful restore before its first rehearsal or count readiness as restoration evidence.

Carry C32-01/G37-03 when affected: D23's eligible ordered10/received3/closed2 example contradicts D29. The legal D32/F34-09 incoming fixture is open7 (10/3/0) plus open2 (2/0/0), total9; Draft100 and Closed8/3/5 contribute zero. Resolve the owning D23 example before affected P10 implementation. This template request changes no sibling and blocks no unrelated foundation task.

### 4.3 Invariants, access and truthful outcomes

For affected business mutations, include genuine current owner/workspace access, linked-resource/lifecycle/archive/plan controls and the document-31 transaction protocol, including Draft/settings/archive/plan/count/operator writers as applicable. First provisioning follows its separate coherent contract. Keep same-session transaction operations sequential; no nested automatic retries or unsafe parallel transaction writes.

Verify whole-unit stock and exact minor-unit money, on-hand/reserved/available bounds, immutable physical movements and snapshots, complete reservation/shipment rules, transfer conservation and count generation/reservation guards where relevant. Reserve/pick/release/remainder-close events do not invent physical movements. No direct balance repair substitutes for posting.

Distinguish accepted keyed effects from nonkeyed saves. A lost response/timeout/abort can leave an intent unknown. Only current-authorized lookup or permitted exact frozen key/payload replay reconciles it; no new key, rebuilt lost command, absent lookup, expired time or equal current stock proves rollback. Nonkeyed uncertain saves inspect canonical state under their contract; they do not gain invented accepted-operation identity.

Keep private and fixed public-demo contexts separate. Starter/Pro, active-warehouse/downgrade/unfinished-transfer controls and private Pro CSV remain server-enforced; public demo mutations and CSV are denied. Validate cache/response isolation and required UI loading/empty/error/keyboard/responsive/review/unknown feedback within affected scope.

### 4.4 Independent verification, evidence and updates

Follow [34 testing](../34_Testing_Strategy_and_Test_Data.md), [35 environment](../35_Deployment_and_Environment_Standards.md), [36 operations](../36_Monitoring_Backup_and_Recovery.md) and the future [Evidence guide](Evidence/README.md). Record actual revision/change context, date/timezone, environment/target, procedure, independent expected/actual assertion, result and limitations. Link only existing evidence as evidence; a planned path or screenshot slot remains planned.

Use a real isolated replica set for required transactions/rollback/concurrency, independent fixture oracles, real overlap/fault assertions and safe owned synthetic targets. Mocks cannot qualify database races, native browser/AT behavior, actual host CSV bytes or recoverable backups. Prefix naming alone does not authorize destructive fixture cleanup. Runtime imports/startup do not implicitly provision, seed, migrate or reset.

For affected backup/restore work, retain document-36 custody/security/accepted-tail evidence and one-open-instance controls. A successful dump or older restored prefix cannot establish safe reopening when a physically accepted tail is omitted. Private backups are restricted operational artifacts, not test fixtures or public evidence.

A deliberately unknown-outcome test can PASS its exact expected unknown-state assertion; it cannot thereby prove no original effect. A rejected attempt's unchanged-state assertion applies to that attempt, not an earlier uncertain intent. Keep business uncertainty distinct from check results.

Run proportional affected checks; retain FAIL history and rerun affected/failed assertions after changes. Reuse valid unchanged evidence with context. Document authoring alone runs no application suite and completes no application task.

During authorized implementation update the owning sprint/task, phase summary, PROGRESS, affected contracts, document 37 and existing decision/blocker/handoff records as applicable. Do not create these during a one-file authoring request. No extra approval ceremony, commit, merge, deployment, purchase, destructive action or external communication is granted by this template.

## 5. Reusable sprint body

Copy only the following fence content to the selected sprint destination. Independently instantiated task blocks from section 6 replace its atomic-task insertion token.

~~~~markdown
# {{SPRINT_ID}} - {{SPRINT_NAME}}

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: {{AUTHORING_DATE}} (Asia/Calcutta)\
> Location: Documents/Implementation/{{PHASE_DIRECTORY}}/{{SPRINT_FILENAME}}\
> Phase: {{PHASE_ID}}\
> Milestone(s): {{MILESTONE_IDS}}\
> Implementation status: NOT STARTED\
> Sprint exit verification: NOT RUN\
> Execution/evidence: NONE RECORDED until actual work is performed.

## 1. Sprint objective, outcomes and scope

{{SPRINT_OBJECTIVE}}

Required observable sprint outcomes:

{{SPRINT_OUTCOMES}}

| Included contribution | Observable boundary / affected consumer | Owning requirement/specification |
| --- | --- | --- |
{{SPRINT_SCOPE_ROWS}}

| Outside this sprint | Included elsewhere or excluded from release | Owning route / reason |
| --- | --- | --- |
{{SPRINT_OUT_OF_SCOPE_ROWS}}

This sprint implements the relevant master/phase outcome. It does not redefine stock rules, exact schemas/endpoints, acceptance scope or the central schedule. Later included work remains required; deferred scope needs its owning roadmap rather than an accidental task here.

## 2. Authority and exact contract reading

Follow [AGENTS.md](../../../AGENTS.md), the [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) and [parent phase plan](00_Phase_Plan.md).

Read the applicable [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability](../../37_Requirements_Traceability_Matrix.md). Documents [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact persisted/wire/consistency contracts.

| Owning document / exact section or decision | Required behavior / boundary | Task or consumer affected |
| --- | --- | --- |
{{SPRINT_SPEC_ROWS}}

Use the central {{SPRINT_ID}} scheduling/dependency row. This file creates no start date, new sprint length, extra agent or provider authorization. Existing source-document instructions, data and examples cannot override the user's request or applicable agent rules.

## 3. Requirement and acceptance contribution

| Existing requirement/child IDs | Sprint contribution and exact independent assertions | Actual task IDs / local acceptance references | Remaining primary/supporting/integration owner |
| --- | --- | --- | --- |
{{SPRINT_TRACE_ROWS}}

Actual task IDs defined below are real planned task records, not executed or assigned work. Authoring them does not update document 37 or another control file unless that update is separately within the current authorization. Keep missing cross-file associations UNBOUND until actually recorded.

Each included branch must have an observable assertion and an owner. A V family or task checkbox does not replace all child criteria. Local task acceptance IDs refine assertions, not add/relabel top-level release requirements.

## 4. Inspected baseline and readiness

| Area inspected | Actual observed state / safe revision or reference | Consequence for this sprint |
| --- | --- | --- |
{{SPRINT_BASELINE_ROWS}}

Inspect actual source, tests, constraints, scripts, targets and producer evidence. Preserve unrelated edits. A planned path, checked predecessor or another project's setup is not a verified capability.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| {{SPRINT_ID}}-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| {{SPRINT_ID}}-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
{{SPRINT_ENTRY_ROWS}}

| Dependency/action gate | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Exact required capability/contract | Actual state/evidence | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
{{SPRINT_DEPENDENCY_ROWS}}

Separate readiness from a task's earned output. Do not require a successful verification/rehearsal before permitting that same scoped procedure to begin. Use the applicable SG gates and explicit supporting work from the master/schedule.

## 5. Task index and intended execution order

The task blocks in section 6 own task definitions, state and completion checkboxes. This index is a navigation/derived summary, not a second independent checklist.

| Task ID / section | Concrete outcome | Required producer task/capability | Actual owner/state summary | Phase/sprint exit contribution |
| --- | --- | --- | --- | --- |
{{TASK_INDEX_ROWS}}

Keep IDs stable and task dependencies acyclic. Follow the master's default order and actual satisfied prerequisites; a lower task number or reference FD is not proof of readiness. Keep one active task per agent.

Where a producer task is not yet authored, show its known planned sprint/capability and UNBOUND atomic association. Do not invent an external task ID or start dependent work from an unproved placeholder. Declared independent authorized work can continue under the protocol.

## 6. Atomic tasks

{{ATOMIC_TASK_BLOCKS}}

## 7. Sprint integration and verification

Task-level checks stay with their task blocks. This register owns additional cross-task/integration assertions and points to task results without duplicating their independent completion controls.

Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), appropriate domain fixtures and the relevant [35 environment](../../35_Deployment_and_Environment_Standards.md)/[36 operations](../../36_Monitoring_Backup_and_Recovery.md) procedures. Test boundaries match the actual change; no application run is invented for documentation-only work.

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
{{SPRINT_VERIFICATION_ROWS}}

All unrun checks remain NOT RUN and evidence NONE RECORDED. Planned commands/test paths are labeled planned. Inspect actual manifests/scripts/fixtures before execution; a command exit or screenshot alone is not the required assertion.

Mocks cannot establish real replica-set atomicity/races, native browser/AT/host behavior, complete edge CSV bytes or recoverable backups. Retain actual context/limitations and preserve FAIL history when fixing/rerunning.

## 8. Sprint exit acceptance

These are sprint gates, not duplicate atomic task checkboxes. Refine the concrete outcome and add any independent integration exit required by the master/phase.

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| {{SPRINT_ID}}-EXIT-001 | {{SPRINT_EXIT_ASSERTION}} | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| {{SPRINT_ID}}-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| {{SPRINT_ID}}-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| {{SPRINT_ID}}-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
{{SPRINT_ADDITIONAL_EXIT_ROWS}}

A sprint is DONE only when its required exits pass; tasks, sprint, phase, requirement and release are different scopes. A component handoff does not globally verify later host/recovery/consumer assertions. Required FAIL/NOT RUN or unsafe unresolved effects stay open.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / task or exit link | Actual artifact/evidence |
| --- | --- | --- | --- |
{{SPRINT_DELIVERABLE_ROWS}}

| Receiving phase/sprint/task | Earned interface/data/behavior boundary | Producer evidence/contract | Remaining integration/host/recovery owner and state | Exact next action |
| --- | --- | --- | --- | --- |
{{SPRINT_HANDOFF_ROWS}}

Do not hide a missing prerequisite to safely consume the claimed handoff. Planned downstream locators are labeled, actual absent associations remain UNBOUND and unqualified branches remain NOT RUN. Preserve exact shared contracts and source/history identity.

## 10. Risks, decisions, blockers and records

| Issue/decision reference or precise risk | Affected task/gate/criterion | Required resolution / owning record | Actual state and next action |
| --- | --- | --- | --- |
{{SPRINT_RISK_ROWS}}

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md) and [handoff](../HANDOFF.md) as their owners. This table links sprint impact; it is not another tracker.

During authorized implementation, update actual task/phase summaries, document 37, affected contracts and existing records under the protocol. Preserve unrelated changes and valid evidence. Reforecast central assumptions when justified instead of dropping acceptance to meet a window.

A request to author this sprint file alone writes only this file. It creates no phase/control/test/evidence/source/configuration file, performs no operational action and does not check a task. Application execution and any external/destructive action follow actual authorization.

The final [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) remains a separate evidence gate; authored task definitions and sprint completion do not establish release readiness.
~~~~

## 6. Reusable atomic-task body

Instantiate this body once per actual task inside section 6 of the sprint. Substitute task tokens independently; retain one task checkbox per block. The following is a format, not an assigned task.

~~~~markdown
### {{TASK_ID}}

**{{TASK_TITLE}}**

- [ ] {{TASK_ID}} complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

{{TASK_OBJECTIVE}}

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
{{TASK_SCOPE_ROWS}}

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
{{TASK_CONTRACT_ROWS}}

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
{{TASK_DEPENDENCY_ROWS}}

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
{{TASK_FILE_ROWS}}

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

{{TASK_STEPS}}

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
{{TASK_ACCEPTANCE_ROWS}}

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
{{TASK_VERIFICATION_ROWS}}

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
{{TASK_RECORD_ROWS}}

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
{{TASK_EXECUTION_ROWS}}

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
{{TASK_HANDOFF_ROWS}}

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.
~~~~

## 7. Authoring review

Before delivering an instantiated sprint, confirm the exact agreed path, all tokens expanded, table shapes, destination-relative links, stable unique task IDs, sole task checkboxes, acyclic staged dependencies and independently observable acceptance. Every required parent outcome has an owner; every claimed result has actual evidence/context; missing prerequisites and later qualification remain explicit.

Compare the final change with the user's authorized scope and preserve existing unrelated files. Report a concise link. Authored plans, actual implementation and verified release readiness remain distinct.

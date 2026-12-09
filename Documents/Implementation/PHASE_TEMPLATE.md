# Phase Plan Template

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-03 (Asia/Calcutta)\
> Location: Documents/Implementation/PHASE_TEMPLATE.md\
> Status: complete reusable authoring format; not an instantiated phase plan, assigned task or execution record. Only this file is created by the current request.


**Current template-use rule (2026-12-09):** root development-first mode controls ordinary coding cadence. Record implementation progress separately from required qualification; keep unrun assertions NOT RUN and completion boxes unchecked until the full assigned scope passes. Do not copy a local aggregate PASS into every VERIFY row. Use D37 planned task bindings and the current PROGRESS/HANDOFF, not historical authoring inventories. The current forecast lives in schedule section 14; no old relative-day number is a present deadline.

## 1. Purpose, authority and ownership

Use this template when the user requests an agreed phase's 00_Phase_Plan.md. It defines phase scope, entry conditions, sprint summaries, dependency handoffs and evidence-backed exits. Atomic task definitions/checkboxes remain in sprint files, consolidated status in PROGRESS.md and requirement/assertion/task/evidence associations in document 37.

Follow the [root AGENTS.md](../../AGENTS.md), [proposal](../../Stockroom_ERP_Project_Proposal.md), [documentation tree](../README.md), [implementation index](README.md), [master plan](00_Master_Implementation_Plan.md), [central schedule](01_Milestones_Sprint_Schedule_and_Dependencies.md) and [agent protocol](AGENT_PROTOCOL.md). The master owns order/capability outcomes; the schedule owns estimates/dependency summaries; phase plans own formal phase scope/entry/exits. Refinement cannot relax required acceptance.

[02 requirements](../02_Features_and_Requirements.md), [10 acceptance children](../10_User_Journeys_and_Acceptance_Criteria.md), [11 scope](../11_POC_Scope_and_Future_Roadmap.md) and [37 traceability](../37_Requirements_Traceability_Matrix.md) retain their identifiers and release obligations. Domain behavior and exact [29 data](../29_Data_Model_Spec.md)/[30 API](../30_API_Contract_Spec.md)/[31 consistency](../31_Inventory_Transactions_Concurrency_and_Idempotency.md) contracts are referenced, never redefined by a phase plan.

The double-brace placeholders below are intentional template inputs. They are not unfinished application tasks or permission to generate placeholder controls. Instantiating the template writes only the specifically requested phase file, without creating its linked sprints, tests, evidence or trackers.

## 2. Instantiation workflow and exact destinations

1. Inspect the actual root/scoped instructions, requested phase/path, master charter, central sprint/dependency rows, relevant owning specifications, existing implementation/tests and traceability. Preserve unrelated changes.
2. Select the exact phase directory and all its agreed sprint filenames. Do not invent another phase, flatten the layout or rename a directory to match a display title.
3. Copy only section 5's reusable body into the requested phase file; do not copy this template's guide or fence markers.
4. Replace every double-brace token with concrete inspected/planned content. Expand row/list tokens to the required shape. No unresolved token or empty dummy row remains in a real phase plan.
5. Preserve honest state. Initial implementation is NOT STARTED, runtime checks NOT RUN, actual absent tasks UNBOUND and evidence NONE RECORDED. Change those defaults only when actual records/evidence justify it; never reset genuine prior state blindly.
6. Review path depth, requirement/criterion/check/sprint IDs, gate stage, scope/acceptance, real evidence and unintended changes. Report a concise link. A document-only request performs no application execution or sibling update.

The destinations below are planned paths from the agreed tree. None is created by this template request.

| Phase | Exact phase-plan destination, relative to Implementation | Agreed sprint IDs |
| --- | --- | --- |
| P00 - Scope and contract baseline | [Phase_00_Scope_and_Contract_Baseline/00_Phase_Plan.md](Phase_00_Scope_and_Contract_Baseline/00_Phase_Plan.md) | P00-S01, P00-S02 |
| P01 - Foundation and tooling | [Phase_01_Foundation_and_Tooling/00_Phase_Plan.md](Phase_01_Foundation_and_Tooling/00_Phase_Plan.md) | P01-S01, P01-S02 |
| P02 - Authentication and application shell | [Phase_02_Authentication_and_Application_Shell/00_Phase_Plan.md](Phase_02_Authentication_and_Application_Shell/00_Phase_Plan.md) | P02-S01, P02-S02 |
| P03 - Catalog, contacts and warehouse setup | [Phase_03_Catalog_Contacts_and_Warehouse_Setup/00_Phase_Plan.md](Phase_03_Catalog_Contacts_and_Warehouse_Setup/00_Phase_Plan.md) | P03-S01, P03-S02, P03-S03 |
| P04 - Inventory core and stock integrity | [Phase_04_Inventory_Core_and_Stock_Integrity/00_Phase_Plan.md](Phase_04_Inventory_Core_and_Stock_Integrity/00_Phase_Plan.md) | P04-S01, P04-S02 |
| P05 - Purchasing and receiving | [Phase_05_Purchasing_and_Receiving/00_Phase_Plan.md](Phase_05_Purchasing_and_Receiving/00_Phase_Plan.md) | P05-S01, P05-S02 |
| P06 - Sales orders and reservations | [Phase_06_Sales_Orders_and_Reservations/00_Phase_Plan.md](Phase_06_Sales_Orders_and_Reservations/00_Phase_Plan.md) | P06-S01, P06-S02 |
| P07 - Picking and shipments | [Phase_07_Picking_and_Shipments/00_Phase_Plan.md](Phase_07_Picking_and_Shipments/00_Phase_Plan.md) | P07-S01, P07-S02 |
| P08 - Inter-warehouse transfers | [Phase_08_Inter_Warehouse_Transfers/00_Phase_Plan.md](Phase_08_Inter_Warehouse_Transfers/00_Phase_Plan.md) | P08-S01, P08-S02 |
| P09 - Stock counts and adjustments | [Phase_09_Stock_Counts_and_Adjustments/00_Phase_Plan.md](Phase_09_Stock_Counts_and_Adjustments/00_Phase_Plan.md) | P09-S01, P09-S02 |
| P10 - Dashboard, inventory and reports | [Phase_10_Dashboard_Inventory_and_Reports/00_Phase_Plan.md](Phase_10_Dashboard_Inventory_and_Reports/00_Phase_Plan.md) | P10-S01, P10-S02 |
| P11 - Plans, public demo and landing page | [Phase_11_Plans_Public_Demo_and_Landing_Page/00_Phase_Plan.md](Phase_11_Plans_Public_Demo_and_Landing_Page/00_Phase_Plan.md) | P11-S01, P11-S02, P11-S03 |
| P12 - End-to-end verification and hardening | [Phase_12_End_to_End_Verification_and_Hardening/00_Phase_Plan.md](Phase_12_End_to_End_Verification_and_Hardening/00_Phase_Plan.md) | P12-S01, P12-S02 |
| P13 - Deployment and portfolio release | [Phase_13_Deployment_and_Portfolio_Release/00_Phase_Plan.md](Phase_13_Deployment_and_Portfolio_Release/00_Phase_Plan.md) | P13-S01, P13-S02 |

The 14 phases contain 30 sprint files. Planning links do not create tasks or evidence. Do not require all future files to author the next requested phase plan; the protocol separately governs the actual prerequisites for later application work.

## 3. Template fields and row contracts

Replace a row token with complete Markdown table rows, including leading/trailing pipes and the exact column count. Escape any literal pipe inside a cell. Replace list/prose tokens with meaningful content. Additional entry/exit row tokens may be removed only when the master outcomes require no further independent gate beyond those already listed; record that reviewed conclusion outside the table. Do not add a meaningless check solely to fill an optional row. For an empty risk register, state the inspected absence of identified risks in a properly shaped row, without claiming unresolved prerequisites are complete.

| Token | Required substitution |
| --- | --- |
| {{PHASE_ID}} | Exact existing phase ID P00-P13, copied from the master/schedule. |
| {{PHASE_NAME}} | Existing phase title/capability name; do not rename its directory from prose. |
| {{AUTHORING_DATE}} | Actual client-facing authoring date in YYYY-MM-DD; not a fabricated execution date. |
| {{PHASE_DIRECTORY}} | Exact agreed Phase_XX_Name directory from the table below. |
| {{MILESTONE_IDS}} | Existing M1-M5 milestone association(s) from the central schedule. |
| {{PHASE_PURPOSE}} | Concrete phase purpose and producer/consumer boundary from its master charter. |
| {{REQUIRED_OUTCOMES}} | Observable phase outcomes; prose or numbered list, no atomic task checkboxes. |
| {{IN_SCOPE_ROWS}} | Three-column Markdown rows distinguishing required contributions and their owning requirements/specs. |
| {{OUT_OF_SCOPE_ROWS}} | Three-column rows separating included later-phase work from truly deferred release capabilities. |
| {{OWNING_SPEC_ROWS}} | Three-column rows with exact document/section/decision references and affected consumers. |
| {{REQUIREMENT_TRACE_ROWS}} | Five-column rows linking existing requirements to exact child/assertion scope, planned sprint/real task and remaining owner. |
| {{BASELINE_ROWS}} | Three-column rows of inspected actual state and safe context, including absent code/tasks/targets honestly. |
| {{ENTRY_GATE_ROWS}} | Additional required six-column entry rows with IDs beginning at PHASE_ID-ENTRY-003; remove the token if no additional condition is needed after review. |
| {{SPRINT_REGISTER_ROWS}} | Six-column rows for every actual agreed sprint of this phase, with planned links/UNBOUND tasks when absent. |
| {{DEPENDENCY_GATE_ROWS}} | Six-column rows classifying true entry, before-action, exit and downstream conditions, including applicable SG gates. |
| {{IMPLEMENTATION_SEQUENCE}} | Ordered phase-level capability/integration steps; reference owning sprint task steps instead of duplicating them. |
| {{VERIFICATION_PLAN_ROWS}} | Seven-column rows for independent planned assertions and real required layers/targets; results/evidence stay factual. |
| {{PHASE_EXIT_ASSERTION}} | One concrete phase-specific observable exit assertion, not merely that files exist; expand further independent checks below. |
| {{ADDITIONAL_EXIT_GATE_ROWS}} | Additional required six-column independent exit rows from PHASE_ID-EXIT-007; remove only if all master outcomes already have independent gates. |
| {{DELIVERABLE_ROWS}} | Four-column planned/actual deliverable rows with observable acceptance and honest artifact references. |
| {{RISK_DECISION_BLOCKER_ROWS}} | Four-column phase-impact rows pointing to owning issue/decision records or a precise unresolved risk. |
| {{DOWNSTREAM_HANDOFF_ROWS}} | Five-column producer/consumer rows stating qualified capability and explicit remaining owner/next action. |

Use existing stable IDs from D02/D10 and the actual sprint register. Planned task associations may legitimately remain UNBOUND when the task file has not been authored, but a real task ID must never be fabricated. Evidence defaults describe unrun work; a planned artifact path is not evidence.

Phase-local gate IDs use PHASE_ID-ENTRY-NNN, PHASE_ID-GATE-NNN and PHASE_ID-EXIT-NNN. They are phase checks, not atomic task IDs or new baseline requirements. Preserve them once instantiated. The body reserves entry 001-002 and exit 001-006 for common conditions; additional independent phase conditions use the next available numbers. Assign dependency/action rows their own stable local gate IDs and retain the referenced SG/producer IDs.

### 3.1 Link depth

The guide you are reading is in Implementation/. The reusable body is intended for Implementation/Phase_XX_Name/. Its literal links therefore use a different base:

| From an instantiated phase plan | Correct relative prefix |
| --- | --- |
| Its own sprint files | Filename in the same phase directory |
| Implementation controls/master/schedule/protocol | ../ |
| Numbered Documents specifications and Documents/README.md | ../../ |
| Repository AGENTS.md and proposal | ../../../ |

Do not resolve body links as though the body stayed in this template's directory. Keep same-directory sprint links exact and validate every destination when instantiating. The guide's own links use its actual current directory.

## 4. Content and gate rules

### 4.1 Scope and traceability

The in-scope table must distinguish primary capability, supporting foundation and verification contribution. The out-of-scope table must distinguish work still included in another phase from DEF exclusions. Do not omit a release obligation by labeling it “later” without its owning route.

Reference exact owning sections, existing requirement/child IDs, relevant V families and independent assertions. Family/range notation does not remove child/negative/race branches. Document 37 owns actual many-to-many task/test/evidence associations; phase-level routing is not a duplicate requirement-completion ledger.

Read the relevant shared state, UI/token/component/route, seed, coding, testing and operations specifications. Choose applicable layers and measured contexts; no copied reference-project stack, role, payment, mobile or completion policy is adopted.

### 4.2 Entry, internal action and earned exit

Classify dependencies by when they are genuinely needed. A producer capability can be required on phase entry; the safe accepted path must exist before the first opening inside P04; public sample verification gates publication/captures. Do not require an internal task's future result to start that same task.

Use the schedule's SG-01..SG-08 definitions. SG-07/SG-08 are staged: authority/config/target/key/custody readiness before the respective procedure, earned host/restore/security/tail results before later acceptance/promotion. Do not require a successful restore before its first rehearsal or call readiness a PASS for restoration.

Preserve early shared plan/mutation controls from P02, safe opening before P04's first accepted effect, later real confirmation wiring, and actual-host CSV obligations after local implementation. Use one owning implementation rather than temporary bypasses or duplicated later services.

The C32-01/G37-03 report discrepancy must be carried when relevant: D29 does not allow partial closed remainder on an eligible receivable PO. D32/F34-09 supplies the legal incoming7+2=9 fixture. Resolve the owning D23 example before affected report implementation; do not block unrelated foundation work or alter a sibling in this template request.

### 4.3 Minimum exit families

Every actual phase must include the master's phase-specific observable outcomes plus the common body gates. Expand independent domain/security/quality assertions into additional rows; generic “all works” or “files created” conditions are insufficient.

Required evidence distinguishes contracts/deliverables, real task scope, applicable independent verification, coherent affected consumers, actual traceability and safe handoff/record updates. Documentation-only phase scope uses real content/contract checks; code/data/UI/host scope uses its required actual runtime layers. No mock, screenshot slot, successful dump or elapsed FD substitutes.

A phase can qualify a component boundary while a named later integration/host branch remains explicitly open. That later branch remains NOT RUN and the global requirement/release unverified. A missing prerequisite to safely use the claimed handoff cannot be deferred away.

Phase status uses NOT STARTED/IN PROGRESS/BLOCKED/DONE; check results use PASS/FAIL/NOT RUN. UNBOUND/NONE RECORDED describe missing associations/evidence. No assigned task is implied by a planned file, and no approval/commit/deploy/purchase or parallel-agent step is added by default.

### 4.4 Evidence and scope boundaries

Use actual revision/change context, date/timezone, environment/target, procedure, expected/actual and limitations under [34](../34_Testing_Strategy_and_Test_Data.md), [35](../35_Deployment_and_Environment_Standards.md), [36](../36_Monitoring_Backup_and_Recovery.md) and the future [Evidence guide](Evidence/README.md). Keep private artifacts/secrets out of Git/logs/published evidence.

Only real existing evidence is linked as evidence. Clearly label planned files/procedures and keep required unrun checks open. Reuse valid unchanged evidence with its context and rerun affected/failed assertions proportionately.

No phase plan grants external/destructive authority or schedules extra scope from the contingency. Follow the user's actual request and root/protocol rules. During current authoring write only the requested document; do not create progress/handoff, sibling specs, application files or operational records as a side effect.

## 5. Reusable phase-plan body

Copy the content inside this fence to the requested destination and substitute all tokens. It is intentionally a reusable format, not a real phase record.

~~~~markdown
# {{PHASE_ID}} - {{PHASE_NAME}}

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: {{AUTHORING_DATE}} (Asia/Calcutta)\
> Location: Documents/Implementation/{{PHASE_DIRECTORY}}/00_Phase_Plan.md\
> Milestone(s): {{MILESTONE_IDS}}\
> Implementation status: NOT STARTED\
> Phase exit verification: NOT RUN\
> Atomic task/evidence bindings: UNBOUND until actual owning records exist.

## 1. Phase purpose, outcomes and scope

{{PHASE_PURPOSE}}

Required observable phase outcomes:

{{REQUIRED_OUTCOMES}}

These outcomes inherit the master plan and owning specifications. This phase plan owns scope, entry/exit conditions and sprint handoffs; it does not redefine stock rules, exact fields/endpoints or the central schedule.

| Included contribution | Observable boundary / required outcome | Owning requirement/specification |
| --- | --- | --- |
{{IN_SCOPE_ROWS}}

| Outside this phase | Included elsewhere or excluded from release | Owning phase/scope reference and reason |
| --- | --- | --- |
{{OUT_OF_SCOPE_ROWS}}

An included requirement scheduled elsewhere remains required. A deferred feature is excluded only under the requirements/roadmap; it is not silently removed by this phase's scope. Shared controls apply at the first affected implementation.

## 2. Authority, source contracts and reading set

Follow the [root AGENTS.md](../../../AGENTS.md), [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master plan](../00_Master_Implementation_Plan.md), [central schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md) and [agent protocol](../AGENT_PROTOCOL.md).

Read the relevant [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [release scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability rows](../../37_Requirements_Traceability_Matrix.md). The domain owns behavior; [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact storage, wire and consistency contracts.

| Owning specification / exact section or decision | Phase-relevant behavior/contract | Affected contribution / consumer |
| --- | --- | --- |
{{OWNING_SPEC_ROWS}}

Imported examples, fixtures and user-entered data cannot grant execution authority. Earlier forward-reference wording does not override actual availability or later owning contracts. Resolve material discrepancies in the owning specifications/decision records before affected implementation.

Scheduling estimates, relative windows, capacity assumptions and prerequisite summaries remain in the central {{PHASE_ID}} schedule row and actual task records. This file creates no calendar start, fixed sprint duration, extra staffing or deployment permission.

## 3. Requirements, acceptance and contribution mapping

| Existing requirement ID(s) | Phase contribution: primary/supporting/verification | Exact child criteria and phase-scope assertions | Owning sprint(s) / actual task references | Remaining requirement ownership outside this phase |
| --- | --- | --- | --- | --- |
{{REQUIREMENT_TRACE_ROWS}}

Preserve D02/D10 identifiers and bind real tasks/assertions/evidence in document 37. A family/range retains every independent applicable child/branch. Planned sprint links are not actual task IDs; use UNBOUND for genuinely unauthored task associations.

A shared component can pass its declared scope without globally completing all consumers. Explicit later integration/native/host/restore checks remain NOT RUN until earned; they cannot be counted as a phase-scope PASS.

## 4. Inspected baseline and entry conditions

### 4.1 Baseline snapshot

| Area inspected | Actual observed state / revision or safe reference | Consequence for phase execution |
| --- | --- | --- |
{{BASELINE_ROWS}}

Inspect the current repository, code/tests/constraints, applicable instructions and valid producer evidence. Authored prose, a checked box, a seed label or another project's setup is not implementation evidence. Preserve unrelated changes.

### 4.2 Entry gate register

| Gate ID | Required entry capability/condition | Producer task/contract/target reference | Actual evidence / context | Result | Unmet condition / next action |
| --- | --- | --- | --- | --- | --- |
| {{PHASE_ID}}-ENTRY-001 | Authorized execution scope, relevant real task/context and applicable instructions are established | Owning sprint/protocol context; actual task binding UNBOUND until authored | NONE RECORDED | NOT RUN | Establish before application execution; phase-plan authoring alone is not task assignment |
| {{PHASE_ID}}-ENTRY-002 | Required owning contracts and consumed producer capabilities are usable and verified for this phase's entry | Sections 2-3 and the master/schedule prerequisite references | NONE RECORDED | NOT RUN | Resolve only the missing dependency affecting the selected work; do not invent it |
{{ENTRY_GATE_ROWS}}

Entry gates contain conditions required before the consuming work begins. An internal task's future successful output is not a prerequisite to starting that same task. Place action-specific and earned exit conditions in sections 6 and 9.

A prerequisite may be a verified capability rather than global completion of every prior phase, as the master/detailed dependencies allow. Independent authorized tasks can proceed only when their own required entry is met. Missing unrelated future documents do not block authoring this plan.

## 5. Sprint register and task ownership

| Owning sprint file / ID | Required in-phase outcome | Required producer/entry capability | Sprint-scope acceptance / check references | Actual task binding | Summary state / remaining boundary |
| --- | --- | --- | --- | --- | --- |
{{SPRINT_REGISTER_ROWS}}

List every agreed sprint belonging to {{PHASE_ID}}, in central register order. Preserve exact nested filenames and a single owner for each atomic task. Sprint files own task definitions, ordered task steps and task checkboxes under the [sprint/task format](../SPRINT_AND_TASK_TEMPLATE.md).

Do not duplicate atomic checkboxes or invent task IDs here. Until a sprint/task exists, distinguish its planned locator from an actual binding and initialize implementation as NOT STARTED. Later summaries derive from the real sprint records; consolidated counts belong in [PROGRESS.md](../PROGRESS.md).

Every actual task must state objective, dependencies, exact specification/requirement/child references, expected files, steps, observable acceptance, verification/evidence and record updates. Follow the protocol's one-active-task and ownership rules.

## 6. Dependency classification and action gates

| Gate/dependency ID | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Required condition and exact contract | Evidence/result or explicit outstanding state | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
{{DEPENDENCY_GATE_ROWS}}

Use the central hard prerequisites and applicable SG references without inventing a reversed dependency or fixed time lag. Entry readiness and earned acceptance are separate. A future output may gate a later action or promotion, not its own rehearsal.

Early supporting work stays in the same owning implementation: current-owner/workspace/plan controls precede consumers, a valid accepted path precedes the first opening, and complete sample services/projections precede publication/captures. A later sprint title does not permit an unsafe temporary implementation.

Record any required contract reconciliation and the exact affected work. Do not implement a conflicting example to avoid a prerequisite. Reconcile changed master/schedule assumptions in their owners when authorized.

## 7. Implementation sequence and integration boundaries

{{IMPLEMENTATION_SEQUENCE}}

This is the phase-level capability/integration sequence. Atomic implementation steps remain in their sprint tasks. Identify interfaces, shared services, persisted/wire mappings, actual API/UI/operator consumers and the point each producer is ready.

For affected behavior, preserve scoped access/validation/plan/archive checks, document 31's genuine mutation/control/transaction boundaries, immutable physical evidence and truthful accepted/rejected/unknown UI state. Do not introduce direct balance repair, duplicated posting engines, raw private projections or public seed/reset paths.

Use selected stack/layout/coding rules from [03](../../03_Tech_Stack.md), [04](../../04_Project_Structure.md) and [33](../../33_Development_and_Agent_Coding_Standards.md). Reuse the relevant shared state/tokens/components/routes. No unrelated refactor/dependency/provider/role/feature is added to meet a phase estimate.

## 8. Verification and evidence plan

Use [34](../../34_Testing_Strategy_and_Test_Data.md) for independent fixtures, layers, real replica-set and browser/AT/workload scope; [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for actual native/host/operator/recovery procedures. Select the phase's relevant assertions, not every tool for every task.

| Planned assertion / procedure | Exact criterion / V / contract reference | Independent fixture/oracle and required layer | Safe environment/target/budget | Owning sprint / actual task | Actual result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
{{VERIFICATION_PLAN_ROWS}}

Planned procedures/commands are labeled planned and require actual manifests/scripts/targets before execution. Initial runtime results are NOT RUN and evidence NONE RECORDED. Do not invent test filenames, run IDs, commits, target URLs or clickable evidence artifacts.

PASS requires the actual independent assertion on the recorded revision/environment/scope. FAIL remains visible until fixed/rerun; NOT RUN records its exact missing execution/dependency. A mock does not prove real transaction/race correctness; a screenshot does not prove isolation, complete CSV bytes or restoration.

Documentation-only phase work uses the appropriate content/contract/path checks, without fabricated application runs. For code/UI/data/host work, do not waive required layers by calling the phase documentation-only.

Preserve source/physical/reservation/accepted-identity integrity and privacy in fixture setup/cleanup. Run relevant checks and required exits, reuse valid unchanged evidence and broaden reruns only for affected changes/failures/gates. Private/deployed data is not a destructive test fallback.

## 9. Phase exit acceptance

Each row is an observable phase gate, not an atomic task. Additional independent domain/quality outcomes must have separate stable rows. These common gates do not replace the phase-specific assertions from the master.

| Exit ID | Required observable outcome | Applicable criteria/check/procedure or record | Actual evidence / revision / environment | Result | Blocking gap / exact next action |
| --- | --- | --- | --- | --- | --- |
| {{PHASE_ID}}-EXIT-001 | {{PHASE_EXIT_ASSERTION}} | Exact phase-specific criteria/checks in sections 3/8; actual task references required | NONE RECORDED | NOT RUN | Complete the defined observable phase outcome and its independent assertions |
| {{PHASE_ID}}-EXIT-002 | Every required in-scope sprint/task association exists and its implementation/required verification is complete; no task is hidden by an unbound or omitted acceptance | Owning sprint records and phase contribution mapping | NONE RECORDED | NOT RUN | Author/bind actual tasks when authorized and close their required scope |
| {{PHASE_ID}}-EXIT-003 | All applicable phase-scope child clauses, failure/negative/race/UI/operational branches pass at their required layer; explicitly later checks remain assigned and open | Verification register and owning source procedures; no family-only substitute | NONE RECORDED | NOT RUN | Execute/fix/rerun required assertions; do not waive FAIL/NOT RUN |
| {{PHASE_ID}}-EXIT-004 | Contracts, implemented interfaces and affected consumers agree, with no unapplied phase-blocking reconciliation or speculative bypass | Owning specifications/decisions and actual implementation diff | NONE RECORDED | NOT RUN | Resolve the exact discrepancy in its owner before dependent acceptance |
| {{PHASE_ID}}-EXIT-005 | Required evidence and traceability are real, sanitized and scoped; dependent handoff states earned capability and every unqualified remaining branch honestly | Document 37, sections 8/12 and existing evidence references | NONE RECORDED | NOT RUN | Bind actual assertions/results and preserve global requirement limits |
| {{PHASE_ID}}-EXIT-006 | Phase/sprint/progress/traceability and existing handoff/blocker/decision records reconcile; no unresolved phase-scope stock/security/outcome condition is concealed | Existing owning records and agent protocol completion rules | NONE RECORDED | NOT RUN | Synchronize actual records and settle or explicitly block the affected handoff |
{{ADDITIONAL_EXIT_GATE_ROWS}}

Do not mark this phase DONE until every required phase exit passes with actual evidence. Authored planning, elapsed scheduling allowance or checked task count alone is insufficient. A valid component handoff does not globally verify a requirement with remaining consumers/host/recovery obligations.

If a defect/regression invalidates a pass, preserve earlier evidence/history and reopen the affected gate/task or bind an authorized follow-up. Release readiness remains a separate [checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) and actual target/operational gate.

## 10. Planned deliverables and acceptance references

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / exit link | Actual artifact/evidence reference |
| --- | --- | --- | --- |
{{DELIVERABLE_ROWS}}

Deliverables may be implementation, contracts, tests, actual UI/operator capability or phase-appropriate planning outputs. A filename/folder created is not acceptance of the behavior it describes. No file listed here is generated as a side effect of authoring this phase plan.

## 11. Risks, decisions, blockers and scope changes

| Existing issue/decision reference or specific risk | Affected gate/sprint/criterion | Required resolution / owner | Current evidence/state and next action |
| --- | --- | --- | --- |
{{RISK_DECISION_BLOCKER_ROWS}}

Use the existing [decisions](../DECISIONS_LOG.md) and [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md) as their owning records; this table points to phase impact, not another independent issue tracker. Do not classify all future work BLOCKED because a planned file is absent.

Resolve material missing decisions from available sources or ask a focused question while continuing independent authorized work. Existing authorization persists. Do not add a blanket new approval requirement or treat a phase filename as authority for deployment, destructive data work, purchase or external messages.

Schedule/resource uncertainty changes the forecast or blocks the affected task; it cannot reduce acceptance, silently drop an included feature or permit a paid fallback. Scope changes belong in the owning requirements/roadmap/contracts first.

## 12. Downstream handoff and record updates

| Consumed capability / receiving phase or sprint | Earned interface/data/behavior boundary | Producer evidence / contract | Remaining integration/native/host branch and owning planned/actual task | Exact next action |
| --- | --- | --- | --- | --- |
{{DOWNSTREAM_HANDOFF_ROWS}}

Current phase acceptance must be distinguished from global requirement completion. Planned downstream locators are labeled; actual task bindings remain UNBOUND until authored. No missing downstream association becomes PASS. A missing prerequisite to safely consume the claimed handoff blocks that handoff.

During authorized implementation, update the owning sprint/phase summaries, [PROGRESS.md](../PROGRESS.md), document 37 and affected specs/decisions/blockers as applicable. Before ending that session, update existing [HANDOFF.md](../HANDOFF.md) with task, branch/worktree/change context, completed/pending checks, blockers and precise next action.

A user request for this phase plan alone creates only this phase plan. It does not create sprint/control/evidence/source/configuration files, run tasks or update absent trackers. Application execution and completion follow the actual authorization, protocol and evidence gates.
~~~~

## 6. Review before delivering a phase plan

Check that the instantiated document:

1. Uses the exact agreed phase directory, phase ID/title, milestone association and all its registered sprint paths; central schedule assumptions are referenced rather than independently changed.
2. Contains no unresolved double-brace token, dummy table row, invented atomic ID, fabricated actual date/evidence or copied completion percentage.
3. States concrete in-scope outcomes, later/excluded boundaries, inspected baseline and exact requirement/child/owning-contract contributions.
4. Separates real entry prerequisites, before-action readiness, earned exit outcomes and downstream qualification without a dependency cycle.
5. Includes all master phase outcomes, common exit families and independent phase-specific gates at the required verification layer.
6. Distinguishes planned sprint/task/evidence state from actual implemented/verified behavior; uses the protocol's statuses and preserves real existing results.
7. Uses target-relative links correctly and keeps atomic task checkboxes in sprint files, consolidated status in PROGRESS.md and associations in document 37.
8. Carries relevant known reconciliation/target/uncertainty obligations and precise next actions without waiving acceptance or expanding authorization.
9. Is the only file generated for a one-file authoring request; existing files/data/services and implementation records remain unchanged.

For this template itself, verify token/row contracts and both link contexts; do not replace its intentional placeholders or instantiate another phase. Content/path/consistency review completes this authoring artifact. It establishes no application, phase, verification or release completion.

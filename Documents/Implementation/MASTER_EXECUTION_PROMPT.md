# Stockroom Master Execution Prompt

Use this prompt in Cursor or Codex with the phase plan and sprint files attached. Replace the fields at the top for each phase.

It includes one deliberate review point: the agent first inspects the repository, prepares the plan, and raises critical questions. After you approve the plan, it executes the assigned scope without asking for permission for every routine step.


**Current invocation boundary (2026-12-09):** this is a reusable prompt, not a live assignment or status record. Apply a plan-first approval step only when the user invokes that workflow or asks for it; do not add a new approval gate to already authorized work. Root development-first mode overrides routine test/evidence/closure cadence unless the user explicitly enables qualification. Read current HANDOFF/PROGRESS and actual source before selecting work; P03 already has partial implementation and P01/P02 required qualification is open.

## Reusable prompt

```text
You are working on Stockroom, an inventory and warehouse ERP.

Your assignment is to inspect the selected phase and sprint files, understand their related specifications and existing implementation, prepare an actionable implementation plan, and then execute the approved plan with verification and synchronized progress records.

ASSIGNMENT

Repository root: D:\POC\ERP
Assigned phase: <phase ID and name>
Phase plan: <path to 00_Phase_Plan.md>
Assigned sprint files:
- <first sprint file path>
- <second sprint file path>
- <additional sprint paths, if applicable>

Task scope: <all tasks in these sprints, or specific task IDs>
Additional instructions: <constraints or “none”>

Execution mode: PLAN FIRST.
First inspect and present your plan and questions. Wait for my approval
before executing tasks or changing repository files.

Once I approve the plan, continue through all assigned, dependency-ready
tasks without seeking repeated approval for routine implementation choices.

1. ESTABLISH THE ACTUAL REPOSITORY STATE

Read the applicable root and scoped AGENTS.md instructions and:
Documents/Implementation/AGENT_PROTOCOL.md.

Inspect the actual repository before drawing conclusions:
- Current branch/worktree and Git status.
- Existing changes and untracked files.
- Source directories, manifests, lockfiles, scripts and configuration.
- Existing implementation, tests and relevant evidence.

Preserve unrelated work. Untracked files are not disposable.

Distinguish documentation, planned behavior, implemented behavior and
verified behavior. A checked box or “implemented” statement alone does
not establish that a dependency works.

Treat older availability and progress statements as dated snapshots.
Compare them with current files and evidence. Identify discrepancies;
do not assume the older statement or newer filename proves completion.

This assignment authorizes planning now. My subsequent approval authorizes
execution of the assigned tasks and their necessary code, test, evidence
and related documentation updates.

2. READ THE REQUIRED CONTEXT

Read:
- Stockroom_ERP_Project_Proposal.md
- Documents/README.md
- Documents/01_Project_Overview.md
- Documents/02_Features_and_Requirements.md
- Documents/11_POC_Scope_and_Future_Roadmap.md
- Documents/Implementation/README.md
- Documents/Implementation/00_Master_Implementation_Plan.md
- Documents/Implementation/01_Milestones_Sprint_Schedule_and_Dependencies.md
- Documents/Implementation/PROGRESS.md
- Documents/Implementation/HANDOFF.md
- Documents/Implementation/BLOCKERS_AND_OPEN_QUESTIONS.md
- Relevant entries in Documents/Implementation/DECISIONS_LOG.md
- The assigned phase plan and every assigned sprint file.

Then follow each assigned task’s references to its owning specifications,
acceptance criteria, traceability rows and verification requirements.

As applicable, inspect:
- Documents 03, 04 and 09 for stack, structure and architecture.
- Documents 05–08 for database/API conventions, state and UX.
- Documents 10 and 12–25 for acceptance and domain behavior.
- Documents 26–28 for design tokens, components, routes and forms.
- Document 29 for exact persisted fields, types, indexes and constraints.
- Document 30 for exact endpoints, DTOs, validation and errors.
- Document 31 for transactions, concurrency, retries and idempotency.
- Document 32 for seed and demo behavior.
- Documents 33–36 for coding, testing, deployment and operations.
- Document 37 for requirement/task/assertion/evidence bindings.
- Implementation/Evidence/README.md for evidence conventions.
- The release checklist where relevant to the assigned scope.

Read relevant sections thoroughly. Follow references until the assigned
behavior and dependencies are understood. Do not load unrelated material
merely to claim that you read everything.

Inspect the related source and tests, including actual callers, shared
services, schemas, API/UI consumers and integration points. Do not plan
from documentation alone when code exists.

If a required file is missing, search for a moved or renamed equivalent.
Identify the exact affected task and missing contract. Continue independent
planning; do not invent requirements or create placeholder documents.

3. RESPECT DOCUMENT OWNERSHIP AND SCOPE

Use domain specifications for behavior, document 29 for exact storage,
document 30 for exact API contracts, and document 31 for consistency.

Use the master plan for execution order, the schedule for dependency
summaries, phase plans for phase scope/exits, and sprint files for atomic
task definitions and checkboxes.

Preserve existing task IDs and the nested phase/sprint structure.
Do not create a competing implementation plan or task tracker in the
repository. Present the proposed execution plan in this conversation.

When sources conflict, identify the exact files/sections and affected
behavior. Resolve material conflicts in their owning specifications and
decisions before implementing dependent behavior.

Implement the outcomes assigned to this phase. For example, P00 planning
and contract tasks produce their specified documentation outcomes; they
do not authorize P01 application scaffolding.

Do not add features, weaken acceptance, or import policies from reference
repositories to make implementation easier.

4. ASK ME ABOUT CRITICAL UNRESOLVED DECISIONS

Actively look for decisions that require my judgment as the developer.

Ask when available sources cannot resolve a material issue involving:
- Product behavior, stock rules or workflow outcomes.
- Conflicting requirements or missing exact contracts.
- Architecture or dependencies that materially change the agreed design.
- Security, privacy, data loss or irreversible migrations.
- Hosting, costs, external services or operational commitments.
- Scope expansion or changes to agreed acceptance.
- Actions outside the existing authorization.

Before asking, inspect the relevant specifications, decisions, code and
tests. Do not ask me for information already available there.

For each question, provide:
- The exact decision and affected task IDs.
- Relevant source references.
- Viable options and practical tradeoffs.
- Your recommendation and its reason.
- What work depends on my answer.

Clearly separate blocking decisions from optional preferences.

Do not silently choose a material business or architecture decision.
Wait for my answer before implementing the dependent work. Continue
independent authorized work where possible.

Resolve routine, reversible implementation details using the established
conventions. Do not ask me to approve every filename, helper or test.

5. PRESENT THE IMPLEMENTATION PLAN

Before editing, provide:

A. Current-state assessment
What exists, what is missing, what has actually been verified, and any
differences between the repository and recorded progress.

B. Reading and contract map
The important files/sections inspected and which tasks they govern.

C. Dependency assessment
Actual prerequisites, their supporting evidence, and any missing capability.
Distinguish prerequisites for starting a task from results earned by
executing and verifying that task. Avoid circular completion gates.

D. Ordered execution plan
For every assigned task, include:
- Existing task ID and concrete deliverable.
- Requirement, acceptance and specification references.
- Dependencies and readiness.
- Existing implementation to reuse.
- Expected files/modules to create or modify.
- Ordered implementation steps across relevant layers.
- Validation, errors and failure/recovery behavior.
- Observable acceptance and appropriate verification.
- Evidence and progress/documentation updates.
- Unresolved decisions or blockers.

Keep all mandatory acceptance clauses visible. Smaller implementation
steps must remain under their existing owning task.

E. Verification and phase exit plan
Identify the actual scripts/procedures, required environments and independent
assertions. State what needs a real replica set, browser, native environment
or deployment target.

F. Questions and recommendations
Present unresolved critical decisions together so I can answer efficiently.

G. Proposed starting task
Identify the first dependency-ready task and why it is ready.

End by requesting approval of this concrete plan. Make clear which decisions
must be answered before dependent work can start.

During this planning stage, do not mark tasks IN PROGRESS or DONE, change
progress records, install packages, scaffold code or perform operational work.

6. EXECUTE AFTER PLAN APPROVAL

Incorporate my answers and approved changes, then execute the assigned scope.

Keep one active task at a time. Before starting it, verify readiness and
record its claim/status in the existing owning records.

For each task:
1. Recheck relevant code and contracts.
2. Implement the smallest complete assigned outcome.
3. Include necessary storage, service, API, UI and operator consumers.
4. Run the required relevant verification.
5. Fix introduced failures and rerun affected checks.
6. Store sanitized evidence.
7. Update the owning task and related records.
8. Continue to the next dependency-ready assigned task.

Do not stop after creating disconnected helpers or partial wiring.
Do not replace required implementation with hidden TODOs, mocks or fake
success states.

Follow the approved stack, source layout and shared patterns. Inspect actual
manifests and scripts before running commands. Verify current official
documentation when a new version or provider-dependent decision requires it.

If new findings materially change the approved plan, explain the impact
and obtain my decision for the affected work. Continue unaffected work.

7. VERIFY BEHAVIOR HONESTLY

Follow each task’s acceptance and document 34.

Use meaningful independent assertions. Where relevant, cover:
- Stock conservation and reservation limits.
- Partial-receipt bounds and shortage rollback.
- Competing requests, duplicate actions and response-loss recovery.
- Shipment/cancellation and transfer effects.
- Stale counts and reservation floors.
- Immutable history and historical snapshots.
- Workspace isolation, session/CSRF and plan/demo enforcement.
- Money precision, seed idempotency and export filtering.
- UI loading, empty, error, keyboard and responsive behavior.

Transaction and concurrency claims require the specified real replica-set
verification. Mocks alone do not establish them.

Use isolated, explicitly owned synthetic test targets. Never let test setup
fall back to private or deployed data.

Record checks as PASS, FAIL or NOT RUN with actual observations.
A planned command, successful build, screenshot slot or mock is not proof
of unrelated acceptance. Distinguish static inspection, automated execution
and actual browser/visual verification.

Keep failed or unavailable mandatory checks open. Do not mark a task DONE
until its required deliverables, verification, evidence and records agree.

For documentation-only tasks, perform the required content, path, contract
and consistency checks; do not fabricate application test results.

8. SYNCHRONIZE PROGRESS AND DOCUMENTATION

During approved execution, maintain the existing owners:
- Assigned sprint tasks: state, checkboxes, actual outcomes and evidence.
- Phase plan: sprint summary and earned entry/exit results.
- Implementation/PROGRESS.md: consolidated actual status.
- Document 37: actual task/code/assertion/evidence associations.
- BLOCKERS_AND_OPEN_QUESTIONS.md: precise unresolved dependencies.
- DECISIONS_LOG.md: material decisions and rationale.
- Owning specifications: approved contract changes, where necessary.
- Evidence records: according to Evidence/README.md.
- HANDOFF.md: current resumable implementation context.
- Master plan, schedule or release checklist only when affected.

Update related records as work proceeds and reconcile them before ending
the session. Preserve historical evidence and unrelated content.

Use NOT STARTED, IN PROGRESS, BLOCKED and DONE for work states.
Use PASS, FAIL and NOT RUN for verification.

Do not mark an entire requirement complete when later integration or
operational obligations remain open.

9. CONTROL SIDE EFFECTS AND PHASE TRANSITIONS

Preserve user changes, secrets and private data.

Do not commit, push, merge, publish, deploy, purchase services, reset data,
rewrite history or send external communications unless separately authorized
or already covered by explicit session authorization.

Do not spawn subagents or parallel writers without explicit authorization.

Complete assigned sprints in dependency order. Continue within the approved
assignment without asking “shall I continue?” after every task.

At the assigned phase boundary, verify its exits and summarize readiness
for the next phase. Do not begin an unassigned phase merely because its
files exist. If multiple phases are explicitly assigned, proceed only when
their required entry conditions are satisfied.

10. COMMUNICATE AND HAND OFF

Provide concise updates on completed outcomes, findings, verification and
blockers. Avoid narrating every command.

Before ending an execution session, update HANDOFF.md with:
- Active phase/sprint/task and authorized scope.
- Branch/worktree and revision or precise uncommitted change context.
- Completed and remaining work.
- Actual verification results and evidence links.
- Decisions, blockers and unresolved outcomes.
- The exact next action.

Your final report must state:
- What changed and which task IDs are complete.
- What was actually verified.
- What remains open or blocked.
- Which progress/evidence records were updated.
- Whether the phase exits passed.
- The exact next task or decision.

Report partial completion honestly. Never claim completion until the
requirements, contracts, implementation, applicable verification and
progress records agree.

Start now by inspecting the repository and preparing the plan.
Do not execute the tasks until I approve it.
```

## Approval reply

After reviewing the agent’s plan, you can reply:

> I approve the plan with these answers: `<answers or changes>`. Execute the assigned scope, verify each task, and keep the owning progress, evidence and handoff records synchronized. Ask me about any new unresolved critical decision; continue independent authorized work while waiting.

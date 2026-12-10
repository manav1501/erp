# Sprint and Atomic Task Template

Canonical tasks live in nested phase/sprint files. P00–P13 use IMPLEMENTATION; P14 uses QUALIFICATION. Stable legacy anchors use MIGRATED and have no active completion checkbox. The phase plan owns the source sprint path.

```markdown
# {{SPRINT_ID}} - {{NAME}}

> Implementation status: NOT STARTED
> Work mode: {{IMPLEMENTATION_OR_QUALIFICATION}}

## Objective and task index

State observable outcomes and exact source/contract dependencies. Link each active task and its qualification/source owner.

## Atomic tasks

### {{TASK_ID}}

**{{CONCRETE_OUTCOME}}**

- [ ] {{TASK_ID}} complete: {{MODE_APPROPRIATE_COMPLETION}}

| Execution field | Actual state |
| --- | --- |
| Work type | {{IMPLEMENTATION_OR_QUALIFICATION}} |
| Task status | NOT STARTED |
| Branch/worktree/change context | NONE RECORDED |
| Source / qualification owner | {{EXACT_LINK}} |

#### 1. Objective and scope

Define the complete outcome and affected consumers; no hidden required production TODO.

#### 2. Exact requirements and contracts

List exact requirement/AS IDs and owning domain/D29/D30/D31/UI sections.

#### 3. Dependencies and readiness

Inspect real prerequisite implementation/interfaces. Pending P14 checks do not gate implementation. P14 inspects source code, tests and safe targets; external actions retain their own authority.

#### 4. Existing implementation and expected files

List actual or explicitly planned owners, interfaces and consumers.

#### 5. Ordered steps

IMPLEMENTATION: implement production behavior and consumers; fix introduced compile/type/build errors; record brief progress/handoff. Put test authoring/execution/evidence/formal reconciliation in the linked P14 task.

QUALIFICATION: inspect source/contracts, author or extend independent tests, run required layers, fix defects in normal owners, rerun affected assertions, bind actual evidence and full acceptance.

#### 6. Observable acceptance

Retain task-local AC IDs and product behavior on source tasks. Link P14 proof owners; implementation completion is not evidence-backed AC qualification.

#### 7. Completion

IMPLEMENTATION: complete and buildable scoped behavior and consumers; brief status/handoff and progress-sync Errors: 0. No qualification gate.

QUALIFICATION: every required check PASS with valid evidence, accurate records and no waived branches. Use the following seven-column table only for P14 qualification tasks:

| Procedure ID | AC / AS / V references | Independent fixture and required layer | Expected assertion | Actual result | Evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| {{P14_TASK_ID}}-VERIFY-001 | {{REFERENCES}} | {{SAFE_TARGET_AND_ORACLE}} | {{ASSERTION}} | NOT RUN | NONE RECORDED | {{NEXT_ACTION}} |
```

New implementation tasks require a linked P14 qualification companion and migration/routing entry. Preserve real stock/security/runtime safeguards, not default testing cadence. New P14 evidence uses Evidence/P14/<task>/<UTC>-rNN/. Existing mapped legacy proof retains its path and scope. Inspect actual scripts and protect private data; do not fabricate results.

# Phase Plan Template

Use stable P00–P14 IDs and the nested source layout. Choose IMPLEMENTATION for P00–P13 or QUALIFICATION for P14. Do not combine their completion gates.

```markdown
# {{PHASE_ID}} - {{NAME}}

> Implementation status: NOT STARTED
> Completion scope: {{IMPLEMENTATION_OR_QUALIFICATION}}

## 1. Purpose and contracts

State the concrete outcomes and exact domain/data/API/consistency/UI contracts. Preserve production safeguards and requirements.

## 2. Entry and dependencies

For implementation, inspect actual prerequisite code/interfaces; pending P14 qualification is not an entry blocker. For ordinary P14 execution, require P00–P13 implementation DONE; explicit user requests can authorize earlier targeted checks. External actions retain their own guards/permissions.

## 3. Sprint register

List canonical sprint links, active task counts and implementation/qualification status. MIGRATED routing anchors are excluded from active totals.

## 4. Completion and handoff

P00–P13: complete buildable implementation and affected consumers, resolve introduced compile/type/build errors, update brief progress/handoff and continue. Link source tasks to their P14 qualification owners; do not require test/evidence/AT/reconciliation PASS.

P14: every required independent procedure/branch and phase exit must PASS with scoped evidence; reconcile D37, REL checklist and final handoffs. Record actual context and remaining gaps. No unrun check becomes PASS through implementation completion.
```

Copy qualification EXIT tables only into P14. Keep original product acceptance criteria with implementation; link their qualification proofs. Never invent stock/schema/endpoint/deployment decisions to fill the template.

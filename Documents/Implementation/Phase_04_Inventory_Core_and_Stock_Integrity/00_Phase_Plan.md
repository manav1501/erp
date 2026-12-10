# P04 - Inventory Core and Stock Integrity

> Implementation status: DONE
> Completion scope: IMPLEMENTATION
> Updated: 2026-12-10 (Asia/Calcutta)

## 1. Phase purpose, outcomes and scope

Complete the production implementation defined by the active sprint tasks and their owning specifications. All test authoring, execution, evidence, accessibility qualification and formal reconciliation are owned by [P14-S05](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md).

## 2. Authority, source contracts and reading set

Read [AGENTS](../../../AGENTS.md), [protocol](../AGENT_PROTOCOL.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md) and each task's exact domain/data/API/consistency/UI references. Product requirements and runtime safeguards remain in force.

## 4. Inspected baseline and entry conditions

Inspect actual upstream implementation and consumed interfaces before selecting a task. A prior phase's pending P14 qualification is not an implementation entry blocker. Real missing contracts, production capabilities or safe-operation prerequisites remain blockers for the affected action.

## 5. Sprint register and task ownership

| Sprint | Active implementation tasks | Implementation status |
| --- | --- | --- |
| [P04-S01](P04-S01_Balances_Movements_and_Opening_Stock.md) | 11 | DONE |
| [P04-S02](P04-S02_Atomic_Posting_Idempotency_and_Concurrency.md) | 10 | DONE |

## 9. Phase implementation completion

Every active implementation task and sprint is DONE, affected consumers are integrated, and introduced compile/type/build errors are resolved. Update brief implementation progress and handoff. This permits continuation and the authorized local phase merge; it establishes no qualification PASS or release readiness. Deferred procedure registers and legacy exits are owned only by [P14-S05](../Phase_14_Verification_Testing_and_Reconciliation/P14-S05_P04_Qualification.md).

## 12. Downstream handoff and record updates

Record implemented capabilities, real implementation blockers and the exact next dependency-ready action. Run progress sync after status changes. P14 later binds full acceptance, evidence and traceability. Original filenames remain stable for compatibility.

## Legacy section anchors

<a id="p04---inventory-core-and-stock-integrity"></a>
<a id="1-phase-purpose-outcomes-and-scope"></a>
<a id="2-authority-source-contracts-and-reading-set"></a>
<a id="3-requirements-acceptance-and-contribution-mapping"></a>
<a id="31-exact-persisted-wire-and-action-boundaries"></a>
<a id="32-current-mechanism-qualification-and-normal-action-integration"></a>
<a id="33-ownership-and-operatorbrowser-boundaries"></a>
<a id="4-inspected-baseline-and-entry-conditions"></a>
<a id="41-baseline-snapshot"></a>
<a id="42-entry-gate-register"></a>
<a id="5-sprint-register-and-task-ownership"></a>
<a id="6-dependency-classification-and-action-gates"></a>
<a id="7-implementation-sequence-and-integration-boundaries"></a>
<a id="8-verification-and-evidence-plan"></a>
<a id="9-phase-exit-acceptance"></a>
<a id="10-planned-deliverables-and-acceptance-references"></a>
<a id="11-risks-decisions-blockers-and-scope-changes"></a>
<a id="12-downstream-handoff-and-record-updates"></a>

Implementation completion (2026-12-10): all 21 active tasks are implemented and buildable. Existing storage definitions, transaction runner and master controls were reused. Delivered coherent inventory/movement reads and screens, trusted internal opening, accepted-operation coordination/history/lookup, stock/reservation primitives, typed later-source adapters and access-scoped marker/recovery presentation. Workspace typecheck, build and changed-source lint PASS; Vite reports a non-blocking bundle-size warning. No stock operation, schema apply, suite, browser or evidence execution occurred. P14-S05 retains qualification; P05–P09 own their source lifecycles and normal posting producers.

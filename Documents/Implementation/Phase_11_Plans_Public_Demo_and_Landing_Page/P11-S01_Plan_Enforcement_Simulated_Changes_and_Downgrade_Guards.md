# P11-S01 - Plan enforcement, simulated changes and downgrade guards

> Implementation status: DONE
> Work mode: IMPLEMENTATION; qualification belongs to P14-S12
> Updated: 2026-12-11 (Asia/Calcutta)

## 1. Sprint objective, outcomes and scope

Deliver the implementation outcomes in the active task index below. Inspect real prerequisite code and owning specifications before use. P00 establishes the requirements/contracts baseline; it does not claim application behavior. P12 addresses known implementation gaps; P13 prepares deployment tooling and drafts. Actual deployment/publication is separately authorized.

P00–P13 DONE means implementation complete and buildable. Test authoring/execution, evidence, browser/AT qualification and formal reconciliation are owned by [P14](../Phase_14_Verification_Testing_and_Reconciliation/00_Phase_Plan.md). Continue dependency-ready development without requesting a qualification-mode decision.

## 2. Authority and exact contract reading

Read [AGENTS](../../../AGENTS.md), [protocol](../AGENT_PROTOCOL.md), [phase](00_Phase_Plan.md), [master](../00_Master_Implementation_Plan.md) and each task's exact contracts. Product behavior, storage/wire rules, transaction safety, accessibility implementation and runtime recovery remain required.

## 5. Task index and intended execution order

| Task | Implementation outcome | Status / kind | P14 qualification owner |
| --- | --- | --- | --- |
| [P11-S01-T001](#p11-s01-t001) | Integrate the existing plan contracts and shared policy boundary | DONE | [P14-S12-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t001) |
| [P11-S01-T002](#p11-s01-t002) | Complete coherent billing reads and current plan presentation | DONE | [P14-S12-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t002) |
| [P11-S01-T003](#p11-s01-t003) | Complete the atomic reviewed simulated plan command | DONE | [P14-S12-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t003) |
| [P11-S01-T004](#p11-s01-t004) | Integrate complete downgrade blockers and legitimate resolution | DONE | [P14-S12-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t004) |
| [P11-S01-T005](#p11-s01-t005) | Qualify canonical warehouse caps across plan changes | MIGRATED | [P14-S12-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t005) |
| [P11-S01-T006](#p11-s01-t006) | Preserve transfer history and accepted reconciliation after downgrade | DONE | [P14-S12-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t006) |
| [P11-S01-T007](#p11-s01-t007) | Qualify current Pro CSV admission and downgrade checkpoint | MIGRATED | [P14-S12-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t007) |
| [P11-S01-T008](#p11-s01-t008) | Complete billing review and authoritative capability refresh | DONE | [P14-S12-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t008) |
| [P11-S01-T009](#p11-s01-t009) | Handle non-keyed uncertainty and retired access lifetimes | DONE | [P14-S12-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t009) |
| [P11-S01-T010](#p11-s01-t010) | Prove integrated plan, slot and source ordering under faults | MIGRATED | [P14-S12-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t010) |
| [P11-S01-T011](#p11-s01-t011) | Verify plan security, context isolation and provision preservation | MIGRATED | [P14-S12-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t011) |
| [P11-S01-T012](#p11-s01-t012) | Qualify the current billing experience across required UI layers | MIGRATED | [P14-S12-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t012) |
| [P11-S01-T013](#p11-s01-t013) | Qualify bounded reads, safe diagnostics and built consumer boundaries | MIGRATED | [P14-S12-T013](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t013) |
| [P11-S01-T014](#p11-s01-t014) | Reconcile the integrated plan journey and evidence handoff | MIGRATED | [P14-S12-T014](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t014) |

## 6. Atomic tasks

### P11-S01-T001

**Integrate the existing plan contracts and shared policy boundary**

- [x] P11-S01-T001 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p11-plans-demo-landing; attached isolated worktree from main 100e242 |
| Execution/evidence | Reused canonical billing/plan and access/transaction services; shared pure catalog, checked plan CAS, reviewed billing UI and app-lived non-keyed plan intent handling implemented. Workspace typecheck/build and targeted lint PASS; runtime qualification remains P14-S12. |
| Blocking condition | None for this implementation slice; P14 qualification pending. |
| Qualification owner | [P14-S12-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t001) |

#### 1. Objective and scope

Establish one usable production contract and shared plan policy over trusted current facts, preserving existing access/settings consumers. Inspect the in-progress P02 billing code and integrate its proven behavior into the canonical billing/workspace collaboration instead of creating a second service. This bounded producer supplies the exact interfaces used by T002–T007; their end-to-end outcomes remain separately owned.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Establish one usable production contract and shared plan policy over trusted current facts, preserving existing access/settings consumers. Inspect the in-progress P02 billing code and integrate its proven behavior into the canonical billing/workspace collaboration instead of creating a second service. This bounded producer supplies the exact interfaces used by T002–T007; their end-to-end outcomes remain separately owned. | FR-PLN-001–004; BR-026/BR-027; AS-011-C01–C05; AS-012-C06 |
| Explicit remaining boundary | T002–T007 consume the same exact contracts/policy/current workspace interface; this task alone does not qualify their read/mutation/race/UI behavior. | Parent P11 phase; master/schedule; D24/29–31 |
| No authoring side effect | This task is defined only: no source/test/DB/account/seed/plan/config/evidence/control action has run | User request and root documentation mode |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PLN-001–004; BR-026/BR-027; AS-011-C01–C05; AS-012-C06 | D24 §§3–4/7/11; D04 §§5–8; D29 §§2–5; D30 §§7–8/14; D31 §§6/14.3 | Independent observable branches below, including affected actual consumers | P11-S01-T001-AC-001–P11-S01-T001-AC-005 | Only this task's declared scope; receiving owners in section 9 below |
| AS-017-C07/C08/C13; AS-018-C07 | D07/D24/D34 and agent protocol | Truthful affected outcomes and actual source/task/assertion/evidence mapping | P11-S01-T001-AC-001–P11-S01-T001-AC-005; applicable branch references in each row | T002–T007 consume the same exact contracts/policy/current workspace interface; this task alone does not qualify their read/mutation/race/UI behavior. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 complete report/normal source/shared access/plan capability; prior P02/P03/P08 consumers | entry | Central S01←P10-S02; inspect actual producer tasks/results, including P10-S02-T014/T016 and exact relevant consumers | Existing source/locators and scoped P02 evidence are available; full consumed P10/P11 producer capability is not established | No producer checkbox, model or partial P02 code proves capability | Re-inspect actual implementation/evidence; resolve only missing consumed interface; no invented external ID |
| T002–T007 consume the same exact contracts/policy/current workspace interface; this task alone does not qualify their read/mutation/race/UI behavior. | downstream | Qualified current producer output plus precise remaining owner | UNBOUND actual receiving association where not yet recorded | No automatic later/global PASS | Carry exact next action and limits |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/access.ts; packages/contracts/src/index.ts | Existing partial BillingSchema/PlanInput-related access exports inspected; retain scoped P02 evidence, full cross-feature qualification open | Reuse/consolidate exact D30 schemas and stable exports; use a billing subpath only under actual package export layout, preserving existing imports | API/web/settings/public catalog consumers |
| backend/src/modules/workspaces/settingsRoutes.ts; workspaceAccess.ts | Existing observeBilling and change-plan handlers plus genuine workspaceMutation controls inspected | Preserve behavior while extracting narrow billing orchestration/public workspace collaborators where required by D04; retain one transaction owner | Existing P02 settings/access and new billing consumers |
| backend/src/policies/planPolicy.ts; backend/src/modules/billing/; backend/src/modules/workspaces/ public entry | Planned; no complete shared cross-feature policy qualified | Finite catalog/pure decisions over trusted facts; current scoped persistence remains workspace-owned; no circular controller import | Warehouse/transfer/report coordinators |
| backend/tests/unit/plan.policy.test.ts; packages/contracts tests | Planned locations; inspect existing naming/scripts first | Independent literal catalog, predicate, schema and export-consumer assertions | T002–T007 producer contract |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect current source, package exports, producer evidence and concurrent ownership before editing; verify P10-S02 and earlier shared admission capabilities actually exist.
2. Compare existing access.ts schemas, observeBilling/change-plan handlers and workspaceMutation with D24/29/30/31; identify exact missing consumer behavior without resetting earlier work.
3. Expose one server-owned Starter/Pro catalog and pure eligibility/blocker decisions using trusted facts. Keep price metadata USD 0/2900 distinct from workspace currency; do not add usage counters or payment state.
4. Keep workspace plan/provenance/control persistence with its owner; integrate billing orchestration through narrow public collaborators and caller sessions, preserving existing settings routes/responses and avoiding import cycles.
5. Validate exact PlanInput/Billing/BlockerGroup/Problem/changed metadata contracts and reject privileged/unknown fields, wrong revision representation and unexpected Idempotency-Key under D30.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S01-T001-AC-001 | Independent literal Starter/Pro catalog and ordinary-operation policy inputs | One owner; caps 1/3; monthlyMinor 0/2900 USD; simulated mode; both-plan core/four reports, Pro new transfers/private CSV; no extra quota or payment state | AS-011-C01/C02/C03; AS-012-C06 | P11-S01-T001-VERIFY-001 |
| P11-S01-T001-AC-002 | Zero/one/multiple active and Draft/In Transit/terminal counts supplied to pure downgrade policy | Exactly one active and no unfinished required only for effective downgrade; labeled unfinished-only vector denied; fresh same-target bypasses effective downgrade predicate | AS-012-C01/C02; D24 §§5–6 | P11-S01-T001-VERIFY-002 |
| P11-S01-T001-AC-003 | Schema receives supported exact PlanInput versus extra actor/workspace/price/limit/mode, invalid enum/revision or key header | Exact D30 validation/error behavior; no second permissive shape or client authority | D30 §§2/6–7/14; AS-010-C04 | P11-S01-T001-VERIFY-003 |
| P11-S01-T001-AC-004 | API and web consume built shared exports while existing settings imports remain | One compatible exported schema/type set; no Node/environment/DB policy in browser contracts or duplicate Billing definition | AS-018-C01; D04 §§7–8 | P11-S01-T001-VERIFY-004 |
| P11-S01-T001-AC-005 | Existing shared access/plan code integrated through canonical module ownership | One same-session current control interface and catalog; no competing service, nested commit, controller cycle or silently unguarded earlier consumer | D31 §6; AS-011-C05 | P11-S01-T001-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S12-T001](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t001). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P11-S01-T002

**Complete coherent billing reads and current plan presentation**

- [x] P11-S01-T002 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p11-plans-demo-landing; attached isolated worktree from main 100e242 |
| Execution/evidence | Reused canonical billing/plan and access/transaction services; shared pure catalog, checked plan CAS, reviewed billing UI and app-lived non-keyed plan intent handling implemented. Workspace typecheck/build and targeted lint PASS; runtime qualification remains P14-S12. |
| Blocking condition | None for this implementation slice; P14 qualification pending. |
| Qualification owner | [P14-S12-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t002) |

#### 1. Objective and scope

Deliver the real protected billing observation and read view: current plan, public plan revision/last change, usage, benefits, catalog and downgrade facts must come from one bounded authorized primary observation. Reuse the existing observeBilling implementation after checking exact contracts and required limits.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Deliver the real protected billing observation and read view: current plan, public plan revision/last change, usage, benefits, catalog and downgrade facts must come from one bounded authorized primary observation. Reuse the existing observeBilling implementation after checking exact contracts and required limits. | FR-PLN-001; AS-012-C06; AS-017-C07/C13; NFR-004/017 |
| Explicit remaining boundary | T003/T004/T008 consume this current observation; S03 may reuse only approved finite catalog facts, never private Billing DTOs. | Parent P11 phase; master/schedule; D24/29–31 |
| No authoring side effect | This task is defined only: no source/test/DB/account/seed/plan/config/evidence/control action has run | User request and root documentation mode |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PLN-001; AS-012-C06; AS-017-C07/C13; NFR-004/017 | D24 §§3–4/9–10; D29 workspace fields; D30 §§3/5/7–8; D31 §16.1; D07 §§4–6 | Independent observable branches below, including affected actual consumers | P11-S01-T002-AC-001–P11-S01-T002-AC-005 | Only this task's declared scope; receiving owners in section 9 below |
| AS-017-C07/C08/C13; AS-018-C07 | D07/D24/D34 and agent protocol | Truthful affected outcomes and actual source/task/assertion/evidence mapping | P11-S01-T002-AC-001–P11-S01-T002-AC-005; applicable branch references in each row | T003/T004/T008 consume this current observation; S03 may reuse only approved finite catalog facts, never private Billing DTOs. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 complete report/normal source/shared access/plan capability; prior P02/P03/P08 consumers | entry | Central S01←P10-S02; inspect actual producer tasks/results, including P10-S02-T014/T016 and exact relevant consumers | Existing source/locators and scoped P02 evidence are available; full consumed P10/P11 producer capability is not established | No producer checkbox, model or partial P02 code proves capability | Re-inspect actual implementation/evidence; resolve only missing consumed interface; no invented external ID |
| P11-S01-T001 | entry | Integrate the existing plan contracts and shared policy boundary | NOT STARTED; required evidence NONE RECORDED | Verify actual earned producer output and exact task-scope assertions | Consume only verified capability; no unsafe temporary integration |
| T003/T004/T008 consume this current observation; S03 may reuse only approved finite catalog facts, never private Billing DTOs. | downstream | Qualified current producer output plus precise remaining owner | UNBOUND actual receiving association where not yet recorded | No automatic later/global PASS | Carry exact next action and limits |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/billing/ read service/mapper/routes; workspaces/settingsRoutes.ts | Partial billing observation exists under workspaces; full qualification absent | Compose canonical warehouse/transfer counts and safe finite Billing DTO in one scoped read session; preserve route composition | GET /api/v1/billing |
| frontend/src/features/billing/api.ts; queries.ts; queryKeys.ts; frontend/src/pages/settings/BillingPage.tsx | Planned; billing route currently renders unavailable placeholder | Use scoped TanStack Query, exact DTO and read-state presentation; route wrapper stays thin | /app/settings/billing |
| backend/tests/integration/billing.read.test.ts; frontend billing read tests | Planned; existing owner.access.test.ts has limited billing assertions | Independent canonical counts, observation consistency, privacy, missing-read and read UI assertions | Billing and later S03 catalog consumer |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Verify current owner/session/read service and count/index capabilities, including actual P10 read evidence; do not equate the existing P02 handler or test text with a pass.
2. Compose current workspace plan/provenance, canonical active warehouses and Draft/In Transit transfers sequentially in the same bounded primary snapshot; fail required facts explicitly if unavailable.
3. Map exact finite Billing and observation metadata, with canonical count totals and bounded safe blocker examples from T001; keep private actor/usage/provenance out of the public catalog.
4. Replace only the billing route placeholder with a read view showing current plan, simulation/no-payment explanation, one seat, USD catalog, active usage/cap and unfinished-state facts.
5. Represent loading, legitimate zero, empty history, unavailable and background-stale states distinctly; attach current-scope query keys, cancellation and epoch handling.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S01-T002-AC-001 | Active empty/binless warehouses plus archived warehouses, bins, private/sample scopes and paginated lists | Private count includes all active private warehouses regardless of bins/stock/page; sample/archived/bins excluded; unfinished total equals canonical Draft plus In Transit | AS-012-C06; D24 §4 | P11-S01-T002-VERIFY-001 |
| P11-S01-T002-AC-002 | Plan/usage changes interleave with a billing read | Each response is a coherent D31 observation with exact plan/provenance/count/eligibility metadata, not a mixture of snapshots | AS-011-C05; D31 §16.1 | P11-S01-T002-VERIFY-002 |
| P11-S01-T002-AC-003 | Required storage/count read fails or context becomes ineligible | Safe unavailable/current-access problem, no default Pro, zero usage, success fallback or leaked foreign examples | AS-010-C01/C02; AS-017-C07 | P11-S01-T002-VERIFY-003 |
| P11-S01-T002-AC-004 | Read view loads zero usage, previous change, long labels, stale data or read error | Facts match server; prices remain USD comparison even workspace INR; zero and unavailable differ; no payment fields or optimistic entitlement | AS-012-C06; AS-017-C07/C13 | P11-S01-T002-VERIFY-004 |
| P11-S01-T002-AC-005 | GET/HEAD billing and public catalog consumer inspect raw response | Exact safe DTO/no-store/common metadata; no raw control/session/hash/driver fields; reading does not mutate business/auth-session state | D30 §§3/7; AS-010-C01/C06 | P11-S01-T002-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S12-T002](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t002). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P11-S01-T003

**Complete the atomic reviewed simulated plan command**

- [x] P11-S01-T003 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p11-plans-demo-landing; attached isolated worktree from main 100e242 |
| Execution/evidence | Reused canonical billing/plan and access/transaction services; shared pure catalog, checked plan CAS, reviewed billing UI and app-lived non-keyed plan intent handling implemented. Workspace typecheck/build and targeted lint PASS; runtime qualification remains P14-S12. |
| Blocking condition | None for this implementation slice; P14 qualification pending. |
| Qualification owner | [P14-S12-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t003) |

#### 1. Objective and scope

Finish the existing POST /api/v1/billing/change-plan path as one protected non-keyed settings command. Both target plans are fully guarded from first exposure. Preserve original reviewed planRevision across permitted internal transaction retries; no public write is temporarily admitted without exact downgrade checks.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Finish the existing POST /api/v1/billing/change-plan path as one protected non-keyed settings command. Both target plans are fully guarded from first exposure. Preserve original reviewed planRevision across permitted internal transaction retries; no public write is temporarily admitted without exact downgrade checks. | FR-PLN-002/003; BR-026/BR-027; AS-012-C02/C05/C06; AS-011-C03 |
| Explicit remaining boundary | T004 refines full blocker/legitimate-resolution presentation; T008/T009 consume the exact committed/unchanged/conflict/unknown contract. | Parent P11 phase; master/schedule; D24/29–31 |
| No authoring side effect | This task is defined only: no source/test/DB/account/seed/plan/config/evidence/control action has run | User request and root documentation mode |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PLN-002/003; BR-026/BR-027; AS-012-C02/C05/C06; AS-011-C03 | D24 §5; D29 planRevision/lastPlanChange; D30 §§7/14; D31 §§4/6/14.3/15 | Independent observable branches below, including affected actual consumers | P11-S01-T003-AC-001–P11-S01-T003-AC-006 | Only this task's declared scope; receiving owners in section 9 below |
| AS-017-C07/C08/C13; AS-018-C07 | D07/D24/D34 and agent protocol | Truthful affected outcomes and actual source/task/assertion/evidence mapping | P11-S01-T003-AC-001–P11-S01-T003-AC-006; applicable branch references in each row | T004 refines full blocker/legitimate-resolution presentation; T008/T009 consume the exact committed/unchanged/conflict/unknown contract. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 complete report/normal source/shared access/plan capability; prior P02/P03/P08 consumers | entry | Central S01←P10-S02; inspect actual producer tasks/results, including P10-S02-T014/T016 and exact relevant consumers | Existing source/locators and scoped P02 evidence are available; full consumed P10/P11 producer capability is not established | No producer checkbox, model or partial P02 code proves capability | Re-inspect actual implementation/evidence; resolve only missing consumed interface; no invented external ID |
| P11-S01-T001 | entry | Integrate the existing plan contracts and shared policy boundary | NOT STARTED; required evidence NONE RECORDED | Verify actual earned producer output and exact task-scope assertions | Consume only verified capability; no unsafe temporary integration |
| P11-S01-T002 | entry | Complete coherent billing reads and current plan presentation | NOT STARTED; required evidence NONE RECORDED | Verify actual earned producer output and exact task-scope assertions | Consume only verified capability; no unsafe temporary integration |
| T004 refines full blocker/legitimate-resolution presentation; T008/T009 consume the exact committed/unchanged/conflict/unknown contract. | downstream | Qualified current producer output plus precise remaining owner | UNBOUND actual receiving association where not yet recorded | No automatic later/global PASS | Carry exact next action and limits |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/billing/ plan coordinator/routes; backend/src/modules/workspaces/ public mutation collaborators | Partial change-plan handler exists in settingsRoutes.ts; inspect exact checked writes and outcome behavior | Current user/workspace/plan fences, canonical reads, original revision CAS and atomic provenance; same-session collaborators | All private plan submissions |
| backend/src/infrastructure/database/transactionRunner.ts; backend/src/http/ response/error boundary | Existing and concurrently modified; inspect before reuse | Reuse bounded body-versus-commit retry and truthful outcomes; no alternate runner or durable plan ledger | API/uncertain client command |
| backend/tests/integration/billing.change-plan.test.ts | Planned; limited owner access billing test exists | Normal material/no-op/stale/away-back/fault/no-effect assertions | T008/T009 actual client integration |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Read current command and workspaceMutation implementations, exact transaction outcomes and test coverage. Preserve current access behavior while fixing only contract-related gaps.
2. Validate same-origin/session/CSRF and strict PlanInput; retain original target and expectedRevision. Reject unexpected keys/privilege claims before new effects.
3. Acquire genuine current user then workspace eligibility and planControlRevision under D31, then read current plan/canonical usage/unfinished facts within that session.
4. Compare planRevision before same-target handling. Return current same-target unchanged without material provenance/revision advancement or effective downgrade checks; stale matching target still conflicts.
5. For material upgrade or eligible downgrade, conditionally persist target/new planRevision/trusted lastPlanChange together, verify the required update result and map committed Billing only after confirmed acceptance.
6. Abort the whole attempt on any required failure. Preserve exact original review during bounded driver retries, distinguish unknown commit outcome and never create posting_operations, stock effects or external payment calls.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S01-T003-AC-001 | Eligible Starter owner submits reviewed Pro | One committed Pro transition and one planRevision/provenance advancement; trusted actor/time; usage unchanged; no charge, resource creation or physical effect | AS-011-C03; AS-012-C06 | P11-S01-T003-VERIFY-001 |
| P11-S01-T003-AC-002 | Eligible Pro has exactly one active and only terminal/no transfers, submits reviewed Starter | Atomic Starter acceptance, proper public plan revision/last change; no settings revision, credential, currency-lock, balance/reservation/source/history edit | AS-012-C02; D24 §5 | P11-S01-T003-VERIFY-002 |
| P11-S01-T003-AC-003 | Fresh current-target command at zero active or otherwise blocked effective-downgrade state | changed=false; no material plan revision/time/provenance/audit/stock change; allowed internal genuine control ordering is not mislabeled a material edit | D24 §5; D31 §6.2 | P11-S01-T003-VERIFY-003 |
| P11-S01-T003-AC-004 | Old revision targets current plan, or owner changed away then back | 409 REVISION_CONFLICT using original expected planRevision; no overwrite, silent rebase or new accepted result | D30 §14; D24 §5 | P11-S01-T003-VERIFY-004 |
| P11-S01-T003-AC-005 | Required write/provenance/commit result fails or response is lost | Definite aborted attempt leaves no partial material/control write; uncertain outcome remains unknown; no automatic new command or stock-operation identity | D31 §§4/15; AS-017-C07 | P11-S01-T003-VERIFY-005 |
| P11-S01-T003-AC-006 | Effective downgrade has zero/multiple active or Draft/In Transit work | DOWNGRADE_BLOCKED with all authorized applicable categories/counts and no implicit cleanup; no partially exposed unguarded target | AS-012-C01/C05; D30 §14 | P11-S01-T003-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S12-T003](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t003). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P11-S01-T004

**Integrate complete downgrade blockers and legitimate resolution**

- [x] P11-S01-T004 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p11-plans-demo-landing; attached isolated worktree from main 100e242 |
| Execution/evidence | Reused canonical billing/plan and access/transaction services; shared pure catalog, checked plan CAS, reviewed billing UI and app-lived non-keyed plan intent handling implemented. Workspace typecheck/build and targeted lint PASS; runtime qualification remains P14-S12. |
| Blocking condition | None for this implementation slice; P14 qualification pending. |
| Qualification owner | [P14-S12-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t004) |

#### 1. Objective and scope

Deliver all downgrade explanations, bounded examples and correct safe resolution navigation from the same canonical facts used by the command. Keep preview advisory. Preserve zero-active setup and normal archive rules; independent unfinished-only predicate coverage is explicitly labeled policy/anomaly evidence.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Deliver all downgrade explanations, bounded examples and correct safe resolution navigation from the same canonical facts used by the command. Keep preview advisory. Preserve zero-active setup and normal archive rules; independent unfinished-only predicate coverage is explicitly labeled policy/anomaly evidence. | FR-PLN-003; BR-027; AS-012-C01/C02/C05/C06; AS-017-C13 |
| Explicit remaining boundary | T008 uses complete blocker review; T010 owns additional genuine concurrent ordering; location/transfer workflows remain with their domain owners. | Parent P11 phase; master/schedule; D24/29–31 |
| No authoring side effect | This task is defined only: no source/test/DB/account/seed/plan/config/evidence/control action has run | User request and root documentation mode |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PLN-003; BR-027; AS-012-C01/C02/C05/C06; AS-017-C13 | D24 §6; D16 archive guards; D21 lifecycle; D30 §§7–8/14; D28 billing/links | Independent observable branches below, including affected actual consumers | P11-S01-T004-AC-001–P11-S01-T004-AC-006 | Only this task's declared scope; receiving owners in section 9 below |
| AS-017-C07/C08/C13; AS-018-C07 | D07/D24/D34 and agent protocol | Truthful affected outcomes and actual source/task/assertion/evidence mapping | P11-S01-T004-AC-001–P11-S01-T004-AC-006; applicable branch references in each row | T008 uses complete blocker review; T010 owns additional genuine concurrent ordering; location/transfer workflows remain with their domain owners. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 complete report/normal source/shared access/plan capability; prior P02/P03/P08 consumers | entry | Central S01←P10-S02; inspect actual producer tasks/results, including P10-S02-T014/T016 and exact relevant consumers | Existing source/locators and scoped P02 evidence are available; full consumed P10/P11 producer capability is not established | No producer checkbox, model or partial P02 code proves capability | Re-inspect actual implementation/evidence; resolve only missing consumed interface; no invented external ID |
| P11-S01-T002 | entry | Complete coherent billing reads and current plan presentation | NOT STARTED; required evidence NONE RECORDED | Verify actual earned producer output and exact task-scope assertions | Consume only verified capability; no unsafe temporary integration |
| P11-S01-T003 | entry | Complete the atomic reviewed simulated plan command | NOT STARTED; required evidence NONE RECORDED | Verify actual earned producer output and exact task-scope assertions | Consume only verified capability; no unsafe temporary integration |
| T008 uses complete blocker review; T010 owns additional genuine concurrent ordering; location/transfer workflows remain with their domain owners. | downstream | Qualified current producer output plus precise remaining owner | UNBOUND actual receiving association where not yet recorded | No automatic later/global PASS | Carry exact next action and limits |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/billing/ usage/blocker composition; warehouses/transfers public queries | Partial canonical counts and 25-example budget observed in settingsRoutes.ts | Exact activeWarehouseCount/unfinishedTransfers groups, state counts, all totals and global example budget | GET billing and DOWNGRADE_BLOCKED |
| frontend/src/features/billing/components/; frontend/src/pages/settings/BillingPage.tsx | Planned billing UI | Accessible whole blocker display with generated same-app target links and explicit refresh/review after resolution | Warehouse/transfer follow-ups |
| backend/tests/integration/billing.downgrade.test.ts; frontend billing blocker tests | Planned | Normal combined fixtures versus labeled pure-policy anomaly; safe link and no-cleanup checks | T008 complete review and T010 races |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect T002/T003 canonical facts and D30 TargetRef/BlockerGroup; retain one formatter and no competing counter store.
2. Return all applicable groups with full canonical category counts, separate Draft/In Transit counts, distinct categories and at most 25 examples globally within the 10-group bound; zero active still yields the applicable exact-one blocker.
3. Explain eligible actions: deliberate Pro warehouse create when zero, guarded extra-location clear/archive, explicit Draft cancellation or real full receipt. Do not perform these actions inside plan change.
4. Generate links from finite TargetRef kind/id/parent using D28; never accept arbitrary href, cross-workspace examples or hidden-projection links.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S01-T004-AC-001 | Pro has two active and both Draft/In Transit transfers | Both applicable groups returned with authoritative totals and distinct unfinished-state counts, no first-blocker-only result; all source/stock/transit retained | AS-012-C01; D30 §§7–8 | P11-S01-T004-VERIFY-001 |
| P11-S01-T004-AC-002 | Pro has zero active and no unfinished; Starter initially has zero active | Effective downgrade denied with exact-one explanation, no implicit warehouse; Starter zero remains valid and fresh same-target no-op is not an effective downgrade | AS-012-C01; D24 §§4–6 | P11-S01-T004-VERIFY-002 |
| P11-S01-T004-AC-003 | More than 25 example records or adversarial foreign labels/IDs | All applicable counts retained; total examples ≤25 and distinct groups ≤10; truncated truthful; only authorized finite TargetRefs and generated safe routes | AS-010-C01/C02; D30 §8 | P11-S01-T004-VERIFY-003 |
| P11-S01-T004-AC-004 | Owner legally completes/cancels unfinished transfer then clears/archives extra warehouse | Only real resolution actions change their own records; downgrade itself never posts, archives, releases or clears work; remaining eligible one-active state may downgrade | AS-012-C02; D16/D21 | P11-S01-T004-VERIFY-004 |
| P11-S01-T004-AC-005 | Remaining one warehouse contains allowed open PO/SO/count; extra archive separately blocked | No global all-orders-complete downgrade rule; exact domain archive blockers still protect extra location; safe actionable explanation | D24 §6; AS-012-C02 | P11-S01-T004-VERIFY-005 |
| P11-S01-T004-AC-006 | Unfinished-only one-active policy input; preview becomes outdated before submit | Predicate denies in labeled policy/anomaly case; normal command revalidates current facts rather than trusting preview; no claim anomaly is ordinary reachability | AS-012-C01/C05; D31 §14.3 | P11-S01-T004-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S12-T004](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t004). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P11-S01-T005

**Qualify canonical warehouse caps across plan changes — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S12-T005](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t005) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P11-S01-T006

**Preserve transfer history and accepted reconciliation after downgrade**

- [x] P11-S01-T006 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p11-plans-demo-landing; attached isolated worktree from main 100e242 |
| Execution/evidence | Reused canonical billing/plan and access/transaction services; shared pure catalog, checked plan CAS, reviewed billing UI and app-lived non-keyed plan intent handling implemented. Workspace typecheck/build and targeted lint PASS; runtime qualification remains P14-S12. |
| Blocking condition | None for this implementation slice; P14 qualification pending. |
| Qualification owner | [P14-S12-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t006) |

#### 1. Objective and scope

Qualify every new transfer mutation against current Pro while preserving authorized original accepted result recovery after lawful downgrade. Use a real dispatch/full receipt/legitimate archive sequence; never invent in-transit completion or display a historical dispatch result as current state.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Qualify every new transfer mutation against current Pro while preserving authorized original accepted result recovery after lawful downgrade. Use a real dispatch/full receipt/legitimate archive sequence; never invent in-transit completion or display a historical dispatch result as current state. | FR-PLN-004; BR-023/BR-026/BR-027; AS-007-C06; AS-012-C03/C04 |
| Explicit remaining boundary | T010 adds cross-service transfer/plan ordering; global accepted-tail/restore procedures remain actual P12/P13 work. | Parent P11 phase; master/schedule; D24/29–31 |
| No authoring side effect | This task is defined only: no source/test/DB/account/seed/plan/config/evidence/control action has run | User request and root documentation mode |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PLN-004; BR-023/BR-026/BR-027; AS-007-C06; AS-012-C03/C04 | D21; D24 §§7–8; D30 §§11/13–14; D31 §§5–7/11/14.3/16 | Independent observable branches below, including affected actual consumers | P11-S01-T006-AC-001–P11-S01-T006-AC-006 | Only this task's declared scope; receiving owners in section 9 below |
| AS-017-C07/C08/C13; AS-018-C07 | D07/D24/D34 and agent protocol | Truthful affected outcomes and actual source/task/assertion/evidence mapping | P11-S01-T006-AC-001–P11-S01-T006-AC-006; applicable branch references in each row | T010 adds cross-service transfer/plan ordering; global accepted-tail/restore procedures remain actual P12/P13 work. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 complete report/normal source/shared access/plan capability; prior P02/P03/P08 consumers | entry | Central S01←P10-S02; inspect actual producer tasks/results, including P10-S02-T014/T016 and exact relevant consumers | Existing source/locators and scoped P02 evidence are available; full consumed P10/P11 producer capability is not established | No producer checkbox, model or partial P02 code proves capability | Re-inspect actual implementation/evidence; resolve only missing consumed interface; no invented external ID |
| P11-S01-T001 | entry | Integrate the existing plan contracts and shared policy boundary | NOT STARTED; required evidence NONE RECORDED | Verify actual earned producer output and exact task-scope assertions | Consume only verified capability; no unsafe temporary integration |
| P11-S01-T003 | entry | Complete the atomic reviewed simulated plan command | NOT STARTED; required evidence NONE RECORDED | Verify actual earned producer output and exact task-scope assertions | Consume only verified capability; no unsafe temporary integration |
| P11-S01-T004 | entry | Integrate complete downgrade blockers and legitimate resolution | NOT STARTED; required evidence NONE RECORDED | Verify actual earned producer output and exact task-scope assertions | Consume only verified capability; no unsafe temporary integration |
| T010 adds cross-service transfer/plan ordering; global accepted-tail/restore procedures remain actual P12/P13 work. | downstream | Qualified current producer output plus precise remaining owner | UNBOUND actual receiving association where not yet recorded | No automatic later/global PASS | Carry exact next action and limits |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/transfers/ coordinators/public reads; inventory accepted-operation query | Models exist; normal full workflow is a required earlier P08 capability | Current Pro on new create/edit/dispatch/receive/Draft-cancel; original accepted identity before new-action gates | Direct transfer API/history/recovery |
| frontend/src/features/transfers/; shared recovery/current source query consumers | Planned/prerequisite P08 implementation | Keep read history on Starter, disable/explain fresh actions, reconcile original result without current source rollback | Transfer details and historical links |
| backend/tests/integration/transfer.plan-history.test.ts; tests/e2e/billing-history.spec.ts | Planned | Normal lawful history, original key/digest replay, conflicting reuse and no new effect/control evidence | P11 integration; exact actual host/recovery later |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Verify actual P08 dispatch/full receipt/Draft cancel and durable accepted coordinator with usable independent evidence; do not generate fake workflow state for plan tests.
2. Ensure every genuinely new transfer create/edit/dispatch/receive/cancel participates in current user/workspace/plan controls and current Pro plus normal source/master/stock checks.
3. Keep current authorized accepted lookup/exact frozen original-key replay ahead of new-command Pro, active-master, state and reviewed-revision gates under D31; conflicting meaningful key reuse still fails.
4. Build normal Pro dispatch and full receipt, clear/archive extra source warehouse under all stock/open-source/child-bin rules, retain exactly one, then accept downgrade.
5. Read all required transfer/source/movement/report links after downgrade and reconcile original accepted dispatch and receipt identities; assert no new control, source, balance, reservation, movement or accepted row.
6. Keep historical returned summaries separate from re-fetched current Received source; show new gated denial without hiding legitimate history. Run direct API/replica/browser and exact replay assertions.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S01-T006-AC-001 | Starter attempts each genuinely new transfer mutation through direct API | Current PLAN_REQUIRED with no new source/stock/transit/control/accepted effect; stale UI or old session plan cannot admit action | AS-007-C06; AS-011-C02; D24 §7 | P11-S01-T006-VERIFY-001 |
| P11-S01-T006-AC-002 | Pro otherwise eligible normal transfer operations | Existing domain behavior remains valid under current shared controls; plan integration does not weaken full dispatch/receipt/conservation/archive rules | AS-011-C03; D21 | P11-S01-T006-VERIFY-002 |
| P11-S01-T006-AC-003 | Legitimate dispatch→full receipt→clear/archive extra→downgrade sequence | Starter accepted only after lawful state; completed/archived transfer, source and movement/report history stays readable | AS-012-C02/C03 | P11-S01-T006-VERIFY-003 |
| P11-S01-T006-AC-004 | Original accepted key/action/source and exact frozen payload replayed after lawful downgrade | Current access checked; same immutable accepted result/IDs returned before new Pro/state/revision/master gates; no new material or control write | AS-012-C04; V31-05/V31-12 | P11-S01-T006-VERIFY-004 |
| P11-S01-T006-AC-005 | Conflicting key reuse, foreign result lookup or newly keyed fresh terminal action | Exact KEY_REUSE/non-disclosing access or new-action denial; no stored payload leak or alias allowing duplicate effect | AS-012-C04; AS-010-C01/C02; D30 §13 | P11-S01-T006-VERIFY-005 |
| P11-S01-T006-AC-006 | Old dispatch accepted summary arrives after source is now Received | UI keeps historical acceptance separate and refreshes current source; never rolls current status back or automatically creates another command | D24 §8; AS-017-C07/C08 | P11-S01-T006-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S12-T006](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t006). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P11-S01-T007

**Qualify current Pro CSV admission and downgrade checkpoint — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S12-T007](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t007) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P11-S01-T008

**Complete billing review and authoritative capability refresh**

- [x] P11-S01-T008 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p11-plans-demo-landing; attached isolated worktree from main 100e242 |
| Execution/evidence | Reused canonical billing/plan and access/transaction services; shared pure catalog, checked plan CAS, reviewed billing UI and app-lived non-keyed plan intent handling implemented. Workspace typecheck/build and targeted lint PASS; runtime qualification remains P14-S12. |
| Blocking condition | None for this implementation slice; P14 qualification pending. |
| Qualification owner | [P14-S12-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t008) |

#### 1. Objective and scope

Complete the actual /app/settings/billing review flow over T002–T007. Make all states and downstream capability refresh truthful without a local mutable plan store, optimistic entitlement, payment UI or automatic cleanup. Baseline read display from T002 and existing shared review components are reused.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Complete the actual /app/settings/billing review flow over T002–T007. Make all states and downstream capability refresh truthful without a local mutable plan store, optimistic entitlement, payment UI or automatic cleanup. Baseline read display from T002 and existing shared review components are reused. | FR-PLN-001–003; AS-012-C06; AS-017-C07–C10/C13 |
| Explicit remaining boundary | T009 integrates unknown command and retired lifetimes; S03 reuses finite approved catalog presentation only, not private hooks or usage. | Parent P11 phase; master/schedule; D24/29–31 |
| No authoring side effect | This task is defined only: no source/test/DB/account/seed/plan/config/evidence/control action has run | User request and root documentation mode |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PLN-001–003; AS-012-C06; AS-017-C07–C10/C13 | D07 §§3–9/11; D08; D24 §10; D26/D27; D28 billing route; D30 §7 | Independent observable branches below, including affected actual consumers | P11-S01-T008-AC-001–P11-S01-T008-AC-006 | Only this task's declared scope; receiving owners in section 9 below |
| AS-017-C07/C08/C13; AS-018-C07 | D07/D24/D34 and agent protocol | Truthful affected outcomes and actual source/task/assertion/evidence mapping | P11-S01-T008-AC-001–P11-S01-T008-AC-006; applicable branch references in each row | T009 integrates unknown command and retired lifetimes; S03 reuses finite approved catalog presentation only, not private hooks or usage. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 complete report/normal source/shared access/plan capability; prior P02/P03/P08 consumers | entry | Central S01←P10-S02; inspect actual producer tasks/results, including P10-S02-T014/T016 and exact relevant consumers | Existing source/locators and scoped P02 evidence are available; full consumed P10/P11 producer capability is not established | No producer checkbox, model or partial P02 code proves capability | Re-inspect actual implementation/evidence; resolve only missing consumed interface; no invented external ID |
| P11-S01-T002 | entry | Complete coherent billing reads and current plan presentation | NOT STARTED; required evidence NONE RECORDED | Verify actual earned producer output and exact task-scope assertions | Consume only verified capability; no unsafe temporary integration |
| P11-S01-T003 | entry | Complete the atomic reviewed simulated plan command | NOT STARTED; required evidence NONE RECORDED | Verify actual earned producer output and exact task-scope assertions | Consume only verified capability; no unsafe temporary integration |
| P11-S01-T004 | entry | Integrate complete downgrade blockers and legitimate resolution | NOT STARTED; required evidence NONE RECORDED | Verify actual earned producer output and exact task-scope assertions | Consume only verified capability; no unsafe temporary integration |
| P11-S01-T005 | entry | Qualify canonical warehouse caps across plan changes | NOT STARTED; required evidence NONE RECORDED | Verify actual earned producer output and exact task-scope assertions | Consume only verified capability; no unsafe temporary integration |
| P11-S01-T006 | entry | Preserve transfer history and accepted reconciliation after downgrade | NOT STARTED; required evidence NONE RECORDED | Verify actual earned producer output and exact task-scope assertions | Consume only verified capability; no unsafe temporary integration |
| P11-S01-T007 | entry | Qualify current Pro CSV admission and downgrade checkpoint | NOT STARTED; required evidence NONE RECORDED | Verify actual earned producer output and exact task-scope assertions | Consume only verified capability; no unsafe temporary integration |
| T009 integrates unknown command and retired lifetimes; S03 reuses finite approved catalog presentation only, not private hooks or usage. | downstream | Qualified current producer output plus precise remaining owner | UNBOUND actual receiving association where not yet recorded | No automatic later/global PASS | Carry exact next action and limits |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/billing/ API/queries/forms/components; pages/settings/BillingPage.tsx | Planned or T002 producer; inspect current source at execution | Exact read/command hooks, explicit old/new plan review and safe blockers/current plan view | Owner billing screen |
| frontend/src/app/router/AppRouter.tsx; app/providers/AppProviders.tsx; components/ui/ReviewDialog.tsx | Existing concurrent access/router/review components; billing route initially unavailable | Integrate thin billing wrapper and existing scope-aware state/review contracts; preserve current private layout | Settings navigation and affected downstream capabilities |
| frontend/src/features/workspace/warehouses/transfers/reports query integration | Prerequisite modules; actual paths inspect first | Invalidate/revalidate authoritative entitlement/usage/action facts after accepted material outcomes | Warehouse selectors/transfer actions/report download |
| frontend/tests/billing.review.test.tsx; tests/e2e/billing.spec.ts | Planned; existing owner-settings suite reused when valid | Actual review/stale/pending/changed/no-op/read-warning and keyboard/dirty-state assertions | T009 lifetimes, T012 full current matrix |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual shared form/dialog/query/error/access APIs and route structure; adapt to current naming rather than duplicate UI infrastructure.
2. Render current plan, one seat, usage/cap, unfinished counts, approved USD/month comparison and explicit simulation/no-charge copy on narrow and desktop views.
3. Require explicit target review with reviewed planRevision, gain/loss summary, current usage and all downgrade blockers; preserve dirty values and original revision across background refetch.
4. Submit exactly PlanInput once under current CSRF; disable accidental repeated submission without assuming this replaces backend concurrency. Do not optimistically change plan, capacity or Pro actions.
5. Handle changed, unchanged, blocked, stale, definite rejection and accepted-with-read-warning distinctly. T009 owns unknown/re-auth/unmount coordination; no UI path may automatically retry a plan command.
6. After known material acceptance invalidate/revalidate current workspace/access entitlement, billing/usage/blockers, warehouse capacity/selectors and transfer/report availability. Same identity retains valid CSRF/login and readable history.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S01-T008-AC-001 | Owner reviews upgrade/downgrade with current facts | Target/old plan/usage/gained-lost capabilities/USD comparison/no-charge visible and explicitly confirmed; exact reviewed planRevision submitted, no card/provider fields | AS-012-C06; AS-017-C13 | P11-S01-T008-VERIFY-001 |
| P11-S01-T008-AC-002 | Background refetch changes plan/revision while review is dirty | Original form target/revision not overwritten or silently advanced; stale review calls for deliberate current re-review, never automatic resubmit | AS-017-C08; D24 §10 | P11-S01-T008-VERIFY-002 |
| P11-S01-T008-AC-003 | Submission pending, response unchanged or blocked/stale | No optimistic plan/capacity/Pro action, double-submit or false success; unchanged separate from material success and blocker/stale feedback remains actionable | AS-017-C07; D30 §7 | P11-S01-T008-VERIFY-003 |
| P11-S01-T008-AC-004 | Accepted material result followed by dependent refresh failure | Accepted plan remains accepted with separate warning; retry reads only; cache refresh cannot overwrite known result with fabricated rollback | AS-017-C07/C13; D07 §9 | P11-S01-T008-VERIFY-004 |
| P11-S01-T008-AC-005 | Known material change affects other screens/tabs | Scoped workspace/billing/selectors/action availability refreshed; server denies stale enabled action; same identity does not rotate CSRF/logout or hide historical data | AS-011-C05; AS-012-C03/C06 | P11-S01-T008-VERIFY-005 |
| P11-S01-T008-AC-006 | Keyboard review/close/navigation and long price/blocker content | Labeled dialog/focus/error/announcement/dirty stay-leave behavior; no unsupported native cancellation promise or new plan store in browser persistence | AS-017-C08/C09/C10 | P11-S01-T008-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S12-T008](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t008). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P11-S01-T009

**Handle non-keyed uncertainty and retired access lifetimes**

- [x] P11-S01-T009 complete: implementation complete and buildable; qualification tracked separately.

| Execution field | Actual state / update rule |
| --- | --- |
| Work type | IMPLEMENTATION |
| Task status | DONE |
| Active implementer/owner | Codex |
| Branch/worktree/change context | codex/p11-plans-demo-landing; attached isolated worktree from main 100e242 |
| Execution/evidence | Reused canonical billing/plan and access/transaction services; shared pure catalog, checked plan CAS, reviewed billing UI and app-lived non-keyed plan intent handling implemented. Workspace typecheck/build and targeted lint PASS; runtime qualification remains P14-S12. |
| Blocking condition | None for this implementation slice; P14 qualification pending. |
| Qualification owner | [P14-S12-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t009) |

#### 1. Objective and scope

Deliver truthful plan-command uncertainty at application lifetime, distinct from keyed stock recovery. An unmounted, aborted, timed-out or lost-response plan change may have committed. Inspect current authorized plan/revision/usage/provenance and guard every delayed response/notification against current principal/context.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Deliver truthful plan-command uncertainty at application lifetime, distinct from keyed stock recovery. An unmounted, aborted, timed-out or lost-response plan change may have committed. Inspect current authorized plan/revision/usage/provenance and guard every delayed response/notification against current principal/context. | FR-PLN-001–004; NFR-003/004/007/008; AS-010-C06; AS-017-C07/C08/C13 |
| Explicit remaining boundary | S02 completes the full verified-sample transition using these same lifetime controls. Local uncertainty PASS does not settle an unknown original intent without evidence. | Parent P11 phase; master/schedule; D24/29–31 |
| No authoring side effect | This task is defined only: no source/test/DB/account/seed/plan/config/evidence/control action has run | User request and root documentation mode |

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PLN-001–004; NFR-003/004/007/008; AS-010-C06; AS-017-C07/C08/C13 | D07 §§3/5/8–11; D12/D13; D24 §§8/10; D30 §14; D31 §§15–16 | Independent observable branches below, including affected actual consumers | P11-S01-T009-AC-001–P11-S01-T009-AC-006 | Only this task's declared scope; receiving owners in section 9 below |
| AS-017-C07/C08/C13; AS-018-C07 | D07/D24/D34 and agent protocol | Truthful affected outcomes and actual source/task/assertion/evidence mapping | P11-S01-T009-AC-001–P11-S01-T009-AC-006; applicable branch references in each row | S02 completes the full verified-sample transition using these same lifetime controls. Local uncertainty PASS does not settle an unknown original intent without evidence. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

Inspect actual prerequisite implementation and interfaces from the source contracts and downstream consumers below. A migrated qualification task or pending P14 check is not an implementation prerequisite. Read source and contracts; do not require prior test/evidence PASS to begin development. Preserve required runtime safety and target guards before any real operation.

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P10-S02 complete report/normal source/shared access/plan capability; prior P02/P03/P08 consumers | entry | Central S01←P10-S02; inspect actual producer tasks/results, including P10-S02-T014/T016 and exact relevant consumers | Existing source/locators and scoped P02 evidence are available; full consumed P10/P11 producer capability is not established | No producer checkbox, model or partial P02 code proves capability | Re-inspect actual implementation/evidence; resolve only missing consumed interface; no invented external ID |
| P11-S01-T003 | entry | Complete the atomic reviewed simulated plan command | NOT STARTED; required evidence NONE RECORDED | Verify actual earned producer output and exact task-scope assertions | Consume only verified capability; no unsafe temporary integration |
| P11-S01-T008 | entry | Complete billing review and authoritative capability refresh | NOT STARTED; required evidence NONE RECORDED | Verify actual earned producer output and exact task-scope assertions | Consume only verified capability; no unsafe temporary integration |
| S02 completes the full verified-sample transition using these same lifetime controls. Local uncertainty PASS does not settle an unknown original intent without evidence. | downstream | Qualified current producer output plus precise remaining owner | UNBOUND actual receiving association where not yet recorded | No automatic later/global PASS | Carry exact next action and limits |

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/billing/ command coordinator/hooks; lib/api/ transport | Planned billing layer; existing accessApi DeliveryUnknown inspected | No automatic mutation retries/queues/plan operation key; retain app-lifetime outcome until reconciled under current context | Billing and affected action availability |
| frontend/src/app/providers/AppProviders.tsx; AccessContext.ts; lib/query/ | Existing concurrent access/epoch mechanisms; inspect exact implementation | Capture scope/epoch for mutation callbacks, invalidation, toasts/navigation and cross-tab notifications | Logout/demo/relogin/current private context |
| tests/e2e/billing-uncertainty.spec.ts; frontend/tests/billing.outcomes.test.tsx | Planned | Real commit-before-response, late denial/refetch/unmount/auth transition/notification and current-state inspection | Later S02 full private-demo-private journeys |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Read actual shared outcome and epoch handling; keep non-keyed billing separate from inventory keys/markers and ordinary CRUD uncertainty.
2. Classify a definite rejected attempt separately from unknown original plan intent. A later stale/401/plan error cannot settle an earlier response loss.
3. On uncertainty suppress speculative mutation and inspect current protected Billing plus current access. Matching target reports currently active, not proof this original request committed; different/newer revision requires explicit re-review.
4. Keep outcome at application lifetime across billing unmount/close; aborting fetch is not canceling the server action. Do not persist billing DTO/form/payload or add stock recovery markers/plan ledger.
5. On logout/private-demo/owner or workspace changes retire outgoing QueryClient/form/mutation/token state and guard late reads/mutations/errors/toasts/navigation/auth notifications. Preserve private server session during demo browsing; return resolves current owner/CSRF before writes.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P11-S01-T009-AC-001 | Server committed plan but response lost; current inspection matches target | Show currently active canonical plan/revision/provenance and honest original acceptance limit; no automatic retry, operation key/ledger/stock marker or duplicate provenance | D24 §8; AS-017-C07 | P11-S01-T009-VERIFY-001 |
| P11-S01-T009-AC-002 | Earlier response uncertain; later request is stale, unauthorized, unavailable or target changed away/back | Later exchange does not prove earlier rollback/noncommit; require current authorized review; original target/revision never automatically rebased/replayed | D30 §14; D31 §15.3 | P11-S01-T009-VERIFY-002 |
| P11-S01-T009-AC-003 | Billing unmount, dialog close, browser request abort or timeout during submission | Application retains truthful pending/unknown/accepted outcome; no claim navigation canceled commit or speculative replacement mutation | AS-017-C08; D07 §8 | P11-S01-T009-VERIFY-003 |
| P11-S01-T009-AC-004 | Logout/demo/relogin/new principal or scope before old callbacks/401/notifications arrive | No old DTO/CSRF/plan/toast/navigation/auth retirement into new epoch; hidden original stock markers stay original-principal only; never enumerate/resolve them in demo | AS-010-C06; D07 §3 | P11-S01-T009-VERIFY-004 |
| P11-S01-T009-AC-005 | Return from demo or re-authenticate after plan uncertainty | Current owner/context and CSRF resolve before new writes; no auto replay; same-identity plan change itself does not rotate token/logout | D12/D24 §10; AS-017-C13 | P11-S01-T009-VERIFY-005 |
| P11-S01-T009-AC-006 | Known accepted result with failed reload or browser persistence inspection | Accepted result stays accepted with read warning; no plan payload/DTO/key/new offline queue persisted; retries are reads only until explicit reviewed new command | AS-017-C07; D07 §§8–11 | P11-S01-T009-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Implementation completion and next action

Complete the scoped production behavior and affected consumers; fix introduced compile/type/build failures. Update task status/checkbox, brief handoff and generated progress. Test authoring/execution, evidence, accessibility qualification, formal acceptance and traceability reconciliation belong to [P14-S12-T009](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t009). Pending qualification does not prevent implementation DONE or continuation to the next dependency-ready task. Production safeguards and accurate outcome handling remain required.

### P11-S01-T010

**Prove integrated plan, slot and source ordering under faults — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S12-T010](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t010) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P11-S01-T011

**Verify plan security, context isolation and provision preservation — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S12-T011](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t011) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P11-S01-T012

**Qualify the current billing experience across required UI layers — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S12-T012](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t012) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P11-S01-T013

**Qualify bounded reads, safe diagnostics and built consumer boundaries — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S12-T013](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t013) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.

### P11-S01-T014

**Reconcile the integrated plan journey and evidence handoff — migrated qualification**

| Execution field | Routing record |
| --- | --- |
| Work type | MIGRATED |
| Qualification owner | [P14-S12-T014](../Phase_14_Verification_Testing_and_Reconciliation/P14-S12_P11_Qualification.md#p14-s12-t014) |

This legacy anchor preserves links and history. It is excluded from implementation task counts and cannot block development. Execute its test/evidence/reconciliation work only through the linked P14 task.


## 8. Sprint implementation completion

All active implementation tasks must be DONE with their scoped consumers and buildability intact. Migrated routing entries are excluded. Pending P14 checks do not block this sprint. Briefly record source changes, real implementation blockers and the exact next action; regenerate progress.

## Legacy section anchors

<a id="p11-s01---plan-enforcement-simulated-changes-and-downgrade-guards"></a>
<a id="1-sprint-objective-outcomes-and-scope"></a>
<a id="2-authority-and-exact-contract-reading"></a>
<a id="3-requirement-and-acceptance-contribution"></a>
<a id="4-inspected-baseline-and-readiness"></a>
<a id="5-task-index-and-intended-execution-order"></a>
<a id="6-atomic-tasks"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="1-objective-and-scope"></a>
<a id="2-exact-requirements-and-contracts"></a>
<a id="3-dependencies-and-readiness"></a>
<a id="4-existing-implementation-and-expected-files"></a>
<a id="5-ordered-implementation-steps"></a>
<a id="6-observable-acceptance"></a>
<a id="7-verification-plan-and-actual-results"></a>
<a id="8-required-record-updates"></a>
<a id="9-execution-observations-and-resumable-handoff"></a>
<a id="7-sprint-integration-and-verification"></a>
<a id="8-sprint-exit-acceptance"></a>
<a id="9-deliverables-and-downstream-handoff"></a>
<a id="10-risks-decisions-blockers-and-records"></a>

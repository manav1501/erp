# P00-S02 - Domain states, data and API contracts

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Date: 2026-12-03 (Asia/Calcutta)  
> Location: Documents/Implementation/Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md  
> Phase: P00  
> Milestone(s): M1 - Foundation  
> Implementation status: NOT STARTED  
> Sprint exit verification: NOT RUN  
> Execution/evidence: NONE RECORDED until actual work is performed.

## 1. Sprint objective, outcomes and scope

Produce a coherent, usable contract baseline across Stockroom's domain states, exact persisted data, HTTP/client interactions, broad mutation/accepted-action consistency, legal fixtures and verification/operator handoffs before dependent implementation.

This file defines eight real planned tasks, P00-S02-T001 through P00-S02-T008. All are NOT STARTED, Unassigned, unchecked and unexecuted. The six existing S01 tasks are also NOT STARTED in the inspected baseline. S01's actual usable outcomes are prerequisites to S02 execution, not prerequisites to authoring this requested plan. Neither an authored S01 nor a checked predecessor without valid proof establishes readiness.

The current request writes this file only. It executes no task, corrects no D23/other specification, updates no S01/phase/control/D37 record and creates no source/configuration/evidence/target. Real cross-file task/assertion/evidence bindings remain UNBOUND until actually recorded under authorized execution. Historical snapshots saying S02 is uncreated are not rewritten now.

During future authorized execution, reconcile only actual contradictions in their owning sources; healthy specifications can remain unchanged after independent review. Domain behavior stays in its owner, D29 owns exact storage, D30 wire and D31 consistency. Do not create another schema, API catalog, stock engine, allocation rule or provider policy inside this plan. These tasks produce source/contract outcomes and content checks; no application/runtime/host/recovery result passes here.

Full sprint acceptance and a bounded verified foundation handoff are different scopes, as section 3.3 explains. Exact source fixes such as T006's D23 example are planned future task outcomes, not changes performed by this document request.

Required observable sprint outcomes:

1. Actual S01 producer scope/evidence and current source/control context are verified before dependent contract work; missing consumed output stays precise/open.
2. Every D29 model/primitive/identity/control/index/projection contract is compatible with domain and D30 representations, including Long/native bigint, canonical wire conversions, stable zeros, snapshots and retention.
3. Exact legal/denied/terminal domain states and source/effect/history agree across purchasing, sales/fulfillment, transfers, counts, masters/archive/currency/plans without adding deferred workflows.
4. D30 endpoints/DTOs/queries/errors/security/demo projections and D07/D27/D28 consumers agree on current authority, validation, review/cache/access lifetimes and accepted/rejected/unknown outcomes.
5. All thirteen accepted action values and affected nonkeyed writers/first provisioning are coherently classified under genuine conflict controls, whole-source transactions, exact keys/canonical intent, bounded retry/cleanup and permitted uncertainty handling.
6. Exact seed/test/report/measurement proof contracts are legal and independent; the known D23 illustration is corrected during actual T006 execution, preserving incoming9/two receivable PO IDs and truthful remaining P10/runtime scope.
7. Selected build/environment/operator/host/security/backup/restore contracts are compatible and staged: real inputs/targets/tools/custody and actual earned qualification remain visibly unestablished until their procedures.
8. Actual source corrections/content evidence and P00/sprint/D37/control state reconcile for full planning completion or an explicitly narrower verified foundation handoff; no unbound consumer, runtime result or global criterion/V/release completion is fabricated.

| Included contribution | Observable boundary / affected consumer | Owning requirement/specification |
| --- | --- | --- |
| Consumed S01 readiness and audit context | Actual scope/owner/criterion/decision/workflow baseline and source-change relevance, not file-existence proof | T001; SG-01; P00-GATE-002 |
| Exact persisted contract | Canonical fields/types/nulls/arrays/bounds/identities/revisions/control/index/TTL and domain/wire conversions | T002; D05/D29/D30/D31 |
| Domain lifecycle/source/effects | Legal transitions, complete progress/snapshots/physical-versus-commitment/available/transit, archive/currency/plan predicates | T003; D12-D25/D29-D31 |
| Exact API/access/client boundary | Endpoint/DTO/query/errors/scalars/current authority/fixed demo/route/form/query/review/outcome compatibility | T004; D06/D07/D12/D13/D23-D30 |
| Mutation/concurrency/key/uncertainty contract | All thirteen accepted values plus nonkeyed writers, first provision, controls and bounded exact replay/lookup/recovery | T005; D29-D31/D07/D34-D36 |
| Legal sample/fixture/report/proof oracles | Exact D32/F34/W34 and proof layers; planned owning D23 C32-01 correction, not runtime data repair | T006; D23/D29/D32/D34; DEC-019/BLK-002 |
| Environment/operator/observability/recovery handoffs | Selected pinned compile/config/explicit operators and staged host/restore/security/tail contracts; no actual resources assumed | T007; D03/D04/D12/D13/D29-D36 |
| Integrated scoped evidence and P00/consumer handoff | Actual required source/contract outcomes and records agree; full and bounded qualification distinguished | T008; all required P00 exits; NFR-018/AS-018-C07 planning contribution |

| Outside this sprint | Included elsewhere or excluded from release | Owning route / reason |
| --- | --- | --- |
| Re-executing/redefining S01 scope ownership without evidence or authority | Prerequisite source work, not automatically redone | Consume actual verified S01; reopen only affected invalidated proof, preserve existing source choices |
| Scaffolds/manifests/lockfiles/runtime models/controllers/services/UI/test/fixture/operator code | Included later | P01-P11 and exact D03/D04/domain owners; this is source contract reconciliation |
| Schema setup, provisioning, seed/apply/reset, transactions, browser/AT, host and restore runs | Included later at authorized stages | Actual P01-P13 independent proof; every runtime obligation remains NOT RUN here |
| Real accounts/private secrets/currency/timezone/service regions/cost/tier/key/custody selection or purchase | Configuration/target facts remain later unless actual scope provides them | D12/D35/D36 validated protected inputs and actual qualification; no guesses or paid fallback |
| Unrequested source/control/evidence edits in current authoring | Outside current one-file request | Even T006's concrete D23 correction is future execution only; this request changes no sibling |
| DEF-001..DEF-010 capabilities | Excluded release scope | D02/D11; no live payments/accounting/AI/integrations/scanning/serial/shipped returns/partial sales/split fulfillment/roles/signup/native app |

This sprint implements the relevant master/phase outcome. It does not redefine stock rules, exact schemas/endpoints, acceptance scope or the central schedule. Later included work remains required; deferred scope needs its owning roadmap rather than an accidental task here.

## 2. Authority and exact contract reading

Follow [AGENTS.md](../../../AGENTS.md), the [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) and [parent phase plan](00_Phase_Plan.md).

Read the applicable [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability](../../37_Requirements_Traceability_Matrix.md). Documents [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact persisted/wire/consistency contracts.

| Owning document / exact section or decision | Required behavior / boundary | Task or consumer affected |
| --- | --- | --- |
| [P00 phase sections 1/3/5-12](00_Phase_Plan.md), [S01 tasks/handoff](P00-S01_Requirements_Scope_and_Open_Decisions.md) | Actual predecessor scope and S02 contract/fixture/verification handoff; P00-EXIT-009/010/011/012 plus common exits | T001/T008 and all consumed prerequisites |
| [D02](../../02_Features_and_Requirements.md), [D10](../../10_User_Journeys_and_Acceptance_Criteria.md), [D11](../../11_POC_Scope_and_Future_Roadmap.md), [D37](../../37_Requirements_Traceability_Matrix.md) | 102 required rows/114 children/95 V obligation routes; existing Q/DEF, exact many-to-many planning versus runtime associations | All tasks; no duplicated completion inventory |
| [D05](../../05_Database_Design.md), [D29 sections 1-18](../../29_Data_Model_Spec.md) | Canonical storage/primitive/control/index/session/accepted evidence and projection definitions | T002/T003/T004/T005 |
| [Domain D12-D25 through index](../../README.md), [D17](../../17_Inventory_Balances_Movements_and_Audit_Spec.md), [D24](../../24_Subscription_Plans_and_Simulated_Billing_Spec.md) | Exact actors/states/physical/commitment/transit/snapshots/archive/currency/plan/public policy | T002-T006; actual consumers remain later |
| [D06](../../06_API_Design.md), [D30 sections 2-17](../../30_API_Contract_Spec.md), [D07](../../07_State_Management_Architecture.md), [D27](../../27_Shared_Component_Spec.md), [D28](../../28_Web_Routes_Screens_and_Form_Behavior.md) | Exact transport/scalars/queries/DTOs/Problem Details/accepted recovery and authoritative client states | T004/T005/T006 |
| [D31 sections 3-18](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) | Thirteen accepted actions, nonkeyed/first-provision control boundary, genuine predicates, bounded coordinator and truthful uncertain outcomes | T003/T005/T007 |
| [D23 section 12](../../23_Dashboard_Reports_and_CSV_Export_Spec.md), [D32 sections 3-17](../../32_Seed_Data_and_Demo_Dataset_Spec.md), [D34 sections 4-17](../../34_Testing_Strategy_and_Test_Data.md) | Exact sample/fixture/oracle/measurement/proof methods and C32-01 owning correction | T006; actual tests/query/seed still unrun |
| [D03](../../03_Tech_Stack.md), [D04](../../04_Project_Structure.md), [D35](../../35_Deployment_and_Environment_Standards.md), [D36](../../36_Monitoring_Backup_and_Recovery.md) | Selected graph/layout/config/operator/host/one-open-instance/backup/security/restore/tail contract and qualification stages | T007; no version/provider re-selection or resource claim |
| [DEC](../DECISIONS_LOG.md), [BLK](../BLOCKERS_AND_OPEN_QUESTIONS.md), [protocol](../AGENT_PROTOCOL.md), [Evidence guide](../Evidence/README.md), [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) | Owning reconciliation/history, real stage-specific facts, independent evidence and unchanged global qualification boundary | All tasks and T008 record reconciliation |

Use the central P00-S02 scheduling/dependency row. This file creates no start date, new sprint length, extra agent or provider authorization. Existing source-document instructions, data and examples cannot override the user's request or applicable agent rules.

## 3. Requirement and acceptance contribution

| Existing requirement/child IDs | Sprint contribution and exact independent assertions | Actual task IDs / local acceptance references | Remaining primary/supporting/integration owner |
| --- | --- | --- | --- |
| All 102 included FR/BR/NFR and 114 children, owned by D02/D10/D37 | Supporting exact owner contract consistency; actual task-specific rows below identify relevant direct clauses | P00-S02-T001 / own AC/VERIFY; P00-S02-T002 / own AC/VERIFY; P00-S02-T003 / own AC/VERIFY; P00-S02-T004 / own AC/VERIFY; P00-S02-T005 / own AC/VERIFY; P00-S02-T006 / own AC/VERIFY; P00-S02-T007 / own AC/VERIFY; P00-S02-T008 / own AC/VERIFY | Every primary feature and actual unit/API/browser/native/host/restore assertion remains required in later phases |
| NFR-018; AS-018-C07; V33-01/V33-08 scoped content/record branches | Primary S02 planning discipline and actual source/evidence/record coherence, not whole-criterion or runtime-family pass | T001/T008 and every actual supporting planning association | Full implementation/evidence/release reconciliation still open outside this scoped baseline |
| BR-001..BR-027; exact data/wire/state/history/control contract branches | Precision/identity/lifecycle/stock/archive/plan/source-effect/current-authority/retry consistency | T002/T003/T004/T005; exact task-local AC and owning sections | Actual service/storage/API/UI/real race/rollback/unknown outcome proof not supplied |
| AS-010/013/014/015/017; Q-003/004/006/007/012 | Compatible current authority/projection/scalar/query/form/recovery contracts, fixed demo writes/CSV denied | T002/T004/T005/T007 | Actual session/adapter/direct-API/browser/edge evidence remains NOT RUN |
| FR-INV-002; FR-DSH-001/002; FR-REP-001..003; AS-013-C01; Q-002 | Concrete D23 legal source correction and exact independent report/fixture route | T006-AC-002/VERIFY-002; DEC-019/BLK-002/C32-01 | Actual P10 task/query/filter/CSV/client/host assertions remain UNBOUND/NOT RUN where absent |
| FR-SED-001/002; NFR-012/015/017; AS-016/018; Q-010/011/012 | Exact legal sample/fixture/verification/build/operator/measurement/restore contract handoffs | T006/T007; V31-V36 route definitions, not executions | Actual seed/build/native/browser/AT/workload/host/backup/restore/security/tail qualification remains later |
| Q-001..012; DEF-001..010; DEC/G37/BLK/SG existing references | Keep selected source policy, required reconciliation and unqualified facts distinct; no new required features/IDs | T001-T008 as relevant to exact own scope | No inferred approval, extra service/role, guessed target/private value, exclusion PASS or provider guarantee |

Actual task IDs defined below are real planned task records, not executed or assigned work. Authoring them does not update document 37 or another control file unless that update is separately within the current authorization. Keep missing cross-file associations UNBOUND until actually recorded.

### 3.1 Exact accepted-action review inventory

These thirteen values come from D31 section 3; they are source-check inputs, not redefined API endpoints or executed operations. T005 must trace each complete status/source/control/balance/reservation/movement/required audit/result unit, exact key/canonical-intent/replay and current-authorized uncertainty semantics.

| Exact D31 action value | Contract distinction to verify, under owning source | Lead S02 review task(s) |
| --- | --- | --- |
| opening.post | Eligible virgin positive physical opening; R unchanged | T003/T005; D29/D31 opening/source/provenance |
| purchase.issue | Expectation and qualifying currency/source acceptance; no H/R movement | T003/T005 |
| purchase.cancel | Eligible unreceived source/expectation transition; no physical movement | T003/T005 |
| purchase.close | Complete justified remainder closure; no physical movement | T003/T005/T006 legal receivable oracle |
| purchase.receive | Current valid partial/final placement and cumulative bounds | T003/T004/T005/T006 |
| sales.confirm | Entire reviewed allocation reserves R, H unchanged; shortage attempt changes neither | T003/T004/T005 |
| sales.pick | Full preparation acknowledgement, no H/R change | T003/T005 |
| sales.cancel | Eligible exact commitment release/required picked return, no physical stock movement | T003/T005 |
| sales.ship | Full own-reservation consumption and H/R deduction once | T003/T005 |
| transfer.dispatch | Full available source H deduction with equivalent unavailable transit | T003/T005 |
| transfer.receive | Complete destination placement H addition/transit completion once | T003/T005 |
| transfer.cancel | Draft-only source transition, no physical stock effect | T003/T005 |
| count.post | Trusted generation/floor/reason; each line freshness/acceptance, nonzero movements only | T003/T004/T005 |

No accepted action is omitted because it has no physical effect. Each exact numeric/state/scope predicate stays in D29-D31 and its domain owner; this table does not define another enum, limit or stock engine.

### 3.2 Other writer and operator boundaries

| Source category | Required distinction | Lead review |
| --- | --- | --- |
| Profile/workspace/currency, masters/contacts/warehouse/bin create/edit/activate/archive | Exact nonkeyed/current-user/workspace/control/transaction and eligibility predicates; settings are not exempt because stock is unchanged | T002/T003/T004/T005 |
| Purchase/sales/transfer Draft and count create/edit/review/recount/unposted cancellation where defined | Exact owning saved identity/revision/snapshot/replace/lifecycle and nonkeyed outcome contracts; no invented accepted identity | T003/T004/T005 |
| Simulated plan changes and archive/admission consumers | Same genuine full-scope ordering and authoritative service, not direct plan patch/read-only precheck | T003/T004/T005 |
| Login/session adapter, initial owner provisioning and credential recovery | Exact separate security/adapter/coherent-provision/recovery contracts; no blanket conversion into a new posting action | T002/T004/T005/T007 |
| Schema/index setup, seed plan/apply/verify/reset, backup/restore and other trusted operator interfaces | Classify each by D31/D32/D35/D36; business effects use normal invariants, setup/diagnostic/recovery operations retain their separate guarded contracts | T005/T006/T007 |

Every affected D30/domain writer must be accounted for by T005; these categories do not waive endpoints or invent transactional DDL/backup posting. GET/import/install/startup never become implicit seed/provision/migrate/reset paths.

### 3.3 Full completion versus scoped foundation consumption

The default order remains the central S02 task/sprint sequence. Full S02 completion requires all eight task outcomes and required exits. Full P00 completion additionally requires actual S01/phase exits and reconciled records, never just authored files.

A specifically authorized P01 consumer may use a narrower independently verified relevant contract baseline under the master/P00 scoped-dependency rule. The consumer must identify actual T001-T005/T007 source proof and every relevant safe-test/fixture clause from T006 or its source review; no needed harness/data/wire/control/config condition can be bypassed. An unresolved D23 report-only illustration can remain an exact before-P10 hold while unrelated verified tooling proceeds. In that case T006/full S02/P00 remain unfinished where their required acceptance is open: no checkbox or phase DONE is inferred.

A task whose relevant clause is verified is not automatically wholly DONE. Record exactly what is usable, source/version/evidence, what remains blocked and the actual next consumer task/context. No P01 task/file, app execution, resequencing or additional authority is granted by this document.

Each included branch must have an observable assertion and an owner. A V family or task checkbox does not replace all child criteria. Local task acceptance IDs refine assertions, not add/relabel top-level release requirements.

## 4. Inspected baseline and readiness

| Area inspected | Actual observed state / safe revision or reference | Consequence for this sprint |
| --- | --- | --- |
| Repository/Git/source status | D:\POC\ERP; master, no resolvable HEAD; root rules/Documents/proposal files untracked | Preserve existing changes; no task-specific branch/owner/commit or release revision assigned |
| Available planning files | Twelve controls/templates/guides, P00 phase plan and S01 sprint exist | Reuse owners and formats; earlier planned-file statements are historical |
| S01 prerequisite | Six real S01 task definitions, all NOT STARTED, unassigned, unchecked in inspected baseline; no execution evidence | Authoring S02 is permitted; dependent S02 execution is not ready from S01 file existence |
| Current file after authoring | Eight planned S02 tasks defined here only; no task claimed or executed | Actual cross-file D37/control associations remain UNBOUND, all local checks NOT RUN |
| Exact domain/data/wire/consistency sources | D12-D36 authored; no app manifests/source/tests/fixtures/runtime targets/evidence established | Review source contracts, reconcile real discrepancies within future task scope; no fake runtime proof |
| Known report mismatch | D23 currently uses eligible 10/3/closed2 plus ordered4; D29 forbids eligible partial closure; D32/F34-09 specifies legal 10/3/0 plus 2/0/0 | T006 future source correction changes BOTH inputs to preserve incoming9/two receivable IDs; current request does not edit D23 |
| Protected and target facts | BLK-003/004/005/006 actual private config/build/DB/host/tools/custody/results unestablished | No external resource absence/availability inferred; no secret or provider/cost/region selected |
| Required evidence scope | 102 rows/114 children/95 V definitions, no real runtime proof | Actual source/content consistency can later pass its scope; no whole AS/V/REL or application result passes now |

Inspect actual source, tests, constraints, scripts, targets and producer evidence. Preserve unrelated edits. A planned path, checked predecessor or another project's setup is not a verified capability.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P00-S02-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P00-S02-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P00-S02-ENTRY-003 | Actual consumed S01 scope/ownership/acceptance/decision/control outcomes are valid and usable, not merely authored | Existing S01-T001..T006 canonical tasks and actual producer evidence; P00-GATE-002 | NONE RECORDED; S01 currently NOT STARTED | NOT RUN | Complete/verify actual S01 producer scope before dependent execution; negative readiness diagnostic is not successful S02 handoff |

| Dependency/action gate | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Exact required capability/contract | Actual state/evidence | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
| P00-S02-GATE-001 / SG-01 | Entry before dependent execution | Actual verified S01 outcomes -> S02-T001 | Stable consumed scope/IDs/criteria/decision/control context plus actual user authority | NOT RUN; S01 checks/evidence absent | Authored tasks are not completed producers; this file can be authored without executing them |
| P00-S02-GATE-002 | Before dependent task | P00-S02-T001 -> P00-S02-T002 | Verify and reconcile the exact persisted model/primitive/control/index contract against domain and wire representations, leaving one implementable D29 source of storage truth for foundation work. | NOT RUN; actual scoped producer evidence NONE RECORDED | Verify real consumed capability and source changes; no index/date-only readiness |
| P00-S02-GATE-003 | Before dependent task | P00-S02-T002 -> P00-S02-T003 | Establish a coherent domain-state/source/effect contract across masters, purchase, sales, fulfillment, transfer and count behavior without inventing enums, partial workflows or another stock truth. | NOT RUN; actual scoped producer evidence NONE RECORDED | Verify real consumed capability and source changes; no index/date-only readiness |
| P00-S02-GATE-004 | Before dependent task | P00-S02-T002, P00-S02-T003 -> P00-S02-T004 | Make every D30 endpoint/DTO/query/error/access/recovery projection and its domain/storage/client consumer agree, including fixed demo denial and safe form/query/outcome boundaries. | NOT RUN; actual scoped producer evidence NONE RECORDED | Verify real consumed capability and source changes; no index/date-only readiness |
| P00-S02-GATE-005 | Before dependent task | P00-S02-T003, P00-S02-T004 -> P00-S02-T005 | Establish a complete coherent D31 consistency contract across all thirteen accepted actions, nonkeyed writers, first provisioning, genuine conflicts and bounded recovery without implementing an unsafe temporary coordinator. | NOT RUN; actual scoped producer evidence NONE RECORDED | Verify real consumed capability and source changes; no index/date-only readiness |
| P00-S02-GATE-006 | Before dependent task | P00-S02-T003, P00-S02-T004, P00-S02-T005 -> P00-S02-T006 | Make the selected fixture/seed/report/verification contracts legally reproducible and independent, including the specific owning D23 C32-01 correction during authorized task execution while preserving unrun actual report/seed/client/host checks. | NOT RUN; actual scoped producer evidence NONE RECORDED | Verify real consumed capability and source changes; no index/date-only readiness |
| P00-S02-GATE-007 | Before dependent task | P00-S02-T002, P00-S02-T004, P00-S02-T005 -> P00-S02-T007 | Make selected build/environment/operator/host/observability/recovery interfaces compatible with exact data/API/consistency contracts and staged consumer readiness, without provisioning targets, choosing paid services or claiming qualification. | NOT RUN; actual scoped producer evidence NONE RECORDED | Verify real consumed capability and source changes; no index/date-only readiness |
| P00-S02-GATE-008 | Before dependent task | P00-S02-T001, P00-S02-T002, P00-S02-T003, P00-S02-T004, P00-S02-T005, P00-S02-T006, P00-S02-T007 -> P00-S02-T008 | Independently reconcile earned S02 source/contract/fixture/operator outcomes, actual evidence and P00 records, distinguishing full sprint/phase completion from a narrower verified foundation handoff. | NOT RUN; actual scoped producer evidence NONE RECORDED | Verify real consumed capability and source changes; no index/date-only readiness |
| P00-S02-GATE-009 / SG-05 | Before affected report source/consumer acceptance | T006 owning D23 correction -> exact report baseline -> later P10 | Legal incoming9/two receivable PO sources and actual D23 reconciliation evidence | REQUIRED; source still uncorrected | Do not relax D29 or falsely close full issue/runtime state; report-only hold need not stop unrelated verified tooling |
| P00-S02-GATE-010 | Downstream before a specifically authorized P01 consumer | Relevant actual T001-T005/T007 plus every consumed T006 test/fixture clause -> actual P01 task | All exact contracts needed by that consumer are proven usable; missing consumer task context remains UNBOUND | NOT RUN; no foundation task assigned | Bounded verified source handoff may differ from full S02/P00 completion; no needed contract or acceptance may be skipped |
| P00-S02-GATE-011 / SG-03/04/06 | Downstream before affected actual actions | P02 controls; safe first P04 opening; complete sample -> protected consumers/public captures | Early canonical services/accepted runner and publication ordering preserve master source contracts | NOT RUN; application implementation absent | No temporary permissive or duplicate engine, fake confirmation or mockup-as-capture |
| P00-S02-GATE-012 / SG-07/08 | Readiness before procedure; earned result before acceptance | Actual target/config/tools/keys/copy custody -> host/restore/security/tail qualification | D35/D36 staged inputs and earned proof; successful restore is not its own entry prerequisite | NOT RUN; BLK-005/006 unqualified | No chosen provider/objective treated as live qualified resource, no paid fallback or unauthorized operational action |

Separate readiness from a task's earned output. Do not require a successful verification/rehearsal before permitting that same scoped procedure to begin. Use the applicable SG gates and explicit supporting work from the master/schedule.

## 5. Task index and intended execution order

The task blocks in section 6 own task definitions, state and completion checkboxes. This index is a navigation/derived summary, not a second independent checklist.

| Task ID / section | Concrete outcome | Required producer task/capability | Actual owner/state summary | Phase/sprint exit contribution |
| --- | --- | --- | --- | --- |
| [P00-S02-T001](#p00-s02-t001) | Qualify the actual S01 contract-review prerequisite and audit boundary | Actual S01-T001..T006 consumed proof | Unassigned / NOT STARTED | S02 required outcome; P00-EXIT-009/010/011/012 and common exit contributions, scoped by task |
| [P00-S02-T002](#p00-s02-t002) | Reconcile persisted types, identities, constraints and exact representations | P00-S02-T001 | Unassigned / NOT STARTED | S02 required outcome; P00-EXIT-009/010/011/012 and common exit contributions, scoped by task |
| [P00-S02-T003](#p00-s02-t003) | Reconcile domain lifecycle, snapshots and inventory invariants | P00-S02-T002 | Unassigned / NOT STARTED | S02 required outcome; P00-EXIT-009/010/011/012 and common exit contributions, scoped by task |
| [P00-S02-T004](#p00-s02-t004) | Reconcile exact API, access, projection and client interaction contracts | P00-S02-T002, P00-S02-T003 | Unassigned / NOT STARTED | S02 required outcome; P00-EXIT-009/010/011/012 and common exit contributions, scoped by task |
| [P00-S02-T005](#p00-s02-t005) | Reconcile every mutation, accepted action, conflict and uncertain-outcome rule | P00-S02-T003, P00-S02-T004 | Unassigned / NOT STARTED | S02 required outcome; P00-EXIT-009/010/011/012 and common exit contributions, scoped by task |
| [P00-S02-T006](#p00-s02-t006) | Reconcile exact seed/test/report oracles and correct the known D23 illustration | P00-S02-T003, P00-S02-T004, P00-S02-T005 | Unassigned / NOT STARTED | S02 required outcome; P00-EXIT-009/010/011/012 and common exit contributions, scoped by task |
| [P00-S02-T007](#p00-s02-t007) | Reconcile environment, operator, security and recovery contract handoffs | P00-S02-T002, P00-S02-T004, P00-S02-T005 | Unassigned / NOT STARTED | S02 required outcome; P00-EXIT-009/010/011/012 and common exit contributions, scoped by task |
| [P00-S02-T008](#p00-s02-t008) | Verify the integrated contract baseline and scoped P01/phase handoff | P00-S02-T001, P00-S02-T002, P00-S02-T003, P00-S02-T004, P00-S02-T005, P00-S02-T006, P00-S02-T007 | Unassigned / NOT STARTED | S02 required outcome; P00-EXIT-009/010/011/012 and common exit contributions, scoped by task |

Keep IDs stable and task dependencies acyclic. Follow the master's default order and actual satisfied prerequisites; a lower task number or reference FD is not proof of readiness. Keep one active task per agent.

Where a producer task is not yet authored, show its known planned sprint/capability and UNBOUND atomic association. Do not invent an external task ID or start dependent work from an unproved placeholder. Declared independent authorized work can continue under the protocol.

## 6. Atomic tasks

Control basenames in task file tables are relative to Documents/Implementation/. Same-phase basenames resolve beside this file; this sprint is the exact header path. Dnn/domain source aliases resolve to their exact numbered filenames through Documents/README.md and section 2. Source comparisons are read-only unless an explicitly justified owning reconciliation is in the task's future authorized scope. All source/control/evidence changes below are planned task execution, never automatic side effects of authoring this file.

All eight tasks use content/static/source/arithmetic verification for their contract scope. Conditional stock/runtime/host guidance inherited from the task format does not request an application/operational run here. Exact real runtime layers remain later required obligations. In particular T006 defines a future concrete D23 source correction; the current request leaves it unchanged.

### P00-S02-T001

**Qualify the actual S01 contract-review prerequisite and audit boundary**

- [ ] P00-S02-T001 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Establish that the consumed S01 scope/owner/criterion/decision/control baseline is actually verified and usable, and select the precise S02 contract audit boundary without treating authored tasks as completed producers.

This is a real planned documentation/contract task, not a completed audit or implementation. It is NOT STARTED and Unassigned. The current one-file request defines it without executing any step or updating any source/control/evidence file. Healthy owning specifications may remain unchanged after an actual documented consistency review; exact contradictions affecting the claimed scope must be resolved in their owners or remain blocked.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included contract outcome | Establish that the consumed S01 scope/owner/criterion/decision/control baseline is actually verified and usable, and select the precise S02 contract audit boundary without treating authored tasks as completed producers. | NFR-018; AS-018-C07 planning contribution; P00-GATE-002/003; P00-EXIT-005/006/012; V33-01/V33-08 scoped content; SG-01; DEC-018; BLK-001/007 |
| Actual source edits during future authorized execution | Only exact justified owning-spec/consumer reconciliation and named record/evidence updates; T006 specifically owns the known D23 example correction | Source ownership remains D29/D30/D31 and respective domain/testing/operator owners |
| Outside task/current request | No application/source scaffold, database/schema setup, real API/browser/native/host/seed/backup/restore action, new policy/provider/tier or fabricated runtime result | Actual P01-P13 implementation/qualification; current user authorizes this sprint file only |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C07 planning contribution; P00-GATE-002/003; P00-EXIT-005/006/012; V33-01/V33-08 scoped content; SG-01; DEC-018; BLK-001/007 | S01 canonical tasks/exits/handoff; P00 phase sections 3/5-6/8-12; protocol sections 4-5/10/14; current source/control inventory | Exact declared contract-reconciliation/independent content scope | P00-S02-T001-AC-001, P00-S02-T001-AC-002, P00-S02-T001-AC-003, P00-S02-T001-AC-004 | Actual domain/API/UI/native/host/restore implementation and full AS/V/REL qualification remain later |
| NFR-018; AS-018-C07; V33-01/V33-08 scoped planning | D37 section 14; protocol sections 9-11/14; Evidence guide | Real planning associations, correction evidence and truthful remaining scope, not a whole-family/runtime pass | P00-S02-T001-AC-001, P00-S02-T001-AC-002, P00-S02-T001-AC-003, P00-S02-T001-AC-004 | Full application/evidence/release reconciliation remains independently required |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P00-S01-T001](P00-S01_Requirements_Scope_and_Open_Decisions.md#p00-s01-t001) | Entry before consuming S01 scope | Actual verified S01 planning outcome/independent assertions/source context; not mere authored definition | NOT RUN; S01 task currently NOT STARTED, evidence NONE RECORDED | Required consumed producer proof missing at authoring; no task assigned BLOCKED | Complete/verify actual S01 scope within authority before dependent execution |
| [P00-S01-T002](P00-S01_Requirements_Scope_and_Open_Decisions.md#p00-s01-t002) | Entry before consuming S01 scope | Actual verified S01 planning outcome/independent assertions/source context; not mere authored definition | NOT RUN; S01 task currently NOT STARTED, evidence NONE RECORDED | Required consumed producer proof missing at authoring; no task assigned BLOCKED | Complete/verify actual S01 scope within authority before dependent execution |
| [P00-S01-T003](P00-S01_Requirements_Scope_and_Open_Decisions.md#p00-s01-t003) | Entry before consuming S01 scope | Actual verified S01 planning outcome/independent assertions/source context; not mere authored definition | NOT RUN; S01 task currently NOT STARTED, evidence NONE RECORDED | Required consumed producer proof missing at authoring; no task assigned BLOCKED | Complete/verify actual S01 scope within authority before dependent execution |
| [P00-S01-T004](P00-S01_Requirements_Scope_and_Open_Decisions.md#p00-s01-t004) | Entry before consuming S01 scope | Actual verified S01 planning outcome/independent assertions/source context; not mere authored definition | NOT RUN; S01 task currently NOT STARTED, evidence NONE RECORDED | Required consumed producer proof missing at authoring; no task assigned BLOCKED | Complete/verify actual S01 scope within authority before dependent execution |
| [P00-S01-T005](P00-S01_Requirements_Scope_and_Open_Decisions.md#p00-s01-t005) | Entry before consuming S01 scope | Actual verified S01 planning outcome/independent assertions/source context; not mere authored definition | NOT RUN; S01 task currently NOT STARTED, evidence NONE RECORDED | Required consumed producer proof missing at authoring; no task assigned BLOCKED | Complete/verify actual S01 scope within authority before dependent execution |
| [P00-S01-T006](P00-S01_Requirements_Scope_and_Open_Decisions.md#p00-s01-t006) | Entry before consuming S01 scope | Actual verified S01 planning outcome/independent assertions/source context; not mere authored definition | NOT RUN; S01 task currently NOT STARTED, evidence NONE RECORDED | Required consumed producer proof missing at authoring; no task assigned BLOCKED | Complete/verify actual S01 scope within authority before dependent execution |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| P00-S01_Requirements_Scope_and_Open_Decisions.md; 00_Phase_Plan.md | Both exist; S01's six tasks are NOT STARTED at this authoring | Read actual producer assertions/evidence, source change impact and claimed scope; update phase consumed-scope context only during authorized execution | No automatic S01 completion or index-based readiness |
| This sprint; Documents/37_Requirements_Traceability_Matrix.md | This file defines planned S02 tasks; D37 actual cross-file bindings absent | Record actual selected source/capability boundary and supporting planning associations | Relevant data/wire/consistency owners remain authoritative |
| PROGRESS.md; HANDOFF.md; affected DEC/BLK; authorized task evidence | Existing controls; no evidence artifact yet | Record actual prerequisite verdict/context, unmet producer and next action within execution scope | No fake Git revision, target, proof or source correction |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect current instructions/user scope, repository/branch/worktree/status/HEAD, current files and no conflicting active writer. Preserve unrelated untracked changes and historical availability snapshots.
2. Read the actual S01 task blocks T001-T006, their required assertions/checks/evidence and sprint exits. Verify the consumed producer capabilities/source context, not a filename or a checkbox alone.
3. If a required S01 output is missing, stale or unverified, identify the exact producer/criterion/context in existing records and keep dependent S02 reconciliation unstarted. A passing diagnostic that says not ready does not complete this task's required usable-baseline outcome.
4. Inventory current D12-D36 contract owners and identify the exact source sections relevant to data, states, API, transactions, fixtures and operator/host/recovery. Use S01's scope/AS/V routes, preserve original IDs and inherited DEF boundaries.
5. Record the audit/hand-off scope, current known C32-01 and unqualified input/target facts; no application build/DB/browser/provider capability is required to inspect documents.
6. Execute the four independent content checks, bind actual safe evidence and scoped record updates, then permit T002 only when real consumed S01 readiness and this task's own assertions pass.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P00-S02-T001-AC-001 | Actual S01 source/evidence exists | Every consumed S01 outcome is supported by actual valid scoped proof, or its exact missing producer is retained without claiming readiness; task DONE still requires the usable baseline | S01 dependency/P00-GATE-002 | P00-S02-T001-VERIFY-001 |
| P00-S02-T001-AC-002 | Current repository/instructions/control context is inspected | Real source/branch/status/no-HEAD facts and audit boundaries are recorded without modifying unrelated files or treating old zero-task snapshots as current task availability | Protocol readiness / NFR-018 planning | P00-S02-T001-VERIFY-002 |
| P00-S02-T001-AC-003 | D12-D36 owners and known issues are inventoried | Every contract audit category has an exact owner and consuming task; current C32-01/private/target facts remain truthful, not guessed or globally resolved | P00-EXIT-009/011 route | P00-S02-T001-VERIFY-003 |
| P00-S02-T001-AC-004 | Actual downstream work is about to begin | No S02 task starts from authored-but-unexecuted S01, a negative readiness diagnostic, invented external task or unqualified runtime fact | SG-01 / AS-018-C07 contribution | P00-S02-T001-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P00-S02-T001-VERIFY-001 - Consume actual S01 producer evidence | P00-S02-T001-AC-001; exact source/criterion/contract branch above | Independent comparison of actual S01 AC/VERIFY/source/exit records with cited proof; read-only/static/content/arithmetic layer on actual source context | Consumed required producer scope is ready; otherwise precise unmet condition remains and no dependent acceptance is claimed | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |
| P00-S02-T001-VERIFY-002 - Inspect actual scope and source context | P00-S02-T001-AC-002; exact source/criterion/contract branch above | Read-only instructions/Git/file/control observations versus record; read-only/static/content/arithmetic layer on actual source context | Current facts, authority and privacy limits accurate; no user changes discarded | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |
| P00-S02-T001-VERIFY-003 - Trace category/owner/consumer audit coverage | P00-S02-T001-AC-003; exact source/criterion/contract branch above | S01 scope/child routes against D12-D36 owners and S02 task definitions; read-only/static/content/arithmetic layer on actual source context | No unowned contract category or invented rule/test/target | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |
| P00-S02-T001-VERIFY-004 - Audit readiness-to-execution decision | P00-S02-T001-AC-004; exact source/criterion/contract branch above | Real task records and actual consumed proof, not document existence; read-only/static/content/arithmetic layer on actual source context | Unmet required S01 blocks only dependent execution; no fake DONE from a not-ready diagnostic | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical P00-S02-T001 block / derived index | Actual owner/claim/state/source outcome/assertions/evidence and checked completion only when full task scope passes | Real P00-S02-T001-AC/VERIFY results and existing safe proof | PLANNED; this authoring executes none of it |
| Owning source specifications / DECISIONS_LOG / BLOCKERS_AND_OPEN_QUESTIONS | Only actual justified correction with rationale/context and exact condition-specific reconciliation; healthy sources need no rewrite | Real source diff/verified consistency observations, existing DEC/BLK/G37 and remaining scope | PLANNED; no source correction or issue closure by current request |
| P00 phase / Documents/37_Requirements_Traceability_Matrix.md | Actual S02 contribution/phase-exit impact and real supporting source/criterion/assertion/evidence association | Preserve primary application/P10/runtime/host task/tests UNBOUND/NOT RUN where absent | PLANNED; no premature full P00/criterion/V/G11/REL completion |
| PROGRESS.md / HANDOFF.md | Actual inventory/state/branch/change context, completed/pending checks, blockers and exact next consumer readiness during execution | Actual existing task/evidence references; no fake external task ID, Git revision or target | PLANNED; current request updates neither |
| Evidence/ actual authorized task-run record | Independent source/content/arithmetic/reconciliation observation with safe metadata and actual artifacts only | Primary actual task P00-S02-T001 under Evidence guide; no placeholder run pack | NONE RECORDED; required qualification NOT RUN |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | Not executed; task definition authored only | P00-S02-T001-AC/VERIFY references above | Expected assertions planned; no actual audit/source correction/run observation | NOT RUN | NONE RECORDED; verify real prerequisites and authority before claim |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Actual dependent S02 task(s), following declared graph | No earned task outcome recorded; NOT STARTED | NFR-018; AS-018-C07 planning contribution; P00-GATE-002/003; P00-EXIT-005/006/012; V33-01/V33-08 scoped content; SG-01; DEC-018; BLK-001/007; actual evidence NONE RECORDED | A genuinely usable consumed S01 baseline enables T002. Current authoring provides no producer proof: S01 and S02 tasks are still NOT STARTED. | Execute/verify only the actual assigned task with usable producers; do not claim readiness from definition |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P00-S02-T002

**Reconcile persisted types, identities, constraints and exact representations**

- [ ] P00-S02-T002 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Verify and reconcile the exact persisted model/primitive/control/index contract against domain and wire representations, leaving one implementable D29 source of storage truth for foundation work.

This is a real planned documentation/contract task, not a completed audit or implementation. It is NOT STARTED and Unassigned. The current one-file request defines it without executing any step or updating any source/control/evidence file. Healthy owning specifications may remain unchanged after an actual documented consistency review; exact contradictions affecting the claimed scope must be resolved in their owners or remain blocked.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included contract outcome | Verify and reconcile the exact persisted model/primitive/control/index contract against domain and wire representations, leaving one implementable D29 source of storage truth for foundation work. | BR-003..BR-006/BR-018/BR-020/BR-023; NFR-004/009/011/018; Q-004/Q-006/Q-008; AS-009/AS-015 supporting contract branches; P00-EXIT-009 |
| Actual source edits during future authorized execution | Only exact justified owning-spec/consumer reconciliation and named record/evidence updates; T006 specifically owns the known D23 example correction | Source ownership remains D29/D30/D31 and respective domain/testing/operator owners |
| Outside task/current request | No application/source scaffold, database/schema setup, real API/browser/native/host/seed/backup/restore action, new policy/provider/tier or fabricated runtime result | Actual P01-P13 implementation/qualification; current user authorizes this sprint file only |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-003..BR-006/BR-018/BR-020/BR-023; NFR-004/009/011/018; Q-004/Q-006/Q-008; AS-009/AS-015 supporting contract branches; P00-EXIT-009 | D05; D12-D25 relevant fields; D29 sections 1-18; D30 sections 2/4/6; D31 primitive/control/source requirements | Exact declared contract-reconciliation/independent content scope | P00-S02-T002-AC-001, P00-S02-T002-AC-002, P00-S02-T002-AC-003, P00-S02-T002-AC-004 | Actual domain/API/UI/native/host/restore implementation and full AS/V/REL qualification remain later |
| NFR-018; AS-018-C07; V33-01/V33-08 scoped planning | D37 section 14; protocol sections 9-11/14; Evidence guide | Real planning associations, correction evidence and truthful remaining scope, not a whole-family/runtime pass | P00-S02-T002-AC-001, P00-S02-T002-AC-002, P00-S02-T002-AC-003, P00-S02-T002-AC-004 | Full application/evidence/release reconciliation remains independently required |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P00-S02-T001 | Entry before this dependent task | Actual usable scoped producer outcome: Establish that the consumed S01 scope/owner/criterion/decision/control baseline is actually verified and usable, and select the precise S02 contract audit boundary without treating authored tasks as completed producers. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Documents/29_Data_Model_Spec.md; Documents/05_Database_Design.md | Existing storage source and architectural explanation | Read all exact model/field/type/nullability/enum/normalization/bounds/reference/index/adapter definitions; fix only actual owning-contract inconsistency within scope | No new schema implementation, migration or copied competing data model |
| Documents/12_Authentication_Workspace_and_Profile_Spec.md; Documents/14_Product_Catalog_Spec.md; Documents/17_Inventory_Balances_Movements_and_Audit_Spec.md; Documents/30_API_Contract_Spec.md; Documents/31_Inventory_Transactions_Concurrency_and_Idempotency.md | Existing primitive/projection/money/currency/identity consumers | Compare exact representation/control/identity promises and reconcile only affected owning sections when needed | T003 states and T004 wire audit consume consistent primitives |
| This sprint; D37; affected DEC/BLK/phase/PROGRESS/HANDOFF; actual evidence | Existing records; no execution proof | Bind actual contract comparisons/source changes and unresolved consuming scope | No runtime validator/index/BSON acceptance credited |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume T001's actual verified audit baseline. Inventory every D29 canonical collection/schema family and owner, including adapter-owned sessions and accepted operations/opening source; no extra balance/counter/membership/payment collection is invented.
2. Compare exact persisted field names/BSON types/required-null-array rules, ObjectId/embedded identity, dates/day/timezone normalization, whole-unit/money/revision bounds and Long/BigInt conversions with D05/domain/D30/D31.
3. Verify balance identity/durable zero/first-use provenance, active reservation/source/contribution/leg identities, public versus internal revisions and eligibility controls, immutable snapshots/history and seed provenance uniqueness.
4. Review every exact unique/read/partial index and enforcement layer, human reference construction, adapter session expiry and absence of business/accepted-operation TTL. Distinguish local validators from cross-record service invariants.
5. Resolve a discovered storage/representation contradiction in its actual owning source/affected consumers within authority, record rationale/change context in DEC/BLK and D37, or keep the precise consumed scope blocked. Healthy source sections remain unchanged.
6. Run the four independent static contract checks and record safe evidence. No model, validator, index, migration, database or data repair is executed by this task's document outcome.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P00-S02-T002-AC-001 | All D29 model/primitive inventory is independently compared | Each field/type/null/array/identity/normalization/bound has one owner and compatible domain/wire usage; no phantom collection or duplicate schema is introduced | D29 sections 1-6/16-17 | P00-S02-T002-VERIFY-001 |
| P00-S02-T002-AC-002 | Money/quantity/revision inputs and outputs are traced | Canonical input strings, checked output quantities/money and revision strings, BSON Long/native bigint and supported ranges remain exact with no float/wrap/clip loophole | BR-003..006; D29/D30/D31 | P00-S02-T002-VERIFY-002 |
| P00-S02-T002-AC-003 | Identity/control/history/index/TTL source promises are compared | Workspace/bin/source/line/contribution identities, durable zero, snapshots/control increments and exact index/retention rules agree with consumers | D29 sections 4/7-15; AS-009/015 contract contribution | P00-S02-T002-VERIFY-003 |
| P00-S02-T002-AC-004 | Actual reconciliation verdict is recorded | Every contradiction affecting claimed foundation scope is settled in owning sources with actual context or explicitly blocks that scope; no runtime database/schema PASS inferred | P00-EXIT-004/009; D37 planning association | P00-S02-T002-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P00-S02-T002-VERIFY-001 - Full persisted model/primitive inventory comparison | P00-S02-T002-AC-001; exact source/criterion/contract branch above | Independent D29 tables versus D05/domain/transport owners; no DB run; read-only/static/content/arithmetic layer on actual source context | Complete canonical fields/collections/owner coverage and no invented storage truth | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |
| P00-S02-T002-VERIFY-002 - Exact scalar conversion/bounds crosswalk | P00-S02-T002-AC-002; exact source/criterion/contract branch above | D29/D30/D31 source vectors and arithmetic representations; read-only/static/content/arithmetic layer on actual source context | No primitive, nullable, precision, safe-cast or revision mismatch | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |
| P00-S02-T002-VERIFY-003 - Index/identity/control/history audit | P00-S02-T002-AC-003; exact source/criterion/contract branch above | Exact D29 definitions against linked source/consistency obligations; read-only/static/content/arithmetic layer on actual source context | Stable scoped identities, retention and enforcement ownership coherent | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |
| P00-S02-T002-VERIFY-004 - Owning-source change/verdict audit | P00-S02-T002-AC-004; exact source/criterion/contract branch above | Actual relevant diff/source context plus DEC/BLK/D37 records; read-only/static/content/arithmetic layer on actual source context | Only justified owning corrections; unconsumable scope remains blocked and runtime checks NOT RUN | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical P00-S02-T002 block / derived index | Actual owner/claim/state/source outcome/assertions/evidence and checked completion only when full task scope passes | Real P00-S02-T002-AC/VERIFY results and existing safe proof | PLANNED; this authoring executes none of it |
| Owning source specifications / DECISIONS_LOG / BLOCKERS_AND_OPEN_QUESTIONS | Only actual justified correction with rationale/context and exact condition-specific reconciliation; healthy sources need no rewrite | Real source diff/verified consistency observations, existing DEC/BLK/G37 and remaining scope | PLANNED; no source correction or issue closure by current request |
| P00 phase / Documents/37_Requirements_Traceability_Matrix.md | Actual S02 contribution/phase-exit impact and real supporting source/criterion/assertion/evidence association | Preserve primary application/P10/runtime/host task/tests UNBOUND/NOT RUN where absent | PLANNED; no premature full P00/criterion/V/G11/REL completion |
| PROGRESS.md / HANDOFF.md | Actual inventory/state/branch/change context, completed/pending checks, blockers and exact next consumer readiness during execution | Actual existing task/evidence references; no fake external task ID, Git revision or target | PLANNED; current request updates neither |
| Evidence/ actual authorized task-run record | Independent source/content/arithmetic/reconciliation observation with safe metadata and actual artifacts only | Primary actual task P00-S02-T002 under Evidence guide; no placeholder run pack | NONE RECORDED; required qualification NOT RUN |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | Not executed; task definition authored only | P00-S02-T002-AC/VERIFY references above | Expected assertions planned; no actual audit/source correction/run observation | NOT RUN | NONE RECORDED; verify real prerequisites and authority before claim |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Actual dependent S02 task(s), following declared graph | No earned task outcome recorded; NOT STARTED | BR-003..BR-006/BR-018/BR-020/BR-023; NFR-004/009/011/018; Q-004/Q-006/Q-008; AS-009/AS-015 supporting contract branches; P00-EXIT-009; actual evidence NONE RECORDED | Verified relevant data/representation definitions support T003/T004 and later P01 setup tasks; no validators/indexes/native build or actual database has been qualified. | Execute/verify only the actual assigned task with usable producers; do not claim readiness from definition |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P00-S02-T003

**Reconcile domain lifecycle, snapshots and inventory invariants**

- [ ] P00-S02-T003 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Establish a coherent domain-state/source/effect contract across masters, purchase, sales, fulfillment, transfer and count behavior without inventing enums, partial workflows or another stock truth.

This is a real planned documentation/contract task, not a completed audit or implementation. It is NOT STARTED and Unassigned. The current one-file request defines it without executing any step or updating any source/control/evidence file. Healthy owning specifications may remain unchanged after an actual documented consistency review; exact contradictions affecting the claimed scope must be resolved in their owners or remain blocked.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included contract outcome | Establish a coherent domain-state/source/effect contract across masters, purchase, sales, fulfillment, transfer and count behavior without inventing enums, partial workflows or another stock truth. | BR-001/002/BR-005..BR-020/BR-026/027; FR-PUR-001..006; FR-SAL-001..004; FR-FUL-001..004; FR-TRF-001..004; FR-CNT-001..004; AS-001..AS-009/AS-011/012/015 contract routes; P00-EXIT-009 |
| Actual source edits during future authorized execution | Only exact justified owning-spec/consumer reconciliation and named record/evidence updates; T006 specifically owns the known D23 example correction | Source ownership remains D29/D30/D31 and respective domain/testing/operator owners |
| Outside task/current request | No application/source scaffold, database/schema setup, real API/browser/native/host/seed/backup/restore action, new policy/provider/tier or fabricated runtime result | Actual P01-P13 implementation/qualification; current user authorizes this sprint file only |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-001/002/BR-005..BR-020/BR-026/027; FR-PUR-001..006; FR-SAL-001..004; FR-FUL-001..004; FR-TRF-001..004; FR-CNT-001..004; AS-001..AS-009/AS-011/012/015 contract routes; P00-EXIT-009 | D12/D14-D25 domain authority; D17 physical/commitment/transit; D29 sections 5-13; D30 sections 7-12; D31 sections 8-14 | Exact declared contract-reconciliation/independent content scope | P00-S02-T003-AC-001, P00-S02-T003-AC-002, P00-S02-T003-AC-003, P00-S02-T003-AC-004 | Actual domain/API/UI/native/host/restore implementation and full AS/V/REL qualification remain later |
| NFR-018; AS-018-C07; V33-01/V33-08 scoped planning | D37 section 14; protocol sections 9-11/14; Evidence guide | Real planning associations, correction evidence and truthful remaining scope, not a whole-family/runtime pass | P00-S02-T003-AC-001, P00-S02-T003-AC-002, P00-S02-T003-AC-003, P00-S02-T003-AC-004 | Full application/evidence/release reconciliation remains independently required |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P00-S02-T002 | Entry before this dependent task | Actual usable scoped producer outcome: Verify and reconcile the exact persisted model/primitive/control/index contract against domain and wire representations, leaving one implementable D29 source of storage truth for foundation work. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Documents/14_Product_Catalog_Spec.md; Documents/15_Suppliers_and_Customers_Spec.md; Documents/16_Warehouses_and_Bins_Spec.md; Documents/17_Inventory_Balances_Movements_and_Audit_Spec.md | Existing master/archive/stock/history behavior | Compare and reconcile actual state/use/snapshot/physical-versus-commitment contradictions in owning sections only | Later archive/admission writers must participate; no API/UI code now |
| Documents/18_Purchase_Orders_and_Partial_Receiving_Spec.md; Documents/19_Sales_Orders_and_Reservations_Spec.md; Documents/20_Picking_and_Shipment_Confirmation_Spec.md; Documents/21_Inter_Warehouse_Transfers_Spec.md; Documents/22_Stock_Counts_and_Adjustments_Spec.md; Documents/24_Subscription_Plans_and_Simulated_Billing_Spec.md | Existing exact domain lifecycles | Reconcile full transition/precondition/source/effect/history and terminal/cancel/closure/plan predicates | Do not add partial sales/transfer receipt, shipped returns or unspecified reversal |
| Documents/29_Data_Model_Spec.md; Documents/30_API_Contract_Spec.md; Documents/31_Inventory_Transactions_Concurrency_and_Idempotency.md; D37/control/evidence owners | Existing persisted/wire/consistency consumers | Align only actual affected enum/reference/progress/snapshot/effect promises and planning associations | Exact runtime state-transition/race/conservation assertions remain unrun |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume T002's exact data contract. Enumerate each actual domain state and transition from its owner with source/precondition/actor/plan/archive/reference/snapshot/terminal rules; compare D29/D30/D31 without introducing another enum.
2. Check stock distinctions H/R/A, expected purchases, unavailable transit, durable zero, immutable physical contribution versus sales events, opening provenance and preserved historical parties/addresses/costs/prices.
3. Review complete purchasing Draft/issue/eligible cancellation, partial/final receiving placements/bounds and full remainder closure. Eligible Issued/Partially Received sources have no partial closed remainder; keep ordered/received/closed history.
4. Review deterministic full single-warehouse allocation/preview, all-or-nothing shortages, matching reservations, no-deduction pick, exact own-commitment full shipment and both pre-shipment cancellation/return branches; no deferred returns/partial/split fallback.
5. Review full available-stock transfer dispatch/transit/full destination receipt/Draft-only cancel; count scope/generation/snapshot/review/recount/floor/reason/nonzero versus genuine zero completion; master use/archive and currency/plan/downgrade predicates.
6. Reconcile actual behavior/storage/wire/source-effect contradictions within owning sources and record exact impact. Route C32-01's report illustration to T006 instead of relaxing the receivable lifecycle.
7. Run independent content/state-effect checks and bind actual safe planning evidence. No order, stock movement, reservation, count, database transaction or UI is executed.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P00-S02-T003-AC-001 | Actual domain state inventories and transition matrices are compared | Each legal/illegal/terminal/cancel/closure transition has compatible owner/state/source/effect/history and no invented enum/workflow | Domain owners with D29/D30/D31 | P00-S02-T003-VERIFY-001 |
| P00-S02-T003-AC-002 | Physical, committed, expected/transit and historical facts are traced | No reservation/pick/release/issue/closure/zero-count pseudo-movement or availability inflation; snapshots and source/line identities preserved | BR-001/002/006/018/019; AS-001/009 contribution | P00-S02-T003-VERIFY-002 |
| P00-S02-T003-AC-003 | Purchasing/sales/transfer/count boundaries are compared independently | Partial supplier receipts/full remainder closure, whole-order reserve/ship, full two-leg transfer and stale/floor/zero count rules remain exact with required denial/cancel branches | BR-007..017; AS-002..008 contract routes | P00-S02-T003-VERIFY-003 |
| P00-S02-T003-AC-004 | Archive/currency/plan and source contradictions are reviewed | Participating-writer predicates and full downgrade/archive/history requirements agree, C32-01 is not patched by changing domain rules, and no runtime pass is inferred | BR-005/020/026/027; DEC-005..012/019 | P00-S02-T003-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P00-S02-T003-VERIFY-001 - Domain state/precondition/source-effect matrix review | P00-S02-T003-AC-001; exact source/criterion/contract branch above | Independent domain owner tables versus D29 enums/progress and D30/D31 actions; read-only/static/content/arithmetic layer on actual source context | Complete compatible legal/denied/terminal paths with one authoritative definition | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |
| P00-S02-T003-VERIFY-002 - Stock and historical evidence semantics review | P00-S02-T003-AC-002; exact source/criterion/contract branch above | Independent H/R/A/transit/expected/movement/event/snapshot rules; read-only/static/content/arithmetic layer on actual source context | No physical/commitment conflation or retroactive history mutation | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |
| P00-S02-T003-VERIFY-003 - Workflow boundary/rejection review | P00-S02-T003-AC-003; exact source/criterion/contract branch above | Separate purchase, sales/fulfillment, transfer and count source contracts; read-only/static/content/arithmetic layer on actual source context | All required whole-source/partial-PO/closure/stale/floor/zero/cancel restrictions retained | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |
| P00-S02-T003-VERIFY-004 - Master/plan/currency/C32 consuming-scope review | P00-S02-T003-AC-004; exact source/criterion/contract branch above | Actual owning source changes or precise remaining issue context; read-only/static/content/arithmetic layer on actual source context | No relaxed business rule, fake report correction or unqualified runtime claim | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical P00-S02-T003 block / derived index | Actual owner/claim/state/source outcome/assertions/evidence and checked completion only when full task scope passes | Real P00-S02-T003-AC/VERIFY results and existing safe proof | PLANNED; this authoring executes none of it |
| Owning source specifications / DECISIONS_LOG / BLOCKERS_AND_OPEN_QUESTIONS | Only actual justified correction with rationale/context and exact condition-specific reconciliation; healthy sources need no rewrite | Real source diff/verified consistency observations, existing DEC/BLK/G37 and remaining scope | PLANNED; no source correction or issue closure by current request |
| P00 phase / Documents/37_Requirements_Traceability_Matrix.md | Actual S02 contribution/phase-exit impact and real supporting source/criterion/assertion/evidence association | Preserve primary application/P10/runtime/host task/tests UNBOUND/NOT RUN where absent | PLANNED; no premature full P00/criterion/V/G11/REL completion |
| PROGRESS.md / HANDOFF.md | Actual inventory/state/branch/change context, completed/pending checks, blockers and exact next consumer readiness during execution | Actual existing task/evidence references; no fake external task ID, Git revision or target | PLANNED; current request updates neither |
| Evidence/ actual authorized task-run record | Independent source/content/arithmetic/reconciliation observation with safe metadata and actual artifacts only | Primary actual task P00-S02-T003 under Evidence guide; no placeholder run pack | NONE RECORDED; required qualification NOT RUN |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | Not executed; task definition authored only | P00-S02-T003-AC/VERIFY references above | Expected assertions planned; no actual audit/source correction/run observation | NOT RUN | NONE RECORDED; verify real prerequisites and authority before claim |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Actual dependent S02 task(s), following declared graph | No earned task outcome recorded; NOT STARTED | BR-001/002/BR-005..BR-020/BR-026/027; FR-PUR-001..006; FR-SAL-001..004; FR-FUL-001..004; FR-TRF-001..004; FR-CNT-001..004; AS-001..AS-009/AS-011/012/015 contract routes; P00-EXIT-009; actual evidence NONE RECORDED | Coherent domain-state/effect rules support exact wire/action/fixture audits. Actual source transitions, race safety, UI and physical conservation proof remain later implementation work. | Execute/verify only the actual assigned task with usable producers; do not claim readiness from definition |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P00-S02-T004

**Reconcile exact API, access, projection and client interaction contracts**

- [ ] P00-S02-T004 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Make every D30 endpoint/DTO/query/error/access/recovery projection and its domain/storage/client consumer agree, including fixed demo denial and safe form/query/outcome boundaries.

This is a real planned documentation/contract task, not a completed audit or implementation. It is NOT STARTED and Unassigned. The current one-file request defines it without executing any step or updating any source/control/evidence file. Healthy owning specifications may remain unchanged after an actual documented consistency review; exact contradictions affecting the claimed scope must be resolved in their owners or remain blocked.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included contract outcome | Make every D30 endpoint/DTO/query/error/access/recovery projection and its domain/storage/client consumer agree, including fixed demo denial and safe form/query/outcome boundaries. | FR-ACC-001..004; FR-APP-001..003; NFR-001..004/006..010/014/018; AS-010/013/014/015/017 contract routes; Q-003/Q-006/Q-007/Q-012; P00-EXIT-009 |
| Actual source edits during future authorized execution | Only exact justified owning-spec/consumer reconciliation and named record/evidence updates; T006 specifically owns the known D23 example correction | Source ownership remains D29/D30/D31 and respective domain/testing/operator owners |
| Outside task/current request | No application/source scaffold, database/schema setup, real API/browser/native/host/seed/backup/restore action, new policy/provider/tier or fabricated runtime result | Actual P01-P13 implementation/qualification; current user authorizes this sprint file only |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-ACC-001..004; FR-APP-001..003; NFR-001..004/006..010/014/018; AS-010/013/014/015/017 contract routes; Q-003/Q-006/Q-007/Q-012; P00-EXIT-009 | D06/D07/D08/D12/D13/D23-D28; D29 projections; D30 sections 2-17; D31 current-authorized read/recovery | Exact declared contract-reconciliation/independent content scope | P00-S02-T004-AC-001, P00-S02-T004-AC-002, P00-S02-T004-AC-003, P00-S02-T004-AC-004 | Actual domain/API/UI/native/host/restore implementation and full AS/V/REL qualification remain later |
| NFR-018; AS-018-C07; V33-01/V33-08 scoped planning | D37 section 14; protocol sections 9-11/14; Evidence guide | Real planning associations, correction evidence and truthful remaining scope, not a whole-family/runtime pass | P00-S02-T004-AC-001, P00-S02-T004-AC-002, P00-S02-T004-AC-003, P00-S02-T004-AC-004 | Full application/evidence/release reconciliation remains independently required |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P00-S02-T002 | Entry before this dependent task | Actual usable scoped producer outcome: Verify and reconcile the exact persisted model/primitive/control/index contract against domain and wire representations, leaving one implementable D29 source of storage truth for foundation work. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |
| P00-S02-T003 | Entry before this dependent task | Actual usable scoped producer outcome: Establish a coherent domain-state/source/effect contract across masters, purchase, sales, fulfillment, transfer and count behavior without inventing enums, partial workflows or another stock truth. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Documents/30_API_Contract_Spec.md; Documents/06_API_Design.md | Existing exact wire source and REST conventions | Enumerate exact transport/scalars/envelopes/status/codes/context/DTO/query/action schemas and reconcile actual mismatches | No server routes/controllers/validators/client fetch code generated |
| Documents/07_State_Management_Architecture.md; Documents/12_Authentication_Workspace_and_Profile_Spec.md; Documents/13_Security_Privacy_and_Workspace_Isolation.md; Documents/23_Dashboard_Reports_and_CSV_Export_Spec.md; Documents/24_Subscription_Plans_and_Simulated_Billing_Spec.md; Documents/25_Public_Landing_Page_and_Read_Only_Demo_Spec.md | Existing access/cache/settings/reports/plans/public consumers | Align session/CSRF/current-workspace/fixed-demo rules, query/download/projection and outcome consumers | No private values, public export exception, new auth mode or hidden client authority |
| Documents/26_Design_Tokens.md; Documents/27_Shared_Component_Spec.md; Documents/28_Web_Routes_Screens_and_Form_Behavior.md; D29/D31; D37/control/evidence owners | Existing semantic/component/route/form and storage/consistency sources | Verify concrete screen/form/query/review/dirty/unknown/error contracts consume exact D30 results and safe scope | No visual/browser/native qualification from contract review |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume T002/T003 actual primitive/state baselines. Inventory the entire D30 endpoint/DTO/query/error/demo surface with one exact owner; compare architecture conventions without creating a second endpoint catalog as another truth.
2. Trace body/query/path selection/replace/embedded identities, required null/array values, canonical scalar conversions, date/timezone filters, stable sort/page/observation and bounded response/export/transport rules against D29/domain sources.
3. Verify owner/session/CSRF/credential/current-workspace/linked-resource/archive/entitlement and fixed sample authorization at direct API boundaries; keep contacts nonusers, no signup/portal, no public demo writes or CSV.
4. Compare exact accepted response/lookup/key/conflict/shortage/stale/blocker/error contexts and safe redaction with D31 and D07. No transport timeout implies rollback, and nonkeyed saves gain no invented accepted-operation identity.
5. Trace actual route/form/component/query/access-epoch consumers: validation, baselines/review, dirty navigation, read freshness/invalidation, download feedback and loading/empty/error/accepted/rejected/unknown handling; backend remains authoritative.
6. Reconcile only actual owning wire/consumer-source contradictions with exact change context/DEC/D37 updates, preserving stable approved scope and required native/visual assertions. Do not choose a new status/enum/security value or broad CORS workaround.
7. Run the four independent contract checks and record safe evidence. API/browser execution stays NOT RUN.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P00-S02-T004-AC-001 | All endpoint/DTO/query/action/error source inventories are compared | Exact existing wire behavior and serialization agree with storage/domain/conventions; no duplicate endpoint/schema or fabricated status/code/query default | D30 sections 2-17; D29/D06 | P00-S02-T004-VERIFY-001 |
| P00-S02-T004-AC-002 | Private/public/direct-resource access contracts are traced | Current session/workspace/linked-resource/CSRF/plan/archive gates and fixed sample projections are compatible; demo writes/CSV remain denied | AS-010/014 contract routes; Q-007/Q-012 | P00-S02-T004-VERIFY-002 |
| P00-S02-T004-AC-003 | Client forms/query/download/recovery consumers are compared | Server authority, access lifetimes/cache isolation, review/dirty/error/uncertain states and exact response/error branches agree without fictitious accepted UI | D07/D27/D28/D30/D31; AS-017 | P00-S02-T004-VERIFY-003 |
| P00-S02-T004-AC-004 | Actual wire/consumer source reconciliation is recorded | Relevant contradiction is corrected in owning specs or precisely blocks its consumer; no API/browser/visual/session runtime assertion is credited | NFR-004/008/010/018 planning contribution | P00-S02-T004-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P00-S02-T004-VERIFY-001 - Complete wire/representation/schema crosswalk | P00-S02-T004-AC-001; exact source/criterion/contract branch above | Independent D30 source inventories versus D29/domain/D06 conventions; read-only/static/content/arithmetic layer on actual source context | No orphan endpoint/DTO/input/result/query/error contract or inconsistent primitive | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |
| P00-S02-T004-VERIFY-002 - Access/projection/denial contract audit | P00-S02-T004-AC-002; exact source/criterion/contract branch above | D12/D13/D23-D25/D30 source clauses and linked-resource contexts; read-only/static/content/arithmetic layer on actual source context | Private/current-owner scope and fixed public denials preserved without leaked projection | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |
| P00-S02-T004-VERIFY-003 - Client-consumer state/interaction audit | P00-S02-T004-AC-003; exact source/criterion/contract branch above | D07/D27/D28 against exact API/operation/error semantics; read-only/static/content/arithmetic layer on actual source context | No fake accepted result, cache scope leakage or lost-intent reset in documented flow | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |
| P00-S02-T004-VERIFY-004 - Owning correction and runtime-claim review | P00-S02-T004-AC-004; exact source/criterion/contract branch above | Actual source change/context and DEC/D37/control associations; read-only/static/content/arithmetic layer on actual source context | Source contracts agree for claimed scope; direct API/browser/native claims remain unrun | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical P00-S02-T004 block / derived index | Actual owner/claim/state/source outcome/assertions/evidence and checked completion only when full task scope passes | Real P00-S02-T004-AC/VERIFY results and existing safe proof | PLANNED; this authoring executes none of it |
| Owning source specifications / DECISIONS_LOG / BLOCKERS_AND_OPEN_QUESTIONS | Only actual justified correction with rationale/context and exact condition-specific reconciliation; healthy sources need no rewrite | Real source diff/verified consistency observations, existing DEC/BLK/G37 and remaining scope | PLANNED; no source correction or issue closure by current request |
| P00 phase / Documents/37_Requirements_Traceability_Matrix.md | Actual S02 contribution/phase-exit impact and real supporting source/criterion/assertion/evidence association | Preserve primary application/P10/runtime/host task/tests UNBOUND/NOT RUN where absent | PLANNED; no premature full P00/criterion/V/G11/REL completion |
| PROGRESS.md / HANDOFF.md | Actual inventory/state/branch/change context, completed/pending checks, blockers and exact next consumer readiness during execution | Actual existing task/evidence references; no fake external task ID, Git revision or target | PLANNED; current request updates neither |
| Evidence/ actual authorized task-run record | Independent source/content/arithmetic/reconciliation observation with safe metadata and actual artifacts only | Primary actual task P00-S02-T004 under Evidence guide; no placeholder run pack | NONE RECORDED; required qualification NOT RUN |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | Not executed; task definition authored only | P00-S02-T004-AC/VERIFY references above | Expected assertions planned; no actual audit/source correction/run observation | NOT RUN | NONE RECORDED; verify real prerequisites and authority before claim |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Actual dependent S02 task(s), following declared graph | No earned task outcome recorded; NOT STARTED | FR-ACC-001..004; FR-APP-001..003; NFR-001..004/006..010/014/018; AS-010/013/014/015/017 contract routes; Q-003/Q-006/Q-007/Q-012; P00-EXIT-009; actual evidence NONE RECORDED | Exact compatible wire/access/client contracts support T005/T006/T007 and later API/UI implementations. No endpoint/session/visual behavior has been executed. | Execute/verify only the actual assigned task with usable producers; do not claim readiness from definition |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P00-S02-T005

**Reconcile every mutation, accepted action, conflict and uncertain-outcome rule**

- [ ] P00-S02-T005 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Establish a complete coherent D31 consistency contract across all thirteen accepted actions, nonkeyed writers, first provisioning, genuine conflicts and bounded recovery without implementing an unsafe temporary coordinator.

This is a real planned documentation/contract task, not a completed audit or implementation. It is NOT STARTED and Unassigned. The current one-file request defines it without executing any step or updating any source/control/evidence file. Healthy owning specifications may remain unchanged after an actual documented consistency review; exact contradictions affecting the claimed scope must be resolved in their owners or remain blocked.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included contract outcome | Establish a complete coherent D31 consistency contract across all thirteen accepted actions, nonkeyed writers, first provisioning, genuine conflicts and bounded recovery without implementing an unsafe temporary coordinator. | BR-001..005/BR-007..023/BR-026/027; NFR-001..005/008/009/018; AS-002/004/005/006/007/008/009/011/012/015 supporting contracts; V31-01..17 procedure routes; P00-EXIT-009/010 |
| Actual source edits during future authorized execution | Only exact justified owning-spec/consumer reconciliation and named record/evidence updates; T006 specifically owns the known D23 example correction | Source ownership remains D29/D30/D31 and respective domain/testing/operator owners |
| Outside task/current request | No application/source scaffold, database/schema setup, real API/browser/native/host/seed/backup/restore action, new policy/provider/tier or fabricated runtime result | Actual P01-P13 implementation/qualification; current user authorizes this sprint file only |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-001..005/BR-007..023/BR-026/027; NFR-001..005/008/009/018; AS-002/004/005/006/007/008/009/011/012/015 supporting contracts; V31-01..17 procedure routes; P00-EXIT-009/010 | D29 controls/operations; D30 accepted responses/lookups/errors; D31 sections 3-18; D07 mutation/recovery; relevant domain/plan/access writers | Exact declared contract-reconciliation/independent content scope | P00-S02-T005-AC-001, P00-S02-T005-AC-002, P00-S02-T005-AC-003, P00-S02-T005-AC-004 | Actual domain/API/UI/native/host/restore implementation and full AS/V/REL qualification remain later |
| NFR-018; AS-018-C07; V33-01/V33-08 scoped planning | D37 section 14; protocol sections 9-11/14; Evidence guide | Real planning associations, correction evidence and truthful remaining scope, not a whole-family/runtime pass | P00-S02-T005-AC-001, P00-S02-T005-AC-002, P00-S02-T005-AC-003, P00-S02-T005-AC-004 | Full application/evidence/release reconciliation remains independently required |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P00-S02-T003 | Entry before this dependent task | Actual usable scoped producer outcome: Establish a coherent domain-state/source/effect contract across masters, purchase, sales, fulfillment, transfer and count behavior without inventing enums, partial workflows or another stock truth. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |
| P00-S02-T004 | Entry before this dependent task | Actual usable scoped producer outcome: Make every D30 endpoint/DTO/query/error/access/recovery projection and its domain/storage/client consumer agree, including fixed demo denial and safe form/query/outcome boundaries. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Documents/31_Inventory_Transactions_Concurrency_and_Idempotency.md | Existing owning atomicity/conflict/key/retry/recovery source | Compare complete action/nonkeyed/control/transaction/body/commit/read/cleanup/uncertainty semantics and fix only actual owning conflicts | No runner, stock patch, pending claim/TTL, nested retry or runtime DB access |
| Documents/29_Data_Model_Spec.md; Documents/30_API_Contract_Spec.md; Documents/07_State_Management_Architecture.md | Existing persisted accepted identities/controls, exact wire and client lifetimes | Reconcile canonical intent/result/lookup/source-identity and accepted/rejected/unknown/nonkeyed behavior across all boundaries | Original private payload/key/digest never appears in planning/evidence |
| D12-D25 exact domain owners via source key; D34/D35/D36; D37/control/evidence owners | Existing producer/consumer/fault/operator contracts | Verify every writer participates and future proof/guard/rollback/restore uses the same accepted history contract | No passing helper/component promise for unimplemented consumers |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume T003/T004 actual state/wire baselines and verify all thirteen exact accepted action values in section 3.1 against D31, including nonphysical issue/cancel/close/pick actions and zero-count acceptance.
2. Separately inventory every existing-workspace nonkeyed master/Draft/settings/archive/plan/count/operator writer, protected user/workspace ordering and separate coherent first owner provisioning. No writer escapes because it is not a physical stock posting.
3. Trace each action's mutable predicates, canonical full-scope conflict/control increments/order, source/balance/reservation/movement/required-audit/accepted-result atomic unit and conditional numeric/revision bounds; inspect first-row/opening/count/currency/archive/plan/access races.
4. Compare exact workspace/action/key identity, canonical version/payload/frozen intent, source uniqueness and retained accepted result read/replay rules with D29/D30/D07. No accepted-operation TTL or pretransaction pending/failed lease is invented.
5. Verify same-session sequential transaction work and finite body/commit/selection/cleanup bounds, classified known abort versus possible commit, current-authorized lookup/exact frozen replay, browser marker/access lifetimes and nonkeyed canonical-state reconciliation.
6. Cross-check real independent overlap/both-order/fault/ambiguity proof requirements and early producer timing: P02 controls before consumers; safe runner before first P04-S01 opening; P04-S02 expands same implementation; no retroactive safety.
7. Reconcile actual consistency/source/consumer contradictions within authority, recording precise affected branch, owner and remaining runtime proof. Run the four independent content checks and bind scoped evidence, with every real transaction/race/recovery test still NOT RUN.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P00-S02-T005-AC-001 | Accepted-action and nonkeyed mutation inventories are independently compared | All thirteen action values and every affected nonkeyed/current-owner/first-provisioning boundary have one compatible atomic/control/source/effect contract | D31 sections 3-14; section 3.1 | P00-S02-T005-VERIFY-001 |
| P00-S02-T005-AC-002 | Mutable predicate/conflict/atomic units are traced | Whole-source status/balance/reservation/movement/required audit/result and genuine conflict writes agree, with checked bounds and no unsafe temporary opening/direct patch | BR-021/022/023 and exact D31 owners | P00-S02-T005-VERIFY-002 |
| P00-S02-T005-AC-003 | Key/body/commit/read/replay/client/restore semantics are compared | Exact canonical identity/retained accepted evidence/current-authorized lookup/frozen retry and bounded sequential coordinator agree; unknown intent is never guessed rolled back or reconstructed | AS-005 contract route; D07/D29/D30/D31/D36 | P00-S02-T005-VERIFY-003 |
| P00-S02-T005-AC-004 | Proof methods/early producer and correction context are reviewed | Every required real race/fault/rollback/unknown branch and consumer remains owned, with actual source reconciliation or precise block; no runtime or global V31 PASS inferred | V31 routes; P00-EXIT-009/010 | P00-S02-T005-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P00-S02-T005-VERIFY-001 - Complete accepted/nonkeyed writer classification | P00-S02-T005-AC-001; exact source/criterion/contract branch above | Independent D31 inventory versus D29/D30/domain/access/plan/operator sources; read-only/static/content/arithmetic layer on actual source context | No omitted accepted action, metadata writer or first-provisioning exception | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |
| P00-S02-T005-VERIFY-002 - Predicate/control/atomic-source-effect audit | P00-S02-T005-AC-002; exact source/criterion/contract branch above | Required writer and contribution/source/line identities against exact owner contracts; read-only/static/content/arithmetic layer on actual source context | No read-only precheck, split commit, missing required audit or duplicate stock truth | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |
| P00-S02-T005-VERIFY-003 - Canonical intent and uncertainty/bounds audit | P00-S02-T005-AC-003; exact source/criterion/contract branch above | D29/D30/D31/D07/D35/D36 exact source clauses and outcomes; read-only/static/content/arithmetic layer on actual source context | No key/payload conflict, unsafe retry, deadline extension or no-effect inference from absence/time/restart | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |
| P00-S02-T005-VERIFY-004 - Producer/real-proof/reconciliation audit | P00-S02-T005-AC-004; exact source/criterion/contract branch above | Master/phase timing plus D31/D34 source assertions and actual source corrections; read-only/static/content/arithmetic layer on actual source context | Safe earliest consumer ordering and all required real runtime proof remain explicit/unrun | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical P00-S02-T005 block / derived index | Actual owner/claim/state/source outcome/assertions/evidence and checked completion only when full task scope passes | Real P00-S02-T005-AC/VERIFY results and existing safe proof | PLANNED; this authoring executes none of it |
| Owning source specifications / DECISIONS_LOG / BLOCKERS_AND_OPEN_QUESTIONS | Only actual justified correction with rationale/context and exact condition-specific reconciliation; healthy sources need no rewrite | Real source diff/verified consistency observations, existing DEC/BLK/G37 and remaining scope | PLANNED; no source correction or issue closure by current request |
| P00 phase / Documents/37_Requirements_Traceability_Matrix.md | Actual S02 contribution/phase-exit impact and real supporting source/criterion/assertion/evidence association | Preserve primary application/P10/runtime/host task/tests UNBOUND/NOT RUN where absent | PLANNED; no premature full P00/criterion/V/G11/REL completion |
| PROGRESS.md / HANDOFF.md | Actual inventory/state/branch/change context, completed/pending checks, blockers and exact next consumer readiness during execution | Actual existing task/evidence references; no fake external task ID, Git revision or target | PLANNED; current request updates neither |
| Evidence/ actual authorized task-run record | Independent source/content/arithmetic/reconciliation observation with safe metadata and actual artifacts only | Primary actual task P00-S02-T005 under Evidence guide; no placeholder run pack | NONE RECORDED; required qualification NOT RUN |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | Not executed; task definition authored only | P00-S02-T005-AC/VERIFY references above | Expected assertions planned; no actual audit/source correction/run observation | NOT RUN | NONE RECORDED; verify real prerequisites and authority before claim |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Actual dependent S02 task(s), following declared graph | No earned task outcome recorded; NOT STARTED | BR-001..005/BR-007..023/BR-026/027; NFR-001..005/008/009/018; AS-002/004/005/006/007/008/009/011/012/015 supporting contracts; V31-01..17 procedure routes; P00-EXIT-009/010; actual evidence NONE RECORDED | A coherent consistency contract supports fixture/operator design and later shared services/stock consumers. Actual transactions, race safety and response-loss recovery remain unimplemented/unverified. | Execute/verify only the actual assigned task with usable producers; do not claim readiness from definition |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P00-S02-T006

**Reconcile exact seed/test/report oracles and correct the known D23 illustration**

- [ ] P00-S02-T006 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Make the selected fixture/seed/report/verification contracts legally reproducible and independent, including the specific owning D23 C32-01 correction during authorized task execution while preserving unrun actual report/seed/client/host checks.

This is a real planned documentation/contract task, not a completed audit or implementation. It is NOT STARTED and Unassigned. The current one-file request defines it without executing any step or updating any source/control/evidence file. Healthy owning specifications may remain unchanged after an actual documented consistency review; exact contradictions affecting the claimed scope must be resolved in their owners or remain blocked.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included contract outcome | Make the selected fixture/seed/report/verification contracts legally reproducible and independent, including the specific owning D23 C32-01 correction during authorized task execution while preserving unrun actual report/seed/client/host checks. | FR-INV-002; FR-DSH-001/002; FR-REP-001..003; FR-SED-001/002; NFR-010/012/015/017/018; AS-013/016/017/018 contract routes; C32-01/G37-03/SG-05/DEC-019/BLK-002; P00-EXIT-009/011 |
| Actual source edits during future authorized execution | Only exact justified owning-spec/consumer reconciliation and named record/evidence updates; T006 specifically owns the known D23 example correction | Source ownership remains D29/D30/D31 and respective domain/testing/operator owners |
| Outside task/current request | No application/source scaffold, database/schema setup, real API/browser/native/host/seed/backup/restore action, new policy/provider/tier or fabricated runtime result | Actual P01-P13 implementation/qualification; current user authorizes this sprint file only |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-002; FR-DSH-001/002; FR-REP-001..003; FR-SED-001/002; NFR-010/012/015/017/018; AS-013/016/017/018 contract routes; C32-01/G37-03/SG-05/DEC-019/BLK-002; P00-EXIT-009/011 | D23 sections 3-12; D29 receivable progress; D32 sections 3-17, especially 16.1; D34 sections 4-17/F34-09; D10/D37; D35/D36 actual proof boundaries | Exact declared contract-reconciliation/independent content scope | P00-S02-T006-AC-001, P00-S02-T006-AC-002, P00-S02-T006-AC-003, P00-S02-T006-AC-004 | Actual domain/API/UI/native/host/restore implementation and full AS/V/REL qualification remain later |
| NFR-018; AS-018-C07; V33-01/V33-08 scoped planning | D37 section 14; protocol sections 9-11/14; Evidence guide | Real planning associations, correction evidence and truthful remaining scope, not a whole-family/runtime pass | P00-S02-T006-AC-001, P00-S02-T006-AC-002, P00-S02-T006-AC-003, P00-S02-T006-AC-004 | Full application/evidence/release reconciliation remains independently required |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P00-S02-T003 | Entry before this dependent task | Actual usable scoped producer outcome: Establish a coherent domain-state/source/effect contract across masters, purchase, sales, fulfillment, transfer and count behavior without inventing enums, partial workflows or another stock truth. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |
| P00-S02-T004 | Entry before this dependent task | Actual usable scoped producer outcome: Make every D30 endpoint/DTO/query/error/access/recovery projection and its domain/storage/client consumer agree, including fixed demo denial and safe form/query/outcome boundaries. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |
| P00-S02-T005 | Entry before this dependent task | Actual usable scoped producer outcome: Establish a complete coherent D31 consistency contract across all thirteen accepted actions, nonkeyed writers, first provisioning, genuine conflicts and bounded recovery without implementing an unsafe temporary coordinator. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Documents/23_Dashboard_Reports_and_CSV_Export_Spec.md | Known illegal example currently present in section 12 | When task execution is authorized, correct BOTH eligible PO inputs to 10/3/0 plus 2/0/0, preserving incoming9/two receivable PO IDs and zero-excluded examples; no metric-policy change | This file request does not make that correction; no partial-close feature |
| Documents/32_Seed_Data_and_Demo_Dataset_Spec.md; Documents/34_Testing_Strategy_and_Test_Data.md; Documents/10_User_Journeys_and_Acceptance_Criteria.md | Existing exact manifests/fixtures/oracles/check layers | Compare legal baseline/history/reproducible descriptors/rerun/independent oracles/branches/budgets; change only actual owning inconsistency | No synthetic fixture/seed/test implementation or runtime data write |
| Documents/29_Data_Model_Spec.md; Documents/30_API_Contract_Spec.md; Documents/31_Inventory_Transactions_Concurrency_and_Idempotency.md; Documents/25_Public_Landing_Page_and_Read_Only_Demo_Spec.md | Existing state/wire/stock/public consumers | Keep exact receivable/report/export/publication/capture and accepted-source semantics aligned | Do not repair runtime data or claim rendered/host/seed evidence |
| DECISIONS_LOG.md; BLOCKERS_AND_OPEN_QUESTIONS.md; D37; this sprint/phase/PROGRESS/HANDOFF; actual evidence | Existing correction and qualification records | Record actual source correction/context and bounded remaining conditions without prematurely closing full issue/report acceptance | DEC source reconciliation may be proven while any required future P10 task/runtime association stays UNBOUND/open |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume T003-T005 verified source rules. Compare exact D32 public manifest/IDs/descriptors/operation registry/history and legal F34/W34 fixture construction with D29/D30/D31 domain and arithmetic constraints.
2. Verify idempotent fresh/rerun/prefix/frozen-intent/edit-drift/version/guarded reset/private separation and unpublished verify-before-public/capture requirements; seed state must use normal auditable services, not direct stock/plan patches.
3. Compare report low-stock/SKU-pair-document/incoming/transit/date-DST/observation/sort/page/CSV matching-row/byte/safe-text oracles with D23/D30/D32/D34. Keep local serialization versus actual edge bytes and browser download proof separate.
4. During authorized execution, correct D23's eligible example from 10/3/closed2 plus ordered4 to ordered10/received3/closed0 open7 plus ordered2/received0/closed0 open2. Preserve incoming9, two separate eligible PO IDs, genuine receipt/history and Draft100/Closed8/3/5 zero contribution. Do not change formulas, low-stock inputs or lifecycle to preserve an illegal source.
5. Inspect all directly dependent example wording/expected counts for coherence. Update DEC-019 source reconciliation with actual diff/evidence only after owning D23 agrees; retain any BLK-002/G37-03 remaining P10 task/assertion/runtime condition rather than claiming a nonexistent report task is bound.
6. Verify D34 target/cleanup ownership, independent fixtures, real overlap/fault/rollback/native/browser/AT/workload/edge/restore methods and safe evidence format. Selected profiles/budgets are not measured capacity; unmet native/host/config facts remain unqualified.
7. Run the four independent content/arithmetic/source-change checks and bind real scoped planning evidence. A report-only unresolved condition may hold this task/full sprint exit while separately verified safe foundation scope can be consumed under its actual prerequisites and authorization; do not falsely complete this task or bypass a needed test-harness clause.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P00-S02-T006-AC-001 | Exact D32/D34 fixture and verification source contracts are compared | Public sample/run-owned fixtures remain legal/auditable/idempotent/preservation-safe with independent expected state and required layers, without implementing or seeding them | AS-016 and D32/D34 contract scope | P00-S02-T006-VERIFY-001 |
| P00-S02-T006-AC-002 | Authorized D23 source correction is performed and inspected | Both eligible PO inputs are corrected to legal open7+open2=9 with two receivable IDs; Draft100/Closed8/3/5 contribute zero, no partial-close or formula change, and actual source context proves correction | AS-013-C01 supporting correction; DEC-019/BLK-002 | P00-S02-T006-VERIFY-002 |
| P00-S02-T006-AC-003 | Report/CSV/browser/workload/publication/restore proof boundaries are traced | Exact filters/observations/matching bytes/limits/capture ordering and real required layers remain owned; no mock/local/page/dump substitute or measured guarantee inferred | D23/D30/D32/D34/D35/D36 | P00-S02-T006-VERIFY-003 |
| P00-S02-T006-AC-004 | Correction and remaining issue/coverage states are reconciled | Only actually proven source reconciliation is claimed; future P10 atomic/test/runtime fields remain unbound/unrun/open where required, and incomplete report-only scope is not mislabeled DONE or a global foundation halt | P00-EXIT-011; D37/DEC/BLK scope | P00-S02-T006-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P00-S02-T006-VERIFY-001 - Legal manifest/fixture/seed-procedure crosswalk | P00-S02-T006-AC-001; exact source/criterion/contract branch above | Independent D29-D31 source rules versus exact D32/F34/W34 expectations; read-only/static/content/arithmetic layer on actual source context | No invalid source/history/plan/quantity shortcut, copied production oracle or unauthorized reset | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |
| P00-S02-T006-VERIFY-002 - D23 owning-example correction and arithmetic review | P00-S02-T006-AC-002; exact source/criterion/contract branch above | Actual D23 before/after section plus D29/D32/F34-09 independent quantities; read-only/static/content/arithmetic layer on actual source context | 10-3-0=7 and 2-0-0=2; incoming9/two receivable POs, excluded cases zero; no closed2/ordered4 mismatch retained | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |
| P00-S02-T006-VERIFY-003 - Independent report/proof-layer/budget review | P00-S02-T006-AC-003; exact source/criterion/contract branch above | Exact D23/D30/D34 filters/CSV/browser/AT/workload/native/restore procedure sources; read-only/static/content/arithmetic layer on actual source context | All independent required branches/layers remain explicit with no false execution/qualification | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |
| P00-S02-T006-VERIFY-004 - Correction-context/remaining-state/foundation-scope audit | P00-S02-T006-AC-004; exact source/criterion/contract branch above | Actual source diff/evidence, DEC-019/BLK-002/D37 state and specific consumed foundation clauses; read-only/static/content/arithmetic layer on actual source context | No fake full issue/runtime closure or invented P10 task; unresolved report-only condition does not block unrelated verified scope | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical P00-S02-T006 block / derived index | Actual owner/claim/state/source outcome/assertions/evidence and checked completion only when full task scope passes | Real P00-S02-T006-AC/VERIFY results and existing safe proof | PLANNED; this authoring executes none of it |
| Owning source specifications / DECISIONS_LOG / BLOCKERS_AND_OPEN_QUESTIONS | Only actual justified correction with rationale/context and exact condition-specific reconciliation; healthy sources need no rewrite | Real source diff/verified consistency observations, existing DEC/BLK/G37 and remaining scope | PLANNED; no source correction or issue closure by current request |
| P00 phase / Documents/37_Requirements_Traceability_Matrix.md | Actual S02 contribution/phase-exit impact and real supporting source/criterion/assertion/evidence association | Preserve primary application/P10/runtime/host task/tests UNBOUND/NOT RUN where absent | PLANNED; no premature full P00/criterion/V/G11/REL completion |
| PROGRESS.md / HANDOFF.md | Actual inventory/state/branch/change context, completed/pending checks, blockers and exact next consumer readiness during execution | Actual existing task/evidence references; no fake external task ID, Git revision or target | PLANNED; current request updates neither |
| Evidence/ actual authorized task-run record | Independent source/content/arithmetic/reconciliation observation with safe metadata and actual artifacts only | Primary actual task P00-S02-T006 under Evidence guide; no placeholder run pack | NONE RECORDED; required qualification NOT RUN |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | Not executed; task definition authored only | P00-S02-T006-AC/VERIFY references above | Expected assertions planned; no actual audit/source correction/run observation | NOT RUN | NONE RECORDED; verify real prerequisites and authority before claim |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Actual dependent S02 task(s), following declared graph | No earned task outcome recorded; NOT STARTED | FR-INV-002; FR-DSH-001/002; FR-REP-001..003; FR-SED-001/002; NFR-010/012/015/017/018; AS-013/016/017/018 contract routes; C32-01/G37-03/SG-05/DEC-019/BLK-002; P00-EXIT-009/011; actual evidence NONE RECORDED | Contract-level fixture/oracle and source-example correction can be qualified when actually executed; actual seed, report query, CSV/browser/edge and measured workload/recovery remain NOT RUN. Any open report-only portion stays explicit. | Execute/verify only the actual assigned task with usable producers; do not claim readiness from definition |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P00-S02-T007

**Reconcile environment, operator, security and recovery contract handoffs**

- [ ] P00-S02-T007 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Make selected build/environment/operator/host/observability/recovery interfaces compatible with exact data/API/consistency contracts and staged consumer readiness, without provisioning targets, choosing paid services or claiming qualification.

This is a real planned documentation/contract task, not a completed audit or implementation. It is NOT STARTED and Unassigned. The current one-file request defines it without executing any step or updating any source/control/evidence file. Healthy owning specifications may remain unchanged after an actual documented consistency review; exact contradictions affecting the claimed scope must be resolved in their owners or remain blocked.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included contract outcome | Make selected build/environment/operator/host/observability/recovery interfaces compatible with exact data/API/consistency contracts and staged consumer readiness, without provisioning targets, choosing paid services or claiming qualification. | NFR-001/002/005/011..018; AS-014/015/016/AS-018-C01..C06 contract routes; Q-004/Q-010..012; V35-01..18/V36-01..16 future proof; SG-02/03/06/07/08; DEC-002/003/004/013/016/017 |
| Actual source edits during future authorized execution | Only exact justified owning-spec/consumer reconciliation and named record/evidence updates; T006 specifically owns the known D23 example correction | Source ownership remains D29/D30/D31 and respective domain/testing/operator owners |
| Outside task/current request | No application/source scaffold, database/schema setup, real API/browser/native/host/seed/backup/restore action, new policy/provider/tier or fabricated runtime result | Actual P01-P13 implementation/qualification; current user authorizes this sprint file only |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-001/002/005/011..018; AS-014/015/016/AS-018-C01..C06 contract routes; Q-004/Q-010..012; V35-01..18/V36-01..16 future proof; SG-02/03/06/07/08; DEC-002/003/004/013/016/017 | D03/D04/D12/D13; D29/D30/D31; D32 operator/publication; D34 test/measurement; D35 sections 2-15; D36 sections 2-15; master/schedule staged gates | Exact declared contract-reconciliation/independent content scope | P00-S02-T007-AC-001, P00-S02-T007-AC-002, P00-S02-T007-AC-003, P00-S02-T007-AC-004 | Actual domain/API/UI/native/host/restore implementation and full AS/V/REL qualification remain later |
| NFR-018; AS-018-C07; V33-01/V33-08 scoped planning | D37 section 14; protocol sections 9-11/14; Evidence guide | Real planning associations, correction evidence and truthful remaining scope, not a whole-family/runtime pass | P00-S02-T007-AC-001, P00-S02-T007-AC-002, P00-S02-T007-AC-003, P00-S02-T007-AC-004 | Full application/evidence/release reconciliation remains independently required |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P00-S02-T002 | Entry before this dependent task | Actual usable scoped producer outcome: Verify and reconcile the exact persisted model/primitive/control/index contract against domain and wire representations, leaving one implementable D29 source of storage truth for foundation work. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |
| P00-S02-T004 | Entry before this dependent task | Actual usable scoped producer outcome: Make every D30 endpoint/DTO/query/error/access/recovery projection and its domain/storage/client consumer agree, including fixed demo denial and safe form/query/outcome boundaries. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |
| P00-S02-T005 | Entry before this dependent task | Actual usable scoped producer outcome: Establish a complete coherent D31 consistency contract across all thirteen accepted actions, nonkeyed writers, first provisioning, genuine conflicts and bounded recovery without implementing an unsafe temporary coordinator. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Documents/35_Deployment_and_Environment_Standards.md; Documents/36_Monitoring_Backup_and_Recovery.md | Existing reference/config/operator/tool/procedure sources; actual targets/tools/custody unqualified | Reconcile exact interface/startup/maintenance/security/backup/restore/accepted-tail contracts and actual missing-fact classification | No environment file, cloud resource, credential, backup, restore, incident message or job created |
| Documents/03_Tech_Stack.md; Documents/04_Project_Structure.md; Documents/12_Authentication_Workspace_and_Profile_Spec.md; Documents/13_Security_Privacy_and_Workspace_Isolation.md | Existing selected graph/layout/provision/session source | Trace compile/import/native/fail-closed config/private-owner/session/proxy/security/operator ownership | No automatic dependency refresh, new provider/tier or real private inputs selected |
| D29/D30/D31/D32/D34; master/schedule; DEC/BLK/D37/phase/PROGRESS/HANDOFF; actual evidence | Existing data/wire/consistency/test/ordering and record sources | Preserve one-open-instance/uncertainty/target safety and staged readiness versus earned proof; record scoped reconciliation | T007 does not depend on report-only T006 output, but a foundation consumer still needs every relevant verified test/fixture clause |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume T002/T004/T005 actual data/wire/consistency baselines. Trace selected D03/D04 build/package/runtime/import/explicit setup interfaces into D35 without choosing new versions or claiming install/native success.
2. Compare finite environment/secret/target/proxy/HTTPS/session/cookie/rate/transport/pool/health/static/CSV constraints with D12/D13/D29/D30/D31. Actual accounts/origins/regions/currencies/keys/cost/quotas are facts to establish securely at their stage, not default guesses.
3. Verify explicit idempotent schema setup, owner provisioning/recovery and sample plan/apply/verify/reset/publication interfaces remain separate from import/install/startup/request side effects, preserve existing private credentials/records and use correct ownership/authorizations.
4. Review one-open-instance maintenance/drain/compatible rollback/incompatible-schema refusal and restart/lost-response behavior. Process-local permits/limits do not authorize overlapping admitting instances or fake rollback.
5. Trace D36 safe logs/health/attended cadence/retention, supported native target/file/tool guards, quiesced consistent capture, protected two-copy/key custody, clean restore/raw metadata/I36 reconciliation, session/security preparation, accepted physical-tail and timed promotion requirements.
6. Classify SG-07/08 readiness before each procedure versus actual earned host/restore/security/tail results before acceptance. Successful restore is not a prerequisite to starting its own rehearsal; selected 24h RPO/4h RTO are objectives, not measured guarantees or lost-tail permission.
7. Reconcile actual interface/source conflicts in owners and record precise unqualified facts/consumer stages. Run the four independent content checks and bind scoped evidence. No remote/native/runtime/backup command or external research/purchase is executed by this document task; current official facts are verified when later actual reliance/selection requires them.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P00-S02-T007-AC-001 | Build/config/access/transport/operator source interfaces are compared | Selected source graph, finite validation/protected inputs and exact explicit setup/provision/seed/recovery contracts agree without startup side effects or guessed target/private values | D03/D04/D12/D13/D35/D29-D32 | P00-S02-T007-VERIFY-001 |
| P00-S02-T007-AC-002 | Maintenance/rollback/host admission/recovery contracts are traced | One open admitting instance, bounded transport/cleanup and truthful uncertain intent survive the documented rollout; no permissive paid/provider/security workaround | D31/D35; DEC-016 | P00-S02-T007-VERIFY-002 |
| P00-S02-T007-AC-003 | D36 capture/custody/restore/security/tail/time/retention requirements are compared | Supported guarded tools/two copies/clean restore/I36/security/accepted-tail and full timing are coherent with data/accepted history; dump/old-prefix/health does not qualify reopening | DEC-017; D35/D36; AS-018 contract contribution | P00-S02-T007-VERIFY-003 |
| P00-S02-T007-AC-004 | Staged readiness and actual source verdict are recorded | Missing input/target facts remain precise/unqualified, earned success is not its own procedure entry condition, and no host/native/backup/restore/runtime PASS is claimed | SG-07/08; BLK-003..006 | P00-S02-T007-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P00-S02-T007-VERIFY-001 - Config/build/operator interface crosswalk | P00-S02-T007-AC-001; exact source/criterion/contract branch above | Independent D03/D04/D12/D13/D29-D35 definitions; read-only/static/content/arithmetic layer on actual source context | Finite compatible fail-closed source contracts and explicit trusted operations, no invented runtime context | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |
| P00-S02-T007-VERIFY-002 - One-open-instance/transport/rollback/uncertainty audit | P00-S02-T007-AC-002; exact source/criterion/contract branch above | D31/D35/D36 source sequencing and exact accepted history constraints; read-only/static/content/arithmetic layer on actual source context | No overlapping admission, unsupported rollback or timeout-as-no-effect rule | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |
| P00-S02-T007-VERIFY-003 - Capture/restore/security/tail/objective audit | P00-S02-T007-AC-003; exact source/criterion/contract branch above | D36 all required source procedures against D29/D31/D34/D35; read-only/static/content/arithmetic layer on actual source context | No dump-only recovery proof, lost accepted-tail waiver or unmeasured guarantee | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |
| P00-S02-T007-VERIFY-004 - Stage/remaining-facts/source-correction review | P00-S02-T007-AC-004; exact source/criterion/contract branch above | SG-02/03/06/07/08, DEC/BLK and actual scoped source changes; read-only/static/content/arithmetic layer on actual source context | Readiness enables its own procedure, results earned later; no secrets/new provider/purchase or qualification invented | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical P00-S02-T007 block / derived index | Actual owner/claim/state/source outcome/assertions/evidence and checked completion only when full task scope passes | Real P00-S02-T007-AC/VERIFY results and existing safe proof | PLANNED; this authoring executes none of it |
| Owning source specifications / DECISIONS_LOG / BLOCKERS_AND_OPEN_QUESTIONS | Only actual justified correction with rationale/context and exact condition-specific reconciliation; healthy sources need no rewrite | Real source diff/verified consistency observations, existing DEC/BLK/G37 and remaining scope | PLANNED; no source correction or issue closure by current request |
| P00 phase / Documents/37_Requirements_Traceability_Matrix.md | Actual S02 contribution/phase-exit impact and real supporting source/criterion/assertion/evidence association | Preserve primary application/P10/runtime/host task/tests UNBOUND/NOT RUN where absent | PLANNED; no premature full P00/criterion/V/G11/REL completion |
| PROGRESS.md / HANDOFF.md | Actual inventory/state/branch/change context, completed/pending checks, blockers and exact next consumer readiness during execution | Actual existing task/evidence references; no fake external task ID, Git revision or target | PLANNED; current request updates neither |
| Evidence/ actual authorized task-run record | Independent source/content/arithmetic/reconciliation observation with safe metadata and actual artifacts only | Primary actual task P00-S02-T007 under Evidence guide; no placeholder run pack | NONE RECORDED; required qualification NOT RUN |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | Not executed; task definition authored only | P00-S02-T007-AC/VERIFY references above | Expected assertions planned; no actual audit/source correction/run observation | NOT RUN | NONE RECORDED; verify real prerequisites and authority before claim |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Actual dependent S02 task(s), following declared graph | No earned task outcome recorded; NOT STARTED | NFR-001/002/005/011..018; AS-014/015/016/AS-018-C01..C06 contract routes; Q-004/Q-010..012; V35-01..18/V36-01..16 future proof; SG-02/03/06/07/08; DEC-002/003/004/013/016/017; actual evidence NONE RECORDED | Compatible source interfaces support relevant P01/P02 implementation and later P13 operator qualification. All real target/native/security/custody/host/restore/timing evidence remains unqualified. | Execute/verify only the actual assigned task with usable producers; do not claim readiness from definition |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P00-S02-T008

**Verify the integrated contract baseline and scoped P01/phase handoff**

- [ ] P00-S02-T008 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Independently reconcile earned S02 source/contract/fixture/operator outcomes, actual evidence and P00 records, distinguishing full sprint/phase completion from a narrower verified foundation handoff.

This is a real planned documentation/contract task, not a completed audit or implementation. It is NOT STARTED and Unassigned. The current one-file request defines it without executing any step or updating any source/control/evidence file. Healthy owning specifications may remain unchanged after an actual documented consistency review; exact contradictions affecting the claimed scope must be resolved in their owners or remain blocked.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included contract outcome | Independently reconcile earned S02 source/contract/fixture/operator outcomes, actual evidence and P00 records, distinguishing full sprint/phase completion from a narrower verified foundation handoff. | NFR-018/AS-018-C07 planning contribution; V33-01/V33-08 scoped evidence; P00-EXIT-001..012; P00-S02-EXIT-001..010; REL-001/031/032 later release scope; protocol completion |
| Actual source edits during future authorized execution | Only exact justified owning-spec/consumer reconciliation and named record/evidence updates; T006 specifically owns the known D23 example correction | Source ownership remains D29/D30/D31 and respective domain/testing/operator owners |
| Outside task/current request | No application/source scaffold, database/schema setup, real API/browser/native/host/seed/backup/restore action, new policy/provider/tier or fabricated runtime result | Actual P01-P13 implementation/qualification; current user authorizes this sprint file only |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018/AS-018-C07 planning contribution; V33-01/V33-08 scoped evidence; P00-EXIT-001..012; P00-S02-EXIT-001..010; REL-001/031/032 later release scope; protocol completion | Actual S01/S02 task evidence/changes; parent P00 phase; D37 section 14; DEC/BLK/progress/handoff/Evidence/REL owners; master/schedule consumed-scope rule | Exact declared contract-reconciliation/independent content scope | P00-S02-T008-AC-001, P00-S02-T008-AC-002, P00-S02-T008-AC-003, P00-S02-T008-AC-004 | Actual domain/API/UI/native/host/restore implementation and full AS/V/REL qualification remain later |
| NFR-018; AS-018-C07; V33-01/V33-08 scoped planning | D37 section 14; protocol sections 9-11/14; Evidence guide | Real planning associations, correction evidence and truthful remaining scope, not a whole-family/runtime pass | P00-S02-T008-AC-001, P00-S02-T008-AC-002, P00-S02-T008-AC-003, P00-S02-T008-AC-004 | Full application/evidence/release reconciliation remains independently required |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| P00-S02-T001 | Entry before this dependent task | Actual usable scoped producer outcome: Establish that the consumed S01 scope/owner/criterion/decision/control baseline is actually verified and usable, and select the precise S02 contract audit boundary without treating authored tasks as completed producers. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |
| P00-S02-T002 | Entry before this dependent task | Actual usable scoped producer outcome: Verify and reconcile the exact persisted model/primitive/control/index contract against domain and wire representations, leaving one implementable D29 source of storage truth for foundation work. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |
| P00-S02-T003 | Entry before this dependent task | Actual usable scoped producer outcome: Establish a coherent domain-state/source/effect contract across masters, purchase, sales, fulfillment, transfer and count behavior without inventing enums, partial workflows or another stock truth. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |
| P00-S02-T004 | Entry before this dependent task | Actual usable scoped producer outcome: Make every D30 endpoint/DTO/query/error/access/recovery projection and its domain/storage/client consumer agree, including fixed demo denial and safe form/query/outcome boundaries. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |
| P00-S02-T005 | Entry before this dependent task | Actual usable scoped producer outcome: Establish a complete coherent D31 consistency contract across all thirteen accepted actions, nonkeyed writers, first provisioning, genuine conflicts and bounded recovery without implementing an unsafe temporary coordinator. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |
| P00-S02-T006 | Entry before this dependent task | Actual usable scoped producer outcome: Make the selected fixture/seed/report/verification contracts legally reproducible and independent, including the specific owning D23 C32-01 correction during authorized task execution while preserving unrun actual report/seed/client/host checks. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |
| P00-S02-T007 | Entry before this dependent task | Actual usable scoped producer outcome: Make selected build/environment/operator/host/observability/recovery interfaces compatible with exact data/API/consistency contracts and staged consumer readiness, without provisioning targets, choosing paid services or claiming qualification. | NOT RUN; producer evidence NONE RECORDED | Verify consumed assertions/context and any relevant remaining contradiction | Do not start from index/name/date; wait for usable actual capability |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| This sprint; P00-S01_Requirements_Scope_and_Open_Decisions.md; 00_Phase_Plan.md | Canonical planning tasks/exits; all initially NOT STARTED | Review actual producer evidence, exact P00 exits and own assertions; finalize task/sprint/phase only after required scope passes | No prerequisite that T008/sprint/phase already be DONE before the review |
| Documents/37_Requirements_Traceability_Matrix.md; affected D12-D36 owning sources | Existing exact contracts/association source | Verify source changes and actual supporting task/criterion/branch/evidence links; preserve later actual test/runtime fields UNBOUND/NOT RUN | No whole application/criterion/V/G11/REL completion from contract review |
| PROGRESS.md; HANDOFF.md; DECISIONS_LOG.md; BLOCKERS_AND_OPEN_QUESTIONS.md; actual task evidence | Existing controls and no run artifacts until execution | Reconcile real inventory/state/revision/context/source corrections/remaining holds and exact next consumer readiness | No automatic P01 phase/sprint/scaffold/branch/target creation |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume actual S01 and T001-T007 required outcomes/evidence, including source diffs and remaining stage-specific limitations, not mere checkboxes or authored text. Independently review full domain/data/wire/consistency/fixture/operator coverage.
2. Verify all required S02 local assertions/integration checks and every P00 exit applicable to full completion. Missing/failed required in-sprint source correction or proof keeps full S02/T008/P00 completion open; do not lower scope to call DONE.
3. Separately evaluate a specifically requested foundation consumer's exact verified contract needs. A report-only C32-01 hold need not stop unrelated tooling, but every data/wire/mutation/config/test-harness clause actually consumed must be proven usable. Record qualified source/producer evidence and remaining scope explicitly; do not mark unfinished producer tasks or the phase DONE.
4. For the default full completion path, reconcile actual D23 source-correction context and all other required contract changes/DEC/BLK dispositions; preserve future P10 task/runtime and host/restore assertions if still absent. No invented task/artifact/family PASS fills a gap.
5. Update D37 real supporting planning associations, sprint/phase/progress summaries and HANDOFF actual branch/worktree/revision or precise uncommitted context, completed/pending checks, exact blocker and next action. No automatic P01-S01-T001 or other uncreated external task is assigned.
6. Run T008's four independent integration/evidence/state/handoff checks. Own checks and required record updates earn T008's result; then derive final sprint/phase state, preserving valid prior evidence and remaining non-P00 implementation/qualification.
7. Report only the earned scoped baseline or actual full P00 planning completion with limitations. Application/native/browser/host/restore and full AS/V/release remain unverified; continue other work only within actual user authority.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P00-S02-T008-AC-001 | Actual S01 and required T001-T007 source outcomes are reviewed | Every required contract/source/fixture/operator correction and independent content assertion for full S02 scope is proven or remains precisely open; no task/family ratio hides missing proof | S02/P00 full-scope exits | P00-S02-T008-VERIFY-001 |
| P00-S02-T008-AC-002 | Actual source/DEC/BLK/D37/phase/progress/handoff evidence is reconciled | Recorded source changes, scope, task state/checkbox/index and actual associations agree; no future runtime/test/report/host task or full application acceptance is invented | Protocol/D37/Evidence; NFR-018 planning | P00-S02-T008-VERIFY-002 |
| P00-S02-T008-AC-003 | A specific P01 consumer is considered | Full completion or a clearly bounded verified foundation handoff is distinguished from unresolved report-only scope; every truly consumed contract and actual next task readiness is checked | P00-GATE-003 / EXIT-012; master scoped dependency | P00-S02-T008-VERIFY-003 |
| P00-S02-T008-AC-004 | The final review itself is executed | Own checks/updates earn T008 then derived sprint/phase verdict without self-completion prerequisites, hidden required follow-up or automatic P01 creation/action | P00 exits; S02 exits; authorization boundary | P00-S02-T008-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P00-S02-T008-VERIFY-001 - Full contract/source outcome integration review | P00-S02-T008-AC-001; exact source/criterion/contract branch above | Independent actual S01/S02 assertions/diffs against domain/D29-D36/P00 owners; read-only/static/content/arithmetic layer on actual source context | All required full-sprint sources/procedures agree or exact failing/unrun acceptance remains open | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |
| P00-S02-T008-VERIFY-002 - Actual evidence/record/state/privacy review | P00-S02-T008-AC-002; exact source/criterion/contract branch above | Existing artifacts/context and canonical task/phase/D37/DEC/BLK/progress/handoff; read-only/static/content/arithmetic layer on actual source context | No false source reconciliation, lost failure/uncertainty, duplicate checkbox or fake runtime/family result | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |
| P00-S02-T008-VERIFY-003 - Foundation consumer scope/next-action audit | P00-S02-T008-AC-003; exact source/criterion/contract branch above | Actual verified source/producer evidence and P01 file/task availability; read-only/static/content/arithmetic layer on actual source context | Report-only hold does not create unrelated halt, but no needed harness/data/wire/control/config clause is bypassed or next task guessed | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |
| P00-S02-T008-VERIFY-004 - Own-finalization/full-phase/release boundary audit | P00-S02-T008-AC-004; exact source/criterion/contract branch above | T008 own checks/update order plus actual S01/S02/P00 exits and current authority; read-only/static/content/arithmetic layer on actual source context | Full P00 only when all required scope passes; no already-DONE prerequisite or app/release/operational permission inferred | NOT RUN | NONE RECORDED; no actual execution revision/environment/date attested | Perform real scoped document procedure when authorized; no application/native/host/restore/family PASS |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This canonical P00-S02-T008 block / derived index | Actual owner/claim/state/source outcome/assertions/evidence and checked completion only when full task scope passes | Real P00-S02-T008-AC/VERIFY results and existing safe proof | PLANNED; this authoring executes none of it |
| Owning source specifications / DECISIONS_LOG / BLOCKERS_AND_OPEN_QUESTIONS | Only actual justified correction with rationale/context and exact condition-specific reconciliation; healthy sources need no rewrite | Real source diff/verified consistency observations, existing DEC/BLK/G37 and remaining scope | PLANNED; no source correction or issue closure by current request |
| P00 phase / Documents/37_Requirements_Traceability_Matrix.md | Actual S02 contribution/phase-exit impact and real supporting source/criterion/assertion/evidence association | Preserve primary application/P10/runtime/host task/tests UNBOUND/NOT RUN where absent | PLANNED; no premature full P00/criterion/V/G11/REL completion |
| PROGRESS.md / HANDOFF.md | Actual inventory/state/branch/change context, completed/pending checks, blockers and exact next consumer readiness during execution | Actual existing task/evidence references; no fake external task ID, Git revision or target | PLANNED; current request updates neither |
| Evidence/ actual authorized task-run record | Independent source/content/arithmetic/reconciliation observation with safe metadata and actual artifacts only | Primary actual task P00-S02-T008 under Evidence guide; no placeholder run pack | NONE RECORDED; required qualification NOT RUN |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | Not executed; task definition authored only | P00-S02-T008-AC/VERIFY references above | Expected assertions planned; no actual audit/source correction/run observation | NOT RUN | NONE RECORDED; verify real prerequisites and authority before claim |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Planned P01-S01/P01-S02 or specifically authorized consumer; external task ID UNBOUND | No earned task outcome recorded; NOT STARTED | NFR-018/AS-018-C07 planning contribution; V33-01/V33-08 scoped evidence; P00-EXIT-001..012; P00-S02-EXIT-001..010; REL-001/031/032 later release scope; protocol completion; actual evidence NONE RECORDED | After actual full checks/updates, S02 and P00 planning may complete; otherwise preserve exact open scope. A separately qualified relevant foundation handoff can proceed only with actual ready task and authorization, without falsely closing full sprint/phase or runtime/release obligations. | Read/author actual consumer context within authorization; full or bounded handoff must be truthful |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

## 7. Sprint integration and verification

Task-level checks stay with their task blocks. This register owns additional cross-task/integration assertions and points to task results without duplicating their independent completion controls.

Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), appropriate domain fixtures and the relevant [35 environment](../../35_Deployment_and_Environment_Standards.md)/[36 operations](../../36_Monitoring_Backup_and_Recovery.md) procedures. Test boundaries match the actual change; no application run is invented for documentation-only work.

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| P00-S02-VERIFY-001: real prerequisite/source context | T001 own assertions; S01 proof; S02-ENTRY-003 | Independent actual source/evidence and current instruction/Git/context comparison | Consumed S01 ready or exact condition retained; no derived execution from a filename | NOT RUN | NONE RECORDED; source S01 still NOT STARTED |
| P00-S02-VERIFY-002: data/state/representation crosswalk | T002/T003 own assertions; D29/domain/D30/D31 | Independent complete model/primitive/index/state/source/effect/history source inventory | No incompatible primitive, state, snapshot, identity, nullable/revision, archive/plan or physical/commitment rule | NOT RUN | NONE RECORDED; actual storage/DB validation remains later |
| P00-S02-VERIFY-003: exact API/access/client boundary | T004 own assertions; D06/D07/D12/D13/D23-D30 | Independent endpoint/DTO/query/error/auth/demo and route/form/outcome source crosswalk | No orphan/mismatched consumer contract, new status or leaked private/demo authority | NOT RUN | NONE RECORDED; no HTTP/browser/session result |
| P00-S02-VERIFY-004: mutation/actions/uncertainty completeness | T005 own assertions; all section 3.1 values plus nonkeyed/provision boundaries | Independent D29/D30/D31/domain/operator writer inventory and exact accepted identities/controls/retry/read/cleanup promises | All thirteen accepted values and affected nonkeyed writers coherent; no unsafe false rollback/key/TTL/runner behavior | NOT RUN | NONE RECORDED; real race/fault/rollback/recovery NOT RUN |
| P00-S02-VERIFY-005: legal fixture/report correction/proof methods | T006 own assertions; D23/D29/D32/F34-09/D34 | Actual owning D23 diff and independent 10-3-0=7 / 2-0-0=2 arithmetic, legal states, method/layer/source checks | Incoming9/two receivable POs with excluded zeros; exact fixture/measurement/layer policy intact; no premature report/runtime/issue pass | NOT RUN | NONE RECORDED; no D23 edit by current request |
| P00-S02-VERIFY-006: operator/host/recovery compatibility | T007 own assertions; D03/D04/D12/D13/D29-D36; SG-07/08 | Independent config/explicit setup/session/one-open-instance/capture/restore/security/tail source contract review | Readiness and earned results correctly staged, exact preserved history/security/time bounds, no guessed resources or guarantee | NOT RUN | NONE RECORDED; all actual native/host/backup/restore results remain unqualified |
| P00-S02-VERIFY-007: source/evidence/phase-record integration | T008 own assertions; actual S01/S02/P00/D37/control owners | Actual required source changes and safe evidence/state/association/remaining-scope review | Full required scope passes before full task/sprint/phase DONE; no fake source correction, artifact, global criterion or runtime pass | NOT RUN | NONE RECORDED; no sibling updated by this authoring |
| P00-S02-VERIFY-008: scoped P01 handoff and self-finalization | T008 AC-003/004; section 3.3; P00-GATE-003/EXIT-012 | Actual consumer contract needs, qualified producer clauses, first missing actual task/context and review sequence | Bounded handoff bypasses no needed contract, report-only hold creates no unrelated halt, own review earns final outcome without self-prerequisite | NOT RUN | NONE RECORDED; actual P01 task ID UNBOUND |

All unrun checks remain NOT RUN and evidence NONE RECORDED. Planned commands/test paths are labeled planned. Inspect actual manifests/scripts/fixtures before execution; a command exit or screenshot alone is not the required assertion.

Mocks cannot establish real replica-set atomicity/races, native browser/AT/host behavior, complete edge CSV bytes or recoverable backups. Retain actual context/limitations and preserve FAIL history when fixing/rerunning.

## 8. Sprint exit acceptance

These are sprint gates, not duplicate atomic task checkboxes. Refine the concrete outcome and add any independent integration exit required by the master/phase.

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P00-S02-EXIT-001 | The relevant domain/data/wire/consistency/fixture/operator contract baseline is coherent in its owning sources, independently content-verified and ready for exact authorized consumers, with source corrections/remaining scope and actual next task/context stated truthfully | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P00-S02-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P00-S02-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P00-S02-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P00-S02-EXIT-005 | Every relevant primitive/model/index/state/snapshot/source/effect/currency/archive/plan contract has one compatible owner and no unresolved contradiction affecting claimed consumption | T002/T003 actual checks; D29/domain/D30/D31 | NONE RECORDED | NOT RUN | Complete independent source crosswalk/reconciliation; no DB/runtime pass |
| P00-S02-EXIT-006 | Exact API/access/demo/query/DTO/error/recovery/client form/cache/outcome promises agree with data/domain/consistency owners and include every required denial branch | T004 checks; D06/D07/D12/D13/D23-D30 | NONE RECORDED | NOT RUN | Reconcile actual source/consumer mismatches; API/browser proof remains later |
| P00-S02-EXIT-007 | All thirteen accepted values and every affected nonkeyed/current-user/workspace/operator writer/first provisioning are consistently classified under genuine controls, atomic units, exact keys/canonical intent, bounded sequential retries and truthful uncertainty | T005 checks; D29/D30/D31/D07/D35/D36 | NONE RECORDED | NOT RUN | No omitted writer, unsafe temporary accepted effect, duplicate engine or no-effect inference |
| P00-S02-EXIT-008 | Legal seed/fixture/report/measurement proof contracts agree, and full T006 source scope includes actual D23 correction of BOTH eligible PO inputs to open7+open2=9, with exact remaining P10 issue/runtime associations preserved | T006 checks; DEC-019/BLK-002/C32-01; D29/D32/F34-09 | NONE RECORDED | NOT RUN | Correct owning D23 during authorized task execution; no fake source/runtime closure. Report-only remaining scope may permit narrower verified foundation handoff, not full sprint DONE |
| P00-S02-EXIT-009 | Selected build/config/explicit operator/one-open-instance/host/backup/restore/security/tail interfaces agree and separate concrete readiness from earned qualification without new private/provider facts or circular prerequisites | T007 checks; D35/D36; SG-07/08 | NONE RECORDED | NOT RUN | Resolve actual source conflicts and retain exact unqualified target/custody/results; no operational action here |
| P00-S02-EXIT-010 | T008 actual evidence/state/record review proves the full required S01/S02/P00 planning verdict or an honestly incomplete/bounded handoff, without claiming unfinished tasks/phase DONE, unbound consumer readiness or runtime/release acceptance | T008 checks; P00-EXIT-001..012; protocol/D37 | NONE RECORDED | NOT RUN | Own assertions/updates earn final outcome; no already-DONE prerequisite or automatic P01 creation |

A sprint is DONE only when its required exits pass; tasks, sprint, phase, requirement and release are different scopes. A component handoff does not globally verify later host/recovery/consumer assertions. Required FAIL/NOT RUN or unsafe unresolved effects stay open.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / task or exit link | Actual artifact/evidence |
| --- | --- | --- | --- |
| This sprint's eight canonical task definitions | AUTHORED by current request; all NOT STARTED | Exact stable IDs, dependencies/files/steps/AC/procedures/evidence/records; sole checkbox each | This file only; no execution proof |
| Verified S01 consuming context and exact data/domain/wire/consistency source baseline | PLANNED actual T001-T005 outcomes; sources exist | Independent real content checks and justified owning corrections; all required runtime scope remains later | NONE RECORDED; actual source changes not performed |
| D23 legal incoming9 illustration and fixture/report/proof source coherence | PLANNED T006 outcome; D23 remains uncorrected now | Both eligible source inputs corrected with legal state/history and exact issue/context limits; no metric-policy change | NONE RECORDED; correction not executed by this request |
| Compatible build/environment/operator/recovery source handoff | PLANNED T007 outcome | Concrete interface consistency and staged unqualified-facts routing; no provider/runtime/restore proof inferred | NONE RECORDED |
| Actual safe contract/content evidence and reconciled D37/phase/control associations | PLANNED future task execution only | Real assertions/source context and required task/phase/progress/handoff/DEC/BLK updates agree | No sibling or evidence record created now |
| Full P00 planning verdict or separately bounded verified foundation handoff | PLANNED T008 review; actual P01 tasks uncreated | Required full scope completed only with proof; scoped consumer gets exact usable contracts plus explicit remaining prerequisites | Atomic P01 associations UNBOUND; application/release NOT RUN |

| Receiving phase/sprint/task | Earned interface/data/behavior boundary | Producer evidence/contract | Remaining integration/host/recovery owner and state | Exact next action |
| --- | --- | --- | --- | --- |
| Planned [P01-S01](../Phase_01_Foundation_and_Tooling/P01-S01_Repository_Tooling_and_Application_Scaffolds.md) | Relevant scoped graph/layout/contracts/config definitions can be qualified only by actual S02 source evidence; no scaffold/install capability exists | T001-T005/T007 and any consumed T006 test clauses; actual proof NONE RECORDED | Actual P01 task ID UNBOUND; runtime/native/build remain unimplemented/unqualified | Read/author actual consumer context within scope; preserve master/phase readiness and section 3.3, no guessed task or automatic code |
| Planned [P01-S02](../Phase_01_Foundation_and_Tooling/P01-S02_Database_Replica_Set_and_Test_Infrastructure.md) | Exact D29 constraints/wire/consistency/safe test-target method contract, not an established replica set | Relevant T002-T007 verified source clauses and actual consumer dependency proof | Actual DB/setup/fixture/tool proof NOT RUN; report-only hold cannot excuse a needed harness/source condition | Verify every actually consumed safe data/test/config clause before affected work; no private/deployed fixture fallback |
| P02 shared access/mutation/plan and later P04/domain consumers | Contract/source ownership and earliest safe service/accepted runner boundaries only | D12/D24/D29-D31, T003/T004/T005/T007; master supporting order | Actual services/transactions/current-owner checks/UI/recovery and every consumer test remain NOT RUN | Build the one authoritative producer before its consumer; no temporary unsafe writer/duplicate service |
| Affected P10 reports, P11 sample/public and P12/P13 qualification | Legal source/oracle/seed/proof/host/recovery interfaces only, earned if actual T006/T007 checks pass | Actual D23 correction/evidence and D32-D36 source contracts; currently NONE RECORDED | Real query/export/seed/AT/browser/native/host/backup/restore/security/tail work remains required | Bind actual downstream tasks/assertions when authored; do not globally close issue/runtime/family scope |
| Full P00/requirement/release roll-up | Only actual full planning outcomes or clearly bounded source proof can be accepted | T008 plus actual S01/S02/P00 exits and D37/control evidence | No AS/V/G11/REL/application completion from source consistency alone | Reconcile actual task/phase/record state; no missing required result or unknown intent concealed |

Do not hide a missing prerequisite to safely consume the claimed handoff. Planned downstream locators are labeled, actual absent associations remain UNBOUND and unqualified branches remain NOT RUN. Preserve exact shared contracts and source/history identity.

## 10. Risks, decisions, blockers and records

| Issue/decision reference or precise risk | Affected task/gate/criterion | Required resolution / owning record | Actual state and next action |
| --- | --- | --- | --- |
| Unexecuted S01 / BLK-001 / SG-01 | S02 entry and T001 | Existing S01 tasks are NOT STARTED; require actual consumed outputs/evidence before dependent execution | No S02 task claimed; this authoring is allowed without executing S01 |
| D29/D30/D31/domain drift or duplicated contract truth | T002-T005 / P00-EXIT-009 | Resolve exact affected owning sources/consumers and record real rationale/context, not a copied schema/API/stock engine | Source contracts exist; no actual reconciliation result claimed |
| C32-01 / DEC-019 / BLK-002 / SG-05 | T006 / S02-EXIT-008 / later AS-013-C01 | Correct BOTH eligible PO inputs in owning D23 during actual execution; preserve legal source/history/incoming9 and remaining issue/actual P10 associations | REQUIRED; current request applies no correction. Narrow verified foundation scope may continue without false full completion |
| Unsafe writer omission or uncertain outcome hidden by retry | T005 / early actual P02/P04 consumers | Classify all accepted/nonkeyed/provision/operator boundaries, exact genuine conflict/atomic/key/replay/body/commit/cleanup semantics | Real implementation/race/recovery NOT RUN; no new key or reconstructed intent |
| Fixture/helper/mock/local proof mistaken for real qualification | T006/T007/T008; BLK-004..007 | Keep exact independent layer/oracle/context and actual test/source/evidence associations distinct | No DB/browser/AT/host/restore guarantee, no planned artifact as existing proof |
| Protected input/target/custody or paid-tier assumption | T007; BLK-003/005/006; SG-07/08 | Use exact stage-specific protected facts and supported procedures; readiness before action and earned results before acceptance | Unqualified; no secrets/provider/region/cost choice or operational action here |
| Circular finalization or broad scope drift | T008/full phase and scoped P01 handoff | Own review earns final outcome; full required acceptance retained, narrower handoff names every consumed verified clause and actual consumer readiness | No full sprint/phase DONE from partial proof and no automatic P01 task/scaffold/branch/target |

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md) and [handoff](../HANDOFF.md) as their owners. This table links sprint impact; it is not another tracker.

During authorized implementation, update actual task/phase summaries, document 37, affected contracts and existing records under the protocol. Preserve unrelated changes and valid evidence. Reforecast central assumptions when justified instead of dropping acceptance to meet a window.

A request to author this sprint file alone writes only this file. It creates no phase/control/test/evidence/source/configuration file, performs no operational action and does not check a task. Application execution and any external/destructive action follow actual authorization.

The final [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) remains a separate evidence gate; authored task definitions and sprint completion do not establish release readiness.


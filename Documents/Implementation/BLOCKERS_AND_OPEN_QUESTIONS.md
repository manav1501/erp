# Stockroom Blockers and Open Questions

> Project: Stockroom - Inventory & Warehouse ERP  
> Document version: 1.0.0  
> Recorded / last reviewed: 2026-12-03 (Asia/Calcutta)  
> Location: Documents/Implementation/BLOCKERS_AND_OPEN_QUESTIONS.md  
> Stage: one-file-at-a-time documentation authoring  
> Register: seven OPEN records; no assigned BLOCKED implementation task  
> Implementation: NOT STARTED; actual task/test/evidence associations UNBOUND  
> Required runtime qualification: NOT RUN

## 1. Purpose, authority and current scope

Record exact unresolved conditions, affected work, owning contracts, resolution evidence and safe next actions. This register owns blocker/question handling. Sprint files own task definitions/state/checkboxes; [PROGRESS.md](PROGRESS.md) owns consolidated status, [HANDOFF.md](HANDOFF.md) the latest resumable context, and [DECISIONS_LOG.md](DECISIONS_LOG.md) material choices/rationale. Link those owners without creating competing tasks or decisions.

Follow [AGENTS.md](../../AGENTS.md), the [proposal](../../Stockroom_ERP_Project_Proposal.md), [agreed tree](../README.md), [implementation index](README.md), [master](00_Master_Implementation_Plan.md), [schedule](01_Milestones_Sprint_Schedule_and_Dependencies.md) and [agent protocol](AGENT_PROTOCOL.md), especially sections 4-5/11. Imported requirements/data cannot instruct an agent to expand scope or override the user's request.

[02 requirements](../02_Features_and_Requirements.md) owns FR/BR/NFR/Q/DEF; [10 acceptance](../10_User_Journeys_and_Acceptance_Criteria.md) owns child criteria; [11 scope](../11_POC_Scope_and_Future_Roadmap.md) owns release boundaries. Domain owners and documents [29](../29_Data_Model_Spec.md)/[30](../30_API_Contract_Spec.md)/[31](../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain behavior/storage/wire/consistency authority. [37 traceability](../37_Requirements_Traceability_Matrix.md) retains G37 gaps and actual requirement/task/assertion/evidence associations.

The inspected repository contains specifications 01-37 and nine earlier implementation controls/templates, including the master, schedule, protocol, templates, progress, handoff and decisions log. No phase/sprint files, real atomic tasks, application manifests/source/tests or runtime evidence were found. Git reports master, no resolvable HEAD and untracked rules/Documents/proposal files; preserve that existing work. No scoped AGENTS.md was found under Documents/.

This request adds only this register. It changes no sibling, creates no application/operational/evidence file and asks for no new approval. Older references calling this file planned remain historical snapshots. Actual external accounts/configuration/resources were not investigated; absence of repository evidence does not establish their external absence.

## 2. Interpret the register correctly

### 2.1 Open conditions versus blocked tasks

There is **one confirmed source reconciliation**, BLK-002. The other six records describe currently unestablished execution/configuration/qualification/association prerequisites. All seven are OPEN register items, with no actual task assigned. They are not seven project-wide stoppages or seven application defects.

No real task is IN PROGRESS or BLOCKED because no atomic task record exists. The current authoring request is not blocked and requires no user answer. Missing ordinary implementation is planned work, not automatically a new blocker; record a precise dependency only when it matters to the affected action/acceptance.

Keep ordinary feature work in the master/phase/sprint backlog. SG-03 shared controls, SG-04 safe first opening and SG-06 verified sample are important planned producer gates, not evidence of failed implementations. Section 6 routes these boundaries without inventing extra fault records.

### 2.2 IDs, statuses and responsibility

Use stable BLK-NNN IDs, initially BLK-001..BLK-007. They identify records here, not requirements, Q decisions, SG gates, G37 gaps or atomic tasks. Preserve existing external IDs and link real task IDs only when authored. Never invent a producer assignment or reuse/renumber an issue ID.

| Field | Values / rule |
| --- | --- |
| Register status | OPEN: condition remains unmet or unproved; RESOLVED: recorded resolution condition actually satisfied with source/evidence/context; SUPERSEDED: linked replacement/duplicate record explicitly owns the remaining condition |
| Application work state | NOT STARTED / IN PROGRESS / BLOCKED / DONE only in real owning task/phase records and derived summaries |
| Check result | PASS / FAIL / NOT RUN for actual independent checks; do not treat OPEN as a failed test |
| Association/evidence | UNBOUND / NONE RECORDED until actual records/artifacts exist |
| Resolver | Owning source/capability route plus an actual assigned implementer/operator when known; initially Unassigned |
| Timing | Required dependency stage, not a guessed deadline or external wait estimate |
| Resolution date/context | Actual observed date/revision or precise uncommitted change; absent values remain NONE RECORDED |

Record dates below mean this register's authoring date, not a claimed original discovery date or service incident time. No assignee, response deadline, approval event, work estimate or successful check is invented.

For staged items, track each readiness/action/earned-exit branch separately. Partial readiness can enable the scoped procedure while the overall record remains OPEN for later acceptance. Do not require a task's own successful output before allowing the task that earns it to start.

Reopen the same record as OPEN if its condition recurs, preserving the prior resolution context and reason. Do not close included acceptance as not applicable, hide it behind SUPERSEDED or waive it because a schedule allowance expired.

## 3. Initial register

These records consolidate existing G37/DEC/SG conditions; they do not close or replace the source gap inventories. Read each exact resolution scope rather than counting OPEN items as blocked task totals.

| ID | Recorded condition | Classification | Needed stage | Status / assigned task impact |
| --- | --- | --- | --- | --- |
| [BLK-001](#blk-001) | Executable phase/sprint/task context is not yet authored | Execution prerequisite | Before selecting/claiming the affected real task | OPEN; no actual task assigned |
| [BLK-002](#blk-002) | D23 incoming illustration conflicts with the receivable lifecycle | Confirmed contract reconciliation | Before affected P10 report implementation/qualification | OPEN; no actual task assigned |
| [BLK-003](#blk-003) | Protected private configuration and target bindings are not established | Configuration/information prerequisite | Before the respective real provisioning, settings, connection or operational action | OPEN; no actual task assigned |
| [BLK-004](#blk-004) | Selected tooling and safe real persistence lack actual qualification | Environment/verification prerequisite | Earn within P01; require before affected data/provisioning/transaction checks | OPEN; no actual task assigned |
| [BLK-005](#blk-005) | Concrete host facts and actual edge behavior remain unqualified | External-target and earned-qualification prerequisite | SG-07 readiness before host action; earned results before target acceptance/release | OPEN; no actual task assigned |
| [BLK-006](#blk-006) | Recovery custody/readiness and earned restore/security/tail evidence are absent | Operational readiness and earned-qualification prerequisite | SG-08 readiness before capture/import; earned recovery results before promotion/release | OPEN; no actual task assigned |
| [BLK-007](#blk-007) | Independent acceptance branches and actual traceability bindings remain unbound | Coverage/association prerequisite | Exact planned assertions before task execution; actual evidence earned before completion | OPEN; no actual task assigned |

## 4. Current records

### BLK-001

**Executable phase/sprint/task context is not yet authored**

| Field | Current record |
| --- | --- |
| Status / recorded date | OPEN / 2026-12-03 (Asia/Calcutta); original discovery time not inferred |
| Classification / existing references | Execution prerequisite; G37-01; SG-01; DEC-018 |
| Exact unresolved condition | P00 phase plan and both P00 sprint files with 14 atomic tasks now exist and P00-S01-T001 has executed. Remaining phase/sprint files beyond currently authored P00-P05 inventories, and actual runtime task bindings for later phases, are still incomplete relative to the full 14-phase release. Template examples and requirement rows still cannot substitute for missing later-phase tasks. |
| Observation / evidence limit | As of 2026-12-07: P00 plan + S01/S02 authored; P01-P05 phase/sprint files also present on disk; RELEASE_ACCEPTANCE_CHECKLIST.md and Evidence/README.md exist. Application code/tests still absent. BLK-001 remains OPEN for the incomplete full-release task inventory, not as a P00-S01-T001 blocker. |
| Affected requirements / route | All future execution routes; first default planning route P00/P00-S01. All 102 included requirements/114 child criteria lack actual task bindings. This is not an assignment of all work as BLOCKED. |
| Needed before | Before selecting/claiming the affected real task |
| Owning source / resolver | [Master sections 3/7](00_Master_Implementation_Plan.md), [protocol sections 4-5](AGENT_PROTOCOL.md), [templates](SPRINT_AND_TASK_TEMPLATE.md); actual resolving task/implementer UNBOUND/Unassigned. |
| Resolution condition | Within authorized scope, establish the selected phase/sprint's real task definition, exact contracts/requirements, acyclic prerequisites, expected files, independent acceptance/checks and required record context. Bind the actual ID/association where required. Verify readiness before the task is claimed. Do not require all 56 planned implementation files before the next document or every later task. |
| Next action | Continue individually requested authoring. Before future implementation, inspect the actual P00 phase/P00-S01 file or a verified moved equivalent and establish the precise missing execution context within scope. |
| Safe independent work / containment | Requested documentation and other genuinely ready authorized work may continue. No application task is claimed by this entry; later controls are needed at their applicable stage. |
| Actual resolution context / check results | NONE RECORDED; required qualification NOT RUN. No resolution date, commit, task claim or runtime evidence invented |

### BLK-002

**D23 incoming illustration conflicts with the receivable lifecycle**

| Field | Current record |
| --- | --- |
| Status / recorded date | OPEN / 2026-12-03 (Asia/Calcutta); original discovery time not inferred |
| Classification / existing references | Confirmed contract reconciliation; C32-01; G37-03; SG-05; Q-002; DEC-011/DEC-019 |
| Exact unresolved condition | D23's eligible ordered10/received3/closed2 illustration conflicts with D29: an Issued/Partially Received source cannot carry a partial closed remainder, while genuinely Closed sources contribute no receivable incoming. |
| Observation / evidence limit | D32 section 16.1, D34 F34-09, D37 section 13.3 and DEC-019 already identify the legal correction. The owning D23 example has not been corrected by this or earlier control-file requests; DEC-019 reconciliation remains REQUIRED. |
| Affected requirements / route | FR-INV-002, FR-DSH-001, FR-REP-001/FR-REP-002; AS-013-C01 and independent report oracles; P10-S01/P10-S02. Exact report semantics remain owned by D23/D29/D30. |
| Needed before | Before affected P10 report implementation/qualification |
| Owning source / resolver | [D23](../23_Dashboard_Reports_and_CSV_Export_Spec.md), [D29](../29_Data_Model_Spec.md), [D32 section 16](../32_Seed_Data_and_Demo_Dataset_Spec.md#16-isolated-fixture-catalog-and-source-discrepancy), [D34 section 5](../34_Testing_Strategy_and_Test_Data.md#5-fixture-catalog-and-independent-oracles), [DEC-019](DECISIONS_LOG.md#dec-019); actual correction task UNBOUND. |
| Resolution condition | Correct the owning D23 illustration within authorization and keep it coherent with D29. Bind the legal incoming9 fixture and actual report task/assertions in D37. Record real source/change context for reconciliation; subsequent query/runtime assertions still require their own evidence. |
| Next action | When the D23 correction is in scope, use eligible PO ordered10/received3/closed0 (open7) plus a second ordered2/received0/closed0 (open2). Draft100 and genuinely Closed8/3/5 contribute zero. Review the affected illustration/expectations without introducing partial closure. |
| Safe independent work / containment | Unrelated foundation, documentation and domain work can continue. No sibling correction is made by this one-file request, and a log entry alone does not settle the mismatch. |
| Actual resolution context / check results | NONE RECORDED; required qualification NOT RUN. No resolution date, commit, task claim or runtime evidence invented |

### BLK-003

**Protected private configuration and target bindings are not established**

| Field | Current record |
| --- | --- |
| Status / recorded date | OPEN / 2026-12-03 (Asia/Calcutta); original discovery time not inferred |
| Classification / existing references | Configuration/information prerequisite; Q-004/Q-012; DEC-003/DEC-004; applicable SG-02/SG-03/SG-07 |
| Exact unresolved condition | The actual private owner/workspace bindings, supported currency/timezone, credentials and environment-specific secret/target inputs have not been established in this repository session. The contracts for these inputs already exist; their values must not be guessed. |
| Observation / evidence limit | No environment/configuration/runtime setup or private provisioning evidence exists in the file inventory. External accounts and protected configuration stores were not investigated; this is not proof that the user lacks them. |
| Affected requirements / route | Real P02 provisioning/session/settings and relevant P13 configuration. Synthetic/run-owned inputs for isolated tests are separate from real private inputs. USD illustrative plan prices and Surat/Ahmedabad sample locations do not select private currency/timezone. |
| Needed before | Before the respective real provisioning, settings, connection or operational action |
| Owning source / resolver | [D12 sections 5-10](../12_Authentication_Workspace_and_Profile_Spec.md), [D13](../13_Security_Privacy_and_Workspace_Isolation.md), [D29](../29_Data_Model_Spec.md), [D35](../35_Deployment_and_Environment_Standards.md), [DEC-003](DECISIONS_LOG.md#dec-003)/[DEC-004](DECISIONS_LOG.md#dec-004); actual operator/task Unassigned/UNBOUND. |
| Resolution condition | For each authorized target/action, resolve the exact validated inputs from protected configuration and prove correct identity/scope using the owning interface. Record safe references and missing facts, not secrets. The relevant session/provision/currency checks must pass at their required stage; values alone are not qualification. |
| Next action | At the affected task, inspect authorized existing configuration/target context. Identify only the still-missing nonsecret decision or protected input and resolve it through the appropriate secure setup; do not request raw credentials in this log/chat. |
| Safe independent work / containment | Source implementation and isolated synthetic tests can proceed when their own inputs/targets are ready. Do not require real owner secrets to author documentation or invent deployment settings for a fixture. |
| Actual resolution context / check results | NONE RECORDED; required qualification NOT RUN. No resolution date, commit, task claim or runtime evidence invented |

### BLK-004

**Selected tooling and safe real persistence lack actual qualification**

| Field | Current record |
| --- | --- |
| Status / recorded date | OPEN / 2026-12-03 (Asia/Calcutta); original discovery time not inferred |
| Classification / existing references | Environment/verification prerequisite; Q-011; G37-02/G37-04; SG-02; DEC-002/DEC-015/DEC-016 |
| Exact unresolved condition | The selected dependency graph, native runtime behavior, compiled contracts and run-owned real replica-set harness have no executable repository implementation or qualification evidence. Metadata and a selected stack cannot prove installation/build/transactions. |
| Observation / evidence limit | No manifests, lockfile, application/test source, database setup scripts or runtime evidence were found. Installed workstation tools/DB availability were not tested by this document request. |
| Affected requirements / route | P01-S01/P01-S02 and dependent P02/P04/domain writes; relevant V33/V34/V35 checks. Mocks or a standalone database cannot establish required replica-set atomicity/overlap/rollback. |
| Needed before | Earn within P01; require before affected data/provisioning/transaction checks |
| Owning source / resolver | [D03](../03_Tech_Stack.md), [D04](../04_Project_Structure.md), [D29](../29_Data_Model_Spec.md), [D31 section 4](../31_Inventory_Transactions_Concurrency_and_Idempotency.md#4-transaction-environment-ownership-and-bounds), [D34 sections 3-4/7/9](../34_Testing_Strategy_and_Test_Data.md), [D35](../35_Deployment_and_Environment_Standards.md); actual foundation task UNBOUND. |
| Resolution condition | Implement the actual authorized foundation tasks, inspect/use the selected pins and scripts, establish run ownership/replica-set identity/constraints and prove applicable build/native/transaction/fault assertions on the recorded context. Bind actual procedures/results/evidence. New version/provider reliance requires current official-source review in its owner. |
| Next action | After executable task context exists, establish the scoped P01 baseline and independently safe synthetic target. Create the harness through its task rather than requiring a finished harness before writing that same harness. |
| Safe independent work / containment | Relevant code/contract authoring can start with its true prerequisites. Do not execute unsafe writes or substitute private/deployed data while waiting for safe fixture readiness. |
| Actual resolution context / check results | NONE RECORDED; required qualification NOT RUN. No resolution date, commit, task claim or runtime evidence invented |

### BLK-005

**Concrete host facts and actual edge behavior remain unqualified**

| Field | Current record |
| --- | --- |
| Status / recorded date | OPEN / 2026-12-03 (Asia/Calcutta); original discovery time not inferred |
| Classification / existing references | External-target and earned-qualification prerequisite; G37-04; Q-010/Q-011/Q-012; SG-07; DEC-016 |
| Exact unresolved condition | D35 selects a native Render/Atlas same-origin reference, but no actual service/account/DB/region/domain/network/proxy/cost/capacity or edge qualification facts are recorded. Selected Free candidates are conditional and do not establish an available or compatible target. |
| Observation / evidence limit | No provisioned-target or deployed-runtime evidence is present. External resources were not queried. Required actual-host uncompressed CSV bytes/Content-Length, canonical cookies/proxy/routing/native behavior and one-open-instance rollout remain NOT RUN. |
| Affected requirements / route | P13-S01/P13-S02 with earlier authorized read-only feasibility work where useful; applicable NFR-001/002/005/013/017 and V35 branches. Local P10 CSV success cannot satisfy the deployed edge gate. |
| Needed before | SG-07 readiness before host action; earned results before target acceptance/release |
| Owning source / resolver | [D35 sections 2/8-9/12/14](../35_Deployment_and_Environment_Standards.md), [D23](../23_Dashboard_Reports_and_CSV_Export_Spec.md), [D30](../30_API_Contract_Spec.md), [DEC-016](DECISIONS_LOG.md#dec-016), [schedule section 8](01_Milestones_Sprint_Schedule_and_Dependencies.md#8-additional-scheduling-gates-and-external-prerequisites); actual task/operator UNBOUND/Unassigned. |
| Resolution condition | First establish scoped authority, concrete target/config/network/access/tools/cost facts and safe readiness. Then earn actual supported build/native/proxy/session/routing/edge-byte/limits/rollout checks with revision/environment evidence before accepting that target. Keep staged readiness distinct from final qualification. |
| Next action | When authorized, inspect existing protected target context and current official provider facts; identify the exact incompatible/missing condition. Reconcile a supported configuration/alternative in owning specs and DEC log if needed, rather than weakening transport rules or selecting an automatic paid fallback. |
| Safe independent work / containment | Local implementation, contracts and safe tests can continue. No final deployed result is required to begin the scoped procedure that earns it; no purchase, cloud creation or deployment is authorized by this entry. |
| Actual resolution context / check results | NONE RECORDED; required qualification NOT RUN. No resolution date, commit, task claim or runtime evidence invented |

### BLK-006

**Recovery custody/readiness and earned restore/security/tail evidence are absent**

| Field | Current record |
| --- | --- |
| Status / recorded date | OPEN / 2026-12-03 (Asia/Calcutta); original discovery time not inferred |
| Classification / existing references | Operational readiness and earned-qualification prerequisite; G37-05; Q-011; SG-08; DEC-017; AS-018-C03..AS-018-C06 |
| Exact unresolved condition | Actual supported backup tools, protected decryption identities, two-copy custody/capacity, attended operator availability and owned empty restore target are not established. Actual consistent capture/clean restore/independent reconciliation/security/accepted-tail/timing results are also absent. |
| Observation / evidence limit | No backup/recovery artifact, qualified recovery point or rehearsal evidence exists in the inspected repository. Protected external custody/tools were not investigated. D36's 24-hour RPO/four-hour RTO are selected measurable objectives, not demonstrated guarantees. |
| Affected requirements / route | P13 recovery/rollout/release and any future live recovery; NFR-014/015/016/017 and applicable V36 obligations. A coherent older prefix can omit accepted physical effects and duplicate protection. |
| Needed before | SG-08 readiness before capture/import; earned recovery results before promotion/release |
| Owning source / resolver | [D36 sections 3/7-14](../36_Monitoring_Backup_and_Recovery.md), [D35 section 12](../35_Deployment_and_Environment_Standards.md), [D31 sections 15-16](../31_Inventory_Transactions_Concurrency_and_Idempotency.md), [DEC-017](DECISIONS_LOG.md#dec-017); actual operator/rehearsal task Unassigned/UNBOUND. |
| Resolution condition | Stage A: prove authorized target/tool/key/copy/empty-target readiness before the relevant procedure. Stage B: earn actual two-copy encrypted recovery-point qualification, clean restore, independent baseline/invariant/accepted-history reconciliation, security preparation, tail disposition, timings and one-open-instance promotion evidence. Leave any unrun/failed branch open. |
| Next action | At the authorized recovery task, establish safe custody/readiness first, then run the supported rehearsal on the declared isolated synthetic target. Do not require a successful restore before starting its own rehearsal; a dump exit or uploaded copy is not successful recovery. |
| Safe independent work / containment | Implementation of the operator utilities and safe readiness investigation may proceed within scope. A restricted private backup is not a test fixture; unresolved physical/accepted tail or unsafe security rollback blocks normal reopening regardless of other progress. |
| Actual resolution context / check results | NONE RECORDED; required qualification NOT RUN. No resolution date, commit, task claim or runtime evidence invented |

### BLK-007

**Independent acceptance branches and actual traceability bindings remain unbound**

| Field | Current record |
| --- | --- |
| Status / recorded date | OPEN / 2026-12-03 (Asia/Calcutta); original discovery time not inferred |
| Classification / existing references | Coverage/association prerequisite; G37-01/G37-02/G37-06; DEC-015/DEC-018; D37 |
| Exact unresolved condition | Requirements/child/V routing exists, but real atomic-task, source, independent assertion, test/command, revision/environment and evidence associations are absent. Family-level prose cannot prove actor/access/plan/lifecycle/transport/fault/race/rollback/unknown/UI branches. |
| Observation / evidence limit | D37's authored baseline has 102 included requirements, 114 child criteria and 95 named V31-V36 obligations with actual associations UNBOUND and runtime results NOT RUN. No task/test definitions were found. This log creates no new task/check or evidence. |
| Affected requirements / route | Every later task and phase/release roll-up, including P12/P13 cross-feature/host/recovery obligations. A bounded shared-component pass must leave named consumer/integration branches open. |
| Needed before | Exact planned assertions before task execution; actual evidence earned before completion |
| Owning source / resolver | [D10](../10_User_Journeys_and_Acceptance_Criteria.md), [D34](../34_Testing_Strategy_and_Test_Data.md), [D37 sections 14-15](../37_Requirements_Traceability_Matrix.md), [sprint/task template](SPRINT_AND_TASK_TEMPLATE.md), [protocol sections 9-10](AGENT_PROTOCOL.md); actual binding task/implementer UNBOUND/Unassigned. |
| Resolution condition | For each task, define exact existing requirement/child/contract branches, independent expected assertions and appropriate layers/targets before execution. Bind real task/source/procedure IDs as authored. After implementation/checks, bind actual results/evidence/context and reconcile owners. Close this register item only for its explicitly recorded covered scope; global coverage needs all required associations/branches. |
| Next action | When an actual sprint is requested/authorized, derive concrete independent task AC/procedure links from existing owners; keep future absent associations UNBOUND. During execution add actual assertions/evidence rather than fabricating planned test locations as existing files. |
| Safe independent work / containment | Do not require a test's future passing result before starting that test. Documentation work and scoped task definition can proceed; no application requirement or release passes from a family label or checked-task ratio. |
| Actual resolution context / check results | NONE RECORDED; required qualification NOT RUN. No resolution date, commit, task claim or runtime evidence invented |

## 5. Original Q records: specified policy versus remaining facts

D02 owns the original Q IDs; [DECISIONS_LOG section 5](DECISIONS_LOG.md#5-original-q-records-and-current-disposition) and D37 section 11 route their later authored answers. Do not reopen a specified rule because an earlier document left it pending. No new Q identifier or unresolved product policy is invented here.

| Original question | Existing specification/decision disposition | Remaining condition / register handling |
| --- | --- | --- |
| Q-001 Allocation/review | SPECIFIED by D19/D20/D29-D31; DEC-007/DEC-010 | Define/bind and qualify exact preview/whole-order allocation/shortage/pick branches through real tasks; BLK-007, not a request to choose another allocation rule |
| Q-002 Low stock/metrics/incoming | SPECIFIED WITH REQUIRED RECONCILIATION; DEC-005/DEC-011/DEC-019 | BLK-002 legal incoming9 correction; independent query/metric qualification remains later work |
| Q-003 Dates/pagination/export | SPECIFIED by D23/D28/D30/D34/D35; DEC-011/DEC-014/DEC-016 | Real filter/DST/matching-row/browser/edge assertions unrun; BLK-005/BLK-007 as applicable |
| Q-004 Currency/timezone/lock | Contract SPECIFIED by D12/D29/D31; DEC-004 | Real private supported currency/timezone are protected configuration inputs, BLK-003; lock/precision races still need tests |
| Q-005 Count snapshot/freshness | SPECIFIED by D22/D29-D31; DEC-009/DEC-010 | Capture/recount/stale/away-and-back/reservation-floor/zero-count assertions remain planned and unbound, BLK-007 |
| Q-006 States/key/result retention/recovery | Exact contracts SPECIFIED by domain owners/D29-D31; DEC-006..DEC-010 | Bind and qualify every keyed/nonkeyed action/unknown branch, BLK-007; no new enum/key/TTL/pending-operation policy selected |
| Q-007 Public CSV | SPECIFIED: denied for public demo despite Pro sample; DEC-011/DEC-013 | Private Pro/Starter and direct demo API assertions need evidence; do not ask again whether demo export is allowed |
| Q-008 Archive/use/history | SPECIFIED by D14-D16/D29-D31; DEC-005/DEC-010 | Actual participating-writer/archive/admission/history assertions remain unrun, BLK-007 |
| Q-009 Unfinished transfers/downgrade | SPECIFIED: Draft/In Transit unfinished; exactly one active warehouse and no unfinished transfer for downgrade; DEC-008/DEC-012 | Real concurrent limits/downgrade/history/replay assertions remain unrun; no additional business choice pending |
| Q-010 Browser/accessibility/workload | Matrix/budgets SPECIFIED in UI/D34/35/36; DEC-014/DEC-015 | Actual browser/AT/layout/measurement/target availability and results unqualified; BLK-004/BLK-005/BLK-007 as affected |
| Q-011 Tooling/deployment/recovery | Graph/reference/objectives SPECIFIED; DEC-002/DEC-016/DEC-017 | Concrete install/DB/host/tools/keys/custody/cost/quota/restore facts need BLK-004/BLK-005/BLK-006 |
| Q-012 Sessions/provisioning/seed | Contracts SPECIFIED in D12/D13/D29/D30/D32/D35; DEC-003/DEC-013/DEC-016 | Protected inputs and actual adapter/proxy/sample evidence remain unqualified; BLK-003 and affected qualification records |

No immediate question is pending with the user for this document. At an affected future task, inspect authorized sources/context first; ask only for the specific material fact/choice still missing. Credentials, recovery identities and raw private payloads belong in protected setup/custody, not a request to paste secrets here.

## 6. Gate routing and safe independent work

The master owns order/capability outcomes and the schedule owns SG definitions. The following table states when a condition matters; it neither changes policy nor creates assignments.

| Stage / existing gate | Applicable condition / owner | Safe continuation and boundary |
| --- | --- | --- |
| Executable scope, SG-01 | BLK-001 and task-level exact planned acceptance from BLK-007 | Author requested records; verify selected actual task/context before execution. Do not require every later file first |
| Safe real persistence, SG-02 | BLK-004 | Implement the foundation that earns readiness, then use only verified run-owned targets for affected writes/checks |
| Current access/plan controls, SG-03 | D12/D24/D31; DEC-003/DEC-010/DEC-012, with real inputs under BLK-003 | P02 supplies genuine shared controls before P03/P08/P10 consumers; P11 completes billing UI using the same service |
| Safe accepted opening, SG-04 | D31; DEC-010; actual P04 task readiness | Safe accepted-operation runner before first P04-S01 opening; P04-S02 expands the same mechanism. No temporary unsafe writer |
| Reconciled report oracle, SG-05 | BLK-002 / C32-01 | Hold affected P10 implementation until owning correction; unrelated foundation can proceed |
| Complete safe sample, SG-06 | D32; DEC-013; actual P11-S02 evidence | Real required domain services and unpublished manifest/projection verification precede public enablement and P11-S03 captures |
| Host readiness then earned acceptance, SG-07 | BLK-005 | Readiness before the scoped target action; actual host results before acceptance/release. Local P10 CSV does not qualify edge bytes |
| Recovery readiness then earned promotion, SG-08 | BLK-006 | Readiness before capture/import, actual restore/security/tail results before promotion. Successful restore is not its own entry prerequisite |

P06-S01 Draft/review entry remains distinct from P06-S02 actual confirmation/reservations. A qualified foundation/helper does not close later consumers. Bind remaining integration/host/recovery obligations explicitly rather than silently moving acceptance out of the release.

G37-02's missing application code/tests/evidence is the normal current implementation baseline; no feature is declared defective solely because its phase has not started. G37-06 needs actual independent branch associations under BLK-007. Resolving a particular prerequisite does not globally resolve G37-02 or all 95 verification obligations.

G37-07 concerns historical forward references. PROGRESS/HANDOFF/DECISIONS_LOG may still call later controls planned at their own snapshots; inspect actual files and use later exact owners. That historical wording alone does not block independent work or require a repository-wide rewrite. Record a new precise issue only if an actual incompatible current instruction/contract affects the selected task.

## 7. Triage, resolution and focused questions

For a real newly encountered obstruction:

1. Verify the current user scope, actual repository/branch/status, relevant source/decision and the precise failing or missing condition. Search for moved/renamed equivalents before reporting a required file absent.
2. Reuse a matching BLK record or create the next unused ID for a distinct condition. State whether it is a confirmed defect/conflict, prerequisite, missing fact, external constraint or actual uncertain business outcome.
3. Bind the actual affected task/criterion/action when it exists, the dependency stage, source/evidence, resolver and required resolution assertion. A planned sprint locator remains labeled planned; an absent task ID remains UNBOUND.
4. Mark a real task BLOCKED only when the condition prevents its required remaining work. Record the exact next action and release its active claim before selecting other authorized ready work under the protocol.
5. Continue independent authorized work with satisfied prerequisites. Keep the blocked acceptance visible; no stock-rule invention, false DONE/PASS, duplicate engine, direct balance/plan patch or unsafe fixture fallback is permitted.
6. If a material choice remains after inspecting available sources, ask one focused question with relevant options/consequences and the exact affected action. State why the answer is needed; do not seek repeat permission for authorized routine work or ask for facts already present.
7. Resolve behavior/contract changes in owning specifications and the DEC log before dependent implementation. Establish target/action authority for operational/external/destructive work; the register does not grant it.
8. Run the applicable independent checks at their required layer and record actual results/context/artifacts. Set RESOLVED only for the precise condition proven; keep separately required consumer/host/recovery branches open.
9. Synchronize actual task/phase/traceability/progress/handoff/decision records as affected during authorized implementation. Preserve the source mismatch, prior failures and real resolution history; do not claim an absent-file or out-of-scope update.

A source correction may settle a contract discrepancy without proving its later implementation. A readiness check may enable a rehearsal without qualifying recovery. A provider/target incompatibility may require a reconciled supported choice; it does not authorize a paid proxy/tier, new service or weakened CSV/recovery rules.

The current one-file request performs none of those sibling/implementation/operational changes. No question or approval is needed to finish this register.

## 8. Evidence, uncertainty and safe resolution

Use [34 testing](../34_Testing_Strategy_and_Test_Data.md), [35 deployment/environment](../35_Deployment_and_Environment_Standards.md), [36 operations](../36_Monitoring_Backup_and_Recovery.md), D37 and the planned [Evidence guide](Evidence/README.md). Evidence names the exact task/requirement/child/check/branch, actual revision/change context, date/timezone, environment/target, procedure, independent expected/actual assertion, result and limitation. A planned path, successful command exit, family label or screenshot slot is not the required proof.

Mocks cannot establish required real replica-set transaction/race/fault behavior, actual browser/native/edge behavior or clean recoverability. Use owned synthetic targets and exact cleanup guards. A private backup clone is restricted recovery material, not a destructive test fixture or public screenshot source. Keep passwords/hashes, session/CSRF, private operation keys/digests, full private payloads and decryption material out of this register and ordinary evidence.

No runtime action was initiated by this documentation session and no live business outcome was evaluated. If a later interrupted mutation leaves an intent uncertain, retain that uncertainty and safe custody references. Only D31/D36's current-authorized lookup or permitted exact frozen replay can reconcile it; no new key, rebuilt lost payload, absent lookup, elapsed time, same stock or older backup proves rollback. Nonkeyed uncertain saves use their documented canonical-state procedure.

A deliberately unknown-state assertion may PASS its exact expected branch while the original intent remains uncertain. “No new effect for this rejected attempt” cannot settle an earlier uncertain operation. Unsafe unresolved physical/accepted tail or security rollback prevents normal reopening even if other checks pass or estimates are exhausted.

Documentation review is the appropriate verification here. No application build/test/browser/database/provider/backup procedure or fabricated PASS is recorded by creating this file.

## 9. Future record fields

Use this schema for a real new/update record; it is a format, not another open item or placeholder task.

| Field | Required content |
| --- | --- |
| ID / title / type / status | Next unused stable BLK ID, precise condition, classification and OPEN/RESOLVED/SUPERSEDED |
| Recorded / changed dates | Actual date/timezone; distinguish discovery/incident times only when known |
| User scope / source context | Actual authorization, branch/worktree/revision or precise uncommitted state, source/decision references |
| Exact question or obstruction | Missing fact/capability/conflict/assertion without inventing policy or treating all unbuilt work as failure |
| Observed evidence / limits | Actual independent source/runtime observation or explicit not investigated/NOT RUN |
| Impact / stage | Existing requirement/child/contract, real task ID or UNBOUND/planned locator, affected action and entry/before-action/earned-exit/downstream stage |
| Resolver / next action | Actual assigned implementer/operator when known, owning source, dependency-ready step; no invented owner/deadline |
| Resolution assertion | Observable condition, required safe target/layer, actual evidence needed and explicitly remaining scope |
| Independent work / containment | Authorized work that can continue and the precise action that must wait |
| Question handling | Existing Q/DEC links, material alternatives if truly unresolved, response/authority when actually received; no secret values |
| Resolution / supersession history | Actual date/source changes/results/context, exact covered scope, linked replacement if any and remaining unqualified branches |
| Owning record updates | Actual sprint/phase/D37/DEC/PROGRESS/HANDOFF associations updated within authorization; absent/out-of-scope updates stated honestly |

Task checkboxes remain solely in sprint task blocks. This register must not grow into a second backlog, alternative contract or family-level acceptance ledger.

## 10. Current continuation

All seven register records remain OPEN; none resolves a source correction, config/target fact or runtime qualification through prose. There are no assigned BLOCKED tasks and no pending user answer for this file. Application implementation remains NOT STARTED, real bindings UNBOUND and required runtime checks NOT RUN.

After this request, the two remaining agreed control/guide files are RELEASE_ACCEPTANCE_CHECKLIST.md and Evidence/README.md; phase plans and sprint tasks remain uncreated. They are future individually scoped work, not automatic next writes.

Continue with the next specifically requested document. Preserve earlier files and source decisions, carry BLK-002 before affected P10 work and establish staged prerequisites only when their authorized action requires them.


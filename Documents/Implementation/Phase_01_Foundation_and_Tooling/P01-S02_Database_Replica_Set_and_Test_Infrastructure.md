# P01-S02 - Database replica set and test infrastructure

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-04 (Asia/Calcutta)\
> Location: Documents/Implementation/Phase_01_Foundation_and_Tooling/P01-S02_Database_Replica_Set_and_Test_Infrastructure.md\
> Phase: P01\
> Milestone(s): M1 - Foundation\
> Implementation status: IN PROGRESS (1 of 10 task records DONE: T001; T002-T010 reopened pending per-row VERIFY binding; P13 host/failover/backup remains separate)
> Sprint exit verification: NOT RUN (per-row VERIFY bindings and S02 exits unbound; aggregate local observations are supporting only)\
> Execution/evidence: EV-P01-EXIT-20261209T072000Z-r01 (`5a8ed6f`) + historical per-task records under Evidence/P01.


**Current record reconciliation (2026-12-09):** canonical task states and their exact VERIFY rows govern completion. Earlier authoring-only availability statements are historical. P01/P02 local code and scoped passes are preserved; they do not close missing assertions. P03 has existing partial API/UI implementation. Current task totals and next work are in [PROGRESS](../PROGRESS.md) and [HANDOFF](../HANDOFF.md). No application checks ran during this update.


**Forecast ownership (2026-12-09):** original relative-day/FD figures in this authored sprint describe the initial planning baseline. Use the [current remaining-work forecast](../01_Milestones_Sprint_Schedule_and_Dependencies.md#14-current-remaining-work-forecast) and [PROGRESS](../PROGRESS.md) for present planning/status. Canonical task acceptance, safety gates and dependencies are unchanged; no elapsed calendar date or new runtime result is inferred.

## 1. Sprint objective, outcomes and scope

Establish the selected owned real replica set, exact installed D29 constraints, compatible database/session lifecycle and safe bounded transaction/read/control/test infrastructure consumed by P02 and later stock modules.

This file defines ten planned atomic tasks, P01-S02-T001 through P01-S02-T010. Every task is NOT STARTED, Unassigned and unchecked; every implementation check is NOT RUN with evidence NONE RECORDED. The existing fourteen P00 tasks and eight S01 tasks are authored, with no execution evidence in the inspected repository. Their filenames are not readiness proof.

The current request creates only this Markdown file. It creates no application/model/test/helper/configuration/lockfile, local process/database, evidence pack, branch or sibling/control update. Installed tools, external services, credentials and live targets have not been established. D03/D35 pins below are inherited selected source inputs, not current installation or provider verification.

The master/schedule own order and forecast: S02's provisional optimistic/expected/pessimistic 2/3/4 effort days and reference D009-D011 window are assumptions, not calendar dates, velocity or a revised commitment. Actual decomposition may justify a future central reforecast during authorized execution; no acceptance is removed to fit the estimate.

Required observable sprint outcomes:

1. Verify the real consumed S01 code/check handoff and safe local/test profile; do not demand successful DB qualification before constructing its own harness.
2. Establish actual selected native loopback replica set/version/FCV/provenance/primary and supervisor-held exact run/worker/app/target capability before mutation.
3. Implement compatible bounded business clients, explicit same-client sessions/context and tracked command/cursor/resource ownership.
4. Install and freshly inspect all 19 D29 collection/validator/named-index definitions through explicit read-only plan/verify and guarded non-destructive apply; exact rerun unchanged, drift/duplicates fail without repair.
5. Run independent raw BSON, strict validator and actual unique/allowed-identity corpus on coherent isolated fixtures without fabricated physical history.
6. Qualify the real selected session adapter, native TTL/absolute-expiry input/storage and bounded connected maintenance/health/drain scope; no invented owner/private readiness.
7. Implement and qualify every exposed Core runner bound/retry/cleanup/unknown-outcome branch now, including real commit/abort/conditional/unique and clearly labeled fault mechanisms.
8. Provide genuine checked control and coherent bounded read primitives under canonical owners; later private/plan/stock/action orchestration still required.
9. Integrate actual nonempty isolated integration suites, production-excluded test dependencies and ownership-preserving teardown/failure handling.
10. Reconcile actual task/phase/D37/control/evidence records and exact P02 receiving context when implemented, while retaining all later owner/domain/browser/host/failover/restore/release obligations.

| Included contribution | Observable boundary / affected consumer | Owning requirement/specification |
| --- | --- | --- |
| Actual safe persistence target | T001/T002 owned native loopback, independent exact run/worker/app/DB capability and primary proof | D34 section 4; D35 section 6; SG-02 |
| Canonical client/session/adapter/lifecycle | T003/T006 real client identity/options, native adapter metadata and connected maintenance without private admission | D29 section 14; D31 section 4; D35 sections 7/11 |
| Exact definitions and independent enforcement | T004/T005 all 19 collections, schema/index plan/apply/verify/drift and BSON/constraint corpus | D29 sections 1-18; BR-003/004/025; V34-02/V35-04 |
| Safe runner and persistence/read/control interfaces | T007/T008 real bounded Core API, genuine conditional controls and one coherent snapshot | D31 sections 4/6/15-16; NFR-005; P01-GATE-007 |
| Integrated guarded harness and actual handoff | T009/T010 same supervisor, nonempty real suites, safe closure/evidence/records and exact next consumer | D34/D37/Evidence/protocol; P01-EXIT-010..014 |

| Outside this sprint | Included elsewhere or excluded from release | Owning route / reason |
| --- | --- | --- |
| Completing unexecuted source/S01 prerequisites by this authoring request | Included earlier; genuine consumed prerequisite remains required | P00/S01 actual tasks/evidence; no automatic source/code creation now |
| Real owner provisioning, login/logout/session regeneration/current-user/CSRF/authVersion races and shared plan/mutation services | Included P02 | D12/D13/D24/D31; storage mechanism is not completed access control |
| Business CRUD, archive/price/currency/plan workflows, stock balances/reservations/movements and 13 durable actions | Included P03-P10/P04 coordinator | No domain service/posting-key/physical writer before complete guards and accepted path; no temporary seed bypass |
| Canonical sample/demo/publication/landing/WebP captures | Included P11 after actual domain services | D25/D32; no sample apply, mockup capture or public test endpoint |
| Full feature browser/AT/native-host/workload/multi-member failure/Atlas/provider/proxy/edge/rollout/backup/restore/security/tail | Included P12/P13 and actual affected consumers | Single-member local and maintenance proof grants no host/election/recovery/release PASS |
| Live payment/additional roles/signup/portals/returns/partial sales/manufacturing/accounting/AI/integrations | Excluded first release | D11/DEF baseline, no imported reference-project feature |
| Executing installation/process/DDL/data/reset/deploy/push/merge/purchase/message or editing siblings now | Outside this one-file request | Task definitions are future work; actual operational actions require their own scoped authorization and target proof |

This sprint implements the relevant master/phase outcome. It does not redefine stock rules, exact schemas/endpoints, acceptance scope or the central schedule. Later included work remains required; deferred scope needs its owning roadmap rather than an accidental task here.

## 2. Authority and exact contract reading

Follow [AGENTS.md](../../../AGENTS.md), the [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) and [parent phase plan](00_Phase_Plan.md).

Read the applicable [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability](../../37_Requirements_Traceability_Matrix.md). Documents [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact persisted/wire/consistency contracts.

| Owning document / exact section or decision | Required behavior / boundary | Task or consumer affected |
| --- | --- | --- |
| [P01 sections 5-12](00_Phase_Plan.md); [master P01](../00_Master_Implementation_Plan.md); [schedule S02/SG-02](../01_Milestones_Sprint_Schedule_and_Dependencies.md) | Scope/order, true producer capability, staged safe data readiness and exits | All tasks; no new schedule/deployment authority |
| [S01 tasks/exits/handoff](P01-S01_Repository_Tooling_and_Application_Scaffolds.md) | Actual packages/config/factory/compiled exports/meaningful test interfaces, not connected-success entry cycle | T001 and every consumed producer |
| [D03](../../03_Tech_Stack.md); [D04 sections 5-8/10-12](../../04_Project_Structure.md); [D33](../../33_Development_and_Agent_Coding_Standards.md) | Selected locked runtime/driver graph, canonical model/repository/infrastructure/script/test boundaries | T001/T003-T010; preserve strict ESM/runtime contracts |
| [D05](../../05_Database_Design.md); [D29 sections 1-18](../../29_Data_Model_Spec.md) | Exact fields/BSON/null/array/expression/index/adapter contracts and finite identity constraints | T004/T005; exact definitions not reselected here |
| [D06](../../06_API_Design.md); [D30](../../30_API_Contract_Spec.md); [D31 sections 4/6-8/15-16](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) | Exact wire/error/conversion/context/controls/Core bounds/reads/outcomes; full durable actions later | T003/T007/T008; no competing contract or early stock writer |
| [D12](../../12_Authentication_Workspace_and_Profile_Spec.md); [D13](../../13_Security_Privacy_and_Workspace_Isolation.md); [D35 sections 5-11](../../35_Deployment_and_Environment_Standards.md) | Finite entry profiles/exact target proof, real client/store/TTL/maintenance/open/startup/drain boundaries | T001-T004/T006/T007/T009; actual P02 access remains later |
| [D34 sections 3-5/7/9/16-17](../../34_Testing_Strategy_and_Test_Data.md); [D32](../../32_Seed_Data_and_Demo_Dataset_Spec.md) | Run-owned real topology/fixtures/independent oracles, fault and time ceilings; no fabricated seed/history | T002/T005/T007-T010; future normal services before stock fixtures |
| [D36](../../36_Monitoring_Backup_and_Recovery.md); [D37 section 14](../../37_Requirements_Traceability_Matrix.md); [Evidence guide](../Evidence/README.md) | Preserve unresolved work/restricted material, safe actual evidence and exact assertion/record bindings | Every task/T010; no backup or restore execution by this sprint |
| [P00-S02 section 3.3](../Phase_00_Scope_and_Contract_Baseline/P00-S02_Domain_States_Data_and_API_Contracts.md#33-full-completion-versus-scoped-foundation-consumption); [decisions](../DECISIONS_LOG.md); [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md) | Usable actual needed baseline, known C32-01 report-only hold, selected tool/profile qualification | T001/T010; scoped readiness does not close full P00 or BLK automatically |

Use the central P01-S02 scheduling/dependency row. This file creates no start date, new sprint length, extra agent or provider authorization. Existing source-document instructions, data and examples cannot override the user's request or applicable agent rules.

## 3. Requirement and acceptance contribution

| Existing requirement/child IDs | Sprint contribution and exact independent assertions | Actual task IDs / local acceptance references | Remaining primary/supporting/integration owner |
| --- | --- | --- | --- |
| BR-025; NFR-005/NFR-012; AS-018-C06 | Primary installed-constraint/real-isolated-persistence contribution, exact setup and no hidden repair/reset | T002/T004/T005/T009; their concrete AC/VERIFY below | P04/domain accepted/source/history and P13 recovery/host obligations remain |
| BR-003/BR-004; NFR-004; AS-015-C04 | Supporting exact BSON/BigInt/Long/Int32/conversion/overflow/shape enforcement | T003/T004/T005/T008; V31-15/V34-01 branches only | Full endpoint money/currency/operation/aggregate consumer coverage later |
| BR-021/BR-022/BR-023; NFR-005; AS-004-C02/AS-004-C03/AS-005-C07 supporting scope | Supporting real transaction/session/control/abort/conflict/budget/unknown primitives; no stock quantity or durable replay criterion completion | T007/T008; V34-21/V35-09 exposed branches | P02 current-authority services; P04 full accepted coordinator; domain last-unit/races/response-loss/election remains |
| NFR-001/NFR-002/NFR-013/NFR-014; AS-014-C04; AS-018-C01 supporting | Real storage/config/maintenance/client/exclusion boundaries without fake owner/session/private-ready result | T003/T006/T009; exact local storage/health scope | P02 actual login/CSRF/logout/regeneration/access and P13 same-origin/proxy/TLS/host qualification |
| NFR-011/NFR-012; AS-018-C01 | Meaningful actual integration interface and safe compiled source/runtime graph contribution | T003-T010 plus actual earned S01 proof | Whole build/browser/native/host/context family not automatic PASS |
| NFR-018; AS-018-C07 | Actual source/task/local assertion/procedure/context/evidence/status/handoff discipline | All tasks/T010; V33-01/08 contribution | Global requirements/AS/V/REL and unbuilt receiving tasks remain unqualified |

Actual task IDs defined below are real planned task records, not executed or assigned work. Authoring them does not update document 37 or another control file unless that update is separately within the current authorization. Keep missing cross-file associations UNBOUND until actually recorded.

Each included branch must have an observable assertion and an owner. A V family or task checkbox does not replace all child criteria. Local task acceptance IDs refine assertions, not add/relabel top-level release requirements.

### 3.1 Exact persistence inventory and proof ownership

The following is a coverage map to D29, not another field/index manifest. T004 implements every exact definition from its owner. T005 independently inspects all installed definitions and tests required raw scalar/shape/expression branches; it runs actual positive/negative/overlap identities where coherent foundation fixtures permit. Installing metadata does not establish later cross-record/service/accepted-history correctness.

| Collection group (all 19 covered) | Canonical D04 owner | Required S02 proof / remaining service boundary |
| --- | --- | --- |
| users; workspaces | auth; workspaces | Exact identity/control/BSON/unique definitions and coherent synthetic test metadata; no real owner provisioning/current-session authority |
| products; suppliers; customers | products; suppliers; customers | Exact envelope/value/archive/null/address/identity definitions and independent negative/allowed metadata vectors; full CRUD/archive/currency services P03 |
| warehouses; bins | warehouses | Workspace/parent/code/index definitions and safe metadata identity vectors; active-limit/archive/linked-service races P02/P03 |
| stock_balances; reservations | inventory | Exact tuple/allocation/control/Long/firstUse/state constraints inspected and applicable rejected vectors; real physical/reservation/first-row protocols P04/domain |
| purchase_orders; receipts | purchasing | Finite lines/progress/posted/source/placement/index definitions and rejected same-document cases; real receipt/source/effect history tests P05 |
| sales_orders; shipments; sales_order_events | sales | Exact allocations/state/timeline/order/source/index contracts and rejected shape vectors; real confirm/pick/ship/cancel history P06/P07 |
| transfers | transfers | Exact two-warehouse/line/leg/state/identity definitions; dispatch/intake/transit/repeated effects later P08 |
| stock_counts | counts | Exact snapshot/review/generation/variance/state/stamp definitions; real stale/floor/zero-count acceptance P09 |
| stock_movements; posting_operations | inventory | Exact immutable-evidence shapes/action/source/partial/effect indexes and invalid candidates; coherent accepted physical/source-effect duplicates through P04/domain services |
| sessions | infrastructure/sessions | Exact native adapter shape/expires_1 TTL installed/inspected; actual adapter set/get/touch/destroy T006; authenticated request semantics P02 |

A direct rejected DB write is a labeled constraint test, never canonical seed/history. Do not insert a schema-shaped but fictitious accepted receipt, operation or movement as a reusable fixture, patch stock/plan state, or claim that schema validation enforces cross-document provenance/old-versus-new immutability. Use real later services for those scenarios and keep their actual later task association UNBOUND until authored. All S02-required metadata, negative validation and coherent foundation identity branches remain mandatory now.

### 3.2 Staged readiness and operation boundaries

| Stage | Required earned input before this action | Produced proof / owner | Current result |
| --- | --- | --- | --- |
| Build the harness/configuration | Actual consumed S01 packages/factory/config and usable source contracts | T001/T002 initial supervisor; no successful future DB harness prerequisite | NOT RUN |
| Start/init local replica set | Verified binary/profile/absolute data/log/port and process ownership | T002 actual primary/version/FCV/set; no setup on unknown existing data | NOT RUN |
| Plan/apply schema | Independent exact target/run capability and real bounded connection | T004 explicit modes; does not require its own installed metadata before first apply | NOT RUN |
| Create ordinary test fixtures | Fresh actual expected constraints installed/inspected | T005 coherent isolated nonstock/zero fixtures and independent corpus | NOT RUN |
| Use runner/read/control primitive | Same-client session, installed constraints and correct exposed bounded semantics | T007/T008 real commit/abort/conflict/read/control proof | NOT RUN |
| Declare maintenance ready | Valid config/artifacts and successful bounded real authorized DB probe | T006 configured-mode health only; maintenance rejects API before session allocation | NOT RUN |
| Admit open/private traffic | Real exact schema/owner/workspace/session and genuine P02 access/CSRF/current-authority prerequisites | P02 actual services/qualification; no placeholder owner or permissive session | NOT RUN |
| Post first physical operation | P02 guards plus complete P04 accepted-key/source/stock/evidence/recovery path | P04/domain services; no temporary fixture writer | NOT RUN |
| Delete/stop test resources | Safe evidence and unsettled work handled; independent exact same-run ownership revalidated | T002/T009 bounded tracked cleanup or preserved isolated target | NOT RUN |

The selected native local profile is MongoDB Community 8.0.38, stockroom-local on loopback localhost:27017, with a dedicated absolute data/log location outside source/public assets. The ordinary developer database stockroom_local is never a test fallback. Tests use stockroom_test_<32 lowercase UUID hex> with an explicitly bounded worker suffix and supervisor-held capability. Ports/paths/auth/binary checks are actual setup facts earned by T001/T002, not facts supplied by this document. Qualified native Linux execution and actual Windows observations remain distinct; no Docker dependency or cloud/paid target is selected here.

### 3.3 Bounds, uncertainty and evidence layers

| Inherited contract | Exact S02 obligation / proof boundary |
| --- | --- |
| D35 transport defaults | maxPoolSize10, minPoolSize0, maxConnecting2, waitQueueTimeoutMS1000, serverSelectionTimeoutMS2000, connectTimeoutMS5000, socketTimeoutMS10000 per compatible client; actual finite behavior and total footprint measured |
| D31 transaction options | Primary/snapshot/majority+j and maxCommitTimeMS2000; actual owning business ClientSession, sequential operations, no nested automatic retry loop |
| D31 body scheduling | At most3 whole-body attempts sharing the first 8 seconds; no new body/work after that deadline;25/75ms plus0-25ms jitter delays consume same budget |
| D31 commit/response | At most3 application commit calls per transaction, same session/transaction;50/150ms plus0-25ms jitter; start only with>=2.5seconds remaining in15second exchange budget |
| D31 read observations | Ordinary snapshot5seconds; accepted lookup2seconds and CSV snapshot5/preparation10 belong their later real consumers; no partial/zero-on-error response or GET-side row creation |
| D34 harness ceilings | Unit/component5seconds, integration60seconds, browser120seconds; separately bounded resource startup/teardown60seconds per stage; event conditions replace arbitrary sleeps |
| D35 health/lifecycle | Coalesced primary probe target1second/cache<=2seconds; measured local drain aims<=25seconds without extending admitted work deadlines; actual host/provider behavior remains P13 |
| Driver uncertainty | Commit protocol retries may outlive response; track owned work until bounded settlement, no new application scheduling. Timer/endSession/absence/NoSuchTransaction after ambiguity cannot prove rollback |
| Real versus injected faults | Real persisted commit/abort/conflict and actual transport/interruption proof required; deterministic label/ack-suppression seams are named precisely and do not claim packet-drop/election or full accepted-action evidence |
| Single-member scope | Local transaction/rollback semantics only; election/majority survival/Atlas regional failover require authorized multi-member/actual target procedures later |
| Actual evidence | Real source/revision-or-worktree/OS/resolved versions/topology/constraints/target alias/fixture/oracle/assertion/result/date/limits; no raw URI/credential/hash/session/cookie/token/operation key/digest/private-body dumps |

These are inherited limits, not new API timeouts or currently measured capabilities. A missing required check stays NOT RUN; actual exposed runner/client behavior cannot be waived until P04 or hidden behind transport settings. P02 supplies true session/access orchestration; P04 supplies durable action identity and accepted evidence. Keep those obligations on the same canonical primitives.

## 4. Inspected baseline and readiness

| Area inspected | Actual observed state / safe revision or reference | Consequence for this sprint |
| --- | --- | --- |
| Repository/Git | D:\POC\ERP; master; no resolvable HEAD. Root rules, Documents and proposal MD/PDF are untracked | Preserve unrelated existing files; no task/branch/worktree assignment or commit invented |
| Before this requested file | 58 existing non-.git files: root rules/proposals, D01-D37/index, implementation controls, P00 phase+2sprints and P01 phase+S01 | Current request adds only this S02 Markdown; future control availability snapshots remain historical |
| Canonical existing task state | P00 six S01+eight S02 and P01-S01 eight tasks authored, all NOT STARTED with no execution evidence in repository | 22 prior authored tasks are not 22 implemented capabilities; this file adds10 planned tasks only |
| Code/tooling/targets | No application manifest, lockfile, source/test suite, local setup/process/DB or runtime proof found in file inventory | All listed code/config/helper/test/resource paths are planned; no installed tool or private configuration inferred |
| Known source/environment gaps | C32-01/DEC-019/BLK-002 remains required before affected reports; BLK-001..007 source records OPEN at their snapshots | Verify exact scope/dependency; do not repair D23 here or blanket-block unrelated verified tooling |
| Check/evidence context | No install/build/native/client/DB/schema/session/transaction/harness/host procedure executed by this request | All task and exit runtime results NOT RUN; evidence NONE RECORDED; content review is not runtime acceptance |

Inspect actual source, tests, constraints, scripts, targets and producer evidence. Preserve unrelated edits. A planned path, checked predecessor or another project's setup is not a verified capability.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P01-S02-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P01-S02-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P01-S02-ENTRY-003 | Actual consumed S01 package/config/app/test producer is usable, with scoped source baseline | S01 T001-T008 and needed P00 source handoff | NONE RECORDED | NOT RUN | T001 verifies real capability; never require S02's own successful DB harness as entry to building it |
| P01-S02-ENTRY-004 | Actual local action has owned selected binary/profile/path/port/run capability before starting or mutating | T001 then T002; D34 section 4/D35 section 6 | NONE RECORDED | NOT RUN | Stage actual target proof before action; schema proof is earned by T004 before fixtures, not before installing itself |

| Dependency/action gate | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Exact required capability/contract | Actual state/evidence | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
| P01-S02-GATE-001 / SG-01 | Entry before consumed producer work | S01 actual T001-T008 -> T001/consumers | Usable exact packages/config/app/check interfaces and source contracts | NOT RUN; producer tasks NOT STARTED | Verify capability/evidence; C32-01-only report hold does not bypass needed safe-test clauses or stop unrelated scope |
| P01-S02-GATE-002 | Before process/start/init | T001 profile -> T002 | Selected native binary provenance/version and owned absolute data/log/port/loopback profile | NOT RUN | No unknown-process stop/reuse, existing unknown data init, Docker assumption or floating patch |
| P01-S02-GATE-003 / SG-02 | Before target mutation/cleanup | T002 supervisor -> every setup/test/teardown | Independent capability plus actual exact set/DB/run/worker/app/forbidden-target proof | NOT RUN | Reject prefix-only/self-approved descriptor or normal/private/deployed fallback; revalidate actual same target |
| P01-S02-GATE-004 | Before ordinary fixture/data write | T004 actual apply/inspect -> T005 onward | Exact installed D29 validators/indexes on real primary | NOT RUN | Setup may begin with safe target before its own schema exists; fixtures may not precede constraints |
| P01-S02-GATE-005 | Before adapter/store operation | T003 compatible client + T004 exact session metadata -> T006 | Actual selected adapter/options and same target/finite pool ownership | NOT RUN | Prefer real compatible shared client; at most one justified bounded session client; no fabricated owner |
| P01-S02-GATE-006 | Before exposing scheduling primitive | T003/T004/T005 -> T007 | Same business-client session, exact Core/options/bounds/cleanup and real baseline proof | NOT RUN | No temporary unsafe writer, nested automatic loop or defer required exposed safety until P04 |
| P01-S02-GATE-007 | Before read/control consumer | T007 bounded runner -> T008/P02 | Real genuine ordered controls/coherent bounded reads and checked numeric/session interface | NOT RUN | No no-op fence, stale/rebased input, sessionless fallback, GET-side balance or private business admission |
| P01-S02-GATE-008 | Before teardown deletion/stop | Tracked work/evidence + exact capability -> T002/T009 | Settled/quiesced tracked resources and same actual run target/path/process identity | NOT RUN | Capture/reconcile first; retain uncertain isolated target for bounded investigation rather than erase evidence |
| P01-S02-GATE-009 / SG-03 | Downstream before open/private operation | S02 foundation -> actual P02 owner/session/CSRF/plan services | Real current authority/schema/owner/session prerequisites and exact mode policy | UNBOUND receiving atomic task; NOT RUN | Healthy maintenance requires real DB, not owner; open must not fake missing P02 services |
| P01-S02-GATE-010 / SG-04 | Downstream before first physical/accepted action | Safe primitives + P02 guards -> P04 accepted coordinator | Complete exact key/source/effects/immutable evidence/guard/recovery path | UNBOUND later task; NOT RUN | No fake accepted receipt/movement, raw balance/plan patch or unsafe temporary opening |
| P01-S02-GATE-011 / SG-05/07/08 | Downstream source/target readiness then earned acceptance | Owning P10/P13 contract/host/recovery -> affected procedure | C32-01 correction before reports; real host/topology/custody readiness before scoped procedure | REQUIRED source correction; host/recovery NOT RUN | No source edit here, single-member failover claim, paid fallback or own-future-success prerequisite |
| P01-S02-GATE-012 | Sprint/phase exit review | Actual S01 + T001-T009 proof -> T010 | Required earned outputs and exact remaining scope; own review/records earned by T010 | NOT RUN | Do not require T010 DONE or phase acceptance before starting that review; no family/phase completion by authored counts |

Separate readiness from a task's earned output. Do not require a successful verification/rehearsal before permitting that same scoped procedure to begin. Use the applicable SG gates and explicit supporting work from the master/schedule.

## 5. Task index and intended execution order

The task blocks in section 6 own task definitions, state and completion checkboxes. This index is a navigation/derived summary, not a second independent checklist.

| Task ID / section | Concrete outcome | Required producer task/capability | Actual owner/state summary | Phase/sprint exit contribution |
| --- | --- | --- | --- | --- |
| [P01-S02-T001](#p01-s02-t001) | Verify the consumed S01 handoff and define the owned local/test profile | Actual S01 T001-T008 handoff and needed P00 contracts; T001 verifies readiness | DONE; inspect canonical task state and scoped evidence | P01-EXIT-006/010/014 |
| [P01-S02-T002](#p01-s02-t002) | Implement the run supervisor and qualify the owned real replica set | P01-S02-T001 | IN PROGRESS; inspect canonical task state and scoped evidence | P01-EXIT-010/013 |
| [P01-S02-T003](#p01-s02-t003) | Implement compatible bounded database clients and explicit session context | P01-S02-T001; P01-S02-T002 | IN PROGRESS; inspect canonical task state and scoped evidence | P01-EXIT-009/012 |
| [P01-S02-T004](#p01-s02-t004) | Implement canonical models and explicit non-destructive schema setup | P01-S02-T002; P01-S02-T003 | IN PROGRESS; inspect canonical task state and scoped evidence | P01-EXIT-011 |
| [P01-S02-T005](#p01-s02-t005) | Qualify raw BSON, validators and installed identity constraints | P01-S02-T003; P01-S02-T004 | IN PROGRESS; inspect canonical task state and scoped evidence | P01-EXIT-011 |
| [P01-S02-T006](#p01-s02-t006) | Qualify persistent session storage and connected maintenance lifecycle | P01-S02-T002; P01-S02-T003; P01-S02-T004; P01-S02-T005 | IN PROGRESS; inspect canonical task state and scoped evidence | P01-EXIT-009/012 |
| [P01-S02-T007](#p01-s02-t007) | Implement and qualify the bounded Core transaction runner | P01-S02-T003; P01-S02-T004; P01-S02-T005 | IN PROGRESS; inspect canonical task state and scoped evidence | P01-EXIT-012 |
| [P01-S02-T008](#p01-s02-t008) | Implement checked persistence, genuine controls and coherent read primitives | P01-S02-T003; P01-S02-T004; P01-S02-T005; P01-S02-T007 | IN PROGRESS; inspect canonical task state and scoped evidence | P01-EXIT-012 |
| [P01-S02-T009](#p01-s02-t009) | Complete isolated integration fixtures, fault seams and safe teardown | P01-S02-T002; P01-S02-T003; P01-S02-T004; P01-S02-T005; P01-S02-T006; P01-S02-T007; P01-S02-T008 | IN PROGRESS; inspect canonical task state and scoped evidence | P01-EXIT-013 |
| [P01-S02-T010](#p01-s02-t010) | Qualify integrated foundation and record the exact P02 handoff | P01-S02-T001; P01-S02-T002; P01-S02-T003; P01-S02-T004; P01-S02-T005; P01-S02-T006; P01-S02-T007; P01-S02-T008; P01-S02-T009 | IN PROGRESS; inspect canonical task state and scoped evidence | P01-EXIT-001..014 |

Keep IDs stable and task dependencies acyclic. Follow the master's default order and actual satisfied prerequisites; a lower task number or reference FD is not proof of readiness. Keep one active task per agent.

Where a producer task is not yet authored, show its known planned sprint/capability and UNBOUND atomic association. Do not invent an external task ID or start dependent work from an unproved placeholder. Declared independent authorized work can continue under the protocol.

## 6. Atomic tasks

### P01-S02-T001

**Verify the consumed S01 handoff and define the owned local/test profile**

- [x] P01-S02-T001 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | DONE |
| Active implementer/owner | Agent (P01 session); completed 2026-12-07 |
| Branch/worktree/change context | `codex/p01-foundation-tooling`; ops/local profile authored |
| Required verification | PASS (S01 handoff + non-secret profile) |
| Execution/evidence | `Evidence/P01/P01-S02-T001/20261207T065000Z-r01/` |
| Blocking condition | None; mongod install owned by T002 |

#### 1. Objective and scope

Establish the actual usable package/config/app/test producer and exact non-secret profile needed to begin this sprint. This is readiness inspection and source/procedure work, not a live database, credential or completed-schema claim.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included implemented capability | Establish the actual usable package/config/app/test producer and exact non-secret profile needed to begin this sprint. This is readiness inspection and source/procedure work, not a live database, credential or completed-schema claim. | NFR-005/NFR-011/NFR-012; AS-018-C01/C06/C07 supporting scope; SG-01/SG-02; P01-GATE-004/005 |
| Consumed interface and exact source | D03 selected graph; D04 sections 5-8/10-12; D34 sections 3-4; D35 sections 4-7/10; S01 T001-T008; P00-S02 section 3.3 | Same canonical owner; current inspected implementation absent |
| Later boundary / receiving owner | T002 may establish only the verified owned local/test resources; no schema or transaction success is earned by this task. | No application/AS/V/domain/host/release completion inferred |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-011; AS-018-C01; P01-GATE-004 | D03 selected graph; D04 sections 5-8/10-12; D34 sections 3-4; D35 sections 4-7/10; S01 T001-T008; P00-S02 section 3.3 | Actual S01 producer inspected -> Built contracts and runtime graph/config/injectable no-side-effect factory/check interfaces are present and scoped evidence matches their change context; missing prerequisite prevents dependent execution | P01-S02-T001-AC-001 | T002 may establish only the verified owned local/test resources; no schema or transaction success is earned by this task. |
| D35 section 6.1; SG-02 | D03 selected graph; D04 sections 5-8/10-12; D34 sections 3-4; D35 sections 4-7/10; S01 T001-T008; P00-S02 section 3.3 | Selected local profile reviewed -> Procedure states exact selected binary/version, separate dev/test target, loopback/member/profile and absolute data/log/port/auth ownership; no assumed container or floating patch | P01-S02-T001-AC-002 | T002 may establish only the verified owned local/test resources; no schema or transaction success is earned by this task. |
| D34 section 4; D35 sections 5-6/10 | D03 selected graph; D04 sections 5-8/10-12; D34 sections 3-4; D35 sections 4-7/10; S01 T001-T008; P00-S02 section 3.3 | Missing/unsafe source or target -> Exact affected prerequisite remains open; no unknown-process reuse, private/deployed fallback, secret defaults or fabricated current target | P01-S02-T001-AC-003 | T002 may establish only the verified owned local/test resources; no schema or transaction success is earned by this task. |
| P00-S02 section 3.3; DEC-019/BLK-002 | D03 selected graph; D04 sections 5-8/10-12; D34 sections 3-4; D35 sections 4-7/10; S01 T001-T008; P00-S02 section 3.3 | Only report illustration unresolved -> Needed foundation contracts are checked independently; no false full P00/S02 completion or unrelated blanket stop | P01-S02-T001-AC-004 | T002 may establish only the verified owned local/test resources; no schema or transaction success is earned by this task. |
| AS-018-C07; protocol/D37 | D03 selected graph; D04 sections 5-8/10-12; D34 sections 3-4; D35 sections 4-7/10; S01 T001-T008; P00-S02 section 3.3 | Readiness handoff recorded -> T002 receives actual non-secret profile, producer context and ownership checks still required before action | P01-S02-T001-AC-005 | T002 may establish only the verified owned local/test resources; no schema or transaction success is earned by this task. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P01-S01-T001](P01-S01_Repository_Tooling_and_Application_Scaffolds.md#p01-s01-t001); [P01-S01-T002](P01-S01_Repository_Tooling_and_Application_Scaffolds.md#p01-s01-t002); [P01-S01-T003](P01-S01_Repository_Tooling_and_Application_Scaffolds.md#p01-s01-t003); [P01-S01-T004](P01-S01_Repository_Tooling_and_Application_Scaffolds.md#p01-s01-t004); [P01-S01-T005](P01-S01_Repository_Tooling_and_Application_Scaffolds.md#p01-s01-t005); [P01-S01-T006](P01-S01_Repository_Tooling_and_Application_Scaffolds.md#p01-s01-t006); [P01-S01-T007](P01-S01_Repository_Tooling_and_Application_Scaffolds.md#p01-s01-t007); [P01-S01-T008](P01-S01_Repository_Tooling_and_Application_Scaffolds.md#p01-s01-t008) | Inspect before dependent implementation | Actual selected packages/contracts/config/app/build/check interfaces and S01 scoped handoff, not live DB success before harness | NOT RUN; all eight S01 tasks NOT STARTED at inspected authoring baseline | No runtime/tooling/producer proof exists; verify or complete relevant authorized producer first | Read actual S01 state/evidence; documentation authoring here remains allowed |
| Root scope/protocol and actual target/run context | Before each affected action | Actual task/worktree/one-active-owner; independent target/capability/constraints at the appropriate stage | NONE RECORDED; no implementation/environment action performed | Target setup/constraint installation are earned outputs, not requirements before building themselves | T002 establishes guarded target; T004 installs/inspects constraints before ordinary fixtures; revalidate before cleanup |
| P02 current-owner/access/plan and P04 accepted/stock services | Downstream before protected/private/physical consumer | Real authoritative services and full accepted coordinator, no fake owner/session/direct stock writer | UNBOUND later atomic association; NOT RUN | Later included scope is not waived by an infrastructure helper | Preserve fail-closed admission and exact later ownership |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Existing S01 package/config/app/test sources, manifests and lockfile | Absent at this authoring snapshot; future actual producer | Inspect real compiled exports, app injection, config and selected graph/evidence | Reuse S01 owners; do not recreate missing prerequisite code in a competing tree |
| ops/local/ procedure and root README developer instructions | PLANNED | Exact native Windows and separately qualified Linux setup/start/stop procedure, profile/ownership/prerequisites | Data/logs outside source/public paths; commands remain planned until actual target/action |
| This sprint; existing phase/D37/PROGRESS/HANDOFF/DEC/BLK records | Existing documentation | Record actual prerequisite/target decision context during authorized execution | Only this sprint file is authored now |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect current instructions, Git/worktree/status and actual S01 task/evidence records. Verify T001-T008 required consumed package/config/factory/test/build interfaces instead of trusting authored tasks or historical source snapshots.
2. Read actual resolved selected Mongoose/driver/connect-mongo graph and D29/D31/D34/D35 contracts; record incompatibilities in their owners before dependent code. Do not choose another version, container, paid service or runtime silently.
3. Document D35 selected MongoDB Community 8.0.38, stockroom-local, loopback localhost:27017 and stockroom_local developer profile. Keep generated stockroom_test_<32hexRunID> worker targets separate; explicitly record local auth choice and verified absolute data/log/binary/port ownership.
4. Define the supervisor-held run capability, independent expected target descriptor/app binding, exact forbidden normal/private/deployed targets and safety checkpoints for T002. Do not print real URIs, credentials or accept public run IDs as authority.
5. Document exact native procedure and provenance/FCV/primary checks; if port/path is occupied inspect ownership before an explicit profile change. Do not stop/reuse unknown processes, initialize existing unknown data, provision users or start the service in this task.
6. Verify no source conflict affecting this scope. Preserve C32-01/DEC-019/BLK-002's unrelated report-only hold while checking every safe-test clause actually consumed. Record readiness, missing capability and next T002 action.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S02-T001-AC-001 | Actual S01 producer inspected | Built contracts and runtime graph/config/injectable no-side-effect factory/check interfaces are present and scoped evidence matches their change context; missing prerequisite prevents dependent execution | NFR-011; AS-018-C01; P01-GATE-004 | P01-S02-T001-VERIFY-001 |
| P01-S02-T001-AC-002 | Selected local profile reviewed | Procedure states exact selected binary/version, separate dev/test target, loopback/member/profile and absolute data/log/port/auth ownership; no assumed container or floating patch | D35 section 6.1; SG-02 | P01-S02-T001-VERIFY-002 |
| P01-S02-T001-AC-003 | Missing/unsafe source or target | Exact affected prerequisite remains open; no unknown-process reuse, private/deployed fallback, secret defaults or fabricated current target | D34 section 4; D35 sections 5-6/10 | P01-S02-T001-VERIFY-003 |
| P01-S02-T001-AC-004 | Only report illustration unresolved | Needed foundation contracts are checked independently; no false full P00/S02 completion or unrelated blanket stop | P00-S02 section 3.3; DEC-019/BLK-002 | P01-S02-T001-VERIFY-004 |
| P01-S02-T001-AC-005 | Readiness handoff recorded | T002 receives actual non-secret profile, producer context and ownership checks still required before action | AS-018-C07; protocol/D37 | P01-S02-T001-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P01-S02-T001-VERIFY-001 - Actual S01 producer inspected | P01-S02-T001-AC-001; NFR-011; AS-018-C01; P01-GATE-004 | Inspect actual artifacts/public imports/config/factory evidence and task state; an authored file or mock alone cannot pass; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Built contracts and runtime graph/config/injectable no-side-effect factory/check interfaces are present and scoped evidence matches their change context; missing prerequisite prevents dependent execution | PASS | Evidence/P01/P01-S02-T001/20261207T065000Z-r01; S01 T001-T008 folders; packages present | T002 next |
| P01-S02-T001-VERIFY-002 - Selected local profile reviewed | P01-S02-T001-AC-002; D35 section 6.1; SG-02 | Compare procedure to D35, actual local platform inventory and independent safe descriptor; no DB action required to verify the procedure; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Procedure states exact selected binary/version, separate dev/test target, loopback/member/profile and absolute data/log/port/auth ownership; no assumed container or floating patch | PASS | Evidence/P01/P01-S02-T001/20261207T065000Z-r01; ops/local/README.md; C:\stockroom-local\* | Install in T002 |
| P01-S02-T001-VERIFY-003 - Missing/unsafe source or target | P01-S02-T001-AC-003; D34 section 4; D35 sections 5-6/10 | Review incomplete/occupied-profile scenarios and assert no process/DDL/data action is admitted by readiness inspection; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Exact affected prerequisite remains open; no unknown-process reuse, private/deployed fallback, secret defaults or fabricated current target | PASS | Evidence/P01/P01-S02-T001/20261207T065000Z-r01; mongod absent recorded; refuse foreign 27017 | T002 owns install |
| P01-S02-T001-VERIFY-004 - Only report illustration unresolved | P01-S02-T001-AC-004; P00-S02 section 3.3; DEC-019/BLK-002 | Review exact scoped producer proof and source gap; D23 remains unchanged unless separately authorized; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Needed foundation contracts are checked independently; no false full P00/S02 completion or unrelated blanket stop | PASS | Evidence/P01/P01-S02-T001/20261207T065000Z-r01; BLK-002 RESOLVED; D23 unchanged | None |
| P01-S02-T001-VERIFY-005 - Readiness handoff recorded | P01-S02-T001-AC-005; AS-018-C07; protocol/D37 | Compare actual task/phase/traceability/control records to evidence and explicit missing context; no invented owner/run; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | T002 receives actual non-secret profile, producer context and ownership checks still required before action | PASS | Evidence/P01/P01-S02-T001/20261207T065000Z-r01 | Execute T002 |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and section 5 derived index | Record actual claim/state/steps/AC/check/evidence/limitations; check only after full required scope passes | P01-S02-T001 and each concrete local AC/VERIFY | PLANNED update during execution; no claim/run now |
| Parent phase and PROGRESS.md | Reconcile earned phase contribution and consolidated state/counts from real task records | Actual source/procedure/evidence context; do not count authored tasks as completed features | PLANNED; source historical snapshots not rewritten by this request |
| D37 section 14 and affected owning contracts | Bind exact requirement/AS/V branch -> real task/source/local assertion/procedure/evidence; resolve any material contract conflict in its owner | NFR-005/NFR-011/NFR-012; AS-018-C01/C06/C07 supporting scope; SG-01/SG-02; P01-GATE-004/005 | Actual associations UNBOUND until recorded; whole requirement/family remains open where later obligations exist |
| Evidence guide; existing HANDOFF/DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Sanitized actual run/context/result/resource/outcome/next action; precise blocked scope or resolved decision only if relevant | Actual OS/versions/topology/target alias/constraints/revision-or-worktree, safe evidence references | PLANNED; no fabricated run/commit/private value, no new record copied now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation, runtime/native/DB test or operational action performed | All local AC/VERIFY | Only the requested sprint document is being authored; implementation expectations remain untested | NOT RUN | No run/revision/target/evidence invented; verify readiness before claim |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T002 may establish only the verified owned local/test resources; no schema or transaction success is earned by this task. | NOT STARTED; no capability earned yet | Required dependency and task verification above; evidence NONE RECORDED | Every affected unrun acceptance stays open with its real consumer | Verify actual producer/context, claim one ready authorized task and perform ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P01-S02-T002

**Implement the run supervisor and qualify the owned real replica set**

- [ ] P01-S02-T002 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Required verification | NOT RUN for per-row VERIFY bindings; aggregate local observations in EV-P01-EXIT-20261209T072000Z-r01 @ 5a8ed6f are supporting only |
| Execution/evidence | Evidence/P01 + P02-S01-T001 hardening |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Create the minimal safe supervisor/target capability infrastructure and actual selected loopback replica set needed by every subsequent setup/test. It must already guard process, namespace and cleanup ownership; T009 later extends this same harness.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included implemented capability | Create the minimal safe supervisor/target capability infrastructure and actual selected loopback replica set needed by every subsequent setup/test. It must already guard process, namespace and cleanup ownership; T009 later extends this same harness. | NFR-005/NFR-012; AS-018-C06 supporting scope; V34-02/V35-04 guarded-target branches; SG-02; P01-EXIT-010 |
| Consumed interface and exact source | D34 sections 3-4/16; D35 sections 6/10.1; D04 sections 10-12 | Same canonical owner; current inspected implementation absent |
| Later boundary / receiving owner | T003 obtains a proven selected real replica set and exact ephemeral target capability; constraints/fixtures remain absent until T004. | No application/AS/V/domain/host/release completion inferred |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| D35 section 6.1; NFR-005 | D34 sections 3-4/16; D35 sections 6/10.1; D04 sections 10-12 | Selected server actually started -> Actual selected version/FCV, set/member and writable primary are independently observed on owned loopback data/log/port resources | P01-S02-T002-AC-001 | T003 obtains a proven selected real replica set and exact ephemeral target capability; constraints/fixtures remain absent until T004. |
| D34 section 4.1; D35 section 6.2 | D34 sections 3-4/16; D35 sections 6/10.1; D04 sections 10-12 | Missing/wrong/forged capability or target -> Setup/writes/cleanup deny before mutation, including prefix-only names, normal stockroom_local, mismatched app/worker and forbidden targets | P01-S02-T002-AC-002 | T003 obtains a proven selected real replica set and exact ephemeral target capability; constraints/fixtures remain absent until T004. |
| SG-02; D31 section 4.1 | D34 sections 3-4/16; D35 sections 6/10.1; D04 sections 10-12 | Standalone or unexpected set/profile -> Target is not accepted for transaction tests; no fallback to ordinary dev/demo/private DB or relaxed checks | P01-S02-T002-AC-003 | T003 obtains a proven selected real replica set and exact ephemeral target capability; constraints/fixtures remain absent until T004. |
| D35 section 6.1; protocol section 9.2 | D34 sections 3-4/16; D35 sections 6/10.1; D04 sections 10-12 | Process/path/port ownership changed -> No unknown process is stopped, path recursively cleared or new target adopted automatically; precise conflict retained | P01-S02-T002-AC-004 | T003 obtains a proven selected real replica set and exact ephemeral target capability; constraints/fixtures remain absent until T004. |
| D34 section 4.3; P01-GATE-006 | D34 sections 3-4/16; D35 sections 6/10.1; D04 sections 10-12 | Owned stage ends/fails -> Resources are tracked and closed only under revalidated same-run ownership; evidence/uncertainty survives unsafe teardown | P01-S02-T002-AC-005 | T003 obtains a proven selected real replica set and exact ephemeral target capability; constraints/fixtures remain absent until T004. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P01-S02-T001](#p01-s02-t001) | Entry before consuming produced interface | Verify the consumed S01 handoff and define the owned local/test profile | DONE; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| Root scope/protocol and actual target/run context | Before each affected action | Actual task/worktree/one-active-owner; independent target/capability/constraints at the appropriate stage | NONE RECORDED; no implementation/environment action performed | Target setup/constraint installation are earned outputs, not requirements before building themselves | T002 establishes guarded target; T004 installs/inspects constraints before ordinary fixtures; revalidate before cleanup |
| P02 current-owner/access/plan and P04 accepted/stock services | Downstream before protected/private/physical consumer | Real authoritative services and full accepted coordinator, no fake owner/session/direct stock writer | UNBOUND later atomic association; NOT RUN | Later included scope is not waived by an infrastructure helper | Preserve fail-closed admission and exact later ownership |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| ops/local/ native procedure/helpers | PLANNED | Selected binary/provenance/absolute data-log path/start/init/stop and primary/topology inspection | Only owned local resources; Linux execution distinct from Windows observation |
| backend/tests/support/ supervisor, target descriptor and run/worker resource guards | PLANNED | Independent ephemeral run capability, generated DB/app/port identity and revalidated setup/cleanup | No new business collection, public endpoint, prefix sweep or production capability |
| backend/tests/unit/ target policy and backend/tests/integration/ target/topology cases | PLANNED | Negative unsafe/mismatched target tests and real primary/ownership proof | Reject dangerous descriptors before mutations; never probe a real private target to test denial |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume T001 profile and actual S01 scripts/configs. Implement supervisor ownership before starting processes or executing initialization; assign a fresh UUID runId, exact generated test DB and bounded worker descriptor.
2. Verify selected binary checksum/provenance/platform/version, resolved command and intended absolute data/log paths. Check loopback port/process and path ownership; refuse unknown, occupied or escaping paths rather than stopping/deleting them.
3. Start only the explicitly owned selected native server/profile, initialize only a new verified empty set as an explicit operator step and await writable primary within a separate bounded resource stage. Record actual server version/FCV/set/member/loopback identity.
4. Bind trusted app context and actual target to the supervisor-held capability. Revalidate exact database/replica/connection/environment and forbidden ordinary local/private/demo/deployed profiles before setup, ordinary writes and teardown; a name prefix/self-computed fingerprint is insufficient.
5. Implement bounded owned process/resource tracking and preliminary teardown that captures evidence and stops scheduling before cleanup. If outcome, ownership or preservation is unsettled, retain the isolated target for bounded investigation; never delete it to assert rollback.
6. Run real primary/topology/standalone rejection and safe negative-descriptor/capability tests. No mock or ping-only proof passes replica-set qualification. Record exact single-member scope and hand off the guarded target to T003/T004.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S02-T002-AC-001 | Selected server actually started | Actual selected version/FCV, set/member and writable primary are independently observed on owned loopback data/log/port resources | D35 section 6.1; NFR-005 | P01-S02-T002-VERIFY-001 |
| P01-S02-T002-AC-002 | Missing/wrong/forged capability or target | Setup/writes/cleanup deny before mutation, including prefix-only names, normal stockroom_local, mismatched app/worker and forbidden targets | D34 section 4.1; D35 section 6.2 | P01-S02-T002-VERIFY-002 |
| P01-S02-T002-AC-003 | Standalone or unexpected set/profile | Target is not accepted for transaction tests; no fallback to ordinary dev/demo/private DB or relaxed checks | SG-02; D31 section 4.1 | P01-S02-T002-VERIFY-003 |
| P01-S02-T002-AC-004 | Process/path/port ownership changed | No unknown process is stopped, path recursively cleared or new target adopted automatically; precise conflict retained | D35 section 6.1; protocol section 9.2 | P01-S02-T002-VERIFY-004 |
| P01-S02-T002-AC-005 | Owned stage ends/fails | Resources are tracked and closed only under revalidated same-run ownership; evidence/uncertainty survives unsafe teardown | D34 section 4.3; P01-GATE-006 | P01-S02-T002-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P01-S02-T002-VERIFY-001 - Selected server actually started | P01-S02-T002-AC-001; D35 section 6.1; NFR-005 | Use recorded binary provenance plus actual server/topology/primary observations; ping alone is insufficient; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Actual selected version/FCV, set/member and writable primary are independently observed on owned loopback data/log/port resources | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T003 obtains a proven selected real replica set and exact ephemeral target capability; constraints/fixtures remain absent until T004. |
| P01-S02-T002-VERIFY-002 - Missing/wrong/forged capability or target | P01-S02-T002-AC-002; D34 section 4.1; D35 section 6.2 | Exercise safe local canaries/invalid descriptors and inspect unchanged state plus no unsafe connection/action; do not target private infrastructure; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Setup/writes/cleanup deny before mutation, including prefix-only names, normal stockroom_local, mismatched app/worker and forbidden targets | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T003 obtains a proven selected real replica set and exact ephemeral target capability; constraints/fixtures remain absent until T004. |
| P01-S02-T002-VERIFY-003 - Standalone or unexpected set/profile | P01-S02-T002-AC-003; SG-02; D31 section 4.1 | Run against owned standalone/mismatch scenario only if safe, otherwise prove guarded rejection with explicit narrower context; actual real positive set remains required; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Target is not accepted for transaction tests; no fallback to ordinary dev/demo/private DB or relaxed checks | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T003 obtains a proven selected real replica set and exact ephemeral target capability; constraints/fixtures remain absent until T004. |
| P01-S02-T002-VERIFY-004 - Process/path/port ownership changed | P01-S02-T002-AC-004; D35 section 6.1; protocol section 9.2 | Verify occupied/collision/path-escape refusal with isolated canaries and actual bounded owned lifecycle; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | No unknown process is stopped, path recursively cleared or new target adopted automatically; precise conflict retained | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T003 obtains a proven selected real replica set and exact ephemeral target capability; constraints/fixtures remain absent until T004. |
| P01-S02-T002-VERIFY-005 - Owned stage ends/fails | P01-S02-T002-AC-005; D34 section 4.3; P01-GATE-006 | Exercise successful closure and guarded preservation on failed ownership/quiescence; record real cleanup limits; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Resources are tracked and closed only under revalidated same-run ownership; evidence/uncertainty survives unsafe teardown | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T003 obtains a proven selected real replica set and exact ephemeral target capability; constraints/fixtures remain absent until T004. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and section 5 derived index | Record actual claim/state/steps/AC/check/evidence/limitations; check only after full required scope passes | P01-S02-T002 and each concrete local AC/VERIFY | PLANNED update during execution; no claim/run now |
| Parent phase and PROGRESS.md | Reconcile earned phase contribution and consolidated state/counts from real task records | Actual source/procedure/evidence context; do not count authored tasks as completed features | PLANNED; source historical snapshots not rewritten by this request |
| D37 section 14 and affected owning contracts | Bind exact requirement/AS/V branch -> real task/source/local assertion/procedure/evidence; resolve any material contract conflict in its owner | NFR-005/NFR-012; AS-018-C06 supporting scope; V34-02/V35-04 guarded-target branches; SG-02; P01-EXIT-010 | Actual associations UNBOUND until recorded; whole requirement/family remains open where later obligations exist |
| Evidence guide; existing HANDOFF/DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Sanitized actual run/context/result/resource/outcome/next action; precise blocked scope or resolved decision only if relevant | Actual OS/versions/topology/target alias/constraints/revision-or-worktree, safe evidence references | PLANNED; no fabricated run/commit/private value, no new record copied now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation, runtime/native/DB test or operational action performed | All local AC/VERIFY | Only the requested sprint document is being authored; implementation expectations remain untested | NOT RUN | No run/revision/target/evidence invented; verify readiness before claim |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T003 obtains a proven selected real replica set and exact ephemeral target capability; constraints/fixtures remain absent until T004. | NOT STARTED; no capability earned yet | Required dependency and task verification above; evidence NONE RECORDED | Every affected unrun acceptance stays open with its real consumer | Verify actual producer/context, claim one ready authorized task and perform ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P01-S02-T003

**Implement compatible bounded database clients and explicit session context**

- [ ] P01-S02-T003 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Required verification | NOT RUN for per-row VERIFY bindings; aggregate local observations in EV-P01-EXIT-20261209T072000Z-r01 @ 5a8ed6f are supporting only |
| Execution/evidence | Evidence/P01 + P02-S01-T001 hardening |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Provide the real canonical connection/session/cursor/deadline ownership interfaces consumed by setup, reads and transaction collaborators. Establish actual driver compatibility and bounded resource behavior without installing business constraints or claiming the later complete posting coordinator.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included implemented capability | Provide the real canonical connection/session/cursor/deadline ownership interfaces consumed by setup, reads and transaction collaborators. Establish actual driver compatibility and bounded resource behavior without installing business constraints or claiming the later complete posting coordinator. | NFR-005/NFR-011/NFR-012; AS-018-C01/C06 supporting scope; V35-09 foundation; P01-GATE-007 |
| Consumed interface and exact source | D31 sections 4/6.3/16.1; D35 sections 7.3/11; D04 sections 5-8/10 | Same canonical owner; current inspected implementation absent |
| Later boundary / receiving owner | T004 consumes canonical bounded clients and target capability; T006 qualifies the real session adapter; T007/T008 add safe persistence/read/runner behavior on the same owners. | No application/AS/V/domain/host/release completion inferred |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| D31 section 4.1; D35 section 7.3 | D31 sections 4/6.3/16.1; D35 sections 7.3/11; D04 sections 5-8/10 | Installed driver graph inspected -> Business models/repositories and sessions use the actual compatible owning client; adapter reuse or separate-client reason/footprint is explicit | P01-S02-T003-AC-001 | T004 consumes canonical bounded clients and target capability; T006 qualifies the real session adapter; T007/T008 add safe persistence/read/runner behavior on the same owners. |
| D35 sections 5/7.1/7.3; V35-09 | D31 sections 4/6.3/16.1; D35 sections 7.3/11; D04 sections 5-8/10 | Connection/transport inputs applied -> Selected bounded options are observed; bad TLS/query/profile inputs fail closed without credential dumps or fallback | P01-S02-T003-AC-002 | T004 consumes canonical bounded clients and target capability; T006 qualifies the real session adapter; T007/T008 add safe persistence/read/runner behavior on the same owners. |
| D31 sections 4.1/6.3 | D31 sections 4/6.3/16.1; D35 sections 7.3/11; D04 sections 5-8/10 | Collaborator receives session/context -> No unguarded sessionless fallback, nested/parallel same-session work or client per repository/request exists | P01-S02-T003-AC-003 | T004 consumes canonical bounded clients and target capability; T006 qualifies the real session adapter; T007/T008 add safe persistence/read/runner behavior on the same owners. |
| D31 section 4.2; V35-09 | D31 sections 4/6.3/16.1; D35 sections 7.3/11; D04 sections 5-8/10 | Read/command times out or responds late -> No new scheduling after deadline; already-started work remains tracked to safe closure and is never called rolled back from timer alone | P01-S02-T003-AC-004 | T004 consumes canonical bounded clients and target capability; T006 qualifies the real session adapter; T007/T008 add safe persistence/read/runner behavior on the same owners. |
| P01-EXIT-009/012; D35 section 11 | D31 sections 4/6.3/16.1; D35 sections 7.3/11; D04 sections 5-8/10 | Import or close lifecycle exercised -> Imports cause no network/listener/schema/data work; owned cursors/sessions/clients close on success/failure within measured scope | P01-S02-T003-AC-005 | T004 consumes canonical bounded clients and target capability; T006 qualifies the real session adapter; T007/T008 add safe persistence/read/runner behavior on the same owners. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P01-S02-T001](#p01-s02-t001) | Entry before consuming produced interface | Verify the consumed S01 handoff and define the owned local/test profile | DONE; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T002](#p01-s02-t002) | Entry before consuming produced interface | Implement the run supervisor and qualify the owned real replica set | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| Root scope/protocol and actual target/run context | Before each affected action | Actual task/worktree/one-active-owner; independent target/capability/constraints at the appropriate stage | NONE RECORDED; no implementation/environment action performed | Target setup/constraint installation are earned outputs, not requirements before building themselves | T002 establishes guarded target; T004 installs/inspects constraints before ordinary fixtures; revalidate before cleanup |
| P02 current-owner/access/plan and P04 accepted/stock services | Downstream before protected/private/physical consumer | Real authoritative services and full accepted coordinator, no fake owner/session/direct stock writer | UNBOUND later atomic association; NOT RUN | Later included scope is not waived by an infrastructure helper | Preserve fail-closed admission and exact later ownership |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/infrastructure/database/; backend/src/config/env.ts; backend/src/server.ts | PLANNED; S01 owners must exist first | Canonical business connection/client, exact selected transport/options and tracked lifecycle | One compatible business client; explicit caller-owned session, no per-request clients or import-time IO |
| backend/src/modules/*/ repository/public transaction-context types actually needed | PLANNED | Nonoptional trusted context/session/deadline and sequential ownership contracts | No cross-module model imports, nested transactions or permissive sessionless write overload |
| backend/tests/unit/ and backend/tests/integration/ client/session/transport cases | PLANNED | Real resolved graph/options/session origin/bounded transport/cleanup assertions | No data fixtures before T004; use connection/session/command observations appropriate to this stage |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual pnpm resolution for Mongoose 9.13.1/direct driver 7.9.1 and connect-mongo 6.0.0 selected by sources. Verify compatible concrete client/session interfaces; record any separately required adapter client and bounded footprint before T006.
2. Implement explicit connect/close ownership and immutable config with D35 maxPoolSize10/min0/maxConnecting2/waitQueue1000ms/selection2000ms/connect5000ms/socket10000ms; no URI query override weakens concerns/TLS.
3. Obtain ClientSession from the actual business connection/client. Define nonoptional caller-owned context and sequential query/aggregate/update/insert boundaries; no Promise.all, nested transaction or no-session fallback inside an attempt.
4. Implement monotonic remaining-budget helpers and tracked command/cursor/session ownership. Apply remaining maxTimeMS only to supported operations; timeout/Promise.race does not cancel work or establish rollback. Do not rely on deprecated/no-effect timeoutMS.
5. Run real compatibility/session-origin/read-only command and pool/selection/failure/close checks on the guarded target. Separate declared transport ceilings from actual measured behavior; do not write ordinary fixtures before constraints.
6. Keep imports/build/startup free of setup/provision/seed/reset. Hand canonical clients/context/deadline interfaces to T004/T006/T007/T008 and record exact unresolved transport qualification.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S02-T003-AC-001 | Installed driver graph inspected | Business models/repositories and sessions use the actual compatible owning client; adapter reuse or separate-client reason/footprint is explicit | D31 section 4.1; D35 section 7.3 | P01-S02-T003-VERIFY-001 |
| P01-S02-T003-AC-002 | Connection/transport inputs applied | Selected bounded options are observed; bad TLS/query/profile inputs fail closed without credential dumps or fallback | D35 sections 5/7.1/7.3; V35-09 | P01-S02-T003-VERIFY-002 |
| P01-S02-T003-AC-003 | Collaborator receives session/context | No unguarded sessionless fallback, nested/parallel same-session work or client per repository/request exists | D31 sections 4.1/6.3 | P01-S02-T003-VERIFY-003 |
| P01-S02-T003-AC-004 | Read/command times out or responds late | No new scheduling after deadline; already-started work remains tracked to safe closure and is never called rolled back from timer alone | D31 section 4.2; V35-09 | P01-S02-T003-VERIFY-004 |
| P01-S02-T003-AC-005 | Import or close lifecycle exercised | Imports cause no network/listener/schema/data work; owned cursors/sessions/clients close on success/failure within measured scope | P01-EXIT-009/012; D35 section 11 | P01-S02-T003-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P01-S02-T003-VERIFY-001 - Installed driver graph inspected | P01-S02-T003-AC-001; D31 section 4.1; D35 section 7.3 | Inspect actual resolved imports/client identity; exercise real session ownership rather than structural type compatibility only; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Business models/repositories and sessions use the actual compatible owning client; adapter reuse or separate-client reason/footprint is explicit | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T004 consumes canonical bounded clients and target capability; T006 qualifies the real session adapter; T007/T008 add safe persistence/read/runner behavior on the same owners. |
| P01-S02-T003-VERIFY-002 - Connection/transport inputs applied | P01-S02-T003-AC-002; D35 sections 5/7.1/7.3; V35-09 | Inspect applied options and actual bounded owned connection/pool failure cases; sanitize error categories; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Selected bounded options are observed; bad TLS/query/profile inputs fail closed without credential dumps or fallback | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T004 consumes canonical bounded clients and target capability; T006 qualifies the real session adapter; T007/T008 add safe persistence/read/runner behavior on the same owners. |
| P01-S02-T003-VERIFY-003 - Collaborator receives session/context | P01-S02-T003-AC-003; D31 sections 4.1/6.3 | Use type/build plus instrumented real command session/context observations; static review alone cannot prove actual propagation; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | No unguarded sessionless fallback, nested/parallel same-session work or client per repository/request exists | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T004 consumes canonical bounded clients and target capability; T006 qualifies the real session adapter; T007/T008 add safe persistence/read/runner behavior on the same owners. |
| P01-S02-T003-VERIFY-004 - Read/command times out or responds late | P01-S02-T003-AC-004; D31 section 4.2; V35-09 | Observe real bounded failure/late completion plus isolated scheduling seams; state exactly which layer each proves; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | No new scheduling after deadline; already-started work remains tracked to safe closure and is never called rolled back from timer alone | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T004 consumes canonical bounded clients and target capability; T006 qualifies the real session adapter; T007/T008 add safe persistence/read/runner behavior on the same owners. |
| P01-S02-T003-VERIFY-005 - Import or close lifecycle exercised | P01-S02-T003-AC-005; P01-EXIT-009/012; D35 section 11 | Actual compiled import/lifecycle checks and independent resource observations; no prepared business data yet; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Imports cause no network/listener/schema/data work; owned cursors/sessions/clients close on success/failure within measured scope | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T004 consumes canonical bounded clients and target capability; T006 qualifies the real session adapter; T007/T008 add safe persistence/read/runner behavior on the same owners. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and section 5 derived index | Record actual claim/state/steps/AC/check/evidence/limitations; check only after full required scope passes | P01-S02-T003 and each concrete local AC/VERIFY | PLANNED update during execution; no claim/run now |
| Parent phase and PROGRESS.md | Reconcile earned phase contribution and consolidated state/counts from real task records | Actual source/procedure/evidence context; do not count authored tasks as completed features | PLANNED; source historical snapshots not rewritten by this request |
| D37 section 14 and affected owning contracts | Bind exact requirement/AS/V branch -> real task/source/local assertion/procedure/evidence; resolve any material contract conflict in its owner | NFR-005/NFR-011/NFR-012; AS-018-C01/C06 supporting scope; V35-09 foundation; P01-GATE-007 | Actual associations UNBOUND until recorded; whole requirement/family remains open where later obligations exist |
| Evidence guide; existing HANDOFF/DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Sanitized actual run/context/result/resource/outcome/next action; precise blocked scope or resolved decision only if relevant | Actual OS/versions/topology/target alias/constraints/revision-or-worktree, safe evidence references | PLANNED; no fabricated run/commit/private value, no new record copied now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation, runtime/native/DB test or operational action performed | All local AC/VERIFY | Only the requested sprint document is being authored; implementation expectations remain untested | NOT RUN | No run/revision/target/evidence invented; verify readiness before claim |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T004 consumes canonical bounded clients and target capability; T006 qualifies the real session adapter; T007/T008 add safe persistence/read/runner behavior on the same owners. | NOT STARTED; no capability earned yet | Required dependency and task verification above; evidence NONE RECORDED | Every affected unrun acceptance stays open with its real consumer | Verify actual producer/context, claim one ready authorized task and perform ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P01-S02-T004

**Implement canonical models and explicit non-destructive schema setup**

- [ ] P01-S02-T004 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Required verification | NOT RUN for per-row VERIFY bindings; aggregate local observations in EV-P01-EXIT-20261209T072000Z-r01 @ 5a8ed6f are supporting only |
| Execution/evidence | Evidence/P01 + P02-S01-T001 hardening |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Implement exact D29 model-owned business definitions and the selected plan/apply/verify setup interface for all 19 collections. This task establishes real installed constraints and non-destructive drift handling; T005 owns the independent expanded BSON/constraint corpus. Model availability is not domain-service completion.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included implemented capability | Implement exact D29 model-owned business definitions and the selected plan/apply/verify setup interface for all 19 collections. This task establishes real installed constraints and non-destructive drift handling; T005 owns the independent expanded BSON/constraint corpus. Model availability is not domain-service completion. | BR-025; NFR-004/NFR-005/NFR-012; AS-018-C06; V34-02/V35-04; P01-EXIT-011 |
| Consumed interface and exact source | D29 sections 1-18; D04 sections 5-8/10; D35 sections 7.2/10.1-10.2 | Same canonical owner; current inspected implementation absent |
| Later boundary / receiving owner | T005 can create only coherent isolated schema-valid foundation fixtures after verifying installed definitions. T006 exercises the adapter; domain repositories/services still need their own later behavior. | No application/AS/V/domain/host/release completion inferred |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| AS-018-C06; D29 sections 1-18; V35-04 | D29 sections 1-18; D04 sections 5-8/10; D35 sections 7.2/10.1-10.2 | Fresh exact guarded target -> All 19 required collections and exact model-owned validators/named indexes/native session shape are applied and freshly inspected against D29 | P01-S02-T004-AC-001 | T005 can create only coherent isolated schema-valid foundation fixtures after verifying installed definitions. T006 exercises the adapter; domain repositories/services still need their own later behavior. |
| D35 section 10.1; P01-EXIT-009 | D29 sections 1-18; D04 sections 5-8/10; D35 sections 7.2/10.1-10.2 | Plan or verify invoked before/after setup -> Mode is read-only, including no accidental adapter TTL/collection creation, credential hashing, owner/seed/session/business change | P01-S02-T004-AC-002 | T005 can create only coherent isolated schema-valid foundation fixtures after verifying installed definitions. T006 exercises the adapter; domain repositories/services still need their own later behavior. |
| D35 section 7.2; V35-04 | D29 sections 1-18; D04 sections 5-8/10; D35 sections 7.2/10.1-10.2 | Apply rerun on matching metadata -> Report unchanged; definition hashes, records, revisions, sessions and history remain unchanged | P01-S02-T004-AC-003 | T005 can create only coherent isolated schema-valid foundation fixtures after verifying installed definitions. T006 exercises the adapter; domain repositories/services still need their own later behavior. |
| D29 sections 15-16; D35 sections 7.2/10 | D29 sections 1-18; D04 sections 5-8/10; D35 sections 7.2/10.1-10.2 | Incompatible validator/index/options or duplicate -> Specific drift/conflict exit and safe category; no destructive repair or unrelated metadata/data change | P01-S02-T004-AC-004 | T005 can create only coherent isolated schema-valid foundation fixtures after verifying installed definitions. T006 exercises the adapter; domain repositories/services still need their own later behavior. |
| D35 sections 7.2/10.1; SG-02 | D29 sections 1-18; D04 sections 5-8/10; D35 sections 7.2/10.1-10.2 | Runtime/import or malformed target/mode -> No business auto-DDL/repair/startup setup; bad input/target exits2, drift3, other failure1; no bypass flags | P01-S02-T004-AC-005 | T005 can create only coherent isolated schema-valid foundation fixtures after verifying installed definitions. T006 exercises the adapter; domain repositories/services still need their own later behavior. |
| D29 section 14; D35 section 7.2 | D29 sections 1-18; D04 sections 5-8/10; D35 sections 7.2/10.1-10.2 | Adapter exception inspected -> Only sessions has native expires_1 {expires:1}/expireAfterSeconds0; no business history TTL/envelope or unselected adapter fields | P01-S02-T004-AC-006 | T005 can create only coherent isolated schema-valid foundation fixtures after verifying installed definitions. T006 exercises the adapter; domain repositories/services still need their own later behavior. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P01-S02-T002](#p01-s02-t002) | Entry before consuming produced interface | Implement the run supervisor and qualify the owned real replica set | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T003](#p01-s02-t003) | Entry before consuming produced interface | Implement compatible bounded database clients and explicit session context | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| Root scope/protocol and actual target/run context | Before each affected action | Actual task/worktree/one-active-owner; independent target/capability/constraints at the appropriate stage | NONE RECORDED; no implementation/environment action performed | Target setup/constraint installation are earned outputs, not requirements before building themselves | T002 establishes guarded target; T004 installs/inspects constraints before ordinary fixtures; revalidate before cleanup |
| P02 current-owner/access/plan and P04 accepted/stock services | Downstream before protected/private/physical consumer | Real authoritative services and full accepted coordinator, no fake owner/session/direct stock writer | UNBOUND later atomic association; NOT RUN | Later included scope is not waived by an infrastructure helper | Preserve fail-closed admission and exact later ownership |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/<canonical-owner>/models/ and model-owned finite validator/index definitions | PLANNED | Eighteen business collection contracts under D04 canonical owners; exact D29 types/nulls/arrays/revisions/same-document expressions | No competing infrastructure copy of domain schemas, implicit __v/subdocument fields or business CRUD generated |
| backend/src/scripts/database/setupDatabase.ts; shared database target/metadata helpers | PLANNED | Compiled setupDatabase.js --mode plan\|apply\|verify --expect-target contract, exact source-derived manifest/hash and fresh inspection | No migration ledger, force/drop/reset flag, request-time setup or automatic drift repair |
| backend/src/infrastructure/sessions/ adapter definition/metadata boundary | PLANNED | Nineteenth sessions collection with D29 native adapter shape and exact TTL exception | No Mongoose business envelope/fields/defaults or history TTL |
| backend/tests/integration/ setup/idempotence/drift tests and unit manifest checks | PLANNED | Fresh target, unchanged reapply, read-only modes and drift/duplicate/no-repair assertions | All writes remain target-guarded; T005 extends independent corpus |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume T002/T003 target/client interfaces. Inventory all 19 D35 section 7.2 collections and exact D29 envelope, object keys, nullable fields, finite expressions, index expansion rules/options/key order under their canonical modules; do not infer fields/indexes from Mongoose defaults.
2. Implement business schemas with strict:'throw', explicit collections, specified revision/control fields, no __v or extra embedded _id, explicit Int32/BigInt-to-Long handling and business autoCreate=false/autoIndex=false. Keep domain service/endpoint code outside this task.
3. Generate exact finite $jsonSchema and type-guarded $expr validators with strict/error, required-null/additionalProperties rules, exact long/Decimal128-bound expressions, embedded identity cardinality and same-document state/arithmetic constraints from D29.
4. Implement dedicated validated operator target/config/mode and independent --expect-target checks. Plan/verify are genuinely read-only: no database creation, adapter construction/index initialization, sessions, credential hashing or data repair. Apply only explicit reviewed non-destructive creation/compatible changes after exact target proof.
5. Install exact named indexes/partial filters/collations/options and adapter expires_1 TTL under D29. Compare incompatible existing metadata/duplicates before accepting; stop/report drift without dropping/rebuilding indexes, deleting records or resetting controls/balances. Do not run syncIndexes.
6. Freshly inspect actual metadata after apply and record deterministic definition fingerprints without credential/document dumps. Exact reapply must report unchanged and preserve all records; existing business metadata is not silently repaired.
7. Implement D35 exit0 requested-mode success/2 invalid config-target/3 drift-conflict/1 other execution failure. Run fresh apply/read-only/reapply/drift tests on isolated targets; hand installed constraint proof to T005 before ordinary fixtures.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S02-T004-AC-001 | Fresh exact guarded target | All 19 required collections and exact model-owned validators/named indexes/native session shape are applied and freshly inspected against D29 | AS-018-C06; D29 sections 1-18; V35-04 | P01-S02-T004-VERIFY-001 |
| P01-S02-T004-AC-002 | Plan or verify invoked before/after setup | Mode is read-only, including no accidental adapter TTL/collection creation, credential hashing, owner/seed/session/business change | D35 section 10.1; P01-EXIT-009 | P01-S02-T004-VERIFY-002 |
| P01-S02-T004-AC-003 | Apply rerun on matching metadata | Report unchanged; definition hashes, records, revisions, sessions and history remain unchanged | D35 section 7.2; V35-04 | P01-S02-T004-VERIFY-003 |
| P01-S02-T004-AC-004 | Incompatible validator/index/options or duplicate | Specific drift/conflict exit and safe category; no destructive repair or unrelated metadata/data change | D29 sections 15-16; D35 sections 7.2/10 | P01-S02-T004-VERIFY-004 |
| P01-S02-T004-AC-005 | Runtime/import or malformed target/mode | No business auto-DDL/repair/startup setup; bad input/target exits2, drift3, other failure1; no bypass flags | D35 sections 7.2/10.1; SG-02 | P01-S02-T004-VERIFY-005 |
| P01-S02-T004-AC-006 | Adapter exception inspected | Only sessions has native expires_1 {expires:1}/expireAfterSeconds0; no business history TTL/envelope or unselected adapter fields | D29 section 14; D35 section 7.2 | P01-S02-T004-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P01-S02-T004-VERIFY-001 - Fresh exact guarded target | P01-S02-T004-AC-001; AS-018-C06; D29 sections 1-18; V35-04 | Independent expected manifest versus raw listCollections/listIndexes/types/options; record fingerprint and actual isolated context; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | All 19 required collections and exact model-owned validators/named indexes/native session shape are applied and freshly inspected against D29 | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T005 can create only coherent isolated schema-valid foundation fixtures after verifying installed definitions. T006 exercises the adapter; domain repositories/services still need their own later behavior. |
| P01-S02-T004-VERIFY-002 - Plan or verify invoked before/after setup | P01-S02-T004-AC-002; D35 section 10.1; P01-EXIT-009 | Compare actual before/after DB metadata and content; uninitialized/initialized isolated target cases, not just code review; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Mode is read-only, including no accidental adapter TTL/collection creation, credential hashing, owner/seed/session/business change | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T005 can create only coherent isolated schema-valid foundation fixtures after verifying installed definitions. T006 exercises the adapter; domain repositories/services still need their own later behavior. |
| P01-S02-T004-VERIFY-003 - Apply rerun on matching metadata | P01-S02-T004-AC-003; D35 section 7.2; V35-04 | Run actual exact apply twice and independently compare raw metadata/content signatures with safe redaction; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Report unchanged; definition hashes, records, revisions, sessions and history remain unchanged | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T005 can create only coherent isolated schema-valid foundation fixtures after verifying installed definitions. T006 exercises the adapter; domain repositories/services still need their own later behavior. |
| P01-S02-T004-VERIFY-004 - Incompatible validator/index/options or duplicate | P01-S02-T004-AC-004; D29 sections 15-16; D35 sections 7.2/10 | Introduce controlled isolated drift/collision canaries, invoke setup and compare exact before/after; never use private targets; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Specific drift/conflict exit and safe category; no destructive repair or unrelated metadata/data change | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T005 can create only coherent isolated schema-valid foundation fixtures after verifying installed definitions. T006 exercises the adapter; domain repositories/services still need their own later behavior. |
| P01-S02-T004-VERIFY-005 - Runtime/import or malformed target/mode | P01-S02-T004-AC-005; D35 sections 7.2/10.1; SG-02 | Actual compiled import/startup/config/operator negative cases with side-effect observations and exact exit categories; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | No business auto-DDL/repair/startup setup; bad input/target exits2, drift3, other failure1; no bypass flags | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T005 can create only coherent isolated schema-valid foundation fixtures after verifying installed definitions. T006 exercises the adapter; domain repositories/services still need their own later behavior. |
| P01-S02-T004-VERIFY-006 - Adapter exception inspected | P01-S02-T004-AC-006; D29 section 14; D35 section 7.2 | Fresh raw adapter/business index/property inspection; T006 later exercises actual set/get/touch/destroy; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Only sessions has native expires_1 {expires:1}/expireAfterSeconds0; no business history TTL/envelope or unselected adapter fields | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T005 can create only coherent isolated schema-valid foundation fixtures after verifying installed definitions. T006 exercises the adapter; domain repositories/services still need their own later behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and section 5 derived index | Record actual claim/state/steps/AC/check/evidence/limitations; check only after full required scope passes | P01-S02-T004 and each concrete local AC/VERIFY | PLANNED update during execution; no claim/run now |
| Parent phase and PROGRESS.md | Reconcile earned phase contribution and consolidated state/counts from real task records | Actual source/procedure/evidence context; do not count authored tasks as completed features | PLANNED; source historical snapshots not rewritten by this request |
| D37 section 14 and affected owning contracts | Bind exact requirement/AS/V branch -> real task/source/local assertion/procedure/evidence; resolve any material contract conflict in its owner | BR-025; NFR-004/NFR-005/NFR-012; AS-018-C06; V34-02/V35-04; P01-EXIT-011 | Actual associations UNBOUND until recorded; whole requirement/family remains open where later obligations exist |
| Evidence guide; existing HANDOFF/DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Sanitized actual run/context/result/resource/outcome/next action; precise blocked scope or resolved decision only if relevant | Actual OS/versions/topology/target alias/constraints/revision-or-worktree, safe evidence references | PLANNED; no fabricated run/commit/private value, no new record copied now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation, runtime/native/DB test or operational action performed | All local AC/VERIFY | Only the requested sprint document is being authored; implementation expectations remain untested | NOT RUN | No run/revision/target/evidence invented; verify readiness before claim |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T005 can create only coherent isolated schema-valid foundation fixtures after verifying installed definitions. T006 exercises the adapter; domain repositories/services still need their own later behavior. | NOT STARTED; no capability earned yet | Required dependency and task verification above; evidence NONE RECORDED | Every affected unrun acceptance stays open with its real consumer | Verify actual producer/context, claim one ready authorized task and perform ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P01-S02-T005

**Qualify raw BSON, validators and installed identity constraints**

- [ ] P01-S02-T005 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Required verification | NOT RUN for per-row VERIFY bindings; aggregate local observations in EV-P01-EXIT-20261209T072000Z-r01 @ 5a8ed6f are supporting only |
| Execution/evidence | Evidence/P01 + P02-S01-T001 hardening |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Build and run an independent persistence corpus across all installed D29 constraint families. It proves actual raw storage/enforcement and checked conversion without manufacturing physical history, bypassing validation or claiming every future domain/API transition.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included implemented capability | Build and run an independent persistence corpus across all installed D29 constraint families. It proves actual raw storage/enforcement and checked conversion without manufacturing physical history, bypassing validation or claiming every future domain/API transition. | BR-003/BR-004/BR-025; NFR-004/NFR-005; AS-015-C04/AS-018-C06 supporting scope; V34-01/V34-02/V31-15; P01-EXIT-011 |
| Consumed interface and exact source | D29 sections 2-16; D30 exact conversion boundaries; D34 sections 4-5/7.2; D35 section 7.2 | Same canonical owner; current inspected implementation absent |
| Later boundary / receiving owner | T006/T007/T008 receive actual verified constraints/conversions and valid nonstock fixture factories. P04/domain service races, immutable-history APIs and complete money/currency workflows remain later. | No application/AS/V/domain/host/release completion inferred |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-003/004; AS-015-C04 supporting; D29 section 2 | D29 sections 2-16; D30 exact conversion boundaries; D34 sections 4-5/7.2; D35 section 7.2 | Valid primitive/value boundary persisted/read -> Raw BSON and checked hydration/lean/aggregate/update/DTO representations match D29/D30 exactly without lossy conversion | P01-S02-T005-AC-001 | T006/T007/T008 receive actual verified constraints/conversions and valid nonstock fixture factories. P04/domain service races, immutable-history APIs and complete money/currency workflows remain later. |
| D29 section 16; D34 section 7.2 | D29 sections 2-16; D30 exact conversion boundaries; D34 sections 4-5/7.2; D35 section 7.2 | Missing/null/extra/wrong type/array/state candidate -> Actual installed validator rejects invalid same-document cases; no candidate or other baseline change remains | P01-S02-T005-AC-002 | T006/T007/T008 receive actual verified constraints/conversions and valid nonstock fixture factories. P04/domain service races, immutable-history APIs and complete money/currency workflows remain later. |
| BR-025; AS-018-C06; D29 section 15 | D29 sections 2-16; D30 exact conversion boundaries; D34 sections 4-5/7.2; D35 section 7.2 | Foundation metadata identity collision -> Installed constraints reject real coherent metadata duplicates, including bounded overlap, without catch-and-skip partial acceptance; accepted physical/source-effect uniqueness is inspected now and exercised through real services later | P01-S02-T005-AC-003 | T006/T007/T008 receive actual verified constraints/conversions and valid nonstock fixture factories. P04/domain service races, immutable-history APIs and complete money/currency workflows remain later. |
| D29 sections 5-6/15 | D29 sections 2-16; D30 exact conversion boundaries; D34 sections 4-5/7.2; D35 section 7.2 | Permitted duplicate/provenance null -> Valid scope differences/contact duplicates/null seed allow their owned behavior; seed version excluded from identity | P01-S02-T005-AC-004 | T006/T007/T008 receive actual verified constraints/conversions and valid nonstock fixture factories. P04/domain service races, immutable-history APIs and complete money/currency workflows remain later. |
| D29 sections 4/14-16; D34 section 7.2 | D29 sections 2-16; D30 exact conversion boundaries; D34 sections 4-5/7.2; D35 section 7.2 | Compound/embedded/control/history metadata inspected -> Exact key order/partial options and explicit embedded conditions match owners; controls/types/no-history-TTL are real; service immutability remains separately required | P01-S02-T005-AC-005 | T006/T007/T008 receive actual verified constraints/conversions and valid nonstock fixture factories. P04/domain service races, immutable-history APIs and complete money/currency workflows remain later. |
| D29 section 18; D37 section 14 | D29 sections 2-16; D30 exact conversion boundaries; D34 sections 4-5/7.2; D35 section 7.2 | Corpus and result boundary reviewed -> Every required installed constraint family has a named assertion, independent oracle and actual layer; future domain/provenance branches remain open | P01-S02-T005-AC-006 | T006/T007/T008 receive actual verified constraints/conversions and valid nonstock fixture factories. P04/domain service races, immutable-history APIs and complete money/currency workflows remain later. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P01-S02-T003](#p01-s02-t003) | Entry before consuming produced interface | Implement compatible bounded database clients and explicit session context | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T004](#p01-s02-t004) | Entry before consuming produced interface | Implement canonical models and explicit non-destructive schema setup | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| Root scope/protocol and actual target/run context | Before each affected action | Actual task/worktree/one-active-owner; independent target/capability/constraints at the appropriate stage | NONE RECORDED; no implementation/environment action performed | Target setup/constraint installation are earned outputs, not requirements before building themselves | T002 establishes guarded target; T004 installs/inspects constraints before ordinary fixtures; revalidate before cleanup |
| P02 current-owner/access/plan and P04 accepted/stock services | Downstream before protected/private/physical consumer | Real authoritative services and full accepted coordinator, no fake owner/session/direct stock writer | UNBOUND later atomic association; NOT RUN | Later included scope is not waived by an infrastructure helper | Preserve fail-closed admission and exact later ownership |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/integration/ BSON/schema/index/uniqueness tests | PLANNED | Explicit family/register coverage and real negative writes/constraint races | Separate schema/constraint-only assertions from later real domain workflow proof |
| backend/tests/support/ coherent minimal foundation factories; tests/fixtures/ independent scalar/metadata expectations | PLANNED | Synthetic zero/nonstock records and independently reviewed expected BSON/constraint vectors | No canonical demo reuse, real owner values or fabricated accepted physical history |
| Owning models/mappers/public entries and packages/contracts exact implemented scalars | PLANNED from T004/S01 | Fix actual casting/validation/conversion defects in canonical owner; safe explicit checked DTO conversion | No global lossy Number getter, string/boolean coercion or raw BSON/BigInt JSON |
| This sprint/D37/evidence and affected D29/D30 only for real resolved source defects | Existing documentation | Bind each family/case/layer and remaining service/immutability obligation | No blanket V34-02/AS-018-C06 pass from schema intention |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. After T004 fresh verification, build a finite case register for all business record families and sessions: raw primitive/envelope, nullable/unknown/array branches, exact named uniqueness/partial/read indexes and same-document expressions from D29.
2. Use independent literal expected BSON/types/metadata and minimum/maximum/adjacent invalid vectors. Test Long/Int32/ObjectId/Date, BigInt hydration/lean/aggregation/update/driver conversion and checked DTO mapping; do not derive every expected value using production code.
3. Create only coherent minimal nonstock/zero foundation fixtures in the run-owned target. Use future domain services when their cross-record/posting behavior is required; a schema-only isolated candidate is labeled and never used as canonical accepted history. Negative invalid writes must reject and leave the baseline unchanged.
4. Test required-null versus missing, extra keys, wrong BSON types/bounds, duplicate embedded IDs, same-document arithmetic/state/stamps and type-guarded expression rejection. Include exact Decimal128 intermediate/boundary vectors without millions of rows or invalid business stock.
5. Inspect actual named unique keys/partial filters for every owner/SKU/warehouse-bin/balance/reservation/shipment/receipt/action-key/single-source/movement/event/seed identity. Exercise coherent nonstock metadata duplicates on real storage now; physical/accepted/source-effect duplicate scenarios that require unavailable normal services remain explicitly owned later, without weakening installation/metadata or applicable foundation uniqueness proof. Use real competing inserts and valid allowed cross-workspace/cross-warehouse/contact duplicates; never count a unique multikey index as embedded-ID validation.
6. Keep accepted-operation/movement/source-service and immutable-repository checks unqualified where they require P04/domain code. Finite schema-only vectors may not establish provenance or administrator tamper resistance; never add fake accepted stock rows to gain a green test.
7. Run the real corpus, fix canonical defects, rerun affected cases and bind independent assertions/raw safe metadata observations. Record unimplemented endpoint/domain/privilege/history branches explicitly for their later owners.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S02-T005-AC-001 | Valid primitive/value boundary persisted/read | Raw BSON and checked hydration/lean/aggregate/update/DTO representations match D29/D30 exactly without lossy conversion | BR-003/004; AS-015-C04 supporting; D29 section 2 | P01-S02-T005-VERIFY-001 |
| P01-S02-T005-AC-002 | Missing/null/extra/wrong type/array/state candidate | Actual installed validator rejects invalid same-document cases; no candidate or other baseline change remains | D29 section 16; D34 section 7.2 | P01-S02-T005-VERIFY-002 |
| P01-S02-T005-AC-003 | Foundation metadata identity collision | Installed constraints reject real coherent metadata duplicates, including bounded overlap, without catch-and-skip partial acceptance; accepted physical/source-effect uniqueness is inspected now and exercised through real services later | BR-025; AS-018-C06; D29 section 15 | P01-S02-T005-VERIFY-003 |
| P01-S02-T005-AC-004 | Permitted duplicate/provenance null | Valid scope differences/contact duplicates/null seed allow their owned behavior; seed version excluded from identity | D29 sections 5-6/15 | P01-S02-T005-VERIFY-004 |
| P01-S02-T005-AC-005 | Compound/embedded/control/history metadata inspected | Exact key order/partial options and explicit embedded conditions match owners; controls/types/no-history-TTL are real; service immutability remains separately required | D29 sections 4/14-16; D34 section 7.2 | P01-S02-T005-VERIFY-005 |
| P01-S02-T005-AC-006 | Corpus and result boundary reviewed | Every required installed constraint family has a named assertion, independent oracle and actual layer; future domain/provenance branches remain open | D29 section 18; D37 section 14 | P01-S02-T005-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P01-S02-T005-VERIFY-001 - Valid primitive/value boundary persisted/read | P01-S02-T005-AC-001; BR-003/004; AS-015-C04 supporting; D29 section 2 | Independent raw type/value vectors including maximum/adjacent overflow and money intermediate expressions; label helper versus real persisted branch; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Raw BSON and checked hydration/lean/aggregate/update/DTO representations match D29/D30 exactly without lossy conversion | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T006/T007/T008 receive actual verified constraints/conversions and valid nonstock fixture factories. P04/domain service races, immutable-history APIs and complete money/currency workflows remain later. |
| P01-S02-T005-VERIFY-002 - Missing/null/extra/wrong type/array/state candidate | P01-S02-T005-AC-002; D29 section 16; D34 section 7.2 | Submit one-factor isolated negative writes and compare independent before/after state; bypassDocumentValidation forbidden; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Actual installed validator rejects invalid same-document cases; no candidate or other baseline change remains | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T006/T007/T008 receive actual verified constraints/conversions and valid nonstock fixture factories. P04/domain service races, immutable-history APIs and complete money/currency workflows remain later. |
| P01-S02-T005-VERIFY-003 - Foundation metadata identity collision | P01-S02-T005-AC-003; BR-025; AS-018-C06; D29 section 15 | Actual index metadata plus independent duplicate/conflict cases; identify index safely, not generic E11000=>KEY_REUSE; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Installed constraints reject real coherent metadata duplicates, including bounded overlap, without catch-and-skip partial acceptance; accepted physical/source-effect uniqueness is inspected now and exercised through real services later | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T006/T007/T008 receive actual verified constraints/conversions and valid nonstock fixture factories. P04/domain service races, immutable-history APIs and complete money/currency workflows remain later. |
| P01-S02-T005-VERIFY-004 - Permitted duplicate/provenance null | P01-S02-T005-AC-004; D29 sections 5-6/15 | Independent allowed cross-workspace SKU, different-warehouse bin code and duplicate contact vectors; no new seat/binding authority; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Valid scope differences/contact duplicates/null seed allow their owned behavior; seed version excluded from identity | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T006/T007/T008 receive actual verified constraints/conversions and valid nonstock fixture factories. P04/domain service races, immutable-history APIs and complete money/currency workflows remain later. |
| P01-S02-T005-VERIFY-005 - Compound/embedded/control/history metadata inspected | P01-S02-T005-AC-005; D29 sections 4/14-16; D34 section 7.2 | Family-by-family raw metadata and direct rejection observations, not Mongoose unique intentions or false admin-proof assertion; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Exact key order/partial options and explicit embedded conditions match owners; controls/types/no-history-TTL are real; service immutability remains separately required | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T006/T007/T008 receive actual verified constraints/conversions and valid nonstock fixture factories. P04/domain service races, immutable-history APIs and complete money/currency workflows remain later. |
| P01-S02-T005-VERIFY-006 - Corpus and result boundary reviewed | P01-S02-T005-AC-006; D29 section 18; D37 section 14 | Review complete family coverage and actual safe evidence; no full accepted-action/API/history PASS from schema-only vectors; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Every required installed constraint family has a named assertion, independent oracle and actual layer; future domain/provenance branches remain open | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T006/T007/T008 receive actual verified constraints/conversions and valid nonstock fixture factories. P04/domain service races, immutable-history APIs and complete money/currency workflows remain later. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and section 5 derived index | Record actual claim/state/steps/AC/check/evidence/limitations; check only after full required scope passes | P01-S02-T005 and each concrete local AC/VERIFY | PLANNED update during execution; no claim/run now |
| Parent phase and PROGRESS.md | Reconcile earned phase contribution and consolidated state/counts from real task records | Actual source/procedure/evidence context; do not count authored tasks as completed features | PLANNED; source historical snapshots not rewritten by this request |
| D37 section 14 and affected owning contracts | Bind exact requirement/AS/V branch -> real task/source/local assertion/procedure/evidence; resolve any material contract conflict in its owner | BR-003/BR-004/BR-025; NFR-004/NFR-005; AS-015-C04/AS-018-C06 supporting scope; V34-01/V34-02/V31-15; P01-EXIT-011 | Actual associations UNBOUND until recorded; whole requirement/family remains open where later obligations exist |
| Evidence guide; existing HANDOFF/DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Sanitized actual run/context/result/resource/outcome/next action; precise blocked scope or resolved decision only if relevant | Actual OS/versions/topology/target alias/constraints/revision-or-worktree, safe evidence references | PLANNED; no fabricated run/commit/private value, no new record copied now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation, runtime/native/DB test or operational action performed | All local AC/VERIFY | Only the requested sprint document is being authored; implementation expectations remain untested | NOT RUN | No run/revision/target/evidence invented; verify readiness before claim |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T006/T007/T008 receive actual verified constraints/conversions and valid nonstock fixture factories. P04/domain service races, immutable-history APIs and complete money/currency workflows remain later. | NOT STARTED; no capability earned yet | Required dependency and task verification above; evidence NONE RECORDED | Every affected unrun acceptance stays open with its real consumer | Verify actual producer/context, claim one ready authorized task and perform ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P01-S02-T006

**Qualify persistent session storage and connected maintenance lifecycle**

- [ ] P01-S02-T006 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Required verification | NOT RUN for per-row VERIFY bindings; aggregate local observations in EV-P01-EXIT-20261209T072000Z-r01 @ 5a8ed6f are supporting only |
| Execution/evidence | Evidence/P01 + P02-S01-T001 hardening |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Exercise the real selected connect-mongo adapter, exact client footprint and bounded connected maintenance/health/shutdown behavior on an owned target. This is storage/lifecycle qualification; P02 owns real provisioning, login, regeneration, authVersion/CSRF and request-race enforcement.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included implemented capability | Exercise the real selected connect-mongo adapter, exact client footprint and bounded connected maintenance/health/shutdown behavior on an owned target. This is storage/lifecycle qualification; P02 owns real provisioning, login, regeneration, authVersion/CSRF and request-race enforcement. | NFR-001/NFR-002/NFR-005/NFR-013/NFR-014; AS-014-C04; AS-018-C01 supporting; V35-09 foundation; P01-EXIT-009/012 |
| Consumed interface and exact source | D29 section 14; D12 session policy; D35 sections 5/7.2-7.3/8.2/11; D34 sections 4.3/11.1 | Same canonical owner; current inspected implementation absent |
| Later boundary / receiving owner | P02 gets a verified real adapter/client/lifecycle interface, not owner/login/logout/CSRF/current-user authorization. T009/T010 consume honest maintenance and resource behavior. | No application/AS/V/domain/host/release completion inferred |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| D29 section 14; D35 section 7.2-7.3 | D29 section 14; D12 session policy; D35 sections 5/7.2-7.3/8.2/11; D34 sections 4.3/11.1 | Adapter persists/loads/touches/destroys -> Actual selected adapter/client works with exact native shape/options/TTL; pool footprint and closure observed | P01-S02-T006-AC-001 | P02 gets a verified real adapter/client/lifecycle interface, not owner/login/logout/CSRF/current-user authorization. T009/T010 consume honest maintenance and resource behavior. |
| D12/D29 section 14; D34 section 4.3 | D29 section 14; D12 session policy; D35 sections 5/7.2-7.3/8.2/11; D34 sections 4.3/11.1 | Absolute expiry inputs touched -> Anonymous10min/authenticated8h deadline preserved, no rolling/fallback lifetime; TTL lag is not access authority | P01-S02-T006-AC-002 | P02 gets a verified real adapter/client/lifecycle interface, not owner/login/logout/CSRF/current-user authorization. T009/T010 consume honest maintenance and resource behavior. |
| D35 section 11.1 | D29 section 14; D12 session policy; D35 sections 5/7.2-7.3/8.2/11; D34 sections 4.3/11.1 | Maintenance starts with no owner/business schema prerequisite -> Valid artifacts/config and bounded real authorized DB probe precede ready maintenance; API denies before session allocation | P01-S02-T006-AC-003 | P02 gets a verified real adapter/client/lifecycle interface, not owner/login/logout/CSRF/current-user authorization. T009/T010 consume honest maintenance and resource behavior. |
| D35 sections 8/11; SG-03 | D29 section 14; D12 session policy; D35 sections 5/7.2-7.3/8.2/11; D34 sections 4.3/11.1 | Open configuration lacks real prerequisite or DB/store fails -> No private admission/fake owner/session; actual readiness fails closed, safe categories and bounded resource behavior recorded | P01-S02-T006-AC-004 | P02 gets a verified real adapter/client/lifecycle interface, not owner/login/logout/CSRF/current-user authorization. T009/T010 consume honest maintenance and resource behavior. |
| D35 section 11.2; P01-EXIT-009 | D29 section 14; D12 session policy; D35 sections 5/7.2-7.3/8.2/11; D34 sections 4.3/11.1 | Operational methods/routes invoked -> Exact D35 health response/method/Allow/cache/no-cookie contract; no topology/private IDs or schema/data changes | P01-S02-T006-AC-005 | P02 gets a verified real adapter/client/lifecycle interface, not owner/login/logout/CSRF/current-user authorization. T009/T010 consume honest maintenance and resource behavior. |
| D35 section 11.3; V35-09 | D29 section 14; D12 session policy; D35 sections 5/7.2-7.3/8.2/11; D34 sections 4.3/11.1 | Shutdown overlaps owned work -> New admission stops, existing budgets remain, resources close/late work stays tracked; unresolved outcomes preserved | P01-S02-T006-AC-006 | P02 gets a verified real adapter/client/lifecycle interface, not owner/login/logout/CSRF/current-user authorization. T009/T010 consume honest maintenance and resource behavior. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P01-S02-T002](#p01-s02-t002) | Entry before consuming produced interface | Implement the run supervisor and qualify the owned real replica set | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T003](#p01-s02-t003) | Entry before consuming produced interface | Implement compatible bounded database clients and explicit session context | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T004](#p01-s02-t004) | Entry before consuming produced interface | Implement canonical models and explicit non-destructive schema setup | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T005](#p01-s02-t005) | Entry before consuming produced interface | Qualify raw BSON, validators and installed identity constraints | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| Root scope/protocol and actual target/run context | Before each affected action | Actual task/worktree/one-active-owner; independent target/capability/constraints at the appropriate stage | NONE RECORDED; no implementation/environment action performed | Target setup/constraint installation are earned outputs, not requirements before building themselves | T002 establishes guarded target; T004 installs/inspects constraints before ordinary fixtures; revalidate before cleanup |
| P02 current-owner/access/plan and P04 accepted/stock services | Downstream before protected/private/physical consumer | Real authoritative services and full accepted coordinator, no fake owner/session/direct stock writer | UNBOUND later atomic association; NOT RUN | Later included scope is not waived by an infrastructure helper | Preserve fail-closed admission and exact later ownership |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/infrastructure/sessions/ and database lifecycle owners | PLANNED | Real compatible adapter construction/close, exact serialization/options/expiry transport | Prefer proven shared client; at most one justified bounded separate store client |
| backend/src/server.ts; app.ts; config/env.ts; http operational/admission owners | PLANNED S01 continuation | Real maintenance connection/probe, health/no-session semantics and tracked drain | Open/private business remains fail-closed until real P02 prerequisites |
| backend/tests/integration/ adapter/lifecycle/health and tests/support/ trusted payload/clock helpers | PLANNED | Synthetic adapter set/get/touch/destroy and bounded connected/failure/drain assertions | No public fake login/session/fixture/fault route; no fake networking clock |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Consume actual T003 compatible client and T004 verified sessions schema. Construct connect-mongo with stringify:true/timestamps:false/touchAfter:0/native TTL/no crypto transform; reuse actual compatible client or document separately bounded store pool and total footprint.
2. Exercise adapter storage using ephemeral synthetic session payloads under D29/D12. Anonymous10min and authenticated8h absolute expiry are input contracts, not a completed login service. Verify cookie/payload/adapter deadlines agree on set/touch; no fallback14day lifetime, rolling extension or secret payload.
3. Inspect actual adapter native _id/string, session/string, expires/Date and exact expires_1 TTL; deny inheritance of workspace/revision/timestamp fields. Demonstrate stored expired rows can remain while the owning expiry predicate denies; full real route access/authVersion/logout races stay P02.
4. Complete real valid-artifact/config/authorized DB connected maintenance startup and coalesced bounded primary probe from D35. Maintenance rejects API traffic before session allocation; healthy maintenance means configured-mode readiness only. Open mode with missing real schema/owner/session binding remains unready/fails, never invents one.
5. Verify exact operational route method/status/body/Allow/no-store/no-cookie/no-private-data behavior and bounded store/DB failure. Health cannot run setup/seed/provision or allocate sessions; DB/store loss must not grant business admission.
6. Implement/observe tracked draining, no new admission, existing command/session ownership and safe closure without extending runner deadlines. Real Windows local signals are named; actual Linux/provider drain/forced-kill behavior stays later. Unknown commits cannot be called rolled back by close/process exit.
7. Run real adapter/maintenance/failure/resource tests; default trace/session capture remains off and no raw session/cookie/hash/URI is evidence. Record exact actual boundaries for P02 and T009/T010.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S02-T006-AC-001 | Adapter persists/loads/touches/destroys | Actual selected adapter/client works with exact native shape/options/TTL; pool footprint and closure observed | D29 section 14; D35 section 7.2-7.3 | P01-S02-T006-VERIFY-001 |
| P01-S02-T006-AC-002 | Absolute expiry inputs touched | Anonymous10min/authenticated8h deadline preserved, no rolling/fallback lifetime; TTL lag is not access authority | D12/D29 section 14; D34 section 4.3 | P01-S02-T006-VERIFY-002 |
| P01-S02-T006-AC-003 | Maintenance starts with no owner/business schema prerequisite | Valid artifacts/config and bounded real authorized DB probe precede ready maintenance; API denies before session allocation | D35 section 11.1 | P01-S02-T006-VERIFY-003 |
| P01-S02-T006-AC-004 | Open configuration lacks real prerequisite or DB/store fails | No private admission/fake owner/session; actual readiness fails closed, safe categories and bounded resource behavior recorded | D35 sections 8/11; SG-03 | P01-S02-T006-VERIFY-004 |
| P01-S02-T006-AC-005 | Operational methods/routes invoked | Exact D35 health response/method/Allow/cache/no-cookie contract; no topology/private IDs or schema/data changes | D35 section 11.2; P01-EXIT-009 | P01-S02-T006-VERIFY-005 |
| P01-S02-T006-AC-006 | Shutdown overlaps owned work | New admission stops, existing budgets remain, resources close/late work stays tracked; unresolved outcomes preserved | D35 section 11.3; V35-09 | P01-S02-T006-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P01-S02-T006-VERIFY-001 - Adapter persists/loads/touches/destroys | P01-S02-T006-AC-001; D29 section 14; D35 section 7.2-7.3 | Use real owned DB and ephemeral payload; inspect safe booleans/types/expiry/metadata without logging session IDs/JSON; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Actual selected adapter/client works with exact native shape/options/TTL; pool footprint and closure observed | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; P02 gets a verified real adapter/client/lifecycle interface, not owner/login/logout/CSRF/current-user authorization. T009/T010 consume honest maintenance and resource behavior. |
| P01-S02-T006-VERIFY-002 - Absolute expiry inputs touched | P01-S02-T006-AC-002; D12/D29 section 14; D34 section 4.3 | Inspect actual set/touch expiry against injected trusted payload boundary; real clock/network remains live; P02 route enforcement explicitly unverified; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Anonymous10min/authenticated8h deadline preserved, no rolling/fallback lifetime; TTL lag is not access authority | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; P02 gets a verified real adapter/client/lifecycle interface, not owner/login/logout/CSRF/current-user authorization. T009/T010 consume honest maintenance and resource behavior. |
| P01-S02-T006-VERIFY-003 - Maintenance starts with no owner/business schema prerequisite | P01-S02-T006-AC-003; D35 section 11.1 | Actual compiled controlled local maintenance process on owned target with independent zero business/session side-effect observation; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Valid artifacts/config and bounded real authorized DB probe precede ready maintenance; API denies before session allocation | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; P02 gets a verified real adapter/client/lifecycle interface, not owner/login/logout/CSRF/current-user authorization. T009/T010 consume honest maintenance and resource behavior. |
| P01-S02-T006-VERIFY-004 - Open configuration lacks real prerequisite or DB/store fails | P01-S02-T006-AC-004; D35 sections 8/11; SG-03 | Real missing binding/store/DB cases under isolated composition; no permissive test middleware credited as production readiness; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | No private admission/fake owner/session; actual readiness fails closed, safe categories and bounded resource behavior recorded | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; P02 gets a verified real adapter/client/lifecycle interface, not owner/login/logout/CSRF/current-user authorization. T009/T010 consume honest maintenance and resource behavior. |
| P01-S02-T006-VERIFY-005 - Operational methods/routes invoked | P01-S02-T006-AC-005; D35 section 11.2; P01-EXIT-009 | Direct real HTTP GET/HEAD/OPTIONS/unsupported/unknown path assertions plus independent session/business no-effect checks; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Exact D35 health response/method/Allow/cache/no-cookie contract; no topology/private IDs or schema/data changes | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; P02 gets a verified real adapter/client/lifecycle interface, not owner/login/logout/CSRF/current-user authorization. T009/T010 consume honest maintenance and resource behavior. |
| P01-S02-T006-VERIFY-006 - Shutdown overlaps owned work | P01-S02-T006-AC-006; D35 section 11.3; V35-09 | Actual local success/failure/drain observation with bounded pending work; qualify local signal only, not Linux/provider/full posting recovery; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | New admission stops, existing budgets remain, resources close/late work stays tracked; unresolved outcomes preserved | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; P02 gets a verified real adapter/client/lifecycle interface, not owner/login/logout/CSRF/current-user authorization. T009/T010 consume honest maintenance and resource behavior. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and section 5 derived index | Record actual claim/state/steps/AC/check/evidence/limitations; check only after full required scope passes | P01-S02-T006 and each concrete local AC/VERIFY | PLANNED update during execution; no claim/run now |
| Parent phase and PROGRESS.md | Reconcile earned phase contribution and consolidated state/counts from real task records | Actual source/procedure/evidence context; do not count authored tasks as completed features | PLANNED; source historical snapshots not rewritten by this request |
| D37 section 14 and affected owning contracts | Bind exact requirement/AS/V branch -> real task/source/local assertion/procedure/evidence; resolve any material contract conflict in its owner | NFR-001/NFR-002/NFR-005/NFR-013/NFR-014; AS-014-C04; AS-018-C01 supporting; V35-09 foundation; P01-EXIT-009/012 | Actual associations UNBOUND until recorded; whole requirement/family remains open where later obligations exist |
| Evidence guide; existing HANDOFF/DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Sanitized actual run/context/result/resource/outcome/next action; precise blocked scope or resolved decision only if relevant | Actual OS/versions/topology/target alias/constraints/revision-or-worktree, safe evidence references | PLANNED; no fabricated run/commit/private value, no new record copied now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation, runtime/native/DB test or operational action performed | All local AC/VERIFY | Only the requested sprint document is being authored; implementation expectations remain untested | NOT RUN | No run/revision/target/evidence invented; verify readiness before claim |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| P02 gets a verified real adapter/client/lifecycle interface, not owner/login/logout/CSRF/current-user authorization. T009/T010 consume honest maintenance and resource behavior. | NOT STARTED; no capability earned yet | Required dependency and task verification above; evidence NONE RECORDED | Every affected unrun acceptance stays open with its real consumer | Verify actual producer/context, claim one ready authorized task and perform ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P01-S02-T007

**Implement and qualify the bounded Core transaction runner**

- [ ] P01-S02-T007 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Required verification | NOT RUN for per-row VERIFY bindings; aggregate local observations in EV-P01-EXIT-20261209T072000Z-r01 @ 5a8ed6f are supporting only |
| Execution/evidence | Evidence/P01 + P02-S01-T001 hardening |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Implement the single canonical safe transaction scheduling/resource/outcome mechanism before any consumer uses it. Qualify every scheduling behavior exposed now; P04 later composes durable action identity/source/effect/evidence logic on this same runner, with no unsafe temporary writer or nested replacement.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included implemented capability | Implement the single canonical safe transaction scheduling/resource/outcome mechanism before any consumer uses it. Qualify every scheduling behavior exposed now; P04 later composes durable action identity/source/effect/evidence logic on this same runner, with no unsafe temporary writer or nested replacement. | NFR-005/NFR-012; BR-021/BR-022/BR-023 supporting; AS-004-C02; AS-004-C03; AS-005-C07 foundation supporting; V34-21/V35-09; P01-EXIT-012 |
| Consumed interface and exact source | D31 sections 4/6.3/7/15; D34 sections 4/9.2-9.3; D35 section 7.3/11 | Same canonical owner; current inspected implementation absent |
| Later boundary / receiving owner | T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. | No application/AS/V/domain/host/release completion inferred |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| D31 section 4.1; NFR-005 | D31 sections 4/6.3/7/15; D34 sections 4/9.2-9.3; D35 section 7.3/11 | Successful real transaction -> Majority commit is acceptance boundary for this scoped metadata operation; all actual writes use same session/options and complete together | P01-S02-T007-AC-001 | T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. |
| BR-021 supporting; D34 section 9.2 | D31 sections 4/6.3/7/15; D34 sections 4/9.2-9.3; D35 section 7.3/11 | Failure after real first/later write or before commit -> Definite abort leaves all source/control metadata unchanged; no direct repair/cleanup is used to simulate rollback | P01-S02-T007-AC-002 | T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. |
| D31 section 15.2; V34-21 | D31 sections 4/6.3/7/15; D34 sections 4/9.2-9.3; D35 section 7.3/11 | Conditional zero match or named unique conflict -> Whole attempt aborts and reports correct scoped category; no catch/skip remainder, generic KEY_REUSE or revision rebase | P01-S02-T007-AC-003 | T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. |
| D31 sections 4.2/15.1 | D31 sections 4/6.3/7/15; D34 sections 4/9.2-9.3; D35 section 7.3/11 | Definite transient abort -> Fresh body only within shared count/time bounds, identical frozen intent/IDs and fresh session snapshot/control reads | P01-S02-T007-AC-004 | T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. |
| BR-023 supporting; D31 section 15 | D31 sections 4/6.3/7/15; D34 sections 4/9.2-9.3; D35 section 7.3/11 | Commit may be sent or acknowledgement suppressed -> Same transaction commit-only path or honest unknown; never rerun body, infer rollback from absence/cleanup or manufacture accepted action evidence | P01-S02-T007-AC-005 | T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. |
| D31 section 4.2; V35-09 | D31 sections 4/6.3/7/15; D34 sections 4/9.2-9.3; D35 section 7.3/11 | Body/commit/response deadline reached -> Exact3/8s/3/15s/2.5s and chosen delays bound scheduling; no hidden automatic loop or new work after deadline | P01-S02-T007-AC-006 | T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. |
| D31 section 4.2; D35 section 11.3 | D31 sections 4/6.3/7/15; D34 sections 4/9.2-9.3; D35 section 7.3/11 | Response ends before command settles -> Command/session remains owned, no detached mutation retry; safe late outcome and cleanup bounded/observed, uncertainty preserved | P01-S02-T007-AC-007 | T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. |
| P01-GATE-007; D31 section 18 | D31 sections 4/6.3/7/15; D34 sections 4/9.2-9.3; D35 section 7.3/11 | Exposed interface and proof reviewed -> All exposed scheduling branches are qualified now; durable action identity/digest/replay/source/movement logic remains explicitly P04 | P01-S02-T007-AC-008 | T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P01-S02-T003](#p01-s02-t003) | Entry before consuming produced interface | Implement compatible bounded database clients and explicit session context | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T004](#p01-s02-t004) | Entry before consuming produced interface | Implement canonical models and explicit non-destructive schema setup | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T005](#p01-s02-t005) | Entry before consuming produced interface | Qualify raw BSON, validators and installed identity constraints | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| Root scope/protocol and actual target/run context | Before each affected action | Actual task/worktree/one-active-owner; independent target/capability/constraints at the appropriate stage | NONE RECORDED; no implementation/environment action performed | Target setup/constraint installation are earned outputs, not requirements before building themselves | T002 establishes guarded target; T004 installs/inspects constraints before ordinary fixtures; revalidate before cleanup |
| P02 current-owner/access/plan and P04 accepted/stock services | Downstream before protected/private/physical consumer | Real authoritative services and full accepted coordinator, no fake owner/session/direct stock writer | UNBOUND later atomic association; NOT RUN | Later included scope is not waived by an infrastructure helper | Preserve fail-closed admission and exact later ownership |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/infrastructure/database/ transaction/context/deadline/cleanup owners | PLANNED | Explicit Core API, shared bounds, sequential collaborator/session ownership and truthful internal outcomes | No withTransaction/Connection.transaction automatic wrapper, stock/accepted coordinator or public arbitrary transaction endpoint |
| backend/tests/unit/ runner classification/budget tests and backend/tests/integration/ real runner tests | PLANNED | Independent branch/count/state and real commit/abort/conditional/unique/late/ack-loss seam observations | Unit scheduling seams labeled; real baseline transaction and native transport proof mandatory |
| backend/tests/support/ isolated fault/barrier/monotonic dependencies | PLANNED; extend same T002 supervisor | Constructor-injected trusted test-only faults and tracked work | No production switch, public fault header/route, fake global MongoDB clock or direct physical fixture |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Build on T003 actual business ClientSession/context and T004/T005 installed constraints. Define frozen caller input/attempt-stable IDs, monotonic admission budget and explicit commitNotSent/commitMayBeSent/commitAcknowledged state.
2. Implement explicit startTransaction/commitTransaction/abortTransaction/endSession with primary/snapshot/majority+j/maxCommitTimeMS2000; pass the same session through every sequential operation. No nested automatic retry loop, sessionless fallback, Promise.all or retained hydrated attempt objects after abort.
3. Implement at most3 body attempts sharing first8s, no body scheduling beyond that deadline, and at most3 application commit calls per transaction only with >=2.5s of the15s budget left. Use D31 selected25/75ms body and50/150ms commit delays plus0-25ms jitter within the same budget; preserve original input/review/IDs.
4. Classify structured labels/codes and named constraints. Definite aborted retryable body gets fresh snapshot/controls; ambiguous possible commit permits same-session/transaction commit-only retry, never fresh body. Definitive precommit rejection has no new effect for this attempt; unknown cannot be converted by missing evidence/NoSuchTransaction/timer/abort/endSession into rollback.
5. Track in-flight driver/protocol retries, commands, cursors/session and bounded late cleanup after response scheduling closes. maxCommitTimeMS/socket options or deprecated timeoutMS are not the overall budget; real transport qualification remains mandatory for exposed behavior.
6. Run actual valid nonstock metadata/control transaction commit, failure after real writes/before commit, conditional zero match and actual named unique conflict. Compare independent complete before/after state, not just callback outcome; no tentative cleanup to manufacture rollback.
7. Exercise each retry/budget/classification branch with trusted deterministic seams and real database effects where applicable. Invoke a real commit then suppress its acknowledgement at the isolated seam; observe committed metadata independently while runner retains commit-only/unknown semantics. Label this seam and narrower nonstock scope; full K-action accepted-evidence/response-loss/election qualification remains P04/domain/P12.
8. Exercise actual owned connection interruption and late completion/resource bounds on this topology. Do not require a single member to prove election/majority survival; required actual exposed transport behavior cannot be waived as later. Record FAIL/NOT RUN if measured bounds fail.
9. Bind observed body/application commit counts, transaction/session identity, timings, independent state, fault mechanism, limitations and resource closure. Hand the same runner to T008/P02/P04 without publishing arbitrary mutation capability.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S02-T007-AC-001 | Successful real transaction | Majority commit is acceptance boundary for this scoped metadata operation; all actual writes use same session/options and complete together | D31 section 4.1; NFR-005 | P01-S02-T007-VERIFY-001 |
| P01-S02-T007-AC-002 | Failure after real first/later write or before commit | Definite abort leaves all source/control metadata unchanged; no direct repair/cleanup is used to simulate rollback | BR-021 supporting; D34 section 9.2 | P01-S02-T007-VERIFY-002 |
| P01-S02-T007-AC-003 | Conditional zero match or named unique conflict | Whole attempt aborts and reports correct scoped category; no catch/skip remainder, generic KEY_REUSE or revision rebase | D31 section 15.2; V34-21 | P01-S02-T007-VERIFY-003 |
| P01-S02-T007-AC-004 | Definite transient abort | Fresh body only within shared count/time bounds, identical frozen intent/IDs and fresh session snapshot/control reads | D31 sections 4.2/15.1 | P01-S02-T007-VERIFY-004 |
| P01-S02-T007-AC-005 | Commit may be sent or acknowledgement suppressed | Same transaction commit-only path or honest unknown; never rerun body, infer rollback from absence/cleanup or manufacture accepted action evidence | BR-023 supporting; D31 section 15 | P01-S02-T007-VERIFY-005 |
| P01-S02-T007-AC-006 | Body/commit/response deadline reached | Exact3/8s/3/15s/2.5s and chosen delays bound scheduling; no hidden automatic loop or new work after deadline | D31 section 4.2; V35-09 | P01-S02-T007-VERIFY-006 |
| P01-S02-T007-AC-007 | Response ends before command settles | Command/session remains owned, no detached mutation retry; safe late outcome and cleanup bounded/observed, uncertainty preserved | D31 section 4.2; D35 section 11.3 | P01-S02-T007-VERIFY-007 |
| P01-S02-T007-AC-008 | Exposed interface and proof reviewed | All exposed scheduling branches are qualified now; durable action identity/digest/replay/source/movement logic remains explicitly P04 | P01-GATE-007; D31 section 18 | P01-S02-T007-VERIFY-008 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P01-S02-T007-VERIFY-001 - Successful real transaction | P01-S02-T007-AC-001; D31 section 4.1; NFR-005 | Real guarded replica set, independent before/after metadata/control records and command/session observations; no business posting acceptance inferred; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Majority commit is acceptance boundary for this scoped metadata operation; all actual writes use same session/options and complete together | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. |
| P01-S02-T007-VERIFY-002 - Failure after real first/later write or before commit | P01-S02-T007-AC-002; BR-021 supporting; D34 section 9.2 | Deterministic injected failure around actual sequential writes and independent full state comparison; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Definite abort leaves all source/control metadata unchanged; no direct repair/cleanup is used to simulate rollback | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. |
| P01-S02-T007-VERIFY-003 - Conditional zero match or named unique conflict | P01-S02-T007-AC-003; D31 section 15.2; V34-21 | Real conflicting records/installed index and zero-match cases with independent unchanged state; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Whole attempt aborts and reports correct scoped category; no catch/skip remainder, generic KEY_REUSE or revision rebase | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. |
| P01-S02-T007-VERIFY-004 - Definite transient abort | P01-S02-T007-AC-004; D31 sections 4.2/15.1 | Record attempts/delays/checkpoints and actual state; deterministic label seam plus real aborted transaction; mocks labeled; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Fresh body only within shared count/time bounds, identical frozen intent/IDs and fresh session snapshot/control reads | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. |
| P01-S02-T007-VERIFY-005 - Commit may be sent or acknowledgement suppressed | P01-S02-T007-AC-005; BR-023 supporting; D31 section 15 | Real commit plus clearly labeled ack-suppression seam and independent majority-visible metadata oracle; later K-action evidence remains unverified; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Same transaction commit-only path or honest unknown; never rerun body, infer rollback from absence/cleanup or manufacture accepted action evidence | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. |
| P01-S02-T007-VERIFY-006 - Body/commit/response deadline reached | P01-S02-T007-AC-006; D31 section 4.2; V35-09 | Independent monotonic schedule/count oracle with boundary cases and actual driver/transport observations; no no-effect timeoutMS reliance; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Exact3/8s/3/15s/2.5s and chosen delays bound scheduling; no hidden automatic loop or new work after deadline | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. |
| P01-S02-T007-VERIFY-007 - Response ends before command settles | P01-S02-T007-AC-007; D31 section 4.2; D35 section 11.3 | Real bounded delayed/interrupted command plus isolated seam cases; inspect resource closure and no new scheduling; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Command/session remains owned, no detached mutation retry; safe late outcome and cleanup bounded/observed, uncertainty preserved | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. |
| P01-S02-T007-VERIFY-008 - Exposed interface and proof reviewed | P01-S02-T007-AC-008; P01-GATE-007; D31 section 18 | Review exact interface, code/check/evidence context and later obligations; no unsafe temporary runner or full V31 family PASS; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | All exposed scheduling branches are qualified now; durable action identity/digest/replay/source/movement logic remains explicitly P04 | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and section 5 derived index | Record actual claim/state/steps/AC/check/evidence/limitations; check only after full required scope passes | P01-S02-T007 and each concrete local AC/VERIFY | PLANNED update during execution; no claim/run now |
| Parent phase and PROGRESS.md | Reconcile earned phase contribution and consolidated state/counts from real task records | Actual source/procedure/evidence context; do not count authored tasks as completed features | PLANNED; source historical snapshots not rewritten by this request |
| D37 section 14 and affected owning contracts | Bind exact requirement/AS/V branch -> real task/source/local assertion/procedure/evidence; resolve any material contract conflict in its owner | NFR-005/NFR-012; BR-021/BR-022/BR-023 supporting; AS-004-C02; AS-004-C03; AS-005-C07 foundation supporting; V34-21/V35-09; P01-EXIT-012 | Actual associations UNBOUND until recorded; whole requirement/family remains open where later obligations exist |
| Evidence guide; existing HANDOFF/DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Sanitized actual run/context/result/resource/outcome/next action; precise blocked scope or resolved decision only if relevant | Actual OS/versions/topology/target alias/constraints/revision-or-worktree, safe evidence references | PLANNED; no fabricated run/commit/private value, no new record copied now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation, runtime/native/DB test or operational action performed | All local AC/VERIFY | Only the requested sprint document is being authored; implementation expectations remain untested | NOT RUN | No run/revision/target/evidence invented; verify readiness before claim |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T008 consumes this actual bounded runner for read/control primitives; P02 and P04 must add their full services/current authority/accepted-action protocol before corresponding business writes. | NOT STARTED; no capability earned yet | Required dependency and task verification above; evidence NONE RECORDED | Every affected unrun acceptance stays open with its real consumer | Verify actual producer/context, claim one ready authorized task and perform ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P01-S02-T008

**Implement checked persistence, genuine controls and coherent read primitives**

- [ ] P01-S02-T008 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Required verification | NOT RUN for per-row VERIFY bindings; aggregate local observations in EV-P01-EXIT-20261209T072000Z-r01 @ 5a8ed6f are supporting only |
| Execution/evidence | Evidence/P01 + P02-S01-T001 hardening |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Provide reusable checked conversion/conditional/control/read foundations through canonical owners, using the bounded runner. Prove their finite nonstock scope without admitting private business traffic or implementing a second stock/posting engine.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included implemented capability | Provide reusable checked conversion/conditional/control/read foundations through canonical owners, using the bounded runner. Prove their finite nonstock scope without admitting private business traffic or implementing a second stock/posting engine. | BR-003/BR-004/BR-022/BR-024 supporting; NFR-004/NFR-005; AS-004-C02/C03 and AS-015-C04 supporting; V31-14/V31-15/V34-21 scoped; P01-EXIT-012 |
| Consumed interface and exact source | D29 sections 2-4/16; D31 sections 6/8/14/16.1; D30 exact boundary/problem contracts; D04 sections 5-8 | Same canonical owner; current inspected implementation absent |
| Later boundary / receiving owner | P02 builds genuine current-owner/workspace/plan service orchestration on these checked canonical methods; P04 adds guarded balances/accepted stock services before first physical opening. T009 uses the same primitives. | No application/AS/V/domain/host/release completion inferred |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| D31 section 6; BR-022 supporting | D29 sections 2-4/16; D31 sections 6/8/14/16.1; D30 exact boundary/problem contracts; D04 sections 5-8 | Control boundary acquired -> Actual conditional Long increments and post-images in canonical order serialize scoped metadata predicates; no no-op fence | P01-S02-T008-AC-001 | P02 builds genuine current-owner/workspace/plan service orchestration on these checked canonical methods; P04 adds guarded balances/accepted stock services before first physical opening. T009 uses the same primitives. |
| D29 sections 2/4; D31 section 15.2 | D29 sections 2-4/16; D31 sections 6/8/14/16.1; D30 exact boundary/problem contracts; D04 sections 5-8 | Wrong scope/predicate or revision exhausted -> No fallback/silent cast/wrap/rebase; whole attempted change aborts with exact safe problem category | P01-S02-T008-AC-002 | P02 builds genuine current-owner/workspace/plan service orchestration on these checked canonical methods; P04 adds guarded balances/accepted stock services before first physical opening. T009 uses the same primitives. |
| D34 section 9.1; AS-004-C02/C03 foundation only | D29 sections 2-4/16; D31 sections 6/8/14/16.1; D30 exact boundary/problem contracts; D04 sections 5-8 | Separate metadata writers overlap -> Both legal orderings and simultaneous release produce valid serial outcome, fresh snapshot where permitted and no partial conflicting state | P01-S02-T008-AC-003 | P02 builds genuine current-owner/workspace/plan service orchestration on these checked canonical methods; P04 adds guarded balances/accepted stock services before first physical opening. T009 uses the same primitives. |
| D31 section 16.1; V31-14 supporting | D29 sections 2-4/16; D31 sections 6/8/14/16.1; D30 exact boundary/problem contracts; D04 sections 5-8 | Composite observation races/fails -> One bounded primary snapshot for every required query; failure never becomes zero/partial success; cursor/session closes | P01-S02-T008-AC-004 | P02 builds genuine current-owner/workspace/plan service orchestration on these checked canonical methods; P04 adds guarded balances/accepted stock services before first physical opening. T009 uses the same primitives. |
| D31 sections 8/16.1; D30 | D29 sections 2-4/16; D31 sections 6/8/14/16.1; D30 exact boundary/problem contracts; D04 sections 5-8 | Read/GET/helper called on known zero -> No business/control/balance/session allocation side effect; explicit checked projections only | P01-S02-T008-AC-005 | P02 builds genuine current-owner/workspace/plan service orchestration on these checked canonical methods; P04 adds guarded balances/accepted stock services before first physical opening. T009 uses the same primitives. |
| D04 sections 5-8; D29/D30/D31 | D29 sections 2-4/16; D31 sections 6/8/14/16.1; D30 exact boundary/problem contracts; D04 sections 5-8 | Ownership and numeric boundaries reviewed -> Canonical public surfaces preserve exact conversions/ordering and no sessionless write/unauthorized private or early physical effect exists | P01-S02-T008-AC-006 | P02 builds genuine current-owner/workspace/plan service orchestration on these checked canonical methods; P04 adds guarded balances/accepted stock services before first physical opening. T009 uses the same primitives. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P01-S02-T003](#p01-s02-t003) | Entry before consuming produced interface | Implement compatible bounded database clients and explicit session context | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T004](#p01-s02-t004) | Entry before consuming produced interface | Implement canonical models and explicit non-destructive schema setup | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T005](#p01-s02-t005) | Entry before consuming produced interface | Qualify raw BSON, validators and installed identity constraints | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T007](#p01-s02-t007) | Entry before consuming produced interface | Implement and qualify the bounded Core transaction runner | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| Root scope/protocol and actual target/run context | Before each affected action | Actual task/worktree/one-active-owner; independent target/capability/constraints at the appropriate stage | NONE RECORDED; no implementation/environment action performed | Target setup/constraint installation are earned outputs, not requirements before building themselves | T002 establishes guarded target; T004 installs/inspects constraints before ordinary fixtures; revalidate before cleanup |
| P02 current-owner/access/plan and P04 accepted/stock services | Downstream before protected/private/physical consumer | Real authoritative services and full accepted coordinator, no fake owner/session/direct stock writer | UNBOUND later atomic association; NOT RUN | Later included scope is not waived by an infrastructure helper | Preserve fail-closed admission and exact later ownership |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/auth/, workspaces/ and relevant master canonical repository/public context owners | PLANNED | Finite checked user/workspace/control methods and trusted explicit context/ordering for real later service consumers | P02 owns authenticated admission/current-owner/plan orchestration; no permissive provisional middleware |
| backend/src/infrastructure/database/ coherent read/cursor/session helpers and domain numeric helpers | PLANNED | One bounded primary snapshot, checked BSON/DTO/conditional results and nonoptional session/deadline | No business writes on GET/read, zero materialization, partial successful composite or available/incoming counters |
| backend/tests/integration/ control/read/conditional/concurrency cases; tests/fixtures/ independent expected state | PLANNED | Real metadata/control ordering, coherent observation and exact revision/range failures | No last-unit business race or stock workflow claim; inventory physical mutators remain P04 |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use T007 runner and T003 same-client context; put record-specific operations in D04 canonical modules. Keep infrastructure generic and stock mutation under inventory; no sibling model/repository imports or duplicate owner.
2. Implement checked Long/BigInt/Int32/revision arithmetic and conditional result handling required now. Genuine findOneAndUpdate control increments use exact scope/current predicates and post-image; matchedCount/no-op assignment is not a conflict write, and exhausted revision aborts.
3. Preserve D31 user-before-workspace-before-sorted-master ordering and separate eligibility/plan/currency/public/stock freshness fields. Private context requires current server authority when later P02 composes it; test/operator context is explicitly trusted and targeted, never fabricated owner or client workspace claims.
4. Implement bounded primary coherent read helper: composite queries share the same snapshot/session/majority commit, while single aggregate uses equivalent predicates and checked conversions. Required query failure returns unavailable, never zero/partial report; known zeros remain projections with no inserts.
5. Provide conditional read/persistence/control interfaces only at implemented scope. No public stock mutation, accepted lookup endpoint, plan change, owner provisioning or balance materializer appears before its P02/P04/domain coordinator. Future consumers must use same context and full required guards.
6. Qualify real control-write contention using separate transactions and barriers before the serialized gate, with A-first/B-first/simultaneous legal orderings and bounded fresh-fixture variation under D34. Do not wait for both inside the gate or rebase an original reviewed revision.
7. Test coherent multi-query observations while metadata changes, wrong-scope/parent conditional denial, revision exhaustion/overflow, abort rollback and no read-side data/control effect. Independent expectations and fresh authoritative reads establish results.
8. Record exact control/read/numeric/session scope and remaining private authorization/domain/stock/report integration; hand interfaces to T009/T010 and actual later P02 tasks.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S02-T008-AC-001 | Control boundary acquired | Actual conditional Long increments and post-images in canonical order serialize scoped metadata predicates; no no-op fence | D31 section 6; BR-022 supporting | P01-S02-T008-VERIFY-001 |
| P01-S02-T008-AC-002 | Wrong scope/predicate or revision exhausted | No fallback/silent cast/wrap/rebase; whole attempted change aborts with exact safe problem category | D29 sections 2/4; D31 section 15.2 | P01-S02-T008-VERIFY-002 |
| P01-S02-T008-AC-003 | Separate metadata writers overlap | Both legal orderings and simultaneous release produce valid serial outcome, fresh snapshot where permitted and no partial conflicting state | D34 section 9.1; AS-004-C02/C03 foundation only | P01-S02-T008-VERIFY-003 |
| P01-S02-T008-AC-004 | Composite observation races/fails | One bounded primary snapshot for every required query; failure never becomes zero/partial success; cursor/session closes | D31 section 16.1; V31-14 supporting | P01-S02-T008-VERIFY-004 |
| P01-S02-T008-AC-005 | Read/GET/helper called on known zero | No business/control/balance/session allocation side effect; explicit checked projections only | D31 sections 8/16.1; D30 | P01-S02-T008-VERIFY-005 |
| P01-S02-T008-AC-006 | Ownership and numeric boundaries reviewed | Canonical public surfaces preserve exact conversions/ordering and no sessionless write/unauthorized private or early physical effect exists | D04 sections 5-8; D29/D30/D31 | P01-S02-T008-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P01-S02-T008-VERIFY-001 - Control boundary acquired | P01-S02-T008-AC-001; D31 section 6; BR-022 supporting | Real command/state observations and independent current control values across success/abort; distinguish control/public revision effects; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Actual conditional Long increments and post-images in canonical order serialize scoped metadata predicates; no no-op fence | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; P02 builds genuine current-owner/workspace/plan service orchestration on these checked canonical methods; P04 adds guarded balances/accepted stock services before first physical opening. T009 uses the same primitives. |
| P01-S02-T008-VERIFY-002 - Wrong scope/predicate or revision exhausted | P01-S02-T008-AC-002; D29 sections 2/4; D31 section 15.2 | Independent foreign/stale/exhausted/adjacent bound vectors on installed constraints and same-session conditional methods; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | No fallback/silent cast/wrap/rebase; whole attempted change aborts with exact safe problem category | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; P02 builds genuine current-owner/workspace/plan service orchestration on these checked canonical methods; P04 adds guarded balances/accepted stock services before first physical opening. T009 uses the same primitives. |
| P01-S02-T008-VERIFY-003 - Separate metadata writers overlap | P01-S02-T008-AC-003; D34 section 9.1; AS-004-C02/C03 foundation only | Separate ClientSessions, pre-gate barriers, actual checkpoints and bounded10-iteration fresh-fixture qualification; not last-unit business proof; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Both legal orderings and simultaneous release produce valid serial outcome, fresh snapshot where permitted and no partial conflicting state | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; P02 builds genuine current-owner/workspace/plan service orchestration on these checked canonical methods; P04 adds guarded balances/accepted stock services before first physical opening. T009 uses the same primitives. |
| P01-S02-T008-VERIFY-004 - Composite observation races/fails | P01-S02-T008-AC-004; D31 section 16.1; V31-14 supporting | Independent metadata-change interleaving/query-failure oracle; compare one coherent observation and recorded deadlines; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | One bounded primary snapshot for every required query; failure never becomes zero/partial success; cursor/session closes | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; P02 builds genuine current-owner/workspace/plan service orchestration on these checked canonical methods; P04 adds guarded balances/accepted stock services before first physical opening. T009 uses the same primitives. |
| P01-S02-T008-VERIFY-005 - Read/GET/helper called on known zero | P01-S02-T008-AC-005; D31 sections 8/16.1; D30 | Compare complete relevant before/after raw state for read helper; later actual routes require their own endpoint assertions; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | No business/control/balance/session allocation side effect; explicit checked projections only | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; P02 builds genuine current-owner/workspace/plan service orchestration on these checked canonical methods; P04 adds guarded balances/accepted stock services before first physical opening. T009 uses the same primitives. |
| P01-S02-T008-VERIFY-006 - Ownership and numeric boundaries reviewed | P01-S02-T008-AC-006; D04 sections 5-8; D29/D30/D31 | Actual type/import/build plus real boundary tests; service/domain/last-unit/accepted/CSV scope remains open; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Canonical public surfaces preserve exact conversions/ordering and no sessionless write/unauthorized private or early physical effect exists | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; P02 builds genuine current-owner/workspace/plan service orchestration on these checked canonical methods; P04 adds guarded balances/accepted stock services before first physical opening. T009 uses the same primitives. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and section 5 derived index | Record actual claim/state/steps/AC/check/evidence/limitations; check only after full required scope passes | P01-S02-T008 and each concrete local AC/VERIFY | PLANNED update during execution; no claim/run now |
| Parent phase and PROGRESS.md | Reconcile earned phase contribution and consolidated state/counts from real task records | Actual source/procedure/evidence context; do not count authored tasks as completed features | PLANNED; source historical snapshots not rewritten by this request |
| D37 section 14 and affected owning contracts | Bind exact requirement/AS/V branch -> real task/source/local assertion/procedure/evidence; resolve any material contract conflict in its owner | BR-003/BR-004/BR-022/BR-024 supporting; NFR-004/NFR-005; AS-004-C02/C03 and AS-015-C04 supporting; V31-14/V31-15/V34-21 scoped; P01-EXIT-012 | Actual associations UNBOUND until recorded; whole requirement/family remains open where later obligations exist |
| Evidence guide; existing HANDOFF/DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Sanitized actual run/context/result/resource/outcome/next action; precise blocked scope or resolved decision only if relevant | Actual OS/versions/topology/target alias/constraints/revision-or-worktree, safe evidence references | PLANNED; no fabricated run/commit/private value, no new record copied now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation, runtime/native/DB test or operational action performed | All local AC/VERIFY | Only the requested sprint document is being authored; implementation expectations remain untested | NOT RUN | No run/revision/target/evidence invented; verify readiness before claim |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| P02 builds genuine current-owner/workspace/plan service orchestration on these checked canonical methods; P04 adds guarded balances/accepted stock services before first physical opening. T009 uses the same primitives. | NOT STARTED; no capability earned yet | Required dependency and task verification above; evidence NONE RECORDED | Every affected unrun acceptance stays open with its real consumer | Verify actual producer/context, claim one ready authorized task and perform ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P01-S02-T009

**Complete isolated integration fixtures, fault seams and safe teardown**

- [ ] P01-S02-T009 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Required verification | NOT RUN for per-row VERIFY bindings; aggregate local observations in EV-P01-EXIT-20261209T072000Z-r01 @ 5a8ed6f are supporting only |
| Execution/evidence | Evidence/P01 + P02-S01-T001 hardening |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Integrate and qualify the same T002 supervisor with actual clients/models/adapter/runner/read primitives, safe minimal fixture setup and real nonempty integration runner. It must preserve exact run ownership, evidence and unsettled outcomes across setup/test/failure/cleanup.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included implemented capability | Integrate and qualify the same T002 supervisor with actual clients/models/adapter/runner/read primitives, safe minimal fixture setup and real nonempty integration runner. It must preserve exact run ownership, evidence and unsettled outcomes across setup/test/failure/cleanup. | NFR-005/NFR-012/NFR-014; AS-018-C06/C07 supporting; V34-02/V34-21/V36-03 guard contribution; P01-EXIT-013 |
| Consumed interface and exact source | D34 sections 3-5/9/16-17; D35 sections 5-7/11; D04 sections 10-12; protocol section 9.2 | Same canonical owner; current inspected implementation absent |
| Later boundary / receiving owner | T010 receives a real guarded nonempty integration interface and actual run evidence. P02/P04/domain tasks add normal-service fixtures and their full security/stock/race proof through this same harness. | No application/AS/V/domain/host/release completion inferred |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| D34 sections 3-4; SG-02 | D34 sections 3-5/9/16-17; D35 sections 5-7/11; D04 sections 10-12; protocol section 9.2 | Fresh isolated integration run -> Installed constraints precede ordinary fixtures; actual nonempty suite executes on the exact real run-owned DB/app with one initial stateful worker | P01-S02-T009-AC-001 | T010 receives a real guarded nonempty integration interface and actual run evidence. P02/P04/domain tasks add normal-service fixtures and their full security/stock/race proof through this same harness. |
| D34 section 4.1; D35 section 6.2 | D34 sections 3-5/9/16-17; D35 sections 5-7/11; D04 sections 10-12; protocol section 9.2 | Wrong/missing/forged/stale target/capability or worker -> No setup/write/drop/process stop against wrong resources, including normal local/private/deployed descriptors and prefix-only names | P01-S02-T009-AC-002 | T010 receives a real guarded nonempty integration interface and actual run evidence. P02/P04/domain tasks add normal-service fixtures and their full security/stock/race proof through this same harness. |
| NFR-014; D04 section 10; D34 section 4 | D34 sections 3-5/9/16-17; D35 sections 5-7/11; D04 sections 10-12; protocol section 9.2 | Test hooks or secrets reach production/browser composition -> Production rejects privileged support inputs; no emitted test hooks/fixtures/public endpoints/private env/session/capture material | P01-S02-T009-AC-003 | T010 receives a real guarded nonempty integration interface and actual run evidence. P02/P04/domain tasks add normal-service fixtures and their full security/stock/race proof through this same harness. |
| D34 section 4.3; D31 section 4.2; V36-03 guard only | D34 sections 3-5/9/16-17; D35 sections 5-7/11; D04 sections 10-12; protocol section 9.2 | Failure/late/unknown work before cleanup -> Evidence captured, owned work quiesced/reconciled and same-target capability rechecked; unsafe/unsettled target retained with bounded next action | P01-S02-T009-AC-004 | T010 receives a real guarded nonempty integration interface and actual run evidence. P02/P04/domain tasks add normal-service fixtures and their full security/stock/race proof through this same harness. |
| D34 sections 3/4/16 | D34 sections 3-5/9/16-17; D35 sections 5-7/11; D04 sections 10-12; protocol section 9.2 | Resource/test timeout or setup failure -> Separate exact ceilings and event checkpoints enforced; no global fake network clock, unlimited retry, dirty rerun or empty green suite | P01-S02-T009-AC-005 | T010 receives a real guarded nonempty integration interface and actual run evidence. P02/P04/domain tasks add normal-service fixtures and their full security/stock/race proof through this same harness. |
| D34 sections 4.2/5/9 | D34 sections 3-5/9/16-17; D35 sections 5-7/11; D04 sections 10-12; protocol section 9.2 | Independent fixture/resource isolation -> No mutable data/cookie/cache/session/artifact crossover; contention only at designed shared fixture, future business services remain owned later | P01-S02-T009-AC-006 | T010 receives a real guarded nonempty integration interface and actual run evidence. P02/P04/domain tasks add normal-service fixtures and their full security/stock/race proof through this same harness. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P01-S02-T002](#p01-s02-t002) | Entry before consuming produced interface | Implement the run supervisor and qualify the owned real replica set | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T003](#p01-s02-t003) | Entry before consuming produced interface | Implement compatible bounded database clients and explicit session context | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T004](#p01-s02-t004) | Entry before consuming produced interface | Implement canonical models and explicit non-destructive schema setup | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T005](#p01-s02-t005) | Entry before consuming produced interface | Qualify raw BSON, validators and installed identity constraints | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T006](#p01-s02-t006) | Entry before consuming produced interface | Qualify persistent session storage and connected maintenance lifecycle | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T007](#p01-s02-t007) | Entry before consuming produced interface | Implement and qualify the bounded Core transaction runner | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T008](#p01-s02-t008) | Entry before consuming produced interface | Implement checked persistence, genuine controls and coherent read primitives | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| Root scope/protocol and actual target/run context | Before each affected action | Actual task/worktree/one-active-owner; independent target/capability/constraints at the appropriate stage | NONE RECORDED; no implementation/environment action performed | Target setup/constraint installation are earned outputs, not requirements before building themselves | T002 establishes guarded target; T004 installs/inspects constraints before ordinary fixtures; revalidate before cleanup |
| P02 current-owner/access/plan and P04 accepted/stock services | Downstream before protected/private/physical consumer | Real authoritative services and full accepted coordinator, no fake owner/session/direct stock writer | UNBOUND later atomic association; NOT RUN | Later included scope is not waived by an infrastructure helper | Preserve fail-closed admission and exact later ownership |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/tests/support/ existing supervisor/fixtures/app/client/clock/fault/agent resource composition | PLANNED; extend T002-T008 owners | Verified stage ordering, coherent isolated fixture factories, explicit capabilities and bounded resource tracking | No competing harness, production switches or unguarded normal/private/deployed target fallback |
| backend/tests/integration/ harness/target/teardown/production-exclusion suite; root tests/fixtures/ | PLANNED | Negative wrong-target/resource interference and production-exclusion assertions | Only synthetic isolated canaries; private backup clones are not disposable fixtures |
| Root/backend package scripts and Vitest test configuration/test TS config; root README | PLANNED S01 continuation | Actual nonempty test:integration wiring and exact setup/worker/time/artifact instructions | No passWithNoTests, swallowed failure, dirty automatic mutation rerun or test code in production emit |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Extend the same supervisor rather than creating a second fixture engine. Enforce profile/tool ownership -> actual replica primary -> read-only plan -> authorized exact setup/inspection -> coherent minimal fixture -> actual test -> tracked quiescence/evidence -> revalidated exact cleanup.
2. Require new runId/database/app/resource binding per run, initially one stateful worker. Any independently parallel worker must own separate DB/app/ports/session/cache/artifact paths; deliberate contention alone shares its explicit fixture with separate sessions.
3. Use independent synthetic nonstock/zero fixture factories and legitimate test identities only at the declared foundation layer. Future login/stock/domain fixtures use real later services; do not fabricate accepted receipts/movements, patch plans/balances or reuse public seed expected values as the oracle.
4. Keep trusted clock/fault/barrier injection in isolated constructors/test configuration, excluded from production/browser dependency/emit graphs. Reject production test settings; no HTTP fixture/reset/fault header/route or public run capability.
5. Use D34 test5s/integration60s/browser120s and resource-stage startup/teardown60s ceilings with event-based conditions. Do not globally fake MongoDB/TTL networking time, extend API bounds or hide long setup inside tests; record actual resource timing.
6. Wire inspected real root test:integration to nonempty guarded suites, preserve exit failures and case IDs. Unavailable real DB/binary/target/suite remains NOT RUN/fails honestly; no fallback/no-tests success. Reuse S01 browser bootstrap evidence unless affected; full browser/API/DB business journeys remain later.
7. Capture safe failure evidence and tracked pending outcomes first. Recheck independent capability/actual exact target/resource paths at cleanup; close requests/agents/servers/cursors/sessions/clients/browsers and stop only owned processes. Retain isolated resources for bounded investigation if uncertainty/ownership/quiescence is unresolved.
8. Run positive fresh lifecycle plus missing/stale/forged capability, wrong worker/app/DB, occupied port/path and failure-during-setup/test/teardown cases against owned canaries. Prove no unrelated cleanup/mutation and no credential/session/trace leakage.
9. Record procedure/source/env/oracle/results/limitations, actual retained-resource custody/next action if applicable and exact suite consumers; carry later identity/domain/browser/restore scopes without manufacturing success.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S02-T009-AC-001 | Fresh isolated integration run | Installed constraints precede ordinary fixtures; actual nonempty suite executes on the exact real run-owned DB/app with one initial stateful worker | D34 sections 3-4; SG-02 | P01-S02-T009-VERIFY-001 |
| P01-S02-T009-AC-002 | Wrong/missing/forged/stale target/capability or worker | No setup/write/drop/process stop against wrong resources, including normal local/private/deployed descriptors and prefix-only names | D34 section 4.1; D35 section 6.2 | P01-S02-T009-VERIFY-002 |
| P01-S02-T009-AC-003 | Test hooks or secrets reach production/browser composition | Production rejects privileged support inputs; no emitted test hooks/fixtures/public endpoints/private env/session/capture material | NFR-014; D04 section 10; D34 section 4 | P01-S02-T009-VERIFY-003 |
| P01-S02-T009-AC-004 | Failure/late/unknown work before cleanup | Evidence captured, owned work quiesced/reconciled and same-target capability rechecked; unsafe/unsettled target retained with bounded next action | D34 section 4.3; D31 section 4.2; V36-03 guard only | P01-S02-T009-VERIFY-004 |
| P01-S02-T009-AC-005 | Resource/test timeout or setup failure | Separate exact ceilings and event checkpoints enforced; no global fake network clock, unlimited retry, dirty rerun or empty green suite | D34 sections 3/4/16 | P01-S02-T009-VERIFY-005 |
| P01-S02-T009-AC-006 | Independent fixture/resource isolation | No mutable data/cookie/cache/session/artifact crossover; contention only at designed shared fixture, future business services remain owned later | D34 sections 4.2/5/9 | P01-S02-T009-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P01-S02-T009-VERIFY-001 - Fresh isolated integration run | P01-S02-T009-AC-001; D34 sections 3-4; SG-02 | Observed setup/test/cleanup checkpoints and actual assertion count/exit; no mock, ping or filename substitute; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Installed constraints precede ordinary fixtures; actual nonempty suite executes on the exact real run-owned DB/app with one initial stateful worker | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T010 receives a real guarded nonempty integration interface and actual run evidence. P02/P04/domain tasks add normal-service fixtures and their full security/stock/race proof through this same harness. |
| P01-S02-T009-VERIFY-002 - Wrong/missing/forged/stale target/capability or worker | P01-S02-T009-AC-002; D34 section 4.1; D35 section 6.2 | Controlled local canary negatives, independently unchanged resources and admission denial before dangerous action; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | No setup/write/drop/process stop against wrong resources, including normal local/private/deployed descriptors and prefix-only names | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T010 receives a real guarded nonempty integration interface and actual run evidence. P02/P04/domain tasks add normal-service fixtures and their full security/stock/race proof through this same harness. |
| P01-S02-T009-VERIFY-003 - Test hooks or secrets reach production/browser composition | P01-S02-T009-AC-003; NFR-014; D04 section 10; D34 section 4 | Real compiled graph/artifact/config checks and direct endpoint absence; default authenticated traces/video/HAR/auth-state off; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Production rejects privileged support inputs; no emitted test hooks/fixtures/public endpoints/private env/session/capture material | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T010 receives a real guarded nonempty integration interface and actual run evidence. P02/P04/domain tasks add normal-service fixtures and their full security/stock/race proof through this same harness. |
| P01-S02-T009-VERIFY-004 - Failure/late/unknown work before cleanup | P01-S02-T009-AC-004; D34 section 4.3; D31 section 4.2; V36-03 guard only | Actual resource-failure/late tests and cleanup observations; no delete-to-prove-rollback, prefix sweep or unknown-process stop; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Evidence captured, owned work quiesced/reconciled and same-target capability rechecked; unsafe/unsettled target retained with bounded next action | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T010 receives a real guarded nonempty integration interface and actual run evidence. P02/P04/domain tasks add normal-service fixtures and their full security/stock/race proof through this same harness. |
| P01-S02-T009-VERIFY-005 - Resource/test timeout or setup failure | P01-S02-T009-AC-005; D34 sections 3/4/16 | Independent time/resource/case/exit observations under guarded real target; required failed/unrun branch stays open; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Separate exact ceilings and event checkpoints enforced; no global fake network clock, unlimited retry, dirty rerun or empty green suite | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T010 receives a real guarded nonempty integration interface and actual run evidence. P02/P04/domain tasks add normal-service fixtures and their full security/stock/race proof through this same harness. |
| P01-S02-T009-VERIFY-006 - Independent fixture/resource isolation | P01-S02-T009-AC-006; D34 sections 4.2/5/9 | Sequential fresh-run isolation checks plus separate owned-worker canary where exercised; no extra seat or public workspace selector; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | No mutable data/cookie/cache/session/artifact crossover; contention only at designed shared fixture, future business services remain owned later | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; T010 receives a real guarded nonempty integration interface and actual run evidence. P02/P04/domain tasks add normal-service fixtures and their full security/stock/race proof through this same harness. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and section 5 derived index | Record actual claim/state/steps/AC/check/evidence/limitations; check only after full required scope passes | P01-S02-T009 and each concrete local AC/VERIFY | PLANNED update during execution; no claim/run now |
| Parent phase and PROGRESS.md | Reconcile earned phase contribution and consolidated state/counts from real task records | Actual source/procedure/evidence context; do not count authored tasks as completed features | PLANNED; source historical snapshots not rewritten by this request |
| D37 section 14 and affected owning contracts | Bind exact requirement/AS/V branch -> real task/source/local assertion/procedure/evidence; resolve any material contract conflict in its owner | NFR-005/NFR-012/NFR-014; AS-018-C06/C07 supporting; V34-02/V34-21/V36-03 guard contribution; P01-EXIT-013 | Actual associations UNBOUND until recorded; whole requirement/family remains open where later obligations exist |
| Evidence guide; existing HANDOFF/DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Sanitized actual run/context/result/resource/outcome/next action; precise blocked scope or resolved decision only if relevant | Actual OS/versions/topology/target alias/constraints/revision-or-worktree, safe evidence references | PLANNED; no fabricated run/commit/private value, no new record copied now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation, runtime/native/DB test or operational action performed | All local AC/VERIFY | Only the requested sprint document is being authored; implementation expectations remain untested | NOT RUN | No run/revision/target/evidence invented; verify readiness before claim |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T010 receives a real guarded nonempty integration interface and actual run evidence. P02/P04/domain tasks add normal-service fixtures and their full security/stock/race proof through this same harness. | NOT STARTED; no capability earned yet | Required dependency and task verification above; evidence NONE RECORDED | Every affected unrun acceptance stays open with its real consumer | Verify actual producer/context, claim one ready authorized task and perform ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P01-S02-T010

**Qualify integrated foundation and record the exact P02 handoff**

- [ ] P01-S02-T010 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | IN PROGRESS |
| Active implementer/owner | Unassigned for remaining work; historical implementer and scope retained in existing evidence/history |
| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |
| Required verification | NOT RUN for per-row VERIFY bindings; aggregate local observations in EV-P01-EXIT-20261209T072000Z-r01 @ 5a8ed6f are supporting only |
| Execution/evidence | Evidence/P01 + P02-S01-T001 hardening |
| Blocking condition | Required task/exit proof is incomplete; continue independent development under root development-first mode |

**Record reconciliation, 2026-12-09:** the earlier DONE/local close-out is superseded. Existing implementation and scoped evidence are retained. Required NOT RUN assertions and missing exact evidence associations remain open; this documentation review runs no application checks.

#### 1. Objective and scope

Review and qualify the complete declared P01 foundation using actual S01 and S02 code/real assertions, then synchronize owning records and hand off to a real P02 task or identify its precise missing context. This task's entry is verified produced capability; its own completion/evidence are earned by this review, not prerequisites to begin it.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included implemented capability | Review and qualify the complete declared P01 foundation using actual S01 and S02 code/real assertions, then synchronize owning records and hand off to a real P02 task or identify its precise missing context. This task's entry is verified produced capability; its own completion/evidence are earned by this review, not prerequisites to begin it. | NFR-005/NFR-011/NFR-012/NFR-018; AS-018-C01/C06/C07 supporting; P01-EXIT-001..014; SG-02/SG-03/SG-04 |
| Consumed interface and exact source | P01 phase sections 8-12; S01 exits/handoff; D33-D37/Evidence/protocol; master P02 entry | Same canonical owner; current inspected implementation absent |
| Later boundary / receiving owner | Actual P02-S01 owner/session/isolation task or UNBOUND exact locator; no owner credentials, external resources or application/release completion is established by this plan. | No application/AS/V/domain/host/release completion inferred |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| P01-EXIT-007..013; NFR-005/011/012 | P01 phase sections 8-12; S01 exits/handoff; D33-D37/Evidence/protocol; master P02 entry | Integrated selected source/check graph evaluated -> Required S01/S02 scoped package/build/real persistence/harness assertions pass with exact actual platform/target/source; failures remain visible | P01-S02-T010-AC-001 | Actual P02-S01 owner/session/isolation task or UNBOUND exact locator; no owner credentials, external resources or application/release completion is established by this plan. |
| P01-EXIT-001..014; D37 | P01 phase sections 8-12; S01 exits/handoff; D33-D37/Evidence/protocol; master P02 entry | Each phase/sprint exit reviewed -> Every required P01 outcome has independent actual assertion owner/result; later qualifications remain open and no own-future-proof cycle exists | P01-S02-T010-AC-002 | Actual P02-S01 owner/session/isolation task or UNBOUND exact locator; no owner credentials, external resources or application/release completion is established by this plan. |
| AS-018-C07; protocol/Evidence/D37 | P01 phase sections 8-12; S01 exits/handoff; D33-D37/Evidence/protocol; master P02 entry | Traceability/evidence/control update made -> Actual source/AC/procedure/results/sanitized artifacts and task/phase/PROGRESS/HANDOFF agree; no fictitious commit, target or test | P01-S02-T010-AC-003 | Actual P02-S01 owner/session/isolation task or UNBOUND exact locator; no owner credentials, external resources or application/release completion is established by this plan. |
| SG-03; master P02 entry; D12/D13/D31 | P01 phase sections 8-12; S01 exits/handoff; D33-D37/Evidence/protocol; master P02 entry | Receiving P02 context assessed -> Actual consumer is ready for its first safe task or precise missing task/config/authority is explicit; no inferred owner/login/private admission | P01-S02-T010-AC-004 | Actual P02-S01 owner/session/isolation task or UNBOUND exact locator; no owner credentials, external resources or application/release completion is established by this plan. |
| P01-EXIT-014; completion rule | P01 phase sections 8-12; S01 exits/handoff; D33-D37/Evidence/protocol; master P02 entry | Sprint/phase completion derived -> Only full required earned scope can be DONE; AS/V/domain/host/release not globally passed, C32-01 still properly routed | P01-S02-T010-AC-005 | Actual P02-S01 owner/session/isolation task or UNBOUND exact locator; no owner credentials, external resources or application/release completion is established by this plan. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P01-S02-T001](#p01-s02-t001) | Entry before consuming produced interface | Verify the consumed S01 handoff and define the owned local/test profile | DONE; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T002](#p01-s02-t002) | Entry before consuming produced interface | Implement the run supervisor and qualify the owned real replica set | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T003](#p01-s02-t003) | Entry before consuming produced interface | Implement compatible bounded database clients and explicit session context | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T004](#p01-s02-t004) | Entry before consuming produced interface | Implement canonical models and explicit non-destructive schema setup | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T005](#p01-s02-t005) | Entry before consuming produced interface | Qualify raw BSON, validators and installed identity constraints | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T006](#p01-s02-t006) | Entry before consuming produced interface | Qualify persistent session storage and connected maintenance lifecycle | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T007](#p01-s02-t007) | Entry before consuming produced interface | Implement and qualify the bounded Core transaction runner | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T008](#p01-s02-t008) | Entry before consuming produced interface | Implement checked persistence, genuine controls and coherent read primitives | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| [P01-S02-T009](#p01-s02-t009) | Entry before consuming produced interface | Complete isolated integration fixtures, fault seams and safe teardown | IN PROGRESS; inspect canonical task state and scoped evidence | Verify actual producer scope/source/evidence, not its filename/state alone | Consume only earned capability; record exact missing condition |
| Root scope/protocol and actual target/run context | Before each affected action | Actual task/worktree/one-active-owner; independent target/capability/constraints at the appropriate stage | NONE RECORDED; no implementation/environment action performed | Target setup/constraint installation are earned outputs, not requirements before building themselves | T002 establishes guarded target; T004 installs/inspects constraints before ordinary fixtures; revalidate before cleanup |
| P02 current-owner/access/plan and P04 accepted/stock services | Downstream before protected/private/physical consumer | Real authoritative services and full accepted coordinator, no fake owner/session/direct stock writer | UNBOUND later atomic association; NOT RUN | Later included scope is not waived by an infrastructure helper | Preserve fail-closed admission and exact later ownership |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual S01/S02 source/config/manifests/lockfile/build/test/operator artifacts | Absent at authoring; future actual outputs | Run relevant real checks and declared connected foundation smoke; resolve introduced discrepancies | No automatic broad provider/deploy/reset/backup/seed/business run or source version upgrade |
| This sprint; parent 00_Phase_Plan.md; S01 summary only if affected; D37 | Existing authored owners | Reconcile exact actual task/AC/procedure/source/evidence/result and each phase exit contribution | Do not mark all criteria/families DONE from bounded infrastructure |
| Existing PROGRESS.md/HANDOFF.md/DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md and task-owned Evidence | Existing controls; runtime evidence absent | Actual derived state/counts/context, safe run references, exact next task/missing capability | No fabricated commit/run/target/current owner or duplicate tracker |
| Planned P02-S01 owner/session/isolation sprint and P02-S02 shell/settings sprint | Planned; atomic associations UNBOUND until authored | Canonical interfaces, constraints, safe target/read/runner/store and explicit remaining prerequisites | No next sprint/file/claim/action generated as a side effect |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Verify actual producer T001-T009 outcomes/evidence and actual S01 required exits/remaining limitations. This inspection does not require T010's own future DONE or phase acceptance as an entry condition; earned record review follows actual procedure.
2. Inspect actual selected scripts/lockfile/compiled exports/config/artifact graph and run relevant format:check/lint/typecheck/build/test:unit/test:integration with a fresh exact owned target. Preserve valid unchanged S01 native/browser evidence with source/context justification; rerun affected smoke and record exact selector rather than claim full E2E.
3. Execute the required integrated foundation sequence: owned replica/target verification, explicit setup/inspection/reapply/no-repair checks, real adapter/maintenance and actual transaction/control/read/harness assertions. Never use startup/build to seed/provision/prepare schema or create a fake open owner.
4. Review all P01-EXIT-001..014 against their separate actual S01/S02 assertions and records. Local single-member/native/maintenance/interface scope does not pass full owner/domain/accepted-action/last-unit/full browser/AT/host/election/restore/release obligations.
5. Resolve real source conflicts in their owners and record exact affected blocker/decision during authorized execution. Preserve C32-01/DEC-019/BLK-002 before affected P10 and every missing private/host/custody readiness requirement; no blanket shutdown of unrelated verified tooling.
6. Bind each actual task/source/local AC/V/AS branch/procedure/evidence with D37 section 14; retain FAIL/NOT RUN and earlier run history, safe source/revision/OS/DB/constraint hashes and test/fault context. Check evidence redaction before reference.
7. Synchronize owning task index/phase summary/PROGRESS/traceability/blockers/decisions and existing HANDOFF. Set T010 complete only after its actual review and required records agree; then derive sprint/phase status from every required exit, never from percentage alone.
8. Give actual P02-S01 consumer (or UNBOUND with exact missing file/task/authority/input) canonical config/app/client/store/schema/target/runner/read/control/fixture interfaces and commands. State genuine owner/session/CSRF/shared plan/metadata mutation and later P04 accepted-stock services are still required; do not advance without actual next authorization.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P01-S02-T010-AC-001 | Integrated selected source/check graph evaluated | Required S01/S02 scoped package/build/real persistence/harness assertions pass with exact actual platform/target/source; failures remain visible | P01-EXIT-007..013; NFR-005/011/012 | P01-S02-T010-VERIFY-001 |
| P01-S02-T010-AC-002 | Each phase/sprint exit reviewed | Every required P01 outcome has independent actual assertion owner/result; later qualifications remain open and no own-future-proof cycle exists | P01-EXIT-001..014; D37 | P01-S02-T010-VERIFY-002 |
| P01-S02-T010-AC-003 | Traceability/evidence/control update made | Actual source/AC/procedure/results/sanitized artifacts and task/phase/PROGRESS/HANDOFF agree; no fictitious commit, target or test | AS-018-C07; protocol/Evidence/D37 | P01-S02-T010-VERIFY-003 |
| P01-S02-T010-AC-004 | Receiving P02 context assessed | Actual consumer is ready for its first safe task or precise missing task/config/authority is explicit; no inferred owner/login/private admission | SG-03; master P02 entry; D12/D13/D31 | P01-S02-T010-VERIFY-004 |
| P01-S02-T010-AC-005 | Sprint/phase completion derived | Only full required earned scope can be DONE; AS/V/domain/host/release not globally passed, C32-01 still properly routed | P01-EXIT-014; completion rule | P01-S02-T010-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P01-S02-T010-VERIFY-001 - Integrated selected source/check graph evaluated | P01-S02-T010-AC-001; P01-EXIT-007..013; NFR-005/011/012 | Run real inspected scripts and required foundation procedures on fresh owned target; reuse unchanged evidence only with explicit validity; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Required S01/S02 scoped package/build/real persistence/harness assertions pass with exact actual platform/target/source; failures remain visible | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; Actual P02-S01 owner/session/isolation task or UNBOUND exact locator; no owner credentials, external resources or application/release completion is established by this plan. |
| P01-S02-T010-VERIFY-002 - Each phase/sprint exit reviewed | P01-S02-T010-AC-002; P01-EXIT-001..014; D37 | Review full exit-to-task/procedure/evidence matrix, not just task counts or V-family labels; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Every required P01 outcome has independent actual assertion owner/result; later qualifications remain open and no own-future-proof cycle exists | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; Actual P02-S01 owner/session/isolation task or UNBOUND exact locator; no owner credentials, external resources or application/release completion is established by this plan. |
| P01-S02-T010-VERIFY-003 - Traceability/evidence/control update made | P01-S02-T010-AC-003; AS-018-C07; protocol/Evidence/D37 | Content/association/evidence existence/hash/privacy review after actual tests, including preserved FAIL/NOT RUN history; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Actual source/AC/procedure/results/sanitized artifacts and task/phase/PROGRESS/HANDOFF agree; no fictitious commit, target or test | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; Actual P02-S01 owner/session/isolation task or UNBOUND exact locator; no owner credentials, external resources or application/release completion is established by this plan. |
| P01-S02-T010-VERIFY-004 - Receiving P02 context assessed | P01-S02-T010-AC-004; SG-03; master P02 entry; D12/D13/D31 | Check actual next task and consumed interface/context evidence; unauthored task stays UNBOUND, no guessed producer ID; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Actual consumer is ready for its first safe task or precise missing task/config/authority is explicit; no inferred owner/login/private admission | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; Actual P02-S01 owner/session/isolation task or UNBOUND exact locator; no owner credentials, external resources or application/release completion is established by this plan. |
| P01-S02-T010-VERIFY-005 - Sprint/phase completion derived | P01-S02-T010-AC-005; P01-EXIT-014; completion rule | Review status derivation and remaining owner list; current documentation authoring leaves every task NOT STARTED; exact owned synthetic target if any mutation, real replica set where persistence/concurrency is asserted | Only full required earned scope can be DONE; AS/V/domain/host/release not globally passed, C32-01 still properly routed | NOT RUN | NONE RECORDED; source/platform/tool/target/date/run context must be actual | Planned procedure, not a test/result created now; Actual P02-S01 owner/session/isolation task or UNBOUND exact locator; no owner credentials, external resources or application/release completion is established by this plan. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task block and section 5 derived index | Record actual claim/state/steps/AC/check/evidence/limitations; check only after full required scope passes | P01-S02-T010 and each concrete local AC/VERIFY | PLANNED update during execution; no claim/run now |
| Parent phase and PROGRESS.md | Reconcile earned phase contribution and consolidated state/counts from real task records | Actual source/procedure/evidence context; do not count authored tasks as completed features | PLANNED; source historical snapshots not rewritten by this request |
| D37 section 14 and affected owning contracts | Bind exact requirement/AS/V branch -> real task/source/local assertion/procedure/evidence; resolve any material contract conflict in its owner | NFR-005/NFR-011/NFR-012/NFR-018; AS-018-C01/C06/C07 supporting; P01-EXIT-001..014; SG-02/SG-03/SG-04 | Actual associations UNBOUND until recorded; whole requirement/family remains open where later obligations exist |
| Evidence guide; existing HANDOFF/DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Sanitized actual run/context/result/resource/outcome/next action; precise blocked scope or resolved decision only if relevant | Actual OS/versions/topology/target alias/constraints/revision-or-worktree, safe evidence references | PLANNED; no fabricated run/commit/private value, no new record copied now |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| NONE RECORDED | No implementation, runtime/native/DB test or operational action performed | All local AC/VERIFY | Only the requested sprint document is being authored; implementation expectations remain untested | NOT RUN | No run/revision/target/evidence invented; verify readiness before claim |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Actual P02-S01 owner/session/isolation task or UNBOUND exact locator; no owner credentials, external resources or application/release completion is established by this plan. | NOT STARTED; no capability earned yet | Required dependency and task verification above; evidence NONE RECORDED | Every affected unrun acceptance stays open with its real consumer | Verify actual producer/context, claim one ready authorized task and perform ordered steps |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

## 7. Sprint integration and verification

Task-level checks stay with their task blocks. This register owns additional cross-task/integration assertions and points to task results without duplicating their independent completion controls.

Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), appropriate domain fixtures and the relevant [35 environment](../../35_Deployment_and_Environment_Standards.md)/[36 operations](../../36_Monitoring_Backup_and_Recovery.md) procedures. Test boundaries match the actual change; no application run is invented for documentation-only work.

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| P01-S02-VERIFY-001 - Selected real target and safe capability | T001/T002; P01-EXIT-010; SG-02 | Real owned native binary/set/member/FCV/primary plus independent supervisor context | Actual real selected primary and exact ownership verified; standalone/wrong/normal/private/deployed/prefix-only descriptors denied before dangerous action | NOT RUN | NONE RECORDED; planned assertion, no runtime procedure executed now |
| P01-S02-VERIFY-002 - Exact schema operator lifecycle | T004; V35-04; P01-EXIT-011 | Fresh isolated target/raw metadata and content oracle; compiled plan/apply/verify | Read-only modes have no DB/session/owner side effect; exact apply/reapply metadata unchanged; drift/duplicates fail with no destructive repair | NOT RUN | NONE RECORDED; planned assertion, no runtime procedure executed now |
| P01-S02-VERIFY-003 - Independent BSON and constraint corpus | T005; V34-02; BR-003/004/025 | Raw Long/Int32/Date/ObjectId/null/shape/array/index observations and independent expected vectors | All required installed constraint families have actual positive/negative/allowed identity assertions; no fabricated physical baseline or lossy conversion | NOT RUN | NONE RECORDED; planned assertion, no runtime procedure executed now |
| P01-S02-VERIFY-004 - Compatible clients and real adapter | T003/T006; D29 section 14; V35-09 | Actual resolved graph/same-client session and synthetic adapter storage on exact target | Real selected client/store options/expiry shape/native TTL and finite footprint/closure; no history TTL or fake private owner | NOT RUN | NONE RECORDED; planned assertion, no runtime procedure executed now |
| P01-S02-VERIFY-005 - Connected maintenance and operational surface | T006; D35 section 11; P01-EXIT-009 | Actual compiled local process, valid artifacts/config and real DB probe; direct HTTP | Healthy maintenance after real DB probe, no session allocation/API business admission; invalid/open-missing inputs fail; health exact/no-private-data | NOT RUN | NONE RECORDED; planned assertion, no runtime procedure executed now |
| P01-S02-VERIFY-006 - Core transaction safety and outcome | T007; V34-21; D31 sections 4/15 | Real metadata writes/commit/abort/conditional/unique with independent before/after state; labeled retry/ack seam | No partial effect on definite abort; exact shared count/time/commit-only limits; possible commit never declared rolled back from cleanup/absence | NOT RUN | NONE RECORDED; planned assertion, no runtime procedure executed now |
| P01-S02-VERIFY-007 - Genuine controls and coherent reads | T008; D31 sections 6/16.1; V31-14 supporting | Real separate ClientSessions/barriers and independent snapshot/control/conditional state | Actual conflicting Long increments, both legal orders and bounded fresh variation; no partial observation/read-side materialization or zero-on-failure | NOT RUN | NONE RECORDED; planned assertion, no runtime procedure executed now |
| P01-S02-VERIFY-008 - Harness isolation and resource preservation | T002/T009; D34 section 4; P01-EXIT-013 | Actual fresh run/worker/app/DB/path/session resources with canaries/failure checkpoints | Constraints before fixtures; actual nonempty suite; production test support excluded; same-target teardown refuses unsafe/unsettled work | NOT RUN | NONE RECORDED; planned assertion, no runtime procedure executed now |
| P01-S02-VERIFY-009 - Integrated source/build/assertion context | T010; actual S01 proof; P01-EXIT-007..014 | Real inspected graph/scripts/compiled exports and named local/DB/platform context | Required scoped checks pass or remain visible; unchanged valid evidence reused explicitly; no full browser/AT/host/election/restore result inferred | NOT RUN | NONE RECORDED; planned assertion, no runtime procedure executed now |
| P01-S02-VERIFY-010 - Actual records and receiving P02 capability | T010; D37 section 14; protocol/Evidence; AS-018-C07 | Real task/AC/procedure/source/evidence/phase/progress/handoff review | Required owning records agree; actual next P02 task or exact missing locator/context identified, all later scope remains open | NOT RUN | NONE RECORDED; planned assertion, no runtime procedure executed now |

All unrun checks remain NOT RUN and evidence NONE RECORDED. Planned commands/test paths are labeled planned. Inspect actual manifests/scripts/fixtures before execution; a command exit or screenshot alone is not the required assertion.

Mocks cannot establish real replica-set atomicity/races, native browser/AT/host behavior, complete edge CSV bytes or recoverable backups. Retain actual context/limitations and preserve FAIL history when fixing/rerunning.

## 8. Sprint exit acceptance

These are sprint gates, not duplicate atomic task checkboxes. Refine the concrete outcome and add any independent integration exit required by the master/phase.

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P01-S02-EXIT-001 | The selected real run-owned replica set, exact installed constraints, compatible clients/session store, safe bounded Core/read/control primitives and integrated nonempty harness are actually qualified for their declared scope and usable by the first real P02 task; all remaining owner/domain/accepted-action/host/recovery scope stays explicit. | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P01-S02-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P01-S02-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P01-S02-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P01-S02-EXIT-005 | Real selected native replica/target capability: Actual provenance/version/FCV/primary/loopback/path/port/run/worker/app proof and safe negative-target assertions | T001/T002; SG-02; P01-EXIT-010 | NONE RECORDED | NOT RUN | Implement/qualify exact assigned scope and reconcile actual evidence/remaining consumer boundary |
| P01-S02-EXIT-006 | Compatible bounded client/context: Actual graph/session origin/options/finite transport/tracked command/cursor/session/client closure; no per-request/unrelated business session | T003; D31 section 4; D35 section 7.3 | NONE RECORDED | NOT RUN | Implement/qualify exact assigned scope and reconcile actual evidence/remaining consumer boundary |
| P01-S02-EXIT-007 | Exact setup and no-repair drift lifecycle: All19 exact definitions, read-only plan/verify, fresh inspect/hash, exact unchanged reapply and non-destructive drift/duplicate denial | T004; V35-04; P01-EXIT-011 | NONE RECORDED | NOT RUN | Implement/qualify exact assigned scope and reconcile actual evidence/remaining consumer boundary |
| P01-S02-EXIT-008 | Independent BSON/constraint/identity enforcement: Required family/case register passes actual raw types, negative shape/expressions and installed uniqueness/allowed scope assertions | T005; D29/D30/D34; BR-003/004/025 | NONE RECORDED | NOT RUN | Implement/qualify exact assigned scope and reconcile actual evidence/remaining consumer boundary |
| P01-S02-EXIT-009 | Actual native adapter/maintenance boundary: Real storage/TTL/absolute-expiry input/footprint; connected maintenance/probe/health/drain/no-session side effects; private open stays fail-closed | T006; D29 section 14; D35 section 11 | NONE RECORDED | NOT RUN | Implement/qualify exact assigned scope and reconcile actual evidence/remaining consumer boundary |
| P01-S02-EXIT-010 | Safe exposed runner now: Actual known commit/definite abort/conditional-unique conflict and all exposed retry/budget/unknown/late cleanup assertions; no unsafe deferred runner | T007; D31 sections 4/15; P01-EXIT-012 | NONE RECORDED | NOT RUN | Implement/qualify exact assigned scope and reconcile actual evidence/remaining consumer boundary |
| P01-S02-EXIT-011 | Checked controls and coherent observations: Genuine conditional Long control writes, exact order/predicates/revision bounds and bounded consistent reads with no side effects/partial-zero success | T008; D31 sections 6/16.1 | NONE RECORDED | NOT RUN | Implement/qualify exact assigned scope and reconcile actual evidence/remaining consumer boundary |
| P01-S02-EXIT-012 | Exact isolated harness and safe teardown: Actual nonempty guarded integration suite, separate mutable resources, production exclusion and revalidated owned closure/preservation | T002/T009; D34 section 4; P01-EXIT-013 | NONE RECORDED | NOT RUN | Implement/qualify exact assigned scope and reconcile actual evidence/remaining consumer boundary |
| P01-S02-EXIT-013 | Integrated evidence and exact P02 handoff: Actual S01+S02 required proof and synchronized records; real P02 consumer or precise missing task/context, global AS/V/REL still unclaimed | T010; P01-EXIT-014; D37/protocol | NONE RECORDED | NOT RUN | Implement/qualify exact assigned scope and reconcile actual evidence/remaining consumer boundary |

A sprint is DONE only when its required exits pass; tasks, sprint, phase, requirement and release are different scopes. A component handoff does not globally verify later host/recovery/consumer assertions. Required FAIL/NOT RUN or unsafe unresolved effects stay open.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / task or exit link | Actual artifact/evidence |
| --- | --- | --- | --- |
| This sprint's10 task definitions,58 local AC and58 planned procedures | AUTHORED by this request; all NOT STARTED/Unassigned/unchecked | Exact stable dependencies/files/steps/assertions and source/record ownership | This Markdown only; no runtime evidence |
| ops/local/ selected native procedure and same supervisor/target helpers | PLANNED T001/T002/T009; no source/resource created now | Real version/provenance/primary and exact run-owned setup/teardown capability | NONE RECORDED |
| Canonical model-owned D29 definitions and setupDatabase plan/apply/verify | PLANNED T004/T005 | Exact all 19 metadata/constraints/BSON and unchanged/no-repair lifecycle | NONE RECORDED |
| Bounded database/session/store/maintenance composition | PLANNED T003/T006 | Actual compatible client, native TTL/expiry storage and connected fail-closed lifecycle | NONE RECORDED |
| Core runner and checked read/control public interfaces | PLANNED T007/T008 | Real commit/abort/conflict/count/time/unknown/cleanup and coherent predicate observations | NONE RECORDED |
| Independent actual integration suites/fixtures/harness/script instructions | PLANNED T005/T007-T009 | Meaningful nonempty tests, exact isolated context and production exclusion | NONE RECORDED |
| Actual scoped evidence and phase/D37/progress/handoff context | PLANNED T010 and each actual task execution | Safe real assertion/source/env/result and next-consumer records agree | No sibling/control/evidence update now |

| Receiving phase/sprint/task | Earned interface/data/behavior boundary | Producer evidence/contract | Remaining integration/host/recovery owner and state | Exact next action |
| --- | --- | --- | --- | --- |
| Planned [P02-S01 owner/sessions/isolation](../Phase_02_Authentication_and_Application_Shell/P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md) | Actual qualified config/app/compiled contracts/client/schema/store/target/runner/control/test capability, earned only after required S01/S02 checks | T010 actual evidence NONE RECORDED; D12/D13/D29-D35 exact sources | Atomic task UNBOUND; real configured owner/provision/login/logout/regeneration/expiry/access/CSRF/current-authority/plan services unimplemented | Inspect actual next task/authority/private inputs before action; no fake owner or auto-provision/startup |
| Planned [P02-S02 shell/settings](../Phase_02_Authentication_and_Application_Shell/P02-S02_Design_System_Navigation_and_Workspace_Settings.md) | Safe packages/app and real isolated harness only, no finished UI/tokens/navigation/forms/settings | Actual S01/S02 code/proof when earned; D07/D26-D28 | Atomic association UNBOUND; complete UI/current-user/cache/currency/forms/browser/AT scope later | Reuse actual boundaries; no business/private-ready UI or application screenshot credit |
| P03 master-data/location consumers | Exact model/constraint/read/control/fixture primitives | T004/T005/T008 actual proof plus real P02 authority before writes | CRUD/linked-resource/archive/unit/currency/usage/plan service races remain NOT RUN | Implement canonical module service/API/UI consumers; constraints alone are not feature completion |
| P04 first opening and durable action coordinator | Safe same-client session/Core/read/control/checked numeric mechanism, not accepted-action stock engine | T007/T008; D31 exact key/source/action/effect rules | Full durable accepted coordinator/firstUse/balance/reservation/movement/currency/source/replay/response-loss and13actions later | Complete guarded accepted path before first physical effect; reuse same runner, no direct balance patch/fake history |
| P11 sample/demo/landing | No sample/public projection/publication/capture earned by infrastructure | D25/D32 and later real service proof | Canonical sample/preservation/read-only isolation/landing/real WebP NOT RUN | Use normal services and verify sample before publication/capture |
| P12/P13 full browser/host/election/workload/restore/release | Actual named local/single-member/maintenance/native platform only | Actual recorded source/context/checks plus D34-D37/SG-07/08/REL | Multi-member failover, Linux/provider/proxy/edge/full UI-AT/backup/restore/security/tail NOT RUN | Establish actual readiness before each scoped procedure, then earn results; no paid fallback or local-to-host PASS |
| P01 and global roll-up | Required actual S01+S02 task/exit proof and reconciled records | P01-EXIT-001..014; T010 | Whole AS/V/requirements/release remains open where later obligations exist | Derive actual status from independent required outcomes, not number of authored/checkmarked tasks |

Do not hide a missing prerequisite to safely consume the claimed handoff. Planned downstream locators are labeled, actual absent associations remain UNBOUND and unqualified branches remain NOT RUN. Preserve exact shared contracts and source/history identity.

## 10. Risks, decisions, blockers and records

| Issue/decision reference or precise risk | Affected task/gate/criterion | Required resolution / owning record | Actual state and next action |
| --- | --- | --- | --- |
| BLK-001/007; actual producer/source readiness | T001 and each dependent task | Verify actual S01/P00 consumed capability/evidence; source/protocol/D37 ownership | Upstream tasks NOT STARTED; no implementation claim now |
| DEC-002/BLK-004; native/driver/client or exact-patch mismatch | T001-T003/T006/T007 | Actual selected locked/native graph, provenance and measured session/transport proof; reconcile real mismatch in source | No installed tool/topology demonstrated; no floating/paid/container fallback |
| BLK-003/004; wrong target/process/path/capability | T002/T004/T009; SG-02 | Independent exact target/run/app/worker/resource ownership before mutation and cleanup | Unestablished; prefix match or self-approved fingerprint is insufficient |
| Constraint drift/data rewrite/implicit setup | T004/T005; P01-EXIT-011 | Exact guarded plan/apply/verify/read-only/no-repair and model-owned metadata | NOT RUN; no drop/syncIndexes/repair/duplicate deletion/business history TTL |
| Unsafe early writer or unknown-as-aborted result | T007/T008; D31/P01-GATE-007 | Every exposed runner/control/read interface safe now; full accepted coordinator before physical effects | NOT RUN; no nested retry, no-op fence, missing-evidence rollback or fake accepted fixture |
| Session row shape mistaken for completed authentication | T006; SG-03 | Real selected adapter/expiry storage qualification; P02 owns current authorization/regeneration/logout/CSRF races | No owner/login/private open readiness inferred; health maintenance requires actual DB |
| Harness deletion loses unresolved evidence | T002/T009; P01-GATE-006 | Capture/quiesce/reconcile and revalidate exact owned cleanup; retain uncertainty for bounded investigation | NOT RUN; no prefix sweep/private clone reset/unknown process stop |
| C32-01/DEC-019/BLK-002 | Needed source baseline and affected P10 report work | Correct owning D23 before affected report implementation; legal open7+open2=9 under D29 | REQUIRED source correction; not changed by this request and not unrelated verified-tooling stop |
| BLK-005/006; local foundation overclaimed as host/failover/recovery | T010; SG-07/08 | Exact named-context limits; actual multi-member/native-host/proxy/backup/restore/security/tail procedures later | NOT RUN; single-member/maintenance/unit/seam cannot become their PASS |
| Estimate/count/record drift or unrequested execution | All tasks/T010 | Central schedule owns forecast; actual task/phase/D37/control consistency and one-active-task scope | Only this sprint file now; no other file/resource/owner/action or global feature completion |

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md) and [handoff](../HANDOFF.md) as their owners. This table links sprint impact; it is not another tracker.

During authorized implementation, update actual task/phase summaries, document 37, affected contracts and existing records under the protocol. Preserve unrelated changes and valid evidence. Reforecast central assumptions when justified instead of dropping acceptance to meet a window.

A request to author this sprint file alone writes only this file. It creates no phase/control/test/evidence/source/configuration file, performs no operational action and does not check a task. Application execution and any external/destructive action follow actual authorization.

The final [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) remains a separate evidence gate; authored task definitions and sprint completion do not establish release readiness.

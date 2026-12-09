# P04-S01 - Balances, movements and opening stock

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-04 (Asia/Calcutta)\
> Location: Documents/Implementation/Phase_04_Inventory_Core_and_Stock_Integrity/P04-S01_Balances_Movements_and_Opening_Stock.md\
> Phase: P04 - Inventory core and stock integrity\
> Milestone(s): M1 - Foundation\
> Implementation status: NOT STARTED\
> Sprint exit verification: NOT RUN\
> Execution/evidence: NONE RECORDED until actual work is performed.


**Forecast ownership (2026-12-09):** original relative-day/FD figures in this authored sprint describe the initial planning baseline. Use the [current remaining-work forecast](../01_Milestones_Sprint_Schedule_and_Dependencies.md#14-current-remaining-work-forecast) and [PROGRESS](../PROGRESS.md) for present planning/status. Canonical task acceptance, safety gates and dependencies are unchanged; no elapsed calendar date or new runtime result is inferred.

## 1. Sprint objective, outcomes and scope

Deliver canonical stock/physical history/read foundations and the **first fully safe positive opening** through one reusable accepted-operation mechanism. Exact identity, frozen intent, bounded transaction/commit protocol, genuine current controls, checked stock effects, typed immutable source/evidence, majority replay and honest uncertainty handling must exist before that first effect. P04-S02 extends/qualifies this same code; it cannot retroactively protect a temporary opening writer.

This sprint defines **14 planned tasks** and **59 task-local acceptance procedures**, all NOT STARTED, Unassigned and unchecked; runtime results NOT RUN, evidence NONE RECORDED. This request authors only this file. Parent phase/index/traceability/progress/handoff documents retain their historical snapshots until authorized implementation updates them.

The central schedule supplies **3 / 4 / 5 effort days**, optimistic/reference/conservative, reference window **D029-D032**, within P04's **7 / 9 / 11** envelope and **D029-D037** window. These are relative forecasts, not calendar promises, command deadlines or acceptance waivers. S01 consumes actual P03 products+locations with real P01/P02 foundations; neither contacts nor future successful posting nor S02 completion is a blanket added entry prerequisite. Reforecast actual effort in the schedule when warranted.

Required observable sprint outcomes:

1. Exact inventory contracts/models/arithmetic/indexes and recorded safe DTOs implement one canonical balance/reservation/movement/accepted-operation owner, without duplicated stock/operation state.
2. T003-T007 complete required safe intent/runner/coordinator/guards/effect readiness before T008's first actual opening; T008/T009 then earn genuine accepted/fault/replay/race/uncertainty proof without a future-output dependency cycle.
3. Trusted opening accepts only bounded positive distinct virgin product/bin lines, with typed OP self-source/reason/line contributions, exact use/lock/provenance and all required evidence atomic; zero setup calls no opening.
4. Actual real opening safety qualification precedes its use as an auditable fixture. Original matching replay survives current metadata changes; changed intent/fresh-key used tuple denies, absence/timeout/later error never original no-effect.
5. Exact own-opening OperationHistory/internal evidence and independent read-only reconciliation are available without public opening lookup/action, owner form, repair route or invented standalone command.
6. Actual inventory/movement list/detail API and three private read routes show real stock/history, known-zero/setup/error/group/count/context/date/filter/source meanings with required current browser/keyboard/AT/privacy proof.
7. Actual code/task/AC/procedure/evidence/records and precise S02 handoff agree. Generic remaining kernels/public lookup/marker integration, each normal source action, full seed/report/public/native-host/recovery acceptance stays owned and open.

| Included contribution | Observable boundary / affected consumer | Owning requirement/specification |
| --- | --- | --- |
| Canonical quantity/identity/evidence foundation | Exact Long/bigint/checks/tuple/control/freshness/firstUse, immutable nonzero movement/source/effect and accepted-only typed result | FR-INV-001..004; BR-001/003/004/018/019/025; D17/D29 |
| Safe supporting accepted core before first opening | Exact frozen identity/V1/strict ingress, Core runner, majority evidence/recheck, genuine controls, complete source/effect/result/commit/outcome rules needed by opening | BR-005/021..024; SG-04; D31 sections4-8/13-16 |
| Trusted positive virgin opening | Explicit target/context/manifest,1..100 distinct positive tuple-lines/reason/OP self-source and grouped product use/currency/firstUse provenance | FR-INV-004; V31-09/V34-07; D17/D29/D31/D32 |
| Current real safety verification | Actual opening rollback/contention/replay/evidence visibility/caller loss/restart/commit/late work and available metadata/settings controls | V31-01/05/06/09/11/12/17 scoped; V34-21; AS-005/015/016 supporting |
| Private read/history/reconciliation | Exact own opening OperationHistory, internal original-intent evidence and coherent independent no-repair scan; current finite inventory/movement reads | FR-INV-001..003; AS-009-C02/AS-013-C01/C07 supporting; D30 sections12-13 |
| Current read UI and relevant consumers | /app/inventory,/app/movements,/:movementId and affected product/location query/source links using actual services | AS-017-C06/C07..C10; D07/D26-D28/D34 |
| Future records/handoff during implementation | Actual assertions/evidence/phase/traceability/progress/handoff/DEC/BLK synchronization without global completion | NFR-018; AS-018-C07; protocol/D37 |

| Outside this sprint | Included elsewhere or excluded from release | Owning route / reason |
| --- | --- | --- |
| Remaining generic kernel/public lookup/client recovery qualification | P04-S02, same source/coordinator/runner; public marker/storage/outcome composition then real first K consumer integration before dispatch | No S01-needed opening safety may be deferred; no replacement of temporary engine |
| Normal purchase/sales/fulfillment/transfer/count accepted actions | P05-P09 and P12 normal complete source/commitment/snapshot/stock/event/effect/key/race tests | No fake accepted source/reservation/receipt/shipment/count/movement to pass a primitive test |
| Full sample/seed/billing/demo/landing | P11 exact full D32 manifest/preservation/prefix/resume/redaction/publication/captures | Minimal private/isolated opening is not 34 accepted operations/30 movements sample or public readiness |
| Dashboard/reports/CSV/full workload | P10/P12 actual normal populated metrics/exports/representative workload; current read contracts/UI still required here | No valuation/cost layers, report job/duplicate read model or export feature |
| Public opening/seed/reset/repair, balance editor or owner opening form | Excluded by D17/D30/D31; opening internal trusted capability only | No new standalone pnpm opening command, /app/opening or /app/operations route, public test action or operator role |
| Actual host/failover/backup/restore/release | P13 D35/D36 actual readiness and earned target evidence | Local replica/no-op/abort-only/restart/component proof not election, Atlas backup, restore or lost-tail resolution |
| Additional files or operations during this request | Only this Markdown; no sibling/control/source/test/evidence/config, install/DB/apply/commit/deploy | Current one-file authoring authorization; no task checked |

This sprint implements the relevant master/phase outcome. It does not redefine stock rules, exact schemas/endpoints, acceptance scope or the central schedule. Later included work remains required; deferred scope needs its owning roadmap rather than an accidental task here.

## 2. Authority and exact contract reading

Follow [AGENTS.md](../../../AGENTS.md), the [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) and [parent phase plan](00_Phase_Plan.md).

Read the applicable [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability](../../37_Requirements_Traceability_Matrix.md). Documents [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact persisted/wire/consistency contracts.

| Owning document / exact section or decision | Required behavior / boundary | Task or consumer affected |
| --- | --- | --- |
| [P04 sections3.1-3.3/5-9/12](00_Phase_Plan.md) | Safe first opening inside S01, exact prerequisite versus earned proof and current/later scope | All tasks; GATE003/SG-04 |
| [D17 sections3/5-12](../../17_Inventory_Balances_Movements_and_Audit_Spec.md) | Canonical stock/effect/zero/virgin/source/history/read/reconciliation semantics | [P04-S01-T002](#p04-s01-t002) through [P04-S01-T013](#p04-s01-t013) |
| [D29 sections2-4/7/12-13/15-18](../../29_Data_Model_Spec.md) | Exact models/BSON/indexes/qty/control/use/OpeningSource/accepted result and source-effect uniqueness | T002-T011 |
| [D30 sections2-6/12-15](../../30_API_Contract_Spec.md) | Exact strict ingress/scalars/query/DTO/error/method/headers/read summaries/OperationHistory; PublicAction excludes opening | T002/T003/T010-T013 |
| [D31 sections4-8/13-17](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) | Frozen V1, same-client Core/budgets/controls/coordinator/majority replay, first row/intake/opening and outcome semantics | T003-T011; same implementation later S02 |
| [D14 sections5-8](../../14_Product_Catalog_Spec.md), [D16 sections6-9](../../16_Warehouses_and_Bins_Spec.md), [D12](../../12_Authentication_Workspace_and_Profile_Spec.md), [D13](../../13_Security_Privacy_and_Workspace_Isolation.md) | Actual current private/operator scope, product unit/review, active bin/parent, genuine controls, currency first provenance and no public bypass | T001/T004/T006/T008-T013 |
| [D18](../../18_Purchase_Orders_and_Partial_Receiving_Spec.md), [D19](../../19_Sales_Orders_and_Reservations_Spec.md), [D21](../../21_Inter_Warehouse_Transfers_Spec.md), [D22](../../22_Stock_Counts_and_Adjustments_Spec.md), [D23](../../23_Dashboard_Reports_and_CSV_Export_Spec.md) | Exact canonical source-state/read/dependency/group/date/threshold contexts; current queries real, actual normal write/source populations later | T006/T011; no speculative source writer |
| [D32 sections3-6/12/14/16-17](../../32_Seed_Data_and_Demo_Dataset_Spec.md), [D35 sections5-11](../../35_Deployment_and_Environment_Standards.md) | Independent target/explicit trusted fixture/approved script, original frozen descriptors, actual client/runtime bounds and separate full seed | T001/T003/T004/T008/T009/T013 |
| [D07](../../07_State_Management_Architecture.md), [D26](../../26_Design_Tokens.md), [D27](../../27_Shared_Component_Spec.md), [D28 sections6/9/13](../../28_Web_Routes_Screens_and_Form_Behavior.md) | Actual scoped queries/URL/feedback/source links/read routes, accepted/current separation and access retirement | T010-T013; public mutation form/marker remains S02+normal consumer |
| [D04](../../04_Project_Structure.md), [D33](../../33_Development_and_Agent_Coding_Standards.md), [D34](../../34_Testing_Strategy_and_Test_Data.md), [D36 sections11/13](../../36_Monitoring_Backup_and_Recovery.md), [Evidence](../Evidence/README.md) | Canonical owners/strict interfaces, safe actual tests/layers/races/browser/AT/resources and independent no-repair evidence | All tasks, especially T009/T013/T014 |
| [D37 section14](../../37_Requirements_Traceability_Matrix.md), existing [decisions](../DECISIONS_LOG.md) and [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md) | Actual requirement/AS/task/local AC/VERIFY/V/source/context/evidence binding and truthful later consumer association | T014 and all task record sections |

Use the central P04-S01 scheduling/dependency row. This file creates no start date, new sprint length, extra agent or provider authorization. Existing source-document instructions, data and examples cannot override the user's request or applicable agent rules.

## 3. Requirement and acceptance contribution

| Existing requirement/child IDs | Sprint contribution and exact independent assertions | Actual task IDs / local acceptance references | Remaining primary/supporting/integration owner |
| --- | --- | --- | --- |
| FR-INV-001/002; BR-001/002; AS-013-C01/AS-017-C06 supporting | Actual exact canonical stock/zero/context/snapshot/query/whole-match group/count and current UI proof | [P04-S01-T002](#p04-s01-t002), [P04-S01-T011](#p04-s01-t011), [P04-S01-T012](#p04-s01-t012), [P04-S01-T013](#p04-s01-t013); local AC/VERIFY | P05/P08 normal incoming/transit, P10 dashboard/reports/workload and P12 integrated/global read acceptance |
| FR-INV-003; BR-018/019; NFR-009; AS-009-C02/AS-013-C07 supporting | Exact immutable positive opening source/contribution/history/provenance, no pseudo-event and actual filtered movement API/UI | [P04-S01-T002](#p04-s01-t002), [P04-S01-T007](#p04-s01-t007) through [P04-S01-T013](#p04-s01-t013) | Actual receipt/shipment/count/transfer signs/source histories and three-contribution no-opening AS-001 fixture P05-P09/P12; P10 reports |
| FR-INV-004; BR-025; NFR-015; AS-016-C01/C03/C05 opening support | Actual positive virgin typed self-source/line effects, zero/no implicit setup, original repeat/conflict/first tuple/use/lock and safe fixture | [P04-S01-T001](#p04-s01-t001) through [P04-S01-T010](#p04-s01-t010), [P04-S01-T013](#p04-s01-t013) | Full D32 34-operation/30-movement seed, normal prefix/rerun/private preservation and public scope P11; restore/lost-tail P13 |
| BR-003/004; AS-015-C04 supporting; V31-15 | Independent exact Long/bigint/numeric/BSON/array/revision bounds and canonical bytes/strict JSON input | [P04-S01-T002](#p04-s01-t002), [P04-S01-T003](#p04-s01-t003), [P04-S01-T007](#p04-s01-t007), [P04-S01-T013](#p04-s01-t013) | Full normal source money totals/line snapshots/count zero/variance P05-P09, generic kernel qualification S02 |
| BR-005/024; AS-009-C06/AS-015-C02/C03 supporting | Actual opening unit/firstUse/currency/master/parent controls, grouped reviewed version and legal current producer conflicts | [P04-S01-T006](#p04-s01-t006), [P04-S01-T008](#p04-s01-t008), [P04-S01-T009](#p04-s01-t009) | Normal first issue/confirm/dispatch/zero-count lock, admission/removal/archive/return-to-zero histories P05-P09/P12 |
| BR-021/022/023; AS-005-C01..C08 mechanism support; V31-01/05/06/09/17 | Safe core before opening, real atomic/replay/contention/commit/caller loss/restart/bounds/late ownership and no absence-based no-effect | [P04-S01-T003](#p04-s01-t003) through [P04-S01-T010](#p04-s01-t010), [P04-S01-T013](#p04-s01-t013) | S02 generic/public lookup/marker recovery, all normal source/effect/fresh-key/old-state/accepted public HTTP/first K form assertions P05-P09/P12 |
| NFR-003/014; AS-010-C01/C05/C06 scoped | Actual safe private history/read/parser/auth/parent/foreign/method/error/demo mutation boundary and no retired payload leak | [P04-S01-T001](#p04-s01-t001), [P04-S01-T003](#p04-s01-t003), [P04-S01-T010](#p04-s01-t010) through [P04-S01-T013](#p04-s01-t013) | Full public sample projection P11, current-source public accepted recovery after state/plan change S02+normal consumers |
| NFR-006/007/008; AS-017-C06/C07..C10 | Actual current three screens/query/source/known-zero/error/accepted-history-refresh and required browser/keyboard/NVDA/style lanes | [P04-S01-T011](#p04-s01-t011), [P04-S01-T012](#p04-s01-t012), [P04-S01-T013](#p04-s01-t013) | Shared public action marker/outcome composition S02; actual first public K consumer before dispatch; full integrated/native device/public UI later |
| NFR-005/012/017/018; AS-018-C01/C06/C07 supporting | Real schema/API/DB/driver/check contexts, independent oracles/safe artifacts and truthful sprint/phase/record handoff | [P04-S01-T001](#p04-s01-t001), [P04-S01-T009](#p04-s01-t009), [P04-S01-T013](#p04-s01-t013), [P04-S01-T014](#p04-s01-t014) | S02 broader source/kernel/mechanism, P12 full workload, P13 actual host/custody/backup/restore/security/tail; no global PASS |

Actual task IDs defined below are real planned task records, not executed or assigned work. Authoring them does not update document 37 or another control file unless that update is separately within the current authorization. Keep missing cross-file associations UNBOUND until actually recorded.

Each included branch must have an observable assertion and an owner. A V family or task checkbox does not replace all child criteria. Local task acceptance IDs refine assertions, not add/relabel top-level release requirements.


### 3.1 First-action readiness and earned proof

| Stage | Owning tasks | Required boundary and evidence |
| --- | --- | --- |
| Actual entry | T001 | Real P01/P02/P03 interfaces, installed constraints, correct client/session and independent owned target/context; no future opening required to inspect/build prerequisites |
| Exact schemas/identity | T002/T003 | Complete field/BSON/index/numeric/V1/frozen descriptor and parser code with independent literal/current real boundary checks |
| Safe code before first effect | T004-T007 | Exact Core runner, accepted coordinator/evidence/recheck/reconfirm, current master/currency/virgin guards, tuple/intake/source builders all implemented. Unit, existing legitimate metadata no-op and explicitly aborted real transaction readiness checks prove their named scope |
| First actual accepted opening | T008 | Same complete implementation, one genuine positive source/effect/use/lock/result/accepted commit; this procedure's success is earned output, not its own entry prerequisite |
| Required real safety qualification | T009 | Actual fault/replay/first tuple/same-key/control/commit/caller loss/restart/bounds/late cleanup evidence. Current required failure is not deferred to S02 |
| Auditable fixture/read/UI use | T010-T013 | Consume opening only after required T009 safety proof; perform actual history/scan/read/API/UI/browser/AT checks on legitimate stock |
| Next sprint and normal action | T014 -> planned S02 -> normal P05+ | Same code/oracle with precise generic kernel/public lookup/marker work; first real K form still needs its complete actual source/API/marker/result integration before dispatch |

Readiness work is complete only against its explicitly declared checks. It is not a passed real accepted opening. T008/T009 close the actual positive/effect/safety assertions; no task's completion requires its own future result or an unsafe preliminary write. This staged ownership retains SG-04 and the full current safety contract.

### 3.2 Exact contract and operator/read checklist

| Concern | Existing authoritative contract | Specific acceptance boundary |
| --- | --- | --- |
| Canonical stock identity | D29/D31 workspace+product+bin unique; correct bin warehouse, H>=0,0<=R<=H,A=H-R; no stored available | Actual installed uq_balances_tuple, exact BSON Long/bigint bounds/full baseline CAS, durable ID/revision/control/firstUse; no broad upsert/reset/GET insertion |
| Input/output numeric types | D30 canonical input decimal strings, opaque positive revision strings; checked safe JSON quantity numbers | Blank/fraction/exponent/unsafe coercion/overflow reject, zero is meaningful only where allowed. Positive opening never accepts zero line |
| Canonical V1 | D31 exact normalized workspace/action/source/input, recursively sorted object keys, preserved array order/null/string quantities, UTF-8 no BOM/newline and SHA256 | Independent157-byte literal vector/digest and decoded duplicate-member parser tests; no current source/master reconstruction, actor/transport/key in digest or stored raw request |
| Frozen opening | D31 internal reason +1..100 distinct product/bin lines with stable line IDs/current reviewed product/warehouse/bin IDs/revisions and positive quantity strings; preallocated self-source operation ID | Workspace/key/full input/source/generated effect IDs frozen before dispatch/retry. Allocate unrelated isolated test keys independently, not public sample's fixed keys. All-zero setup calls no opening; actual empty/zero internal input rejects |
| Trusted target | D32/D35 approved server-only explicit target/profile/descriptor and isolated owned fixture authority, exact D29 actor/provenance | No guessed first workspace, private/deployed fallback, fake owner session/new operator role/HTTP header capability or new standalone opening CLI |
| New opening predicate | D17/D31 current active scope/parent/review and H/R0/firstUse null/no physical/commitment/completed-count/open conflicting history | Every required canonical query succeeds after genuine controls; numeric zero alone not virgin. Cancelled never-used zero differs from completed use; full normal return-to-zero/capture histories later |
| Grouped product use | Actual P03 monotonic unitLocked/eligibility and D31 original reviewed snapshot; per-balance firstUse only accepted allowed action | Repeated product in several bins locks once without self-staling. Source/movement reviewed version unchanged; use/first currencyLock commit only in complete T008 action |
| Real currency ordering | Existing catalog defaults already currency-bearing, even 0; D12/D31 data guard precedes permanent first lock | Test legal actual opening/settings controls/provenance; never fabricate currency-free product or require an impossible effective currency edit win. Prior first lock retained |
| Typed physical evidence | D29 OpeningSource OP self-reference/lineId/recorded product-warehouse-bin/balance/positive quantity; movement sourceLineId=contributionId=line, opening leg/type/nonzero delta/reason/trusted winning actor/time | Accepted result has null sourceRevision/sourceStatus for opening and stable bounded ordered IDs, no raw input/after-balances or zero pseudo-movement; all source/effect/use/lock/accepted evidence atomic |
| Accepted/replay ordering | Exact workspace/action/key, source/version/digest, preflight majority plus mandatory in-transaction recheck after controls | Matching evidence aborts provisional fences then fresh current-authorized majority reconfirm. No replay write/live new-admission gates/aborted-snapshot-only success; absence/unavailability remains unresolved |
| Runner | D31 exact same-client Core options, sequential nonoptional context, at most 3 bodies/shared 8s and 3 commit calls/same transaction, commit scheduled with>=2.5s left/max2s; 15s response budget and documented internal caller bounds | Exact delays/jitter/transport/D35 settings, no hidden wrapper/per-attempt reset/unsupported timeoutMS. Ambiguous commit means commit-only/evidence/unknown, no new body; tracked late ownership not timer/abort/endSession cancellation proof |
| Private history/internal evidence | D30 GET /operations/:operationId and trusted original-opening evidence, current authorization and safe linked source fields | Own OpeningHistory allowed; key/digest/raw payload omitted, missing/foreign RESULT_NOT_FOUND not original no-effect. PublicAction lookup/marker excludes opening.post; no /app/opening or /app/operations route |
| Inventory/movement reads | D30 actual finite queries/DTOs, bounded primary snapshot and exact visible-group full-match summary/count/context | Real balance/warehouseZero/binZero with correct real/null identity, no derived archived zeros, archived nonzero DATA_INTEGRITY, no page sum/mixed units/failed-query zero |
| Threshold/context | D14/D17/D30 full active product/warehouse available<=threshold before bin narrowing; incoming purchases and both transit contexts queried separately | No bin threshold, repeated expectation or transit availability; current actual empty canonical context is not a source stub, full normal positive populations later |
| Current browser/read ownership | Exact /app/inventory,/app/movements,/:movementId plus affected existing product/location consumers | Real API/query/URL/source/zero/error/recorded/current/epoch behavior and required initial browser/keyboard/NVDA/style checks, no owner stock entry/public K form added |

### 3.3 Current proof limits and receiving owner

T009 establishes actual safe operator/caller opening behavior. A lost internal caller result and isolated process restart must be labeled accurately; this sprint creates no public HTTP opening to manufacture a browser response-loss case. Unit error-label tests, benign metadata no-ops, abort-only kernel probes, model/DTO vectors and actual commit/network observations retain separate evidence labels.

Normal PO/SO/reservation/receipt/shipment/transfer/count actions, genuine zero-return/count capture/complete count history and matching committed H/R effects require their normal P05-P09 producers. Do not commit orphan balances/reservations, fake accepted public operations, fake movements/receipts/shipments/counts/transit or a temporary production source writer to pass those branches here. P04-S02 extends the same generic primitive/evidence/lookup/client mechanism before those consumers.

P04-S02 owns the full protected public operation lookup and shared minimal marker/outcome/recovery composition. Opening.post remains outside PublicAction and has no browser marker or owner form. Every first actual public K form in its normal owning sprint must qualify real source/API/accepted result/lookup/replay/storage/marker/access behavior before dispatch; no controlled component fixture is a completed business posting or permission to wait until P12.

Full public D32 data remains 34 accepted operations/30 physical movements and all normal manifest/prefix/drift/private preservation/redaction criteria in P11. Keep the separate no-opening proposal oracle PO100/receive60/reserve-pick-ship30/close40/count29, H29/R0/A29/open0 and exactly +60/-30/-1 unchanged. C32-01 legal incoming 7+2=9 correction stays in owning D23 before affected P10 report work; no sibling edit or unrelated S01 hold.


## 4. Inspected baseline and readiness

| Area inspected | Actual observed state / safe revision or reference | Consequence for this sprint |
| --- | --- | --- |
| Authoring context | 2026-12-04 Asia/Calcutta; D:/POC/ERP; master with no resolvable HEAD; root/proposal/Documents untracked | Preserve files; no invented commit/remote/integration base |
| Actual file baseline | 67 non-.git files before addition; prior requirements/contracts/template hashes unchanged, P04 phase hash verified unchanged | Only requested sprint added; final hashes verify existing files unchanged |
| P04 availability | 00_Phase_Plan.md exists; requested S01 and planned S02 absent before this addition | Actual 14 task definitions authored here only; no application execution or sibling/control association update |
| Actual application/environment | No manifests/lockfile/source/tests/runtime evidence or established DB/client/browser/AT/deployed target | All implementation/test paths/procedures planned until verified; no build/test/stock/seed/host action now |
| Producer/control records | P01/P02/P03 plans and tasks exist but unexecuted; D37/PROGRESS/HANDOFF/parent/index retain historical authoring snapshots | No readiness/completion from authored prose or stale planned/uncreated wording; actual future associations remain to be bound |
| Scope/authority | Proposal/agreed tree/master/schedule/protocol/template/P04/D17/D29-D36 and relevant adjacent contracts reviewed | No imported reference-project feature/policy, new version/provider/paid service/approval gate or extra file |

Inspect actual source, tests, constraints, scripts, targets and producer evidence. Preserve unrelated edits. A planned path, checked predecessor or another project's setup is not a verified capability.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P04-S01-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P04-S01-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P04-S01-ENTRY-003 | Actual P01/P02 same-client runner/schema/contracts/security/controls/harness/UI and P03 product/unit/location/parent public capabilities | Actual P04-ENTRY-003/004; [P04-S01-T001](#p04-s01-t001) | NONE RECORDED | NOT RUN | Inspect real source/constraints/required producer assertions; no documentation-only ready claim |
| P04-S01-ENTRY-004 | Independent owned synthetic target/app/DB/run/worker/topology/ports/constraints and action/cleanup capability | D34 section4; D35; [P04-S01-T001](#p04-s01-t001) | NONE RECORDED | NOT RUN | No private/deployed/ordinary-dev/demo fallback; no destructive or operational apply by authoring |
| P04-S01-ENTRY-005 | Exact first actual task and current consumed contract available without future-output dependency | P04-GATE-003/SG-04; task dependency register | NONE RECORDED | NOT RUN | Do not require positive opening/S02 completion to build this sprint's prerequisites |

| Dependency/action gate | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Exact required capability/contract | Actual state/evidence | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
| P04-GATE-001/002 | Entry and before exact data action | Actual P01/P02/P03+owned target -> T001 | Current scope/security/client/schema/unit/parent/runner/target proof | NOT RUN; upstream tasks unexecuted | No blanket contacts/future posting/whole unrelated prior phase requirement |
| P04-GATE-003 / SG-04 | Before first physical dispatch | T003-T007 readiness -> T008 | Complete exact safe intent/coordinator/runner/guards/effects code and actual prerequisite checks | NOT RUN | T008 earns its own first acceptance; no self-cycle or S02-title temporary writer |
| P04-GATE-004/005/007 | Before identity/new-body/commit | T002-T007 -> complete T008 transaction | Frozen input/source/key/generated IDs, actual genuine current controls, all sequential source/effect/use/lock/evidence/result and accepted insert-last | NOT RUN | No live-data reconstructed digest, stale rebase, no-op fence, nested commit or raw request/after-balances store |
| P04-GATE-006 | Before first row/intake | T006/T007 -> T008 | Exact virgin tuple/history/dependency and guarded materialization/full CAS/Long/control/freshness | NOT RUN | No broad upsert/reset/GET row, free-floating use or untracked physical fixture |
| P04-GATE-008/009 | At retry/replay/ambiguity | T004/T005 -> T008/T009 | Bounded Core commit/body classification, mandatory in-tx recheck/abort provisional fences/fresh majority reconfirm and tracked late work | NOT RUN | No absent result as no-effect or fresh body after unresolved commit; replay writes nothing |
| Earned fixture gate | Before broad opening-fixture consumption | T008 real first posting + T009 qualification -> T010-T013 | Current actual accepted/rollback/replay/race/driver uncertainty proof, independently observed | NOT RUN | Readiness tasks own bounded declared proof; T009 must not require its own future PASS as entry |
| P04-GATE-010/012 | Before current history/read acceptance | T010/T011 -> T012 | Exact own-opening history/internal evidence plus real scoped inventory/movement/group/context/zero/error API | NOT RUN | PublicAction excludes opening; no public repair/lookup proxy or error-as-zero |
| P04-GATE-011 / SG-04 | Downstream before first public K UI | S02 shared marker/lookup + normal P05+ source -> real action form | Exact real source/API/accepted public result/marker/storage/epochs before dispatch | UNBOUND actual S02/receiving task; NOT RUN | No opening form/test public action, fake accepted operation or S01 claim full public K scenario |
| S01 -> S02 | Next sprint, same code | Qualified S01 opening/read mechanism -> S02 | Actual oracle/source/limits; remaining generic kernel/public lookup/client/wider fault qualification | S02 uncreated; atomic associations UNBOUND | No duplicate engine, retroactive S01 safety fix or premature P05 hard-dependency bypass |
| P04-GATE-014..018 | Downstream and current record exits | S02/P05-P13 plus current T014 | Normal actions/full seed/report/workload/public/host/restore and exact requirement/task/evidence associations | NOT RUN; current authoring no sibling update | Keep source/global/host obligations open; actual next task within authority only |

Separate readiness from a task's earned output. Do not require a successful verification/rehearsal before permitting that same scoped procedure to begin. Use the applicable SG gates and explicit supporting work from the master/schedule.

## 5. Task index and intended execution order

The task blocks in section 6 own task definitions, state and completion checkboxes. This index is a navigation/derived summary, not a second independent checklist.

| Task ID / section | Concrete outcome | Required producer task/capability | Actual owner/state summary | Phase/sprint exit contribution |
| --- | --- | --- | --- | --- |
| [P04-S01-T001](#p04-s01-t001) | Verify actual product/location, runner and owned fixture prerequisites | Actual P01/P02/P03 consumed capability; T001 inspection | Unassigned; NOT STARTED | Current S01 contribution to P04 exits 007..017/019..021; exact local AC/VERIFY below |
| [P04-S01-T002](#p04-s01-t002) | Implement exact inventory schemas, arithmetic and persistence mappings | [P04-S01-T001](#p04-s01-t001) | Unassigned; NOT STARTED | Current S01 contribution to P04 exits 007..017/019..021; exact local AC/VERIFY below |
| [P04-S01-T003](#p04-s01-t003) | Implement strict canonical intent and frozen opening descriptors | [P04-S01-T002](#p04-s01-t002) | Unassigned; NOT STARTED | Current S01 contribution to P04 exits 007..017/019..021; exact local AC/VERIFY below |
| [P04-S01-T004](#p04-s01-t004) | Complete the bounded Core transaction runner needed before opening | [P04-S01-T001](#p04-s01-t001), [P04-S01-T002](#p04-s01-t002), [P04-S01-T003](#p04-s01-t003) | Unassigned; NOT STARTED | Current S01 contribution to P04 exits 007..017/019..021; exact local AC/VERIFY below |
| [P04-S01-T005](#p04-s01-t005) | Implement accepted evidence, replay ordering and coordinator readiness | [P04-S01-T002](#p04-s01-t002), [P04-S01-T003](#p04-s01-t003), [P04-S01-T004](#p04-s01-t004) | Unassigned; NOT STARTED | Current S01 contribution to P04 exits 007..017/019..021; exact local AC/VERIFY below |
| [P04-S01-T006](#p04-s01-t006) | Implement current opening master, unit, currency and virginity guards | [P04-S01-T002](#p04-s01-t002), [P04-S01-T003](#p04-s01-t003), [P04-S01-T004](#p04-s01-t004), [P04-S01-T005](#p04-s01-t005) | Unassigned; NOT STARTED | Current S01 contribution to P04 exits 007..017/019..021; exact local AC/VERIFY below |
| [P04-S01-T007](#p04-s01-t007) | Implement guarded first-row, positive intake and immutable opening effects | [P04-S01-T002](#p04-s01-t002), [P04-S01-T004](#p04-s01-t004), [P04-S01-T006](#p04-s01-t006) | Unassigned; NOT STARTED | Current S01 contribution to P04 exits 007..017/019..021; exact local AC/VERIFY below |
| [P04-S01-T008](#p04-s01-t008) | Post the first fully safe trusted positive opening through the shared coordinator | [P04-S01-T003](#p04-s01-t003), [P04-S01-T004](#p04-s01-t004), [P04-S01-T005](#p04-s01-t005), [P04-S01-T006](#p04-s01-t006), [P04-S01-T007](#p04-s01-t007) | Unassigned; NOT STARTED | Current S01 contribution to P04 exits 007..017/019..021; exact local AC/VERIFY below |
| [P04-S01-T009](#p04-s01-t009) | Qualify real opening rollback, replay, contention and uncertain outcomes | [P04-S01-T008](#p04-s01-t008) | Unassigned; NOT STARTED | Current S01 contribution to P04 exits 007..017/019..021; exact local AC/VERIFY below |
| [P04-S01-T010](#p04-s01-t010) | Implement safe own-opening history and independent read-only reconciliation | [P04-S01-T005](#p04-s01-t005), [P04-S01-T008](#p04-s01-t008), [P04-S01-T009](#p04-s01-t009) | Unassigned; NOT STARTED | Current S01 contribution to P04 exits 007..017/019..021; exact local AC/VERIFY below |
| [P04-S01-T011](#p04-s01-t011) | Complete real inventory and movement read contracts over auditable stock | [P04-S01-T002](#p04-s01-t002), [P04-S01-T003](#p04-s01-t003), [P04-S01-T008](#p04-s01-t008), [P04-S01-T009](#p04-s01-t009) | Unassigned; NOT STARTED | Current S01 contribution to P04 exits 007..017/019..021; exact local AC/VERIFY below |
| [P04-S01-T012](#p04-s01-t012) | Build actual inventory, movement list and movement-detail screens | [P04-S01-T010](#p04-s01-t010), [P04-S01-T011](#p04-s01-t011) | Unassigned; NOT STARTED | Current S01 contribution to P04 exits 007..017/019..021; exact local AC/VERIFY below |
| [P04-S01-T013](#p04-s01-t013) | Qualify complete current sprint contracts, APIs, UI and safe fixture evidence | [P04-S01-T001](#p04-s01-t001), [P04-S01-T002](#p04-s01-t002), [P04-S01-T003](#p04-s01-t003), [P04-S01-T004](#p04-s01-t004), [P04-S01-T005](#p04-s01-t005), [P04-S01-T006](#p04-s01-t006), [P04-S01-T007](#p04-s01-t007), [P04-S01-T008](#p04-s01-t008), [P04-S01-T009](#p04-s01-t009), [P04-S01-T010](#p04-s01-t010), [P04-S01-T011](#p04-s01-t011), [P04-S01-T012](#p04-s01-t012) | Unassigned; NOT STARTED | Current S01 contribution to P04 exits 007..017/019..021; exact local AC/VERIFY below |
| [P04-S01-T014](#p04-s01-t014) | Reconcile S01 evidence and hand the safe mechanism to S02 | [P04-S01-T001](#p04-s01-t001), [P04-S01-T002](#p04-s01-t002), [P04-S01-T003](#p04-s01-t003), [P04-S01-T004](#p04-s01-t004), [P04-S01-T005](#p04-s01-t005), [P04-S01-T006](#p04-s01-t006), [P04-S01-T007](#p04-s01-t007), [P04-S01-T008](#p04-s01-t008), [P04-S01-T009](#p04-s01-t009), [P04-S01-T010](#p04-s01-t010), [P04-S01-T011](#p04-s01-t011), [P04-S01-T012](#p04-s01-t012), [P04-S01-T013](#p04-s01-t013) | Unassigned; NOT STARTED | Current S01 contribution to P04 exits 007..017/019..021; exact local AC/VERIFY below |

Keep IDs stable and task dependencies acyclic. Follow the master's default order and actual satisfied prerequisites; a lower task number or reference FD is not proof of readiness. Keep one active task per agent.

Where a producer task is not yet authored, show its known planned sprint/capability and UNBOUND atomic association. Do not invent an external task ID or start dependent work from an unproved placeholder. Declared independent authorized work can continue under the protocol.

## 6. Atomic tasks

### P04-S01-T001

**Verify actual product/location, runner and owned fixture prerequisites**

- [ ] P04-S01-T001 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Establish the real P01/P02/product/location capabilities and independent owned test context before inventory work, without requiring this sprint's future successful opening or P04-S02 completion as entry.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Establish the real P01/P02/product/location capabilities and independent owned test context before inventory work, without requiring this sprint's future successful opening or P04-S02 completion as entry. | FR-INV-001..004; NFR-003/005/012/018; AS-018-C01/C07; SG-04 |
| Exact consumed contracts | P04 sections 3.2/4-7; master/schedule/protocol; D14/D16/D17/D29-D31/D34/D35 | D17/D29/D30/D31 retain authority |
| Remaining boundary | T002-T007 establish safe code/readiness before T008 first opening; no application task is started by this plan. | P04 sections 3.2/6/12; central schedule |
| Current authoring | Definition only; no application/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-001..004; NFR-003/005/012/018; AS-018-C01/C07; SG-04 | P04 sections 3.2/4-7; master/schedule/protocol; D14/D16/D17/D29-D31/D34/D35 | Independent scoped assertions below | P04-S01-T001-AC-001, P04-S01-T001-AC-002, P04-S01-T001-AC-003, P04-S01-T001-AC-004 | T002-T007 establish safe code/readiness before T008 first opening; no application task is started by this plan. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/check/context/result/limits and synchronized records | Applicable local AC/VERIFY rows | Only during authorized implementation, no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual P01/P02/P03 product/location tasks and required public interfaces | Entry before consumed action | Current authority, strict contracts/schema, same-client runner, real harness and product/unit/parent guards | Planned/unexecuted source producers; NOT RUN | Inspect actual code/installed constraints/producer assertions | Start this readiness inspection, not its own future successful opening |
| T008 first complete opening and T009 real qualification | Downstream earned integration, not this task's entry | This task's declared readiness/contract code integrated into the first complete safe accepted path | NOT RUN; positive acceptance owned by T008/T009 | No requirement for future opening/S02 PASS before building its own prerequisites | Pass this task's actual scoped checks; T010 onward consumes opening fixture only after T009 |
| S02 and normal P05-P13 consumers | Downstream, not a current positive-fixture shortcut | Same code extended for generic kernels/public lookup/markers and actual normal source/full sample/host assertions | Actual atomic receiving association UNBOUND | Keep exact remaining branch owned/open; no duplicate engine or global AS/V PASS | Follow actual central dependencies before first public K dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual P01/P02/P03 source/contracts/schema/runner/harness/public interfaces and producer evidence | Inspect actual equivalents | Current authority/session/CSRF/business client and product/unit/parent/control/read capability | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| This task and existing phase/control/traceability context | Existing docs, no runtime evidence | Execution readiness only; no sibling change by authoring | Canonical owner; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect current instructions/Git/worktree/status, exact owning contracts and relevant producer tasks/source/tests; preserve unrelated edits and one-active-task ownership.
2. Verify real strict compiled contracts, installed validators/indexes, actual business-client session ownership, bounded runner and isolated replica harness from P01/P02.
3. Verify actual P03-S01 product selection/unit-use and P03-S03 warehouse/bin parent/eligibility/read interfaces; read current owner/workspace/currency/security context, not client claims.
4. Establish independent owned run/app/worker/database/topology/ports/bindings/target/constraint/cleanup capability before writes. No private/deployed/ordinary-dev/demo fallback.
5. Verify actual P02 guarded plan service for any Pro fixture and actual canonical source read ports; no raw plan/master/use/stock patch.
6. Classify safe supporting accepted-core construction before first opening inside S01. Successful opening is earned output; S02 extends same implementation and is not a reversed entry prerequisite.
7. Record exact actual missing capability/owner/context and next ready step; authoring this file performs no implementation or fixture action.
8. Run the independent checks below at their stated actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S01-T001-AC-001 | Consumed capability inspected | Actual security/client/schema/runner/product/unit/location/control interfaces usable or exact missing producer open | P04-ENTRY-003/004; AS-018-C01 | P04-S01-T001-VERIFY-001 |
| P04-S01-T001-AC-002 | Safe context established | Independent actual owned resource/binding/constraint capability before action or cleanup | P04-ENTRY-005; D34 section 4; D35 | P04-S01-T001-VERIFY-002 |
| P04-S01-T001-AC-003 | First-action dependency staged | No future-opening or S02-success gate to building its prerequisite; no temporary stock writer | SG-04; P04-GATE-003 | P04-S01-T001-VERIFY-003 |
| P04-S01-T001-AC-004 | Readiness recorded | Actual task/context/missing input and concrete next authorized action without fabricated run/evidence | AS-018-C07 | P04-S01-T001-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S01-T001-VERIFY-001 - Consumed capability inspected | P04-S01-T001-AC-001; P04-ENTRY-003/004; AS-018-C01 | Inspect real source/installed metadata/producer assertions, not authored files or checkbox. Inspect actual scripts/paths first and use D34 independent owned context. | Actual security/client/schema/runner/product/unit/location/control interfaces usable or exact missing producer open | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T001-VERIFY-002 - Safe context established | P04-S01-T001-AC-002; P04-ENTRY-005; D34 section 4; D35 | Compare expected descriptor and real app/DB/topology/run ownership. Inspect actual scripts/paths first and use D34 independent owned context. | Independent actual owned resource/binding/constraint capability before action or cleanup | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T001-VERIFY-003 - First-action dependency staged | P04-S01-T001-AC-003; SG-04; P04-GATE-003 | Review action readiness versus earned output and exact shared owner. Inspect actual scripts/paths first and use D34 independent owned context. | No future-opening or S02-success gate to building its prerequisite; no temporary stock writer | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T001-VERIFY-004 - Readiness recorded | P04-S01-T001-AC-004; AS-018-C07 | Actual record/source/dependency comparison. Inspect actual scripts/paths first and use D34 independent owned context. | Actual task/context/missing input and concrete next authorized action without fabricated run/evidence | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | Actual owner/state/context/local AC/procedure/evidence/limits | P04-S01-T001; P04-S01-T001-AC-001, P04-S01-T001-AC-002, P04-S01-T001-AC-003, P04-S01-T001-AC-004 | NOT STARTED; all required checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual S01 contribution/exit/state, retaining S02 and global limits | P04 current source/effect/read/safety gates as applicable | Future implementation only; no sibling update now |
| D37, owning specs, existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/VERIFY/V/evidence and exact discrepancy/blocker | References above; D37 section 14 | No invented task binding, waiver or duplicate tracker |
| Existing Evidence/HANDOFF | Safe source/target/context/procedure/expected/actual/limits and next action | T002-T007 establish safe code/readiness before T008 first opening; no application task is started by this plan. | Actual execution artifacts only; no placeholder evidence/control file by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P04-S01-T001-AC-001, P04-S01-T001-AC-002, P04-S01-T001-AC-003, P04-S01-T001-AC-004 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P04-S01-T001 and dependencies | All required current checks unrun | Inspect actual consumed prerequisites, claim one authorized task and record context |
| Receiving owner | T002-T007 establish safe code/readiness before T008 first opening; no application task is started by this plan. | Actual evidence absent; downstream atomic association UNBOUND | Normal source/public/full sample/host branches remain separately open | Hand exact interface/result/limits and concrete next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P04-S01-T002

**Implement exact inventory schemas, arithmetic and persistence mappings**

- [ ] P04-S01-T002 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Provide exact canonical inventory/operation models, browser-safe DTOs and checked Long/bigint boundaries without a second balance, movement or accepted-evidence store.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Provide exact canonical inventory/operation models, browser-safe DTOs and checked Long/bigint boundaries without a second balance, movement or accepted-evidence store. | FR-INV-001/003/004; BR-001/003/004/018/019/025; AS-015-C04 supporting; V31-15/V34-02 |
| Exact consumed contracts | D17 sections 3/5-6; D29 sections 2-4/7/12-13/15-17; D30 sections 2/4-6/12-13; D04 | D17/D29/D30/D31 retain authority |
| Remaining boundary | T003-T012 consume these exact models and schemas; source workflows and full money/count histories remain normal later consumers. | P04 sections 3.2/6/12; central schedule |
| Current authoring | Definition only; no application/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-001/003/004; BR-001/003/004/018/019/025; AS-015-C04 supporting; V31-15/V34-02 | D17 sections 3/5-6; D29 sections 2-4/7/12-13/15-17; D30 sections 2/4-6/12-13; D04 | Independent scoped assertions below | P04-S01-T002-AC-001, P04-S01-T002-AC-002, P04-S01-T002-AC-003, P04-S01-T002-AC-004 | T003-T012 consume these exact models and schemas; source workflows and full money/count histories remain normal later consumers. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/check/context/result/limits and synchronized records | Applicable local AC/VERIFY rows | Only during authorized implementation, no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S01-T001](#p04-s01-t001) | Before consuming the declared earned output | Verify actual product/location, runner and owned fixture prerequisites | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| T008 first complete opening and T009 real qualification | Downstream earned integration, not this task's entry | This task's declared readiness/contract code integrated into the first complete safe accepted path | NOT RUN; positive acceptance owned by T008/T009 | No requirement for future opening/S02 PASS before building its own prerequisites | Pass this task's actual scoped checks; T010 onward consumes opening fixture only after T009 |
| S02 and normal P05-P13 consumers | Downstream, not a current positive-fixture shortcut | Same code extended for generic kernels/public lookup/markers and actual normal source/full sample/host assertions | Actual atomic receiving association UNBOUND | Keep exact remaining branch owned/open; no duplicate engine or global AS/V PASS | Follow actual central dependencies before first public K dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/inventory/index.ts and owned exact query/DTO/result/problem types; existing accepted-operation public export owner | PLANNED/reuse actual P01/P03 contracts | Finite Inventory/Movement/OperationHistory shapes, Action/PublicAction classification and numeric mapping | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| backend/src/modules/inventory/models/stockBalance.model.ts, reservation.model.ts, stockMovement.model.ts, postingOperation.model.ts; owned repositories/mappers/public entry | PLANNED canonical owners | Exact schema/index/null/revision/control/source/effect/result mapping | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| backend/src/domain/quantity.ts, money.ts and actual unit/constraint/BSON/serializer tests | PLANNED/reuse P01 helpers | Independent supported-range/overflow/type/immutable-history assertions | Canonical owner; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect/reuse actual P01 models, installed indexes/validators and numeric helpers. Correct owning gaps; no request-time syncIndexes or parallel model.
2. Implement exact Qty/Minor/Delta/Rev/control/aggregate bounds and safe canonical input-string/output-number mapping with BSON Long/bigint arithmetic, no unsafe Number cast/rounding/clamp.
3. Enforce unique balance workspace/product/bin and validated warehouse, H>=0 and 0<=R<=H, durable public freshness/control/firstUse distinctions and no stored available.
4. Map immutable nonzero physical movement type/leg/source/line/contribution/snapshots/reason/actor/time; no physical reserve/pick/close/zero-count event.
5. Map accepted-only posting operation/version/digest/typed OpeningSource/bounded result, no raw input/pending claim/after-balances/business TTL/new audit collection.
6. Inspect exact uq_balances_tuple, uq_operations_action_key, uq_operations_single_source_action partial filter, uq_movements_source_effect and reservation/source constraints; receipt multiplicity is not PO uniqueness.
7. Provide safe explicit DTOs and browser exports, preserving recorded versus current fields; PublicAction excludes opening.post while own OperationHistory may contain opening.
8. Run independent literals/min-max-adjacent/null/Unicode/blank versus explicit zero/Long/BigInt/index/serializer/import/type tests and negative constraint writes on owned target; full real opening proof remains T008-T009.
9. Run the independent checks below at their stated actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S01-T002-AC-001 | Numeric/scalar representation parsed | Exact input/output/BSON and checked H/R/Delta/quantity/money/revision/control bounds, no unsafe conversion | AS-015-C04 supporting; V31-15 | P04-S01-T002-VERIFY-001 |
| P04-S01-T002-AC-002 | Canonical metadata inspected | Exact installed tuple/action-key/source-effect/partial-source constraints and accepted-only schemas, no extra state store | BR-025; D29 section 15; V34-02 | P04-S01-T002-VERIFY-002 |
| P04-S01-T002-AC-003 | History/result shape mapped | Finite recorded immutable source/movement/opening/result and safe public projection without raw controls/input/key/digest | BR-018/019; D29/D30 | P04-S01-T002-VERIFY-003 |
| P04-S01-T002-AC-004 | Runtime package boundary consumed | Compiled browser-safe contracts resolve in web/API and reuse canonical helpers/models | D04; AS-018-C01 | P04-S01-T002-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S01-T002-VERIFY-001 - Numeric/scalar representation parsed | P04-S01-T002-AC-001; AS-015-C04 supporting; V31-15 | Independent literal boundaries/overflow/blank-vs-zero/raw BSON/serializer vectors. Inspect actual scripts/paths first and use D34 independent owned context. | Exact input/output/BSON and checked H/R/Delta/quantity/money/revision/control bounds, no unsafe conversion | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T002-VERIFY-002 - Canonical metadata inspected | P04-S01-T002-AC-002; BR-025; D29 section 15; V34-02 | Actual owned metadata/type/negative constraint checks, not declaration alone. Inspect actual scripts/paths first and use D34 independent owned context. | Exact installed tuple/action-key/source-effect/partial-source constraints and accepted-only schemas, no extra state store | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T002-VERIFY-003 - History/result shape mapped | P04-S01-T002-AC-003; BR-018/019; D29/D30 | Independent mapper/invalid-type/array-bound/provenance/privacy assertions. Inspect actual scripts/paths first and use D34 independent owned context. | Finite recorded immutable source/movement/opening/result and safe public projection without raw controls/input/key/digest | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T002-VERIFY-004 - Runtime package boundary consumed | P04-S01-T002-AC-004; D04; AS-018-C01 | Actual graph/type/build/import review; no application source exists at authoring. Inspect actual scripts/paths first and use D34 independent owned context. | Compiled browser-safe contracts resolve in web/API and reuse canonical helpers/models | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | Actual owner/state/context/local AC/procedure/evidence/limits | P04-S01-T002; P04-S01-T002-AC-001, P04-S01-T002-AC-002, P04-S01-T002-AC-003, P04-S01-T002-AC-004 | NOT STARTED; all required checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual S01 contribution/exit/state, retaining S02 and global limits | P04 current source/effect/read/safety gates as applicable | Future implementation only; no sibling update now |
| D37, owning specs, existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/VERIFY/V/evidence and exact discrepancy/blocker | References above; D37 section 14 | No invented task binding, waiver or duplicate tracker |
| Existing Evidence/HANDOFF | Safe source/target/context/procedure/expected/actual/limits and next action | T003-T012 consume these exact models and schemas; source workflows and full money/count histories remain normal later consumers. | Actual execution artifacts only; no placeholder evidence/control file by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P04-S01-T002-AC-001, P04-S01-T002-AC-002, P04-S01-T002-AC-003, P04-S01-T002-AC-004 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P04-S01-T002 and dependencies | All required current checks unrun | Inspect actual consumed prerequisites, claim one authorized task and record context |
| Receiving owner | T003-T012 consume these exact models and schemas; source workflows and full money/count histories remain normal later consumers. | Actual evidence absent; downstream atomic association UNBOUND | Normal source/public/full sample/host branches remain separately open | Hand exact interface/result/limits and concrete next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P04-S01-T003

**Implement strict canonical intent and frozen opening descriptors**

- [ ] P04-S01-T003 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Freeze exact normalized opening workspace/action/key/source/input and attempt-stable identities, with independent V1 canonical bytes/digest and strict ingress equality.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Freeze exact normalized opening workspace/action/key/source/input and attempt-stable identities, with independent V1 canonical bytes/digest and strict ingress equality. | BR-023/025; NFR-004/014; AS-005-C03 supporting; V31-15; SG-04 |
| Exact consumed contracts | D29 section 13; D30 sections 2-3/6/13; D31 section 5; D32 sections 3-4/6/12/14; D35 section 10 | D17/D29/D30/D31 retain authority |
| Remaining boundary | T005/T008 use the same frozen original input; existing seedDemo interface/full dataset and any normal public input consumer remain their owning later scope. | P04 sections 3.2/6/12; central schedule |
| Current authoring | Definition only; no application/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-023/025; NFR-004/014; AS-005-C03 supporting; V31-15; SG-04 | D29 section 13; D30 sections 2-3/6/13; D31 section 5; D32 sections 3-4/6/12/14; D35 section 10 | Independent scoped assertions below | P04-S01-T003-AC-001, P04-S01-T003-AC-002, P04-S01-T003-AC-003, P04-S01-T003-AC-004 | T005/T008 use the same frozen original input; existing seedDemo interface/full dataset and any normal public input consumer remain their owning later scope. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/check/context/result/limits and synchronized records | Applicable local AC/VERIFY rows | Only during authorized implementation, no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S01-T002](#p04-s01-t002) | Before consuming the declared earned output | Implement exact inventory schemas, arithmetic and persistence mappings | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| T008 first complete opening and T009 real qualification | Downstream earned integration, not this task's entry | This task's declared readiness/contract code integrated into the first complete safe accepted path | NOT RUN; positive acceptance owned by T008/T009 | No requirement for future opening/S02 PASS before building its own prerequisites | Pass this task's actual scoped checks; T010 onward consumes opening fixture only after T009 |
| S02 and normal P05-P13 consumers | Downstream, not a current positive-fixture shortcut | Same code extended for generic kernels/public lookup/markers and actual normal source/full sample/host assertions | Actual atomic receiving association UNBOUND | Keep exact remaining branch owned/open; no duplicate engine or global AS/V PASS | Follow actual central dependencies before first public K dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/inventory/ accepted-intent/canonicalization and frozen opening descriptor helpers | PLANNED inventory owner | Exact D31 V1 bytes/digest, key domains and source/input identities | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| Existing strict HTTP JSON parser and internal opening input schema; server-only tests/fixtures descriptor builder | PLANNED/reuse actual P01/P03 ingress | Duplicate escaped-member detection and closed internal positive manifest; no public opening route | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| backend/tests/unit/canonicalIntent.test.ts, openingManifest.test.ts; actual strict parser integration checks | PLANNED | Independent literal golden bytes/digest/ordered-field/revision/input shape oracle | Canonical owner; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement workspace/action/key identity exactly; source belongs in semantic intent, not uniqueness partition. Keys are canonical lowercase UUIDv4 and never authority/URLs/log fields.
2. Strictly validate frozen closed internal opening reason/1..100 lines with unique stable line IDs/distinct product-bin tuples, canonical reviewed product/warehouse/bin IDs/revisions and positive quantity strings.
3. Allocate prospective self operation/source and generated effect IDs before first body attempt; keep exact input/key/source/IDs stable across definite abort/retry.
4. Canonicalize normalized complete V1 object using D31 Unicode code-point object-key ordering, ECMAScript string escaping, UTF-8 without BOM/newline and preserved array order/null/quantity strings.
5. Exclude operation key/transport/session/CSRF/requestId/actor/acceptance time/generated IDs/current plan/live master joins from digest; include every meaningful reviewed input.
6. Detect duplicate JSON member names after escape decoding at existing ingress: malformed syntax 400 versus duplicate/closed-shape 422 with safe context; test through current actual routes, not a new test/opening endpoint.
7. Manifest-level zero setup omits contributions and makes no opening call; explicit zero/empty internal opening input rejects. Frozen rerun cannot rebuild old values from current revisions or choose a replacement key.
8. Run independent D31 literal 157-byte purchase.issue golden vector plus Unicode/null/escape/object-order/line-order/changed source/revision/reason and malicious input cases; static purchase vector is not purchase implementation.
9. Run the independent checks below at their stated actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S01-T003-AC-001 | Canonical literal normalized | Independent exact bytes/digest and legal object-order equivalence; meaningful array/source/revision/input change differs | V31-15; D31 section 5.2 | P04-S01-T003-VERIFY-001 |
| P04-S01-T003-AC-002 | Opening descriptor frozen | Exact bounded positive closed input and attempt-stable key/self-source/line/effect IDs; no live-data reconstruction | D31 sections 5/13; D32 section 4 | P04-S01-T003-VERIFY-002 |
| P04-S01-T003-AC-003 | Strict raw ingress fails safely | Decoded duplicate members/invalid Unicode/unknown values rejected whole without payload echo or accidental command | NFR-004/014; D30/D31 | P04-S01-T003-VERIFY-003 |
| P04-S01-T003-AC-004 | Scope and persistence classified | Source/action/key domains distinct; no raw payload/digest/key in normal result/log or extra seed schema | BR-023; D29/D30 | P04-S01-T003-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S01-T003-VERIFY-001 - Canonical literal normalized | P04-S01-T003-AC-001; V31-15; D31 section 5.2 | Hard-coded reviewed literal vectors, not production serializer as expected oracle. Inspect actual scripts/paths first and use D34 independent owned context. | Independent exact bytes/digest and legal object-order equivalence; meaningful array/source/revision/input change differs | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T003-VERIFY-002 - Opening descriptor frozen | P04-S01-T003-AC-002; D31 sections 5/13; D32 section 4 | Independent complete descriptor/zero/empty/duplicate/foreign/unknown and retry-copy cases. Inspect actual scripts/paths first and use D34 independent owned context. | Exact bounded positive closed input and attempt-stable key/self-source/line/effect IDs; no live-data reconstruction | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T003-VERIFY-003 - Strict raw ingress fails safely | P04-S01-T003-AC-003; NFR-004/014; D30/D31 | Actual existing Express route parser cases plus internal schema vectors; no opening HTTP mutation. Inspect actual scripts/paths first and use D34 independent owned context. | Decoded duplicate members/invalid Unicode/unknown values rejected whole without payload echo or accidental command | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T003-VERIFY-004 - Scope and persistence classified | P04-S01-T003-AC-004; BR-023; D29/D30 | Actual code/graph/log/DTO review and exact preserved-descriptor tests. Inspect actual scripts/paths first and use D34 independent owned context. | Source/action/key domains distinct; no raw payload/digest/key in normal result/log or extra seed schema | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | Actual owner/state/context/local AC/procedure/evidence/limits | P04-S01-T003; P04-S01-T003-AC-001, P04-S01-T003-AC-002, P04-S01-T003-AC-003, P04-S01-T003-AC-004 | NOT STARTED; all required checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual S01 contribution/exit/state, retaining S02 and global limits | P04 current source/effect/read/safety gates as applicable | Future implementation only; no sibling update now |
| D37, owning specs, existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/VERIFY/V/evidence and exact discrepancy/blocker | References above; D37 section 14 | No invented task binding, waiver or duplicate tracker |
| Existing Evidence/HANDOFF | Safe source/target/context/procedure/expected/actual/limits and next action | T005/T008 use the same frozen original input; existing seedDemo interface/full dataset and any normal public input consumer remain their owning later scope. | Actual execution artifacts only; no placeholder evidence/control file by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P04-S01-T003-AC-001, P04-S01-T003-AC-002, P04-S01-T003-AC-003, P04-S01-T003-AC-004 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P04-S01-T003 and dependencies | All required current checks unrun | Inspect actual consumed prerequisites, claim one authorized task and record context |
| Receiving owner | T005/T008 use the same frozen original input; existing seedDemo interface/full dataset and any normal public input consumer remain their owning later scope. | Actual evidence absent; downstream atomic association UNBOUND | Normal source/public/full sample/host branches remain separately open | Hand exact interface/result/limits and concrete next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P04-S01-T004

**Complete the bounded Core transaction runner needed before opening**

- [ ] P04-S01-T004 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Reuse and complete one explicit same-business-client Core runner with exact retry/deadline/commit-state and late cleanup rules before any physical fixture is dispatched.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Reuse and complete one explicit same-business-client Core runner with exact retry/deadline/commit-state and late cleanup rules before any physical fixture is dispatched. | BR-021/022/023; NFR-005/008; V31-01/V31-06/V31-17; P04-EXIT-009/016 |
| Exact consumed contracts | D31 sections 4/6/15; D35 sections 6-9/11; D34 sections 4/9; actual P01/P03 runner | D17/D29/D30/D31 retain authority |
| Remaining boundary | T005-T009 consume this same exact runner; S02 later broadens qualification/instrumentation and generic action recovery, never retrofits an unsafe opening. | P04 sections 3.2/6/12; central schedule |
| Current authoring | Definition only; no application/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-021/022/023; NFR-005/008; V31-01/V31-06/V31-17; P04-EXIT-009/016 | D31 sections 4/6/15; D35 sections 6-9/11; D34 sections 4/9; actual P01/P03 runner | Independent scoped assertions below | P04-S01-T004-AC-001, P04-S01-T004-AC-002, P04-S01-T004-AC-003, P04-S01-T004-AC-004 | T005-T009 consume this same exact runner; S02 later broadens qualification/instrumentation and generic action recovery, never retrofits an unsafe opening. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/check/context/result/limits and synchronized records | Applicable local AC/VERIFY rows | Only during authorized implementation, no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S01-T001](#p04-s01-t001) | Before consuming the declared earned output | Verify actual product/location, runner and owned fixture prerequisites | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T002](#p04-s01-t002) | Before consuming the declared earned output | Implement exact inventory schemas, arithmetic and persistence mappings | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T003](#p04-s01-t003) | Before consuming the declared earned output | Implement strict canonical intent and frozen opening descriptors | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| T008 first complete opening and T009 real qualification | Downstream earned integration, not this task's entry | This task's declared readiness/contract code integrated into the first complete safe accepted path | NOT RUN; positive acceptance owned by T008/T009 | No requirement for future opening/S02 PASS before building its own prerequisites | Pass this task's actual scoped checks; T010 onward consumes opening fixture only after T009 |
| S02 and normal P05-P13 consumers | Downstream, not a current positive-fixture shortcut | Same code extended for generic kernels/public lookup/markers and actual normal source/full sample/host assertions | Actual atomic receiving association UNBOUND | Keep exact remaining branch owned/open; no duplicate engine or global AS/V PASS | Follow actual central dependencies before first public K dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual backend/src/infrastructure/database/ runner/session/deadline/cleanup owner and repositories' transaction context | PLANNED/reuse real P01 runner | Core API/options, bounded body versus commit-only loops and tracked command lifecycle | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| Existing error classification/redacted diagnostic and injected test clock/fault support | PLANNED | Typed definite-current-attempt versus unknown, no unsafe nested retry/test production capability | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| backend/tests/unit/transactionRunner.test.ts; backend/tests/integration/transactionRunner.test.ts | PLANNED | Independent scheduler/state/order and real benign no-op/abort/commit/client-resource proof | Canonical owner; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect real driver/session/business connection and actual P01/P03 runner; complete exact D31 gaps there rather than create second opening runner.
2. Use explicit Core start/commit/abort/endSession with primary/snapshot/majority+journal/maxCommitTimeMS2000; no withTransaction wrapper, foreign connect-mongo session or parallel operations in a transaction.
3. Enforce one monotonic admission budget: at most 3 bodies/shared 8s; at most 3 commit calls/transaction, each scheduled only with>=2.5s left in 15s response budget and max 2s commit execution; exact D31 delays/jitter consume same budget.
4. Preserve original input/IDs/review across definite-body retries, reacquire fresh snapshot/controls; domain/validation/stale or permanent failures do not automatically change owner decision.
5. Track commit-not-sent/may-be-sent/acknowledged state. After ambiguous dispatch, same-session commit-only retry/evidence or unknown; no new body on absent evidence/generic NoSuchTransaction/timeout.
6. Stop application scheduling at deadline but retain ownership of existing command/session/cursor until measured settlement; Promise.race/endSession/abort/process death cannot prove rollback. No detached new posting queue.
7. Qualify structural/clock/error-label state branches and actual benign existing P03 metadata no-op/aborted transactions on real replica before first opening, with explicit actual-layer limits.
8. T008/T009 provide first real opening/accepted-record commit/ambiguity integration on this runner; do not require that future positive opening to start or finish the preceding declared readiness work.
9. Inspect actual transport/pool/selection limits and unsupported timeoutMS handling under selected D35; failure to meet required current bounds remains open before claiming safe fixture handoff.
10. Run the independent checks below at their stated actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S01-T004-AC-001 | Runner/context configured | Actual same-client session/options/sequential ownership and no hidden wrapper/nested commit verified | D31 section 4; V31-01 | P04-S01-T004-VERIFY-001 |
| P04-S01-T004-AC-002 | Budget/state decision exercised | Exact shared attempts/deadlines/delays/commit-only precedence and original intent preserved | V31-06/17; D31 section 15 | P04-S01-T004-VERIFY-002 |
| P04-S01-T004-AC-003 | Late work observed | No new application scheduling after deadline, existing command tracked until bounded cleanup/settlement | D31 section 4.2; D35 | P04-S01-T004-VERIFY-003 |
| P04-S01-T004-AC-004 | First-opening readiness bounded | Safe code/current prerequisite checks complete; actual accepted opening commit/evidence proof explicitly T008/T009 | SG-04; P04-GATE-003 | P04-S01-T004-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S01-T004-VERIFY-001 - Runner/context configured | P04-S01-T004-AC-001; D31 section 4; V31-01 | Actual client/graph/options inspection plus real existing normal metadata no-op/abort transactions. Inspect actual scripts/paths first and use D34 independent owned context. | Actual same-client session/options/sequential ownership and no hidden wrapper/nested commit verified | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T004-VERIFY-002 - Budget/state decision exercised | P04-S01-T004-AC-002; V31-06/17; D31 section 15 | Independent clock/error/label state corpus and actual available driver observations; no fabricated accepted stock. Inspect actual scripts/paths first and use D34 independent owned context. | Exact shared attempts/deadlines/delays/commit-only precedence and original intent preserved | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T004-VERIFY-003 - Late work observed | P04-S01-T004-AC-003; D31 section 4.2; D35 | Real isolated benign transaction/fault/resource observation and source instrumentation, not timer-only claim. Inspect actual scripts/paths first and use D34 independent owned context. | No new application scheduling after deadline, existing command tracked until bounded cleanup/settlement | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T004-VERIFY-004 - First-opening readiness bounded | P04-S01-T004-AC-004; SG-04; P04-GATE-003 | Code/procedure/readiness review with no self-dependency or temporary unsafe runner. Inspect actual scripts/paths first and use D34 independent owned context. | Safe code/current prerequisite checks complete; actual accepted opening commit/evidence proof explicitly T008/T009 | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | Actual owner/state/context/local AC/procedure/evidence/limits | P04-S01-T004; P04-S01-T004-AC-001, P04-S01-T004-AC-002, P04-S01-T004-AC-003, P04-S01-T004-AC-004 | NOT STARTED; all required checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual S01 contribution/exit/state, retaining S02 and global limits | P04 current source/effect/read/safety gates as applicable | Future implementation only; no sibling update now |
| D37, owning specs, existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/VERIFY/V/evidence and exact discrepancy/blocker | References above; D37 section 14 | No invented task binding, waiver or duplicate tracker |
| Existing Evidence/HANDOFF | Safe source/target/context/procedure/expected/actual/limits and next action | T005-T009 consume this same exact runner; S02 later broadens qualification/instrumentation and generic action recovery, never retrofits an unsafe opening. | Actual execution artifacts only; no placeholder evidence/control file by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P04-S01-T004-AC-001, P04-S01-T004-AC-002, P04-S01-T004-AC-003, P04-S01-T004-AC-004 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P04-S01-T004 and dependencies | All required current checks unrun | Inspect actual consumed prerequisites, claim one authorized task and record context |
| Receiving owner | T005-T009 consume this same exact runner; S02 later broadens qualification/instrumentation and generic action recovery, never retrofits an unsafe opening. | Actual evidence absent; downstream atomic association UNBOUND | Normal source/public/full sample/host branches remain separately open | Hand exact interface/result/limits and concrete next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P04-S01-T005

**Implement accepted evidence, replay ordering and coordinator readiness**

- [ ] P04-S01-T005 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Implement one accepted-only coordinator/evidence surface with frozen identity, preflight and mandatory gated recheck/fresh-majority replay reconfirmation before typed opening uses it.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Implement one accepted-only coordinator/evidence surface with frozen identity, preflight and mandatory gated recheck/fresh-majority replay reconfirmation before typed opening uses it. | BR-021/023/025; AS-005 mechanism support; V31-01/V31-05/V31-06; SG-04 |
| Exact consumed contracts | D29 section 13/15; D30 section 13; D31 sections 5-7/15-16 | D17/D29/D30/D31 retain authority |
| Remaining boundary | T008 is the first legitimate positive opening consumer; T009 closes its real accepted/replay/ambiguity assertions. S02 extends the same coordinator for remaining generic/public mechanism scope. | P04 sections 3.2/6/12; central schedule |
| Current authoring | Definition only; no application/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-021/023/025; AS-005 mechanism support; V31-01/V31-05/V31-06; SG-04 | D29 section 13/15; D30 section 13; D31 sections 5-7/15-16 | Independent scoped assertions below | P04-S01-T005-AC-001, P04-S01-T005-AC-002, P04-S01-T005-AC-003, P04-S01-T005-AC-004 | T008 is the first legitimate positive opening consumer; T009 closes its real accepted/replay/ambiguity assertions. S02 extends the same coordinator for remaining generic/public mechanism scope. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/check/context/result/limits and synchronized records | Applicable local AC/VERIFY rows | Only during authorized implementation, no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S01-T002](#p04-s01-t002) | Before consuming the declared earned output | Implement exact inventory schemas, arithmetic and persistence mappings | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T003](#p04-s01-t003) | Before consuming the declared earned output | Implement strict canonical intent and frozen opening descriptors | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T004](#p04-s01-t004) | Before consuming the declared earned output | Complete the bounded Core transaction runner needed before opening | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| T008 first complete opening and T009 real qualification | Downstream earned integration, not this task's entry | This task's declared readiness/contract code integrated into the first complete safe accepted path | NOT RUN; positive acceptance owned by T008/T009 | No requirement for future opening/S02 PASS before building its own prerequisites | Pass this task's actual scoped checks; T010 onward consumes opening fixture only after T009 |
| S02 and normal P05-P13 consumers | Downstream, not a current positive-fixture shortcut | Same code extended for generic kernels/public lookup/markers and actual normal source/full sample/host assertions | Actual atomic receiving association UNBOUND | Keep exact remaining branch owned/open; no duplicate engine or global AS/V PASS | Follow actual central dependencies before first public K dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/inventory/ accepted coordinator and postingOperation repository/public evidence helpers | PLANNED inventory owner | Exact action/key/source/version/digest and atomic accepted result pipeline | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| backend/tests/unit/acceptedCoordinator.test.ts; backend/tests/integration/acceptedEvidenceReadiness.test.ts | PLANNED | Independent query/ordering/abort-only/typed DTO and readiness proof, no persisted fake accepted public operation | Canonical owner; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement current-authorized primary-majority evidence preflight by exact workspace/action/key, checking source/version/digest before any accepted result disclosure.
2. Within each fresh body acquire genuine current context/workspace boundary then mandatory same-session accepted recheck before new-admission gates.
3. If found, abort provisional control writes, then fresh current-authorized primary-majority reconfirm before returning replay; missing/unavailable evidence remains unresolved, no replay control commit.
4. Provide closed action-specific coordinator adapter for trusted opening prospective self-source and typed result; do not require not-yet-created opening source record to exist.
5. Keep required source/effect/use/lock/audit/result and accepted-only insert in one transaction, accepted record last; prevalidate all BSON/result/response bounds before commit.
6. Map named uniqueness/zero-match failures only after whole abort/fresh authorized reconciliation; no catch-duplicate-and-continue, pending claim, current revision rebase or raw request store.
7. Known majority commit returns recorded historical accepted data; encoding/delivery/optional diagnostic or refresh failure cannot turn it into rollback/new posting.
8. Before first opening, verify exact typed branch/query/control ordering with independent pure fixtures and aborted real transactions; T008/T009 supply legitimate positive opening/replay/fault data.
9. Do not insert fake accepted purchase/count/ship records or require T008's future positive result as an entry to this readiness task; public K source adapters and full normal effects remain later.
10. Run the independent checks below at their stated actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S01-T005-AC-001 | Evidence/identity query built | Exact trusted source/version/digest/key scope and bounded safe accepted result; no stored raw payload/pending/TTL | D29/D31 sections 5/7 | P04-S01-T005-VERIFY-001 |
| P04-S01-T005-AC-002 | Replay recheck pipeline ordered | Mandatory in-transaction recheck then abort provisional fences/fresh majority reconfirm; no snapshot-only replay | V31-05/06; D31 section 7 | P04-S01-T005-VERIFY-002 |
| P04-S01-T005-AC-003 | Atomic adapter ready | Opening prospective source/type/effect/result/accepted insertion shares caller runner/session; no independent commit | BR-021; SG-04 | P04-S01-T005-VERIFY-003 |
| P04-S01-T005-AC-004 | Outcome/readiness scope honest | Original intent preserved and accepted/definite/unknown separated; no fake accepted fixture or first-opening self-cycle | AS-005 supporting; P04 section 3.2 | P04-S01-T005-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S01-T005-VERIFY-001 - Evidence/identity query built | P04-S01-T005-AC-001; D29/D31 sections 5/7 | Independent query/DTO/privacy vectors and actual installed index/read context. Inspect actual scripts/paths first and use D34 independent owned context. | Exact trusted source/version/digest/key scope and bounded safe accepted result; no stored raw payload/pending/TTL | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T005-VERIFY-002 - Replay recheck pipeline ordered | P04-S01-T005-AC-002; V31-05/06; D31 section 7 | Independent branch trace and real aborted-control observation; legitimate accepted branch later T009. Inspect actual scripts/paths first and use D34 independent owned context. | Mandatory in-transaction recheck then abort provisional fences/fresh majority reconfirm; no snapshot-only replay | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T005-VERIFY-003 - Atomic adapter ready | P04-S01-T005-AC-003; BR-021; SG-04 | Actual type/import/session/order plus injected fail-before-commit contract checks. Inspect actual scripts/paths first and use D34 independent owned context. | Opening prospective source/type/effect/result/accepted insertion shares caller runner/session; no independent commit | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T005-VERIFY-004 - Outcome/readiness scope honest | P04-S01-T005-AC-004; AS-005 supporting; P04 section 3.2 | Source/branch/oracle review; actual positive acceptance and concurrent evidence proof assigned T008/T009. Inspect actual scripts/paths first and use D34 independent owned context. | Original intent preserved and accepted/definite/unknown separated; no fake accepted fixture or first-opening self-cycle | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | Actual owner/state/context/local AC/procedure/evidence/limits | P04-S01-T005; P04-S01-T005-AC-001, P04-S01-T005-AC-002, P04-S01-T005-AC-003, P04-S01-T005-AC-004 | NOT STARTED; all required checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual S01 contribution/exit/state, retaining S02 and global limits | P04 current source/effect/read/safety gates as applicable | Future implementation only; no sibling update now |
| D37, owning specs, existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/VERIFY/V/evidence and exact discrepancy/blocker | References above; D37 section 14 | No invented task binding, waiver or duplicate tracker |
| Existing Evidence/HANDOFF | Safe source/target/context/procedure/expected/actual/limits and next action | T008 is the first legitimate positive opening consumer; T009 closes its real accepted/replay/ambiguity assertions. S02 extends the same coordinator for remaining generic/public mechanism scope. | Actual execution artifacts only; no placeholder evidence/control file by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P04-S01-T005-AC-001, P04-S01-T005-AC-002, P04-S01-T005-AC-003, P04-S01-T005-AC-004 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P04-S01-T005 and dependencies | All required current checks unrun | Inspect actual consumed prerequisites, claim one authorized task and record context |
| Receiving owner | T008 is the first legitimate positive opening consumer; T009 closes its real accepted/replay/ambiguity assertions. S02 extends the same coordinator for remaining generic/public mechanism scope. | Actual evidence absent; downstream atomic association UNBOUND | Normal source/public/full sample/host branches remain separately open | Hand exact interface/result/limits and concrete next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P04-S01-T006

**Implement current opening master, unit, currency and virginity guards**

- [ ] P04-S01-T006 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Resolve trusted current opening context and every product/bin/parent/virgin history predicate after genuine controls, preserving reviewed snapshots and monotonic use/lock semantics.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Resolve trusted current opening context and every product/bin/parent/virgin history predicate after genuine controls, preserving reviewed snapshots and monotonic use/lock semantics. | FR-INV-004; BR-005/024; AS-009-C06/AS-015-C02/C03 supporting; V31-09/V31-11/V31-12 |
| Exact consumed contracts | D14 sections 5-8; D16 sections 6-9; D17 section 7; D29 section 4; D31 sections 6/13/14.1-14.2 | D17/D29/D30/D31 retain authority |
| Remaining boundary | T007/T008 use these exact guards in one complete command; no public opening, generic history patch or standalone product-use setter is exposed. | P04 sections 3.2/6/12; central schedule |
| Current authoring | Definition only; no application/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-004; BR-005/024; AS-009-C06/AS-015-C02/C03 supporting; V31-09/V31-11/V31-12 | D14 sections 5-8; D16 sections 6-9; D17 section 7; D29 section 4; D31 sections 6/13/14.1-14.2 | Independent scoped assertions below | P04-S01-T006-AC-001, P04-S01-T006-AC-002, P04-S01-T006-AC-003, P04-S01-T006-AC-004 | T007/T008 use these exact guards in one complete command; no public opening, generic history patch or standalone product-use setter is exposed. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/check/context/result/limits and synchronized records | Applicable local AC/VERIFY rows | Only during authorized implementation, no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S01-T002](#p04-s01-t002) | Before consuming the declared earned output | Implement exact inventory schemas, arithmetic and persistence mappings | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T003](#p04-s01-t003) | Before consuming the declared earned output | Implement strict canonical intent and frozen opening descriptors | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T004](#p04-s01-t004) | Before consuming the declared earned output | Complete the bounded Core transaction runner needed before opening | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T005](#p04-s01-t005) | Before consuming the declared earned output | Implement accepted evidence, replay ordering and coordinator readiness | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| T008 first complete opening and T009 real qualification | Downstream earned integration, not this task's entry | This task's declared readiness/contract code integrated into the first complete safe accepted path | NOT RUN; positive acceptance owned by T008/T009 | No requirement for future opening/S02 PASS before building its own prerequisites | Pass this task's actual scoped checks; T010 onward consumes opening fixture only after T009 |
| S02 and normal P05-P13 consumers | Downstream, not a current positive-fixture shortcut | Same code extended for generic kernels/public lookup/markers and actual normal source/full sample/host assertions | Actual atomic receiving association UNBOUND | Keep exact remaining branch owned/open; no duplicate engine or global AS/V PASS | Follow actual central dependencies before first public K dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Inventory-owned opening eligibility/dependency composition and actual products/warehouses/workspaces public collaborators | PLANNED/reuse P02/P03 owners | Same-session current target/active parent/product use/currency and real canonical history predicates | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| Canonical inventory/source read repositories for first-use/open-count/allocation/history checks | PLANNED narrow support | Actual bounded complete scoped reads, no temporary source writer or sibling internal imports | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| backend/tests/unit/openingEligibility.test.ts; backend/tests/integration/openingGuardReadiness.test.ts | PLANNED | Independent virgin/use/unit/relationship/control/zero/history policy and actual available guard proof | Canonical owner; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Validate independent authorized target/trusted operator or seed context; no fake owner session/login role or HTTP header/body granting operator authority.
2. Acquire workspace eligibility/currency controls and sorted distinct product/warehouse/bin eligibility using actual D31 trusted caller session/deadline; ordinary private callers use real current-user protocol where applicable.
3. Reload active same-workspace product/correct bin parent and original reviewed product/warehouse/bin revisions after controls; failed required query/relationship/constraint remains safe failure.
4. Check each new opening tuple H=R=0, firstUse null, no accepted physical/commitment/completed-count history or open conflicting count/allocation/dependency; no zero-by-current-number shortcut.
5. Reuse actual canonical history/source query owners and exact D31 lifecycle rules. Cancelled never-used zero capture alone differs from prior physical/complete-count use; independent vectors now, real count workflow later.
6. Group repeated product references across different bins so first material unitLocked change/public revision occurs once while every source/movement keeps its originally reviewed descriptive version.
7. Set product use/per-balance firstUse/first currencyLock only with complete accepted action in T008; no committed standalone use fact, currency relabel, lock reset or premature write.
8. Existing product defaults already carry currency even at zero. Test legal settings/control ordering; do not invent effective-currency-change-wins fixture with a currency-free product.
9. Before opening, run exact policy/query/guard/aborted transaction readiness checks; T008/T009 prove real opening/current master contention, actual post-use return-to-zero/count/other source cases remain normal producers.
10. Run the independent checks below at their stated actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S01-T006-AC-001 | Current target/review guarded | Exact active same-scope product/bin/parent/original revisions checked after genuine controls, no operator spoof or stale substitution | BR-024; V31-11 | P04-S01-T006-VERIFY-001 |
| P04-S01-T006-AC-002 | Complete virgin predicate implemented | All required use/history/open dependency conditions, no numeric-zero or failed-read clearance | D17 section 7; D31 section 13 | P04-S01-T006-VERIFY-002 |
| P04-S01-T006-AC-003 | Grouped use/snapshot preserved | Repeated product references preserve reviewed version and one monotonic product use revision; no free-floating use commit | D31 section 6; D32 section 4 | P04-S01-T006-VERIFY-003 |
| P04-S01-T006-AC-004 | Currency/provenance boundary correct | Actual current currency control/first-lock rules, no value reinterpretation or impossible editable-currency product | AS-015-C02/C03 supporting; D12/D31 | P04-S01-T006-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S01-T006-VERIFY-001 - Current target/review guarded | P04-S01-T006-AC-001; BR-024; V31-11 | Actual public-collaborator/context checks plus independent foreign/archived/wrong-parent/stale/deadline cases. Inspect actual scripts/paths first and use D34 independent owned context. | Exact active same-scope product/bin/parent/original revisions checked after genuine controls, no operator spoof or stale substitution | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T006-VERIFY-002 - Complete virgin predicate implemented | P04-S01-T006-AC-002; D17 section 7; D31 section 13 | Independent full query/policy corpus and actual available empty/nonstock/abort-only cases; normal count/physical history later. Inspect actual scripts/paths first and use D34 independent owned context. | All required use/history/open dependency conditions, no numeric-zero or failed-read clearance | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T006-VERIFY-003 - Grouped use/snapshot preserved | P04-S01-T006-AC-003; D31 section 6; D32 section 4 | Independent multi-bin/repeated-product expected snapshots and real aborted caller context; accepted proof T008/T009. Inspect actual scripts/paths first and use D34 independent owned context. | Repeated product references preserve reviewed version and one monotonic product use revision; no free-floating use commit | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T006-VERIFY-004 - Currency/provenance boundary correct | P04-S01-T006-AC-004; AS-015-C02/C03 supporting; D12/D31 | Actual available P02/P03 guard code/metadata plus independent legal ordering/provenance vectors; real opening T009. Inspect actual scripts/paths first and use D34 independent owned context. | Actual current currency control/first-lock rules, no value reinterpretation or impossible editable-currency product | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | Actual owner/state/context/local AC/procedure/evidence/limits | P04-S01-T006; P04-S01-T006-AC-001, P04-S01-T006-AC-002, P04-S01-T006-AC-003, P04-S01-T006-AC-004 | NOT STARTED; all required checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual S01 contribution/exit/state, retaining S02 and global limits | P04 current source/effect/read/safety gates as applicable | Future implementation only; no sibling update now |
| D37, owning specs, existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/VERIFY/V/evidence and exact discrepancy/blocker | References above; D37 section 14 | No invented task binding, waiver or duplicate tracker |
| Existing Evidence/HANDOFF | Safe source/target/context/procedure/expected/actual/limits and next action | T007/T008 use these exact guards in one complete command; no public opening, generic history patch or standalone product-use setter is exposed. | Actual execution artifacts only; no placeholder evidence/control file by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P04-S01-T006-AC-001, P04-S01-T006-AC-002, P04-S01-T006-AC-003, P04-S01-T006-AC-004 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P04-S01-T006 and dependencies | All required current checks unrun | Inspect actual consumed prerequisites, claim one authorized task and record context |
| Receiving owner | T007/T008 use these exact guards in one complete command; no public opening, generic history patch or standalone product-use setter is exposed. | Actual evidence absent; downstream atomic association UNBOUND | Normal source/public/full sample/host branches remain separately open | Hand exact interface/result/limits and concrete next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P04-S01-T007

**Implement guarded first-row, positive intake and immutable opening effects**

- [ ] P04-S01-T007 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Implement canonical tuple materialization, checked positive intake and typed opening source/contribution builders under the caller's transaction, with no standalone committed stock fixture.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Implement canonical tuple materialization, checked positive intake and typed opening source/contribution builders under the caller's transaction, with no standalone committed stock fixture. | FR-INV-003/004; BR-001/003/018/021/025; V31-01/V31-09/V31-15 |
| Exact consumed contracts | D17 sections 3/5-7; D29 sections 7/12-13/15; D31 sections 6/8/13 | D17/D29/D30/D31 retain authority |
| Remaining boundary | T008 composes these guards/builders with accepted coordinator/lock/source in one real posting; S02 extends the same canonical primitive implementation. | P04 sections 3.2/6/12; central schedule |
| Current authoring | Definition only; no application/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-003/004; BR-001/003/018/021/025; V31-01/V31-09/V31-15 | D17 sections 3/5-7; D29 sections 7/12-13/15; D31 sections 6/8/13 | Independent scoped assertions below | P04-S01-T007-AC-001, P04-S01-T007-AC-002, P04-S01-T007-AC-003, P04-S01-T007-AC-004 | T008 composes these guards/builders with accepted coordinator/lock/source in one real posting; S02 extends the same canonical primitive implementation. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/check/context/result/limits and synchronized records | Applicable local AC/VERIFY rows | Only during authorized implementation, no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S01-T002](#p04-s01-t002) | Before consuming the declared earned output | Implement exact inventory schemas, arithmetic and persistence mappings | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T004](#p04-s01-t004) | Before consuming the declared earned output | Complete the bounded Core transaction runner needed before opening | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T006](#p04-s01-t006) | Before consuming the declared earned output | Implement current opening master, unit, currency and virginity guards | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| T008 first complete opening and T009 real qualification | Downstream earned integration, not this task's entry | This task's declared readiness/contract code integrated into the first complete safe accepted path | NOT RUN; positive acceptance owned by T008/T009 | No requirement for future opening/S02 PASS before building its own prerequisites | Pass this task's actual scoped checks; T010 onward consumes opening fixture only after T009 |
| S02 and normal P05-P13 consumers | Downstream, not a current positive-fixture shortcut | Same code extended for generic kernels/public lookup/markers and actual normal source/full sample/host assertions | Actual atomic receiving association UNBOUND | Keep exact remaining branch owned/open; no duplicate engine or global AS/V PASS | Follow actual central dependencies before first public K dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/inventory/repositories/stockBalance.repository.ts, stockMovement.repository.ts and owned checked primitive/services | PLANNED canonical inventory owner | Guarded find-then-insert/full-baseline CAS, exact Long targets/revisions/firstUse | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| Owned OpeningSource/movement/result builders and inventory.public.ts trusted mutation surface | PLANNED | Stable source/line/contribution/leg/snapshots/provenance and bounded arrays | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| backend/tests/unit/stockIntake.test.ts, openingEffects.test.ts; backend/tests/integration/stockPrimitiveReadiness.test.ts | PLANNED | Independent arithmetic/identity/CAS/BSON/aborted-transaction observations | Canonical owner; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Find exact trusted workspace/product/bin tuple after controls and validated parent; if absent insert complete Mutable 0/0/revision 1/control 1/firstUse null using uq_balances_tuple, never broad upsert.
2. On duplicate insert abort whole attempt and fresh bounded reconciliation; do not continue in failed transaction or reset winning zero identity/revisions/use.
3. Read/fence complete existing H/R/revision/control/tuple and active matching commitment sums; opening has no admitted reservation allowance and all required sums/relationships must be coherent.
4. Compute exact q>0 and H<=MAX-q with bigint, apply full baseline CAS/Long constants and genuine one combined control/freshness change; exactly one matched and modified row required.
5. Build typed opening lines with real balance ID/recorded reviewed product/location, OP self-reference and sourceLineId=contributionId=opening line; one positive nonzero opening movement per line.
6. Set allowed accepted firstUse only within T008 final complete posting; preserve prior use and no count-capture/review field substitution. No caller receives authority from a displayKey.
7. Keep result IDs in stable input order/no duplicates and exact bounds; winning actor/time consistent, no raw input/historical after-balances or external side effect.
8. Qualify independent exact numeric/zero/overflow/source/BSON vectors and real abort-only materialization/intake/control/failure checkpoints before T008; no orphan committed H/R/movement/operation.
9. Other reserve/release/ship/dispatch/count kernel and normal business-source acceptance remain S02/P05-P09 assignments; do not add ad hoc mutation routes to exercise them.
10. Run the independent checks below at their stated actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S01-T007-AC-001 | Absent/existing tuple handled | One exact identity with correct zero intermediate/checked intake, no reset/upsert/GET materialization | BR-025; V31-09 | P04-S01-T007-VERIFY-001 |
| P04-S01-T007-AC-002 | Numeric/CAS guards fail correctly | Exact target/control/freshness/matching commitment checks or whole tentative abort, no unsafe coercion/overflow/zero-match fallback | BR-001/003/021; V31-15 | P04-S01-T007-VERIFY-002 |
| P04-S01-T007-AC-003 | Effect/source/result built | Exact typed self-source/line/contribution/positive leg/reason/recorded snapshots and bounded ordered result IDs | FR-INV-003; D29 section 12/13 | P04-S01-T007-VERIFY-003 |
| P04-S01-T007-AC-004 | Readiness proof scoped | No standalone committed stock/use/history fixture; real source/effect atomicity explicitly belongs complete T008/T009 | SG-04; P04 section 3.2 | P04-S01-T007-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S01-T007-VERIFY-001 - Absent/existing tuple handled | P04-S01-T007-AC-001; BR-025; V31-09 | Actual owned aborted transaction raw BSON/ID/revision observation and unique constraint; accepted first row T008/T009. Inspect actual scripts/paths first and use D34 independent owned context. | One exact identity with correct zero intermediate/checked intake, no reset/upsert/GET materialization | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T007-VERIFY-002 - Numeric/CAS guards fail correctly | P04-S01-T007-AC-002; BR-001/003/021; V31-15 | Independent target math/query predicates plus real same-session CAS/fault/zero-match probes. Inspect actual scripts/paths first and use D34 independent owned context. | Exact target/control/freshness/matching commitment checks or whole tentative abort, no unsafe coercion/overflow/zero-match fallback | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T007-VERIFY-003 - Effect/source/result built | P04-S01-T007-AC-003; FR-INV-003; D29 section 12/13 | Independent literal builder/BSON/public projection vectors; legitimate committed effects T008. Inspect actual scripts/paths first and use D34 independent owned context. | Exact typed self-source/line/contribution/positive leg/reason/recorded snapshots and bounded ordered result IDs | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T007-VERIFY-004 - Readiness proof scoped | P04-S01-T007-AC-004; SG-04; P04 section 3.2 | Actual import/transaction/write-set review and abort-only evidence labels. Inspect actual scripts/paths first and use D34 independent owned context. | No standalone committed stock/use/history fixture; real source/effect atomicity explicitly belongs complete T008/T009 | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | Actual owner/state/context/local AC/procedure/evidence/limits | P04-S01-T007; P04-S01-T007-AC-001, P04-S01-T007-AC-002, P04-S01-T007-AC-003, P04-S01-T007-AC-004 | NOT STARTED; all required checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual S01 contribution/exit/state, retaining S02 and global limits | P04 current source/effect/read/safety gates as applicable | Future implementation only; no sibling update now |
| D37, owning specs, existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/VERIFY/V/evidence and exact discrepancy/blocker | References above; D37 section 14 | No invented task binding, waiver or duplicate tracker |
| Existing Evidence/HANDOFF | Safe source/target/context/procedure/expected/actual/limits and next action | T008 composes these guards/builders with accepted coordinator/lock/source in one real posting; S02 extends the same canonical primitive implementation. | Actual execution artifacts only; no placeholder evidence/control file by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P04-S01-T007-AC-001, P04-S01-T007-AC-002, P04-S01-T007-AC-003, P04-S01-T007-AC-004 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P04-S01-T007 and dependencies | All required current checks unrun | Inspect actual consumed prerequisites, claim one authorized task and record context |
| Receiving owner | T008 composes these guards/builders with accepted coordinator/lock/source in one real posting; S02 extends the same canonical primitive implementation. | Actual evidence absent; downstream atomic association UNBOUND | Normal source/public/full sample/host branches remain separately open | Hand exact interface/result/limits and concrete next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P04-S01-T008

**Post the first fully safe trusted positive opening through the shared coordinator**

- [ ] P04-S01-T008 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Integrate the complete typed opening service and perform its first legitimate accepted positive transaction only after every safe coordinator/control/effect capability exists.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Integrate the complete typed opening service and perform its first legitimate accepted positive transaction only after every safe coordinator/control/effect capability exists. | FR-INV-004; BR-005/018/021/023/024/025; AS-016-C01 opening support; V31-01/V31-09/V34-07; SG-04 |
| Exact consumed contracts | P04-GATE-003/007; D17 section 7; D29 section 13.2; D31 sections 5-8/13-15; D32/D35 trusted caller | D17/D29/D30/D31 retain authority |
| Remaining boundary | T009 qualifies this exact committed mechanism; no later stock/read fixture uses an untracked or unverified temporary opening. | P04 sections 3.2/6/12; central schedule |
| Current authoring | Definition only; no application/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-004; BR-005/018/021/023/024/025; AS-016-C01 opening support; V31-01/V31-09/V34-07; SG-04 | P04-GATE-003/007; D17 section 7; D29 section 13.2; D31 sections 5-8/13-15; D32/D35 trusted caller | Independent scoped assertions below | P04-S01-T008-AC-001, P04-S01-T008-AC-002, P04-S01-T008-AC-003, P04-S01-T008-AC-004, P04-S01-T008-AC-005 | T009 qualifies this exact committed mechanism; no later stock/read fixture uses an untracked or unverified temporary opening. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/check/context/result/limits and synchronized records | Applicable local AC/VERIFY rows | Only during authorized implementation, no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S01-T003](#p04-s01-t003) | Before consuming the declared earned output | Implement strict canonical intent and frozen opening descriptors | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T004](#p04-s01-t004) | Before consuming the declared earned output | Complete the bounded Core transaction runner needed before opening | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T005](#p04-s01-t005) | Before consuming the declared earned output | Implement accepted evidence, replay ordering and coordinator readiness | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T006](#p04-s01-t006) | Before consuming the declared earned output | Implement current opening master, unit, currency and virginity guards | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T007](#p04-s01-t007) | Before consuming the declared earned output | Implement guarded first-row, positive intake and immutable opening effects | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| T003-T007 readiness; this T008 first-opening procedure | Before first dispatch: code/target ready; opening success is earned output | All required safe code/declared checks implemented before effect; this procedure earns actual acceptance | NOT RUN; no prior opening claimed | Do not require this procedure's own future result as entry; T009 later earns safety corpus | Dispatch only complete safe path, then qualify it before broader fixture handoff |
| S02 and normal P05-P13 consumers | Downstream, not a current positive-fixture shortcut | Same code extended for generic kernels/public lookup/markers and actual normal source/full sample/host assertions | Actual atomic receiving association UNBOUND | Keep exact remaining branch owned/open; no duplicate engine or global AS/V PASS | Follow actual central dependencies before first public K dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/inventory/services/postOpeningStock.ts and owned coordinator/guard/balance/movement/operation collaborators | PLANNED/reuse preceding code | One complete trusted positive opening path, no parallel engine/public create | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| Explicit server-only owned test fixture/manifest caller under existing tests/support and future approved seed boundary | PLANNED | Independent target proof and original frozen input/key/self-source/line IDs; no new production CLI or fake session | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| backend/tests/integration/openingPost.test.ts | PLANNED | First real accepted positive and invalid/multiline atomic source/effect/lock/result proof | Canonical owner; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Review readiness from T003-T007 and actual target/authority/constraints before first dispatch: full exact safe code must exist, but this procedure's own future successful opening is not entry proof.
2. Expose trusted internal postOpeningStock capability only; no HTTP opening, owner form, arbitrary source/actor/header authority or invented standalone command.
3. Freeze validated workspace/key/prospective self-source/reason/positive distinct tuple-line input and attempt-stable generated IDs; all-zero setup emits no opening call/operation/movement/lock.
4. Use T005 preflight and mandatory in-transaction accepted recheck, then current workspace/currency/master/virgin predicates in same T004 bounded session.
5. Apply checked first rows/intake and monotonic grouped product use, per-balance opening firstUse, original reviewed snapshots, OP self-source/required reason and one immutable positive contribution per line.
6. Persist complete bounded OpeningSource/result and required first currencyLock/control facts, insert accepted operation last and majority commit once; no interim source/pending claim/quantity externally published.
7. Keep accepted sourceRevision/sourceStatus null for opening, result IDs in stable input order, winning actor/time consistent and no raw request/after-balance result store.
8. Return classified known acceptance/definite current-attempt rejection/unknown to trusted caller; current-authorized original identity lookup is available for recovery, never speculative replacement key.
9. Run actual minimal/maximum supported input boundary and independent multiline/source/quantity/use/lock/result checks, invalid scalar/duplicate/foreign/inactive/stale/overflow and deliberate later-line failure.
10. Before other tasks consume opening as a fixture producer, T009 must pass required real replay/rollback/race/uncertainty qualification. S02 is not allowed to retroactively protect this first effect.
11. Run the independent checks below at their stated actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S01-T008-AC-001 | First positive opening accepted | One coherent typed self-source/positive line effects/balances/use/lock/accepted result in same majority transaction | FR-INV-004; V31-09/V34-07 | P04-S01-T008-VERIFY-001 |
| P04-S01-T008-AC-002 | Multi-bin/repeated product posted | Exact distinct tuples and stable line/effect IDs; product locks once preserving reviewed version, every balance firstUse correct | D31 sections 6/8/13; D32 section 4 | P04-S01-T008-VERIFY-002 |
| P04-S01-T008-AC-003 | Zero/invalid/fault input submitted | Zero setup no dispatch; invalid closed positive input or later-line/write failure leaves no partial material/control/evidence/lock | BR-021; V31-01; D17 section 7 | P04-S01-T008-VERIFY-003 |
| P04-S01-T008-AC-004 | Caller/result boundary inspected | No HTTP/owner opening/production test endpoint or fake actor; safe accepted/null source status/result/provenance only | D29/D30/D35; NFR-014 | P04-S01-T008-VERIFY-004 |
| P04-S01-T008-AC-005 | First effect staged honestly | Complete code existed before effect, actual acceptance now proven and fixture handoff waits T009 current safety corpus | SG-04; P04 section 3.2 | P04-S01-T008-VERIFY-005 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S01-T008-VERIFY-001 - First positive opening accepted | P04-S01-T008-AC-001; FR-INV-004; V31-09/V34-07 | Actual trusted service/replica with independently frozen manifest and raw full source/effect/result oracle. Inspect actual scripts/paths first and use D34 independent owned context. | One coherent typed self-source/positive line effects/balances/use/lock/accepted result in same majority transaction | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T008-VERIFY-002 - Multi-bin/repeated product posted | P04-S01-T008-AC-002; D31 sections 6/8/13; D32 section 4 | Independent multiline/repeated-product/one and 100-line boundary expectations at actual layer. Inspect actual scripts/paths first and use D34 independent owned context. | Exact distinct tuples and stable line/effect IDs; product locks once preserving reviewed version, every balance firstUse correct | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T008-VERIFY-003 - Zero/invalid/fault input submitted | P04-S01-T008-AC-003; BR-021; V31-01; D17 section 7 | Independent invalid corpus and real after-intermediate-write fault, no cleanup to simulate rollback. Inspect actual scripts/paths first and use D34 independent owned context. | Zero setup no dispatch; invalid closed positive input or later-line/write failure leaves no partial material/control/evidence/lock | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T008-VERIFY-004 - Caller/result boundary inspected | P04-S01-T008-AC-004; D29/D30/D35; NFR-014 | Actual import/routes/DTO/config/log review and trusted capability denial. Inspect actual scripts/paths first and use D34 independent owned context. | No HTTP/owner opening/production test endpoint or fake actor; safe accepted/null source status/result/provenance only | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T008-VERIFY-005 - First effect staged honestly | P04-S01-T008-AC-005; SG-04; P04 section 3.2 | Readiness/run boundary and dependency/evidence review, no prior-self or later-S02-success prerequisite. Inspect actual scripts/paths first and use D34 independent owned context. | Complete code existed before effect, actual acceptance now proven and fixture handoff waits T009 current safety corpus | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | Actual owner/state/context/local AC/procedure/evidence/limits | P04-S01-T008; P04-S01-T008-AC-001, P04-S01-T008-AC-002, P04-S01-T008-AC-003, P04-S01-T008-AC-004, P04-S01-T008-AC-005 | NOT STARTED; all required checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual S01 contribution/exit/state, retaining S02 and global limits | P04 current source/effect/read/safety gates as applicable | Future implementation only; no sibling update now |
| D37, owning specs, existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/VERIFY/V/evidence and exact discrepancy/blocker | References above; D37 section 14 | No invented task binding, waiver or duplicate tracker |
| Existing Evidence/HANDOFF | Safe source/target/context/procedure/expected/actual/limits and next action | T009 qualifies this exact committed mechanism; no later stock/read fixture uses an untracked or unverified temporary opening. | Actual execution artifacts only; no placeholder evidence/control file by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P04-S01-T008-AC-001, P04-S01-T008-AC-002, P04-S01-T008-AC-003, P04-S01-T008-AC-004, P04-S01-T008-AC-005 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P04-S01-T008 and dependencies | All required current checks unrun | Inspect actual consumed prerequisites, claim one authorized task and record context |
| Receiving owner | T009 qualifies this exact committed mechanism; no later stock/read fixture uses an untracked or unverified temporary opening. | Actual evidence absent; downstream atomic association UNBOUND | Normal source/public/full sample/host branches remain separately open | Hand exact interface/result/limits and concrete next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P04-S01-T009

**Qualify real opening rollback, replay, contention and uncertain outcomes**

- [ ] P04-S01-T009 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Earn the real opening mechanism's mandatory safety evidence before it supplies fixtures, using coherent actual effects rather than fake public operations or mocked transaction claims.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Earn the real opening mechanism's mandatory safety evidence before it supplies fixtures, using coherent actual effects rather than fake public operations or mocked transaction claims. | FR-INV-004; BR-021/022/023/025; AS-005 mechanism support; AS-016-C03 supporting; V31-01/V31-05/V31-06/V31-09/V31-11/V31-12/V31-17/V34-07/V34-21 |
| Exact consumed contracts | D17 section 7/9; D31 sections 4-8/13-17; D34 sections 4/7/9; D35/Evidence; P04 section 3.2 | D17/D29/D30/D31 retain authority |
| Remaining boundary | Qualified real opening supplies T010-T013 and S02 oracles; it is not full AS-004/006/007/008, public K HTTP or 34-operation sample proof. | P04 sections 3.2/6/12; central schedule |
| Current authoring | Definition only; no application/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-004; BR-021/022/023/025; AS-005 mechanism support; AS-016-C03 supporting; V31-01/V31-05/V31-06/V31-09/V31-11/V31-12/V31-17/V34-07/V34-21 | D17 section 7/9; D31 sections 4-8/13-17; D34 sections 4/7/9; D35/Evidence; P04 section 3.2 | Independent scoped assertions below | P04-S01-T009-AC-001, P04-S01-T009-AC-002, P04-S01-T009-AC-003, P04-S01-T009-AC-004, P04-S01-T009-AC-005, P04-S01-T009-AC-006 | Qualified real opening supplies T010-T013 and S02 oracles; it is not full AS-004/006/007/008, public K HTTP or 34-operation sample proof. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/check/context/result/limits and synchronized records | Applicable local AC/VERIFY rows | Only during authorized implementation, no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S01-T008](#p04-s01-t008) | Before consuming the declared earned output | Post the first fully safe trusted positive opening through the shared coordinator | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| T008 complete safe opening implementation | Before qualification procedure; this T009 PASS is earned output | Complete genuine path and original fixture descriptor available for real safety tests | NOT RUN; no prior T009 qualification claimed | Do not demand T009's own success before testing; no untracked stock writer | Run actual faults/races/replay/uncertainty on owned fresh fixtures; retain limits/failures |
| S02 and normal P05-P13 consumers | Downstream, not a current positive-fixture shortcut | Same code extended for generic kernels/public lookup/markers and actual normal source/full sample/host assertions | Actual atomic receiving association UNBOUND | Keep exact remaining branch owned/open; no duplicate engine or global AS/V PASS | Follow actual central dependencies before first public K dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual coordinator/runner/opening/public guards from T004-T008 and changed tests | PLANNED prior output | Fix exact current defects in one owner, no duplicate posting engine | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| backend/tests/integration/openingAtomicity.test.ts, openingReplay.test.ts, openingConcurrency.test.ts, openingRecovery.test.ts and existing safe fault/barrier/child-runner support | PLANNED | Real owned replica/current P03/P02 services/driver/process/caller delivery cases | Canonical owner; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Establish fresh independent owned fixtures using only qualified normal master/guarded plan and complete T008 opening; preserve frozen descriptors/keys and exact source/quantity oracle.
2. Inject failures after actual first/last balance, product use, movement/source/evidence/currency/operation writes and before commit; definite abort must restore every tentative material/control fact.
3. Exercise actual same-key overlap/restart/replay and key reuse with changed source/review/reason/quantity/line order; one immutable accepted operation/effect set, conflict before live new-admission checks.
4. Change permitted current product/location metadata through real P03 services, then replay original opening descriptors unchanged; history/result remains original and no controls/material quantities advance for replay.
5. Race distinct virgin openings for same tuple and identical same-key openings with separate sessions/pre-fence barriers, first-writer-A/B/simultaneous plus D34 bounded 10 fresh-fixture overlaps. Never wait for both past serialized gate.
6. Force accepted commit between preflight and in-transaction recheck; abort provisional fences and fresh majority reconfirm. Delayed/unavailable evidence remains unresolved, never replay success from aborted snapshot.
7. Suppress actual trusted caller result after acknowledged commit, restart isolated business caller/process and inspect original accepted identity/history; label this operator/caller delivery lane, not a public HTTP opening.
8. Exercise actual commit/network/driver ambiguity and deadline/late command paths on safe target; same-session commit-only retry/evidence, no fresh body after unresolved commit. Label injected error-only policy tests separately from actual driver observations.
9. Test fresh-key/new-source opening on used tuple rejects; H0 with earlier use/completed count and normal count/receipt/return-to-zero cases stay independent policy/current available guard tests plus actual later normal P05-P09 integration.
10. Race actual available product unit/name/archive or location edit/archive and P02 currency attempt with opening under genuine controls; legal monetary catalog already blocks effective currency change, no impossible currency-free fixture.
11. Record independent accepted/current attempt outcome, real source/target/layer/driver attempts/resources/late settlement/limits and retained FAILs. No abort/endSession/process death/absent lookup/later error as original no-effect.
12. Only after required current opening safety assertions pass may T010-T013 consume this as an auditable fixture. Full generic/public/source mechanisms remain S02 and normal consumers.
13. Run the independent checks below at their stated actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S01-T009-AC-001 | Required write fault induced | Definite actual abort leaves no partial balance/source/movement/use/lock/control/accepted identity, complete baseline retained | V31-01/V34-21; BR-021 | P04-S01-T009-VERIFY-001 |
| P04-S01-T009-AC-002 | Same-key/conflicting/replayed intent | Exactly one accepted effect set, original metadata snapshots/result retained and no replay writes; changed meaningful identity conflicts safely | V31-05; AS-005 supporting | P04-S01-T009-VERIFY-002 |
| P04-S01-T009-AC-003 | Competing first tuple or gated recheck | One canonical accepted first use; provisional-fence abort/fresh-majority replay correct and inconclusive evidence stays unresolved | V31-09/V31-05/06 | P04-S01-T009-VERIFY-003 |
| P04-S01-T009-AC-004 | Commit/delivery/restart uncertainty | Known commit survives lost caller result/restart; ambiguity uses commit-only/evidence or unknown within real bounds and tracks late work | V31-06/17; NFR-008 | P04-S01-T009-VERIFY-004 |
| P04-S01-T009-AC-005 | Current guards/history evaluated | Used new-key rejection, grouped use/currency provenance and actual legal P03/P02 contention safe; no fake return-to-zero or accepted count | V31-09/11/12; P04 section 3.2 | P04-S01-T009-VERIFY-005 |
| P04-S01-T009-AC-006 | Fixture producer earned | All current required opening safety evidence/context/limits pass, later normal/public/host branches explicit | SG-04; NFR-018 | P04-S01-T009-VERIFY-006 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S01-T009-VERIFY-001 - Required write fault induced | P04-S01-T009-AC-001; V31-01/V34-21; BR-021 | Real each required boundary fault with independent raw relevant before/after, not mocks/cleanup. Inspect actual scripts/paths first and use D34 independent owned context. | Definite actual abort leaves no partial balance/source/movement/use/lock/control/accepted identity, complete baseline retained | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T009-VERIFY-002 - Same-key/conflicting/replayed intent | P04-S01-T009-AC-002; V31-05; AS-005 supporting | Actual same-key overlap/restart/metadata edit/replay plus source/quantity/revision/order/reason conflict corpus. Inspect actual scripts/paths first and use D34 independent owned context. | Exactly one accepted effect set, original metadata snapshots/result retained and no replay writes; changed meaningful identity conflicts safely | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T009-VERIFY-003 - Competing first tuple or gated recheck | P04-S01-T009-AC-003; V31-09/V31-05/06 | Actual separate sessions/pre-gate both orders/simultaneous/10 fresh cases and delayed evidence visibility. Inspect actual scripts/paths first and use D34 independent owned context. | One canonical accepted first use; provisional-fence abort/fresh-majority replay correct and inconclusive evidence stays unresolved | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T009-VERIFY-004 - Commit/delivery/restart uncertainty | P04-S01-T009-AC-004; V31-06/17; NFR-008 | Actual isolated process/caller/driver/network/deadline observation with seam/native-layer labels. Inspect actual scripts/paths first and use D34 independent owned context. | Known commit survives lost caller result/restart; ambiguity uses commit-only/evidence or unknown within real bounds and tracks late work | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T009-VERIFY-005 - Current guards/history evaluated | P04-S01-T009-AC-005; V31-09/11/12; P04 section 3.2 | Real available master/settings/opening services plus exact labeled virgin-history policy vectors. Inspect actual scripts/paths first and use D34 independent owned context. | Used new-key rejection, grouped use/currency provenance and actual legal P03/P02 contention safe; no fake return-to-zero or accepted count | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T009-VERIFY-006 - Fixture producer earned | P04-S01-T009-AC-006; SG-04; NFR-018 | Actual source/check/evidence review; unrun required current assertion prevents fixture handoff. Inspect actual scripts/paths first and use D34 independent owned context. | All current required opening safety evidence/context/limits pass, later normal/public/host branches explicit | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | Actual owner/state/context/local AC/procedure/evidence/limits | P04-S01-T009; P04-S01-T009-AC-001, P04-S01-T009-AC-002, P04-S01-T009-AC-003, P04-S01-T009-AC-004, P04-S01-T009-AC-005, P04-S01-T009-AC-006 | NOT STARTED; all required checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual S01 contribution/exit/state, retaining S02 and global limits | P04 current source/effect/read/safety gates as applicable | Future implementation only; no sibling update now |
| D37, owning specs, existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/VERIFY/V/evidence and exact discrepancy/blocker | References above; D37 section 14 | No invented task binding, waiver or duplicate tracker |
| Existing Evidence/HANDOFF | Safe source/target/context/procedure/expected/actual/limits and next action | Qualified real opening supplies T010-T013 and S02 oracles; it is not full AS-004/006/007/008, public K HTTP or 34-operation sample proof. | Actual execution artifacts only; no placeholder evidence/control file by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P04-S01-T009-AC-001, P04-S01-T009-AC-002, P04-S01-T009-AC-003, P04-S01-T009-AC-004, P04-S01-T009-AC-005, P04-S01-T009-AC-006 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P04-S01-T009 and dependencies | All required current checks unrun | Inspect actual consumed prerequisites, claim one authorized task and record context |
| Receiving owner | Qualified real opening supplies T010-T013 and S02 oracles; it is not full AS-004/006/007/008, public K HTTP or 34-operation sample proof. | Actual evidence absent; downstream atomic association UNBOUND | Normal source/public/full sample/host branches remain separately open | Hand exact interface/result/limits and concrete next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P04-S01-T010

**Implement safe own-opening history and independent read-only reconciliation**

- [ ] P04-S01-T010 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Expose exact authorized own accepted-operation/opening history and internal original-identity evidence, with independent coherent read-only opening reconciliation and no public opening lookup action or repair endpoint.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Expose exact authorized own accepted-operation/opening history and internal original-identity evidence, with independent coherent read-only opening reconciliation and no public opening lookup action or repair endpoint. | FR-INV-003/004; BR-018/023/024; NFR-003/014; AS-009-C02 supporting; AS-010-C01/C06 scoped; V31-13/V34-13 |
| Exact consumed contracts | D17 sections 6/9-11; D29 section 13; D30 sections 3/13; D31 sections 16-17; D36 section 11 | D17/D29/D30/D31 retain authority |
| Remaining boundary | T012 movement detail may inspect own opening evidence through existing components; S02 implements full protected public lookup/shared marker composition, normal public accepted integration later. | P04 sections 3.2/6/12; central schedule |
| Current authoring | Definition only; no application/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-003/004; BR-018/023/024; NFR-003/014; AS-009-C02 supporting; AS-010-C01/C06 scoped; V31-13/V34-13 | D17 sections 6/9-11; D29 section 13; D30 sections 3/13; D31 sections 16-17; D36 section 11 | Independent scoped assertions below | P04-S01-T010-AC-001, P04-S01-T010-AC-002, P04-S01-T010-AC-003, P04-S01-T010-AC-004 | T012 movement detail may inspect own opening evidence through existing components; S02 implements full protected public lookup/shared marker composition, normal public accepted integration later. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/check/context/result/limits and synchronized records | Applicable local AC/VERIFY rows | Only during authorized implementation, no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S01-T005](#p04-s01-t005) | Before consuming the declared earned output | Implement accepted evidence, replay ordering and coordinator readiness | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T008](#p04-s01-t008) | Before consuming the declared earned output | Post the first fully safe trusted positive opening through the shared coordinator | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T009](#p04-s01-t009) | Before consuming the declared earned output | Qualify real opening rollback, replay, contention and uncertain outcomes | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| T008 complete real opening and T009 required safety qualification | Before consuming opening as auditable fixture | Actual current accepted/rollback/replay/race/driver uncertainty proof with independent oracle | NOT RUN; fixture capability not yet earned | Required current safety gaps block this handoff; no postponed S02 protection | Consume only verified same implementation with source/target/evidence context |
| S02 and normal P05-P13 consumers | Downstream, not a current positive-fixture shortcut | Same code extended for generic kernels/public lookup/markers and actual normal source/full sample/host assertions | Actual atomic receiving association UNBOUND | Keep exact remaining branch owned/open; no duplicate engine or global AS/V PASS | Follow actual central dependencies before first public K dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Inventory-owned operation-history reader/repository/controller and exact GET /api/v1/operations/:operationId route composition | PLANNED | Safe OperationHistory/AcceptedOperation/OpeningHistory and current private source/workspace scope | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| Inventory-owned read-only invariant/evidence helpers reused by existing future D36 operator boundary | PLANNED | Coherent full opening/balance/movement/result/use/lock comparison, no write/repair route or extra store | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| backend/tests/integration/openingHistory.test.ts, openingReconciliation.test.ts; actual API scope/method/privacy tests | PLANNED | Real accepted opening history and independent full matching/raw-state/no-effect oracle | Canonical owner; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement exact current-authorized GET operation history with D30 safe recorded accepted summary and typed own opening lines/reason/reference; no key/digest/raw input/after-balances in DTO.
2. Validate workspace and linked source/product/location/actor fields; foreign/missing ID uses exact safe RESULT_NOT_FOUND/current auth policy and is never proof original noncommit.
3. Use bounded primary majority evidence and coherent observation for composite history/internal original-identity read; no stale cache/secondary or guessed first operation.
4. Keep original historical accepted data separate from current metadata/stock reads; renamed current labels cannot rewrite opening movement/source facts.
5. Provide internal trusted frozen-opening identity reconciliation for operator/caller, reusing T005; public POST lookup/PublicAction/marker integration is S02, opening.post remains excluded.
6. Implement independent read-only coherent opening baseline checks: complete movement sum by tuple equals H, active matching reservations equal R, source/line/operation/result/firstUse/unit/currency lock relations and orphan/zero distinctions.
7. Do not insert movement-history scan into every mutation or create public reconcile/repair/no-effect endpoint; actual D36 complete source/restore scripts and normal commitment populations remain later.
8. Test actual history/HEAD/OPTIONS/method/no-store/current/foreign/missing and raw controls/payload canaries plus real scan no-effect; use independent expected fixture manifests, not service total helper twice.
9. Preserve inconclusive original outcome and scan findings; corruption diagnosis never overwrites balances/effects or clears accepted identities/markers.
10. Run the independent checks below at their stated actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S01-T010-AC-001 | Own accepted history read | Exact safe recorded OperationHistory/OpeningHistory and historical IDs/time/source/null status, no key/digest/private internals | D30 section 13; BR-018 | P04-S01-T010-VERIFY-001 |
| P04-S01-T010-AC-002 | Missing/foreign/method varies | Current protected safe denial/headers/methods and no effect, missing history not original no-effect | AS-010-C01/C06 scoped; V31-13 | P04-S01-T010-VERIFY-002 |
| P04-S01-T010-AC-003 | Independent scan executes | Coherent complete opening H/R/source/effect/result/use/lock invariant result with no repairs or writes | D17 section 10; D36 section 11 supporting | P04-S01-T010-VERIFY-003 |
| P04-S01-T010-AC-004 | Internal/public recovery boundary | Original trusted opening evidence usable; no public opening action/marker/new browser or repair route, full public lookup owner explicit | BR-023; P04 section 3.2 | P04-S01-T010-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S01-T010-VERIFY-001 - Own accepted history read | P04-S01-T010-AC-001; D30 section 13; BR-018 | Actual owner API/real committed opening with independent DTO/recorded-before-current metadata oracle. Inspect actual scripts/paths first and use D34 independent owned context. | Exact safe recorded OperationHistory/OpeningHistory and historical IDs/time/source/null status, no key/digest/private internals | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T010-VERIFY-002 - Missing/foreign/method varies | P04-S01-T010-AC-002; AS-010-C01/C06 scoped; V31-13 | Actual auth/scope/foreign/missing/HEAD/OPTIONS/unsupported/key/privacy cases. Inspect actual scripts/paths first and use D34 independent owned context. | Current protected safe denial/headers/methods and no effect, missing history not original no-effect | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T010-VERIFY-003 - Independent scan executes | P04-S01-T010-AC-003; D17 section 10; D36 section 11 supporting | Actual opening baseline raw aggregation independent of production totals; labeled negative policy/aborted anomaly vectors. Inspect actual scripts/paths first and use D34 independent owned context. | Coherent complete opening H/R/source/effect/result/use/lock invariant result with no repairs or writes | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T010-VERIFY-004 - Internal/public recovery boundary | P04-S01-T010-AC-004; BR-023; P04 section 3.2 | Actual route/Action/PublicAction/graph/write-set review and exact S02 handoff. Inspect actual scripts/paths first and use D34 independent owned context. | Original trusted opening evidence usable; no public opening action/marker/new browser or repair route, full public lookup owner explicit | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | Actual owner/state/context/local AC/procedure/evidence/limits | P04-S01-T010; P04-S01-T010-AC-001, P04-S01-T010-AC-002, P04-S01-T010-AC-003, P04-S01-T010-AC-004 | NOT STARTED; all required checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual S01 contribution/exit/state, retaining S02 and global limits | P04 current source/effect/read/safety gates as applicable | Future implementation only; no sibling update now |
| D37, owning specs, existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/VERIFY/V/evidence and exact discrepancy/blocker | References above; D37 section 14 | No invented task binding, waiver or duplicate tracker |
| Existing Evidence/HANDOFF | Safe source/target/context/procedure/expected/actual/limits and next action | T012 movement detail may inspect own opening evidence through existing components; S02 implements full protected public lookup/shared marker composition, normal public accepted integration later. | Actual execution artifacts only; no placeholder evidence/control file by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P04-S01-T010-AC-001, P04-S01-T010-AC-002, P04-S01-T010-AC-003, P04-S01-T010-AC-004 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P04-S01-T010 and dependencies | All required current checks unrun | Inspect actual consumed prerequisites, claim one authorized task and record context |
| Receiving owner | T012 movement detail may inspect own opening evidence through existing components; S02 implements full protected public lookup/shared marker composition, normal public accepted integration later. | Actual evidence absent; downstream atomic association UNBOUND | Normal source/public/full sample/host branches remain separately open | Hand exact interface/result/limits and concrete next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P04-S01-T011

**Complete real inventory and movement read contracts over auditable stock**

- [ ] P04-S01-T011 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Complete actual canonical inventory/movement APIs over real opening fixtures, authoritative known zeros and full scoped metadata without page sums, duplicate models or future-source stubs.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Complete actual canonical inventory/movement APIs over real opening fixtures, authoritative known zeros and full scoped metadata without page sums, duplicate models or future-source stubs. | FR-INV-001/002/003; BR-001/002; NFR-003/007; AS-013-C01/C07 and AS-017-C06 supporting; V31-14/V34-13 |
| Exact consumed contracts | D17 sections 3-4/8; D14 section 7; D23; D29 read models; D30 sections 5/12; D31 section 16.1 | D17/D29/D30/D31 retain authority |
| Remaining boundary | T012 uses real read APIs; full normal receipt/reservation/transit/count populations, dashboard/report/CSV/workload qualification remain later on the same implementation. | P04 sections 3.2/6/12; central schedule |
| Current authoring | Definition only; no application/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-001/002/003; BR-001/002; NFR-003/007; AS-013-C01/C07 and AS-017-C06 supporting; V31-14/V34-13 | D17 sections 3-4/8; D14 section 7; D23; D29 read models; D30 sections 5/12; D31 section 16.1 | Independent scoped assertions below | P04-S01-T011-AC-001, P04-S01-T011-AC-002, P04-S01-T011-AC-003, P04-S01-T011-AC-004 | T012 uses real read APIs; full normal receipt/reservation/transit/count populations, dashboard/report/CSV/workload qualification remain later on the same implementation. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/check/context/result/limits and synchronized records | Applicable local AC/VERIFY rows | Only during authorized implementation, no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S01-T002](#p04-s01-t002) | Before consuming the declared earned output | Implement exact inventory schemas, arithmetic and persistence mappings | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T003](#p04-s01-t003) | Before consuming the declared earned output | Implement strict canonical intent and frozen opening descriptors | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T008](#p04-s01-t008) | Before consuming the declared earned output | Post the first fully safe trusted positive opening through the shared coordinator | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T009](#p04-s01-t009) | Before consuming the declared earned output | Qualify real opening rollback, replay, contention and uncertain outcomes | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| T008 complete real opening and T009 required safety qualification | Before consuming opening as auditable fixture | Actual current accepted/rollback/replay/race/driver uncertainty proof with independent oracle | NOT RUN; fixture capability not yet earned | Required current safety gaps block this handoff; no postponed S02 protection | Consume only verified same implementation with source/target/evidence context |
| S02 and normal P05-P13 consumers | Downstream, not a current positive-fixture shortcut | Same code extended for generic kernels/public lookup/markers and actual normal source/full sample/host assertions | Actual atomic receiving association UNBOUND | Keep exact remaining branch owned/open; no duplicate engine or global AS/V PASS | Follow actual central dependencies before first public K dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/inventory/inventory.public.ts, inventory.routes.ts, inventory.controller.ts, inventory.mapper.ts, owned read repositories/services/listInventory.ts, listMovements.ts, getMovement.ts | PLANNED/reuse actual P03 narrow reads | Exact complete finite InventoryQuery/MovementQuery/rows/summary/meta/error/method contract | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| Canonical product/location and purchasing/transfers read collaborators as needed | PLANNED/reuse owners | Full real required context queries, no business writers or hardcoded no-incoming/transit success | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| backend/tests/integration/inventoryReads.test.ts, movementReads.test.ts; independent query/date/group/projection tests | PLANNED | Real opening-populated and known-zero/filter/page/count/primary observation oracle | Canonical owner; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect/reuse actual P03 read code; complete exact GET /inventory,/movements and /movements/:id in one canonical owner, no parallel read model or unbounded detail arrays.
2. Validate trusted workspace/product/warehouse/bin and parent relationships, finite q/state/lowStock/allowlisted sorts/pagination and exact movement type/date query semantics; never silently broaden invalid context.
3. Emit real balance rows including durable zeros and active warehouseZero/binZero only after all required queries succeed; exact real/null IDs/revisions/displayKey and no simultaneous redundant warehouse summary/persisted rows for same pair.
4. Default active and explicit archived/all meanings follow D30; no derived archived zeros, unexpected archived nonzero H/R DATA_INTEGRITY; setup/no products/no matches/unknown failure distinct.
5. Observe rows, all matching counts, visible-group full-match totals and separate warehouseContext at one bounded primary snapshot/majority read,5s budget; later page/refetch is new observation.
6. Use exact group product/unit key and bounded output; no unlike-unit headline/page-derived quantity or count. Full active product/warehouse available<=threshold before display bin narrowing.
7. Incoming is eligible open purchase quantity and transit is separate accepted transfer context, unavailable at destination. Query actual canonical owners even when empty; failure not zero/per-bin repeated expectation.
8. Movements use affected warehouse/bin and immutable recorded product/location/source/leg/reason/actor/time; sort/date/range in workspace timezone, no reservation/picking/closure pseudo-contribution.
9. Build independent exact26 matching movement fixture through qualified bounded openings with required older/other-warehouse/foreign exclusions under controlled trusted test clock; no inserted fake movements or production clock override.
10. Test actual API/DB scope/search 25+1/max 100/beyond-page/group/known-zero/error/read-no-effect plus independent boundary/query/negative-leg/threshold/incoming-transit vectors; actual normal populations remain P05/P08/P10/P12.
11. Revalidate API no-store/HEAD/OPTIONS/error/metadata constraints and raw Long/BigInt serialization; no report/dashboard/CSV implementation implied.
12. Run the independent checks below at their stated actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S01-T011-AC-001 | Actual inventory data returned | Exact scoped real opening/known-zero/setup rows, H/R/A/null IDs and no read-side materialization or failure-as-zero | FR-INV-001; AS-017-C06 supporting | P04-S01-T011-VERIFY-001 |
| P04-S01-T011-AC-002 | Full metadata/threshold/context | Correct all matching count/visible-group totals/low-stock before bins and separate actual queried incoming/transit | FR-INV-002; AS-013-C01 supporting | P04-S01-T011-VERIFY-002 |
| P04-S01-T011-AC-003 | Movement/date/filter history | Exact affected-location immutable opening rows/source labels/query ordering/time bounds and 26 matching full count | FR-INV-003; AS-013-C07 supporting | P04-S01-T011-VERIFY-003 |
| P04-S01-T011-AC-004 | Coherent read/security/error | One bounded primary observation, finite validated method/query/scope/errors, archived anomaly not hidden or inaccessible count leak | V31-14/V31-13; D30/D31 | P04-S01-T011-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S01-T011-VERIFY-001 - Actual inventory data returned | P04-S01-T011-AC-001; FR-INV-001; AS-017-C06 supporting | Real isolated API/DB and independent frozen stock/row/identity/no-effect oracle. Inspect actual scripts/paths first and use D34 independent owned context. | Exact scoped real opening/known-zero/setup rows, H/R/A/null IDs and no read-side materialization or failure-as-zero | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T011-VERIFY-002 - Full metadata/threshold/context | P04-S01-T011-AC-002; FR-INV-002; AS-013-C01 supporting | Independent group/query/threshold/current empty-source oracle plus injected required-read failure; normal populated sources later. Inspect actual scripts/paths first and use D34 independent owned context. | Correct all matching count/visible-group totals/low-stock before bins and separate actual queried incoming/transit | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T011-VERIFY-003 - Movement/date/filter history | P04-S01-T011-AC-003; FR-INV-003; AS-013-C07 supporting | Real bounded-opening fixture with independent included IDs/order/calendar/meta assertions, no export claim. Inspect actual scripts/paths first and use D34 independent owned context. | Exact affected-location immutable opening rows/source labels/query ordering/time bounds and 26 matching full count | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T011-VERIFY-004 - Coherent read/security/error | P04-S01-T011-AC-004; V31-14/V31-13; D30/D31 | Actual posting-between-internal-read/failure/foreign/wrong-parent/maxpage/HEAD/OPTIONS and independent typed projections. Inspect actual scripts/paths first and use D34 independent owned context. | One bounded primary observation, finite validated method/query/scope/errors, archived anomaly not hidden or inaccessible count leak | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | Actual owner/state/context/local AC/procedure/evidence/limits | P04-S01-T011; P04-S01-T011-AC-001, P04-S01-T011-AC-002, P04-S01-T011-AC-003, P04-S01-T011-AC-004 | NOT STARTED; all required checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual S01 contribution/exit/state, retaining S02 and global limits | P04 current source/effect/read/safety gates as applicable | Future implementation only; no sibling update now |
| D37, owning specs, existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/VERIFY/V/evidence and exact discrepancy/blocker | References above; D37 section 14 | No invented task binding, waiver or duplicate tracker |
| Existing Evidence/HANDOFF | Safe source/target/context/procedure/expected/actual/limits and next action | T012 uses real read APIs; full normal receipt/reservation/transit/count populations, dashboard/report/CSV/workload qualification remain later on the same implementation. | Actual execution artifacts only; no placeholder evidence/control file by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P04-S01-T011-AC-001, P04-S01-T011-AC-002, P04-S01-T011-AC-003, P04-S01-T011-AC-004 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P04-S01-T011 and dependencies | All required current checks unrun | Inspect actual consumed prerequisites, claim one authorized task and record context |
| Receiving owner | T012 uses real read APIs; full normal receipt/reservation/transit/count populations, dashboard/report/CSV/workload qualification remain later on the same implementation. | Actual evidence absent; downstream atomic association UNBOUND | Normal source/public/full sample/host branches remain separately open | Hand exact interface/result/limits and concrete next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P04-S01-T012

**Build actual inventory, movement list and movement-detail screens**

- [ ] P04-S01-T012 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Deliver the three actual private read routes with authoritative quantities/context, immutable source detail, exact URL/query behavior and honest zero/error/refresh states.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Deliver the three actual private read routes with authoritative quantities/context, immutable source detail, exact URL/query behavior and honest zero/error/refresh states. | FR-INV-001/002/003; FR-APP-001/002; NFR-006/007/008; AS-017-C06/C07/C08/C09 |
| Exact consumed contracts | D17 section 11; D07; D26/D27; D28 sections 6/9/13; D30 read/history DTOs | D17/D29/D30/D31 retain authority |
| Remaining boundary | T013 qualifies required current UI/browser/AT and API lanes; no full public posting/recovery consumer or new opening owner UI is claimed. | P04 sections 3.2/6/12; central schedule |
| Current authoring | Definition only; no application/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-001/002/003; FR-APP-001/002; NFR-006/007/008; AS-017-C06/C07/C08/C09 | D17 section 11; D07; D26/D27; D28 sections 6/9/13; D30 read/history DTOs | Independent scoped assertions below | P04-S01-T012-AC-001, P04-S01-T012-AC-002, P04-S01-T012-AC-003, P04-S01-T012-AC-004 | T013 qualifies required current UI/browser/AT and API lanes; no full public posting/recovery consumer or new opening owner UI is claimed. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/check/context/result/limits and synchronized records | Applicable local AC/VERIFY rows | Only during authorized implementation, no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S01-T010](#p04-s01-t010) | Before consuming the declared earned output | Implement safe own-opening history and independent read-only reconciliation | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T011](#p04-s01-t011) | Before consuming the declared earned output | Complete real inventory and movement read contracts over auditable stock | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| T008 complete real opening and T009 required safety qualification | Before consuming opening as auditable fixture | Actual current accepted/rollback/replay/race/driver uncertainty proof with independent oracle | NOT RUN; fixture capability not yet earned | Required current safety gaps block this handoff; no postponed S02 protection | Consume only verified same implementation with source/target/evidence context |
| S02 and normal P05-P13 consumers | Downstream, not a current positive-fixture shortcut | Same code extended for generic kernels/public lookup/markers and actual normal source/full sample/host assertions | Actual atomic receiving association UNBOUND | Keep exact remaining branch owned/open; no duplicate engine or global AS/V PASS | Follow actual central dependencies before first public K dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/inventory/api.ts, queryKeys.ts, queries.ts and inventory table/filter/context components | PLANNED | Real finite stock-query/row/group/known-zero/current scope consumers | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| frontend/src/features/movements/api.ts, queryKeys.ts, queries.ts and list/detail/source components; frontend/src/pages/inventory/InventoryPage.tsx, pages/movements/MovementsPage.tsx, MovementDetailPage.tsx | PLANNED | Exact /app/inventory,/app/movements,/:movementId thin routes and existing protected source/history readers | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| frontend/tests/inventory/InventoryViews.test.tsx; tests/e2e/inventoryAndMovements.spec.ts | PLANNED | Actual backend/DB/URL/units/source/empty/error/keyboard/access lifecycle assertions | Canonical owner; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Wire exact three D28 routes under Inventory to actual P02 access/query/transport/semantic table/filter/feedback primitives and T010/T011 reads.
2. Use validated URL q/product/warehouse/bin/state/low-stock/sort/page and movement type/date mappings, default 25/max 100, 300 ms IME-safe search/reset/back-forward; incompatible bin/parent context never hidden/fallback.
3. Display physical H/reserved/available with product unit and separate nonadditive warehouse incoming/transit; visible-group full-match total caption/meta and no unlike-unit/page-sum headline.
4. Distinguish persisted zero from derived known zero, no warehouse/no product/no matches/loading/offline/error/stale/refetch failure. Failed or disabled query cannot become zero stock.
5. Movement detail shows immutable signed quantity/unit/affected and counterpart context/source/recorded labels/reason/time/actor; current master labels separately labeled.
6. For opening source, inspect exact own OperationHistory through an existing safe detail component/API read; do not invent /app/opening or /app/operations route, posting form or public opening lookup.
7. Keep query scope/private-demo/epochs and source-link destination IDs correct; no optimistic stock, editable quantity cell, persistent private payload or second client inventory engine.
8. Accepted operation history remains accepted when a current read refresh fails; late private/other-filter replies/toasts/navigation cannot repopulate retired context.
9. Run real API/browser/request/DB/keyboard/filter/date/route-reload/read-error/source-link cases; actual marker/normal public K posting UI remains S02 and its later normal consumer.
10. Run the independent checks below at their stated actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S01-T012-AC-001 | Three routes navigated | Actual authorized inventory/list/detail and direct/reload/history/URL/back-forward behavior, no GET stock effect | AS-017-C06/C07; D28 | P04-S01-T012-VERIFY-001 |
| P04-S01-T012-AC-002 | Quantities/context/states rendered | Exact authoritative H/R/A/unit/group caption/known-zero and separate incoming/transit, failed read not zero | FR-INV-001/002; NFR-007 | P04-S01-T012-VERIFY-002 |
| P04-S01-T012-AC-003 | Immutable movement/source inspected | Recorded signs/source/reason/provenance/current labels and safe own opening-history read without new route/mutation | FR-INV-003; BR-018 | P04-S01-T012-VERIFY-003 |
| P04-S01-T012-AC-004 | Scope/refresh/keyboard lifetimes | Correct query/epoch/keyboard/focus/error/stale states, accepted history not reversed by refresh failure | AS-017-C07/C08/C09; AS-010-C05 | P04-S01-T012-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S01-T012-VERIFY-001 - Three routes navigated | P04-S01-T012-AC-001; AS-017-C06/C07; D28 | Real isolated app/API/DB with independent IDs/query/route/result oracle. Inspect actual scripts/paths first and use D34 independent owned context. | Actual authorized inventory/list/detail and direct/reload/history/URL/back-forward behavior, no GET stock effect | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T012-VERIFY-002 - Quantities/context/states rendered | P04-S01-T012-AC-002; FR-INV-001/002; NFR-007 | Actual opening/read-failure/setup fixtures and independent request/DOM/data assertions. Inspect actual scripts/paths first and use D34 independent owned context. | Exact authoritative H/R/A/unit/group caption/known-zero and separate incoming/transit, failed read not zero | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T012-VERIFY-003 - Immutable movement/source inspected | P04-S01-T012-AC-003; FR-INV-003; BR-018 | Actual detail/API/backend and source-link/privacy/allowed route observations. Inspect actual scripts/paths first and use D34 independent owned context. | Recorded signs/source/reason/provenance/current labels and safe own opening-history read without new route/mutation | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T012-VERIFY-004 - Scope/refresh/keyboard lifetimes | P04-S01-T012-AC-004; AS-017-C07/C08/C09; AS-010-C05 | Actual browser/delayed read/access transition plus captured-context component assertions. Inspect actual scripts/paths first and use D34 independent owned context. | Correct query/epoch/keyboard/focus/error/stale states, accepted history not reversed by refresh failure | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | Actual owner/state/context/local AC/procedure/evidence/limits | P04-S01-T012; P04-S01-T012-AC-001, P04-S01-T012-AC-002, P04-S01-T012-AC-003, P04-S01-T012-AC-004 | NOT STARTED; all required checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual S01 contribution/exit/state, retaining S02 and global limits | P04 current source/effect/read/safety gates as applicable | Future implementation only; no sibling update now |
| D37, owning specs, existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/VERIFY/V/evidence and exact discrepancy/blocker | References above; D37 section 14 | No invented task binding, waiver or duplicate tracker |
| Existing Evidence/HANDOFF | Safe source/target/context/procedure/expected/actual/limits and next action | T013 qualifies required current UI/browser/AT and API lanes; no full public posting/recovery consumer or new opening owner UI is claimed. | Actual execution artifacts only; no placeholder evidence/control file by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P04-S01-T012-AC-001, P04-S01-T012-AC-002, P04-S01-T012-AC-003, P04-S01-T012-AC-004 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P04-S01-T012 and dependencies | All required current checks unrun | Inspect actual consumed prerequisites, claim one authorized task and record context |
| Receiving owner | T013 qualifies required current UI/browser/AT and API lanes; no full public posting/recovery consumer or new opening owner UI is claimed. | Actual evidence absent; downstream atomic association UNBOUND | Normal source/public/full sample/host branches remain separately open | Hand exact interface/result/limits and concrete next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P04-S01-T013

**Qualify complete current sprint contracts, APIs, UI and safe fixture evidence**

- [ ] P04-S01-T013 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Run all required current safe opening/read/API/browser/accessibility/resource checks with independent oracles and honest layer limits, fixing introduced failures before S02 handoff.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Run all required current safe opening/read/API/browser/accessibility/resource checks with independent oracles and honest layer limits, fixing introduced failures before S02 handoff. | FR-INV-001..004; NFR-003..009/011/012/014/017/018; AS-005/AS-009/AS-010/AS-015/AS-016 scoped; AS-017-C06/C07..C10; V31-01/V31-05/V31-06/V31-09/V31-15/V31-17; V34-07/V34-13/V34-21 |
| Exact consumed contracts | P04 sections 3/8-9; D17 section 12; D34 sections 4-13/16-17; D35; Evidence/README | D17/D29/D30/D31 retain authority |
| Remaining boundary | T014 reconciles only earned S01 capability. S02 and each normal source/public marker/seed/report/host/recovery consumer still have their required real assertions. | P04 sections 3.2/6/12; central schedule |
| Current authoring | Definition only; no application/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-INV-001..004; NFR-003..009/011/012/014/017/018; AS-005/AS-009/AS-010/AS-015/AS-016 scoped; AS-017-C06/C07..C10; V31-01/V31-05/V31-06/V31-09/V31-15/V31-17; V34-07/V34-13/V34-21 | P04 sections 3/8-9; D17 section 12; D34 sections 4-13/16-17; D35; Evidence/README | Independent scoped assertions below | P04-S01-T013-AC-001, P04-S01-T013-AC-002, P04-S01-T013-AC-003, P04-S01-T013-AC-004 | T014 reconciles only earned S01 capability. S02 and each normal source/public marker/seed/report/host/recovery consumer still have their required real assertions. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/check/context/result/limits and synchronized records | Applicable local AC/VERIFY rows | Only during authorized implementation, no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S01-T001](#p04-s01-t001) | Before consuming the declared earned output | Verify actual product/location, runner and owned fixture prerequisites | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T002](#p04-s01-t002) | Before consuming the declared earned output | Implement exact inventory schemas, arithmetic and persistence mappings | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T003](#p04-s01-t003) | Before consuming the declared earned output | Implement strict canonical intent and frozen opening descriptors | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T004](#p04-s01-t004) | Before consuming the declared earned output | Complete the bounded Core transaction runner needed before opening | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T005](#p04-s01-t005) | Before consuming the declared earned output | Implement accepted evidence, replay ordering and coordinator readiness | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T006](#p04-s01-t006) | Before consuming the declared earned output | Implement current opening master, unit, currency and virginity guards | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T007](#p04-s01-t007) | Before consuming the declared earned output | Implement guarded first-row, positive intake and immutable opening effects | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T008](#p04-s01-t008) | Before consuming the declared earned output | Post the first fully safe trusted positive opening through the shared coordinator | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T009](#p04-s01-t009) | Before consuming the declared earned output | Qualify real opening rollback, replay, contention and uncertain outcomes | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T010](#p04-s01-t010) | Before consuming the declared earned output | Implement safe own-opening history and independent read-only reconciliation | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T011](#p04-s01-t011) | Before consuming the declared earned output | Complete real inventory and movement read contracts over auditable stock | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T012](#p04-s01-t012) | Before consuming the declared earned output | Build actual inventory, movement list and movement-detail screens | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| T008 complete real opening and T009 required safety qualification | Before consuming opening as auditable fixture | Actual current accepted/rollback/replay/race/driver uncertainty proof with independent oracle | NOT RUN; fixture capability not yet earned | Required current safety gaps block this handoff; no postponed S02 protection | Consume only verified same implementation with source/target/evidence context |
| S02 and normal P05-P13 consumers | Downstream, not a current positive-fixture shortcut | Same code extended for generic kernels/public lookup/markers and actual normal source/full sample/host assertions | Actual atomic receiving association UNBOUND | Keep exact remaining branch owned/open; no duplicate engine or global AS/V PASS | Follow actual central dependencies before first public K dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Affected canonical contracts/inventory/runner/master-read/frontend source and tests T002-T012; actual scripts and resolved client graph | PLANNED preceding output | Required relevant type/build/unit/API/replica/browser checks and exact defect fixes | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| Existing tests/support owned target/barrier/clock/fault/process resources and tests/e2e/inventoryAccessibility.spec.ts/manual AT/style procedures | PLANNED | Real current matrix and exact evidence context, not a production fixture endpoint | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| Actual task-owned Evidence artifacts under existing README rules | No runtime evidence at authoring | Source/target/environment/procedure/expected/actual/limits, failures retained | Canonical owner; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual manifests/lockfile/scripts/source/evidence; run relevant format/lint/typecheck/build/unit/integration/browser nonempty assertions, reuse valid unchanged producer proof.
2. Review T003-T009 safety readiness and actual accepted opening proofs before any fixture consumption. Required current failure remains open, not postponed to S02.
3. Run exact canonical/scalar/BSON/index/closed field/privileged/header/error/method/no-store/security/current access/foreign/wrong-parent/demo-write denial corpus and private bundle/log/storage privacy.
4. Reuse/extend real same-key/first-row/metadata/unit/location/settings/race/fault/restart/late-command evidence only when unchanged and valid; record actual driver outcomes and scope, not mocked label as DB proof.
5. Qualify actual opening history/independent coherent scan and inventory/movement read/snapshot/count/group/filter/date/known-zero/archived/anomaly/failure assertions over legitimate bounded openings.
6. Run actual three routes and affected existing product/location consumers for truthful source/stock/filter/setup/stale/error/accepted-history-refresh/private epoch behavior.
7. Cover stable supported Windows Chrome/Edge/Firefox and matching Playwright Chromium/Firefox/WebKit, applicable 320x800/390x844/768x1024/1024x768/1440x900, each actual screen at least 390/1440; Chromium/WebKit 390x844 portrait/landscape touch emulation labeled.
8. Use real keyboard/NVDA+Edge for navigation/table/filter/date/source/error/status/focus; measure contrast, 200% text/browser zoom, 320 CSS reflow, user spacing, forced colors/reduced motion and reachable controls. Missing required current lane stays NOT RUN.
9. Record real OS/browser/channel/binary/DPR/viewport/input/AT/timezone/driver/schema/target/oracle/layer/date/source or worktree context; component/abort-only/emulation not normal accepted action/native-device/host proof.
10. Measure required current 5s read/2s internal evidence and safe runner/client/cleanup budgets at real topology where applicable; full representative W34-R/CSV/deployed proxy/restore/native extension remains its exact later owner.
11. Capture/quiesce/reconcile uncertain effects before cleanup and revalidate independent owned target/app/resource/path. Preserve unsafe unsettled evidence for investigation, never delete it to claim rollback.
12. Retain exact S02 generic primitive/lookup/client mechanism and P05-P13 source/full sample/host requirements; no AS family/global phase/release pass from opening fixture.
13. Run the independent checks below at their stated actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S01-T013-AC-001 | Required graph/contracts/API/DB corpus runs | Exact current nonempty source/constraint/canonical/security/opening/read checks pass or remain required open | V31-01/05/06/09/15; V34-07/13 | P04-S01-T013-VERIFY-001 |
| P04-S01-T013-AC-002 | Current real safety evidence valid | Opening atomic/replay/race/driver/restart/deadline/late ownership results preserve exact context/limits; no silent S02 deferral | SG-04; P04 exits008..017 supporting | P04-S01-T013-VERIFY-002 |
| P04-S01-T013-AC-003 | Actual UI/read and initial matrix | Real three screens/context/states/links and required engines/viewports/keyboard/NVDA/style pass current scope | AS-017-C06/C07..C10; D34 section 13 | P04-S01-T013-VERIFY-003 |
| P04-S01-T013-AC-004 | Privacy/resources/proof boundaries | No payload/key/session/public leak, unsafe target/cleanup or fake source/native/host result; next real consumers explicitly unqualified | NFR-012/014/018; Evidence/D37 | P04-S01-T013-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S01-T013-VERIFY-001 - Required graph/contracts/API/DB corpus runs | P04-S01-T013-AC-001; V31-01/05/06/09/15; V34-07/13 | Actual inspected scripts/installed metadata/API/DB/independent oracle and safe target. Inspect actual scripts/paths first and use D34 independent owned context. | Exact current nonempty source/constraint/canonical/security/opening/read checks pass or remain required open | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T013-VERIFY-002 - Current real safety evidence valid | P04-S01-T013-AC-002; SG-04; P04 exits008..017 supporting | Actual T009 evidence reuse/source check and affected reruns, retained FAIL history. Inspect actual scripts/paths first and use D34 independent owned context. | Opening atomic/replay/race/driver/restart/deadline/late ownership results preserve exact context/limits; no silent S02 deferral | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T013-VERIFY-003 - Actual UI/read and initial matrix | P04-S01-T013-AC-003; AS-017-C06/C07..C10; D34 section 13 | Actual app/API/browser/manual AT/computed observations with versions and limitations. Inspect actual scripts/paths first and use D34 independent owned context. | Real three screens/context/states/links and required engines/viewports/keyboard/NVDA/style pass current scope | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T013-VERIFY-004 - Privacy/resources/proof boundaries | P04-S01-T013-AC-004; NFR-012/014/018; Evidence/D37 | Actual graph/log/storage/resource/evidence/context review and precise remaining assertions. Inspect actual scripts/paths first and use D34 independent owned context. | No payload/key/session/public leak, unsafe target/cleanup or fake source/native/host result; next real consumers explicitly unqualified | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | Actual owner/state/context/local AC/procedure/evidence/limits | P04-S01-T013; P04-S01-T013-AC-001, P04-S01-T013-AC-002, P04-S01-T013-AC-003, P04-S01-T013-AC-004 | NOT STARTED; all required checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual S01 contribution/exit/state, retaining S02 and global limits | P04 current source/effect/read/safety gates as applicable | Future implementation only; no sibling update now |
| D37, owning specs, existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/VERIFY/V/evidence and exact discrepancy/blocker | References above; D37 section 14 | No invented task binding, waiver or duplicate tracker |
| Existing Evidence/HANDOFF | Safe source/target/context/procedure/expected/actual/limits and next action | T014 reconciles only earned S01 capability. S02 and each normal source/public marker/seed/report/host/recovery consumer still have their required real assertions. | Actual execution artifacts only; no placeholder evidence/control file by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P04-S01-T013-AC-001, P04-S01-T013-AC-002, P04-S01-T013-AC-003, P04-S01-T013-AC-004 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P04-S01-T013 and dependencies | All required current checks unrun | Inspect actual consumed prerequisites, claim one authorized task and record context |
| Receiving owner | T014 reconciles only earned S01 capability. S02 and each normal source/public marker/seed/report/host/recovery consumer still have their required real assertions. | Actual evidence absent; downstream atomic association UNBOUND | Normal source/public/full sample/host branches remain separately open | Hand exact interface/result/limits and concrete next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P04-S01-T014

**Reconcile S01 evidence and hand the safe mechanism to S02**

- [ ] P04-S01-T014 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Reconcile actual current sprint source, assertions, evidence and records and hand exact verified opening/balance/read/coordinator capability plus remaining S02/normal-source obligations to the next authorized task.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Included | Reconcile actual current sprint source, assertions, evidence and records and hand exact verified opening/balance/read/coordinator capability plus remaining S02/normal-source obligations to the next authorized task. | NFR-018; AS-018-C07; P04-EXIT-007..021 contribution; SG-04 |
| Exact consumed contracts | P04 sections 8-12; master/schedule/protocol; D37 section 14; existing PROGRESS/HANDOFF/DEC/BLK/Evidence | D17/D29/D30/D31 retain authority |
| Remaining boundary | Actual next authorized dependency-ready task or precise planned S02 UNBOUND locator/context; all later normal-source, full sample, public and host/recovery requirements remain separately earned. | P04 sections 3.2/6/12; central schedule |
| Current authoring | Definition only; no application/control/evidence action | Only requested Markdown authorized |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C07; P04-EXIT-007..021 contribution; SG-04 | P04 sections 8-12; master/schedule/protocol; D37 section 14; existing PROGRESS/HANDOFF/DEC/BLK/Evidence | Independent scoped assertions below | P04-S01-T014-AC-001, P04-S01-T014-AC-002, P04-S01-T014-AC-003, P04-S01-T014-AC-004 | Actual next authorized dependency-ready task or precise planned S02 UNBOUND locator/context; all later normal-source, full sample, public and host/recovery requirements remain separately earned. |
| NFR-018; AS-018-C07 | Protocol; D37 section 14; Evidence/README | Actual source/check/context/result/limits and synchronized records | Applicable local AC/VERIFY rows | Only during authorized implementation, no sibling update now |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P04-S01-T001](#p04-s01-t001) | Before consuming the declared earned output | Verify actual product/location, runner and owned fixture prerequisites | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T002](#p04-s01-t002) | Before consuming the declared earned output | Implement exact inventory schemas, arithmetic and persistence mappings | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T003](#p04-s01-t003) | Before consuming the declared earned output | Implement strict canonical intent and frozen opening descriptors | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T004](#p04-s01-t004) | Before consuming the declared earned output | Complete the bounded Core transaction runner needed before opening | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T005](#p04-s01-t005) | Before consuming the declared earned output | Implement accepted evidence, replay ordering and coordinator readiness | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T006](#p04-s01-t006) | Before consuming the declared earned output | Implement current opening master, unit, currency and virginity guards | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T007](#p04-s01-t007) | Before consuming the declared earned output | Implement guarded first-row, positive intake and immutable opening effects | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T008](#p04-s01-t008) | Before consuming the declared earned output | Post the first fully safe trusted positive opening through the shared coordinator | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T009](#p04-s01-t009) | Before consuming the declared earned output | Qualify real opening rollback, replay, contention and uncertain outcomes | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T010](#p04-s01-t010) | Before consuming the declared earned output | Implement safe own-opening history and independent read-only reconciliation | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T011](#p04-s01-t011) | Before consuming the declared earned output | Complete real inventory and movement read contracts over auditable stock | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T012](#p04-s01-t012) | Before consuming the declared earned output | Build actual inventory, movement list and movement-detail screens | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| [P04-S01-T013](#p04-s01-t013) | Before consuming the declared earned output | Qualify complete current sprint contracts, APIs, UI and safe fixture evidence | NONE RECORDED; NOT RUN | Inspect actual source and required assertions at that task's stated layer | Do not infer future positive opening/public/host proof from prerequisite readiness |
| T008 complete real opening and T009 required safety qualification | Before consuming opening as auditable fixture | Actual current accepted/rollback/replay/race/driver uncertainty proof with independent oracle | NOT RUN; fixture capability not yet earned | Required current safety gaps block this handoff; no postponed S02 protection | Consume only verified same implementation with source/target/evidence context |
| S02 and normal P05-P13 consumers | Downstream, not a current positive-fixture shortcut | Same code extended for generic kernels/public lookup/markers and actual normal source/full sample/host assertions | Actual atomic receiving association UNBOUND | Keep exact remaining branch owned/open; no duplicate engine or global AS/V PASS | Follow actual central dependencies before first public K dispatch |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| This sprint, P04 parent phase, Documents/37_Requirements_Traceability_Matrix.md and existing Implementation/PROGRESS.md, HANDOFF.md, DECISIONS_LOG.md, BLOCKERS_AND_OPEN_QUESTIONS.md | Existing docs | Actual implementation record updates only, no sibling update by this authoring request | Canonical owner; reuse actual equivalent and exact consumer boundary below |
| Actual safe task evidence and receiving shared coordinator/runner/primitive/read interfaces | Runtime evidence absent; S02 atomic associations UNBOUND until authored | Source/revision-or-worktree/target/layer/check/result/limitations and exact next action | Canonical owner; reuse actual equivalent and exact consumer boundary below |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual T001-T013 required scope/results and sprint exits; this review does not require its own prior DONE or whole P04 completion as entry.
2. Reconcile exact storage/wire/canonical/runner/current control/opening/effect/lookup/read/UI/source boundaries; resolve material conflicts in owning specs/DEC/BLK during authorized implementation.
3. Bind real requirement/AS/task/local AC/VERIFY/V/source/target/layer/safe artifact in D37 section 14, preserving prior failures and every later unqualified branch.
4. Derive sprint index/phase/PROGRESS from actual records; S01 completion is not P04 phase completion, full normal source/scenario/sample/release pass.
5. Update existing HANDOFF with actual branch/worktree/task, completed/pending assertions, exact missing target/capability/outcome uncertainty and next ready action.
6. Hand planned S02 the same safe code and real opening/stock/read oracle plus precise generic primitive/accepted public lookup/shared marker/recovery/fault/limit assertions still owned there; never replace a temporary engine.
7. Keep P05/P06/P08/P09 hard S02 dependencies, required contacts/locations, first real public K marker/accepted HTTP lookup integration and full own source/effect/race checks explicit.
8. Keep full no-opening proposal oracle, return-to-zero/count/reservation/transit/frozen source histories, D32 full seed and public/host/restore obligations assigned/open.
9. Only close task/sprint when required actual code/check/evidence/records agree; no automatic S02 document/task generation, operational apply or global phase/release claim.
10. Run the independent checks below at their stated actual layer; retain failures and limits. During authorized implementation only, update this task and affected existing phase/progress/traceability/evidence/handoff records.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P04-S01-T014-AC-001 | S01 records agree | Actual implementation/local checks/checkbox/index/phase contribution/PROGRESS and scope consistent, required gaps open | AS-018-C07; completion rule | P04-S01-T014-VERIFY-001 |
| P04-S01-T014-AC-002 | Traceability/evidence truthful | Exact source/AS/task/AC/VERIFY/V/context/actual artifact and retained failure history bound | D37 section 14; Evidence/README | P04-S01-T014-VERIFY-002 |
| P04-S01-T014-AC-003 | S02 consumer assessed | Same safe coordinator/runner/code and genuine opening oracle with precise missing generic work and actual task or UNBOUND locator | Master/schedule/SG-04; P04 section 12 | P04-S01-T014-VERIFY-003 |
| P04-S01-T014-AC-004 | Later obligations retained | Current core proof not normal reservation/receipt/ship/count/seed/public/host acceptance; actual first K integration gated | NFR-018; P04 section 3.2 | P04-S01-T014-VERIFY-004 |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P04-S01-T014-VERIFY-001 - S01 records agree | P04-S01-T014-AC-001; AS-018-C07; completion rule | Independent actual source/task/check/exit/control-record comparison. Inspect actual scripts/paths first and use D34 independent owned context. | Actual implementation/local checks/checkbox/index/phase contribution/PROGRESS and scope consistent, required gaps open | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T014-VERIFY-002 - Traceability/evidence truthful | P04-S01-T014-AC-002; D37 section 14; Evidence/README | Inspect real artifact/source/worktree/target/layer/privacy/bindings. Inspect actual scripts/paths first and use D34 independent owned context. | Exact source/AS/task/AC/VERIFY/V/context/actual artifact and retained failure history bound | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T014-VERIFY-003 - S02 consumer assessed | P04-S01-T014-AC-003; Master/schedule/SG-04; P04 section 12 | Inspect real receiving record/interface/evidence, no invented external atomic ID. Inspect actual scripts/paths first and use D34 independent owned context. | Same safe coordinator/runner/code and genuine opening oracle with precise missing generic work and actual task or UNBOUND locator | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |
| P04-S01-T014-VERIFY-004 - Later obligations retained | P04-S01-T014-AC-004; NFR-018; P04 section 3.2 | Review exact remaining consumer/assertion map, no automatic next work/full phase PASS. Inspect actual scripts/paths first and use D34 independent owned context. | Current core proof not normal reservation/receipt/ship/count/seed/public/host acceptance; actual first K integration gated | NOT RUN | NONE RECORDED; no executing revision/environment/date | Planned procedure. Prerequisite policy/abort-only/no-op/read proof is not accepted opening; T008/T009 own its real proof. Normal public source/marker/host scope remains separately qualified. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived index | Actual owner/state/context/local AC/procedure/evidence/limits | P04-S01-T014; P04-S01-T014-AC-001, P04-S01-T014-AC-002, P04-S01-T014-AC-003, P04-S01-T014-AC-004 | NOT STARTED; all required checks NOT RUN; NONE RECORDED |
| Parent phase and existing PROGRESS | Derive actual S01 contribution/exit/state, retaining S02 and global limits | P04 current source/effect/read/safety gates as applicable | Future implementation only; no sibling update now |
| D37, owning specs, existing DECISIONS_LOG/BLOCKERS_AND_OPEN_QUESTIONS | Bind actual requirement/AS/task/AC/VERIFY/V/evidence and exact discrepancy/blocker | References above; D37 section 14 | No invented task binding, waiver or duplicate tracker |
| Existing Evidence/HANDOFF | Safe source/target/context/procedure/expected/actual/limits and next action | Actual next authorized dependency-ready task or precise planned S02 UNBOUND locator/context; all later normal-source, full sample, public and host/recovery requirements remain separately earned. | Actual execution artifacts only; no placeholder evidence/control file by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No executing context | Documentation definition only | P04-S01-T014-AC-001, P04-S01-T014-AC-002, P04-S01-T014-AC-003, P04-S01-T014-AC-004 | No application check/action performed | NOT RUN | NONE RECORDED; inspect actual prerequisites before claiming work |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Current task | No earned implementation/verification | P04-S01-T014 and dependencies | All required current checks unrun | Inspect actual consumed prerequisites, claim one authorized task and record context |
| Receiving owner | Actual next authorized dependency-ready task or precise planned S02 UNBOUND locator/context; all later normal-source, full sample, public and host/recovery requirements remain separately earned. | Actual evidence absent; downstream atomic association UNBOUND | Normal source/public/full sample/host branches remain separately open | Hand exact interface/result/limits and concrete next dependency-ready action during execution |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

## 7. Sprint integration and verification

Task-level checks stay with their task blocks. This register owns additional cross-task/integration assertions and points to task results without duplicating their independent completion controls.

Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), appropriate domain fixtures and the relevant [35 environment](../../35_Deployment_and_Environment_Standards.md)/[36 operations](../../36_Monitoring_Backup_and_Recovery.md) procedures. Test boundaries match the actual change; no application run is invented for documentation-only work.

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| P04-S01-INT-001 - exact canonical/constraint readiness | T002/T003/T013; BR-003/004/025; V31-15/V34-02 | Independent literal scalar/BSON/index/DTO/strict duplicate JSON/canonical golden byte and frozen descriptor corpus; actual compiled graph/parser/installed schema | Exact closed values/keys/source/digest and supported bounds, no raw control/payload/unsafe cast or duplicated model; static purchase vector not purchase service | NOT RUN | NONE RECORDED; actual scripts/target/source unestablished |
| P04-S01-INT-002 - safe pre-opening runner/coordinator | T004-T007; SG-04; P04-EXIT-009; V31-01/06 | Actual code/context/options, existing normal metadata no-op/abort-only real transactions and independent scheduler/evidence/ordering/guard/build vectors | Complete required safe code/readiness before T008, no future-positive-self requirement or temporary engine, exact bounds/ambiguity/majority replay protocol ready | NOT RUN | NONE RECORDED; readiness scope not actual accepted opening, earned T008/T009 |
| P04-S01-INT-003 - actual complete positive opening | T006-T009; FR-INV-004; V31-09/V34-07 | Real independently frozen positive 1..100-line manifest, repeated product/multibin, installed tuple/effect/operation constraints and raw full state | One atomic typed OP self-source/line/contribution/balance/use/first lock/result set, original reviewed snapshot/provenance and no standalone pending/effect write | NOT RUN | NONE RECORDED; internal trusted caller, not public HTTP/owner opening UI |
| P04-S01-INT-004 - all-zero/invalid/virgin history boundary | T003/T006-T009; D17 section7/D31 section13 | Manifest zero omission versus actual positive-only input, invalid/duplicate/foreign/archived/stale/overflow corpus, real used-positive new key and independent H0/prior-use/count/open dependency vectors | Zero setup no dispatch/operation/lock/movement; invalid/new-used tuple rejects whole; no reset/reopen after prior use, no failed-read clearance | NOT RUN | NONE RECORDED; full real return-to-zero/completed-count/normal capture-intake cases later P05-P09 |
| P04-S01-INT-005 - actual fault/replay/tuple/contention | T008/T009; BR-021/022/023/025; V31-01/05/09/V34-21 | Real each required write-boundary fault, same-key replay after legitimate metadata change, changed frozen intent, separate same-tuple/same-key attempts before fences and bounded 10 fresh overlap variations | Definite full abort or one canonical accepted effect set; no replay controls/live metadata re-admission/new key alias, provisional fences aborted then fresh majority reconfirm | NOT RUN | NONE RECORDED; no fake accepted source/reservation/movement/cleanup as rollback proof |
| P04-S01-INT-006 - uncertainty, restart and late command | T004/T005/T009; AS-005 mechanism support; V31-06/17 | Actual trusted caller result suppression after majority commit, isolated caller/process restart, real driver/network/commit/deadline/late lifecycle evidence; controlled labels separately named | Original accepted evidence persists or unknown remains honest; same-session commit-only retry and bounds, no new body after unresolved commit/deadline, actual cleanup ownership | NOT RUN | NONE RECORDED; operator result loss not a public HTTP opening, local restart not election/Atlas/restore evidence |
| P04-S01-INT-007 - actual unit/currency/master gate | T006/T008/T009; BR-005/024; V31-11/12 supporting | Real P03 unit/name/archive/bin/warehouse and P02 currency attempt versus opening, independent original reviewed group/snapshot/lock/use/control oracle | One legal current control ordering, no self-stale repeated product lock, first lock/provenance preserved; monetary product already blocks effective currency change | NOT RUN | NONE RECORDED; no currency-free product/corrupt archive fixture; normal source first-posting/count/return-to-zero races later |
| P04-S01-INT-008 - own history/independent no-repair scan | T009/T010; BR-018/023/024; V31-13/V34-13 | Actual private GET operation history/internal original evidence and coherent full opening delta/H/R/source/result/use/lock comparison, independent manifests and privacy/method/scope/no-effect observations | Safe original recorded history and complete current invariant report, missing/foreign not no-effect, no raw key/digest/repair/new route/public opening lookup | NOT RUN | NONE RECORDED; normal public accepted lookup/client markers S02+normal consumer, full source/restore scan later |
| P04-S01-INT-009 - actual stock/movement queries and scope | T011/T013; FR-INV-001..003; AS-013-C01/C07 and AS-017-C06 supporting | Legitimate bounded-opening positive/derived-zero and 26-matching movement fixtures, independent row/ID/count/group/filter/date/threshold/source context and injected required query failure | Exact full scoped read observation/meta/units/known-zero/error/current-recorded/affected location and finite queries; no page sum/cross-unit total/GET insertion/hardcoded missing source success | NOT RUN | NONE RECORDED; full normal incoming/transit/negative histories/report/CSV/workload later |
| P04-S01-INT-010 - real current UI/privacy/accessibility | T012/T013; AS-017-C06/C07..C10; AS-010-C05; D34 | Actual inventory/movement/list-detail routes on stable Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit, applicable 320/390/768/1024/1440 each 390/1440, real keyboard/NVDA+Edge/zoom/style/touch-emulation/current scope cases | Correct authoritative states/source/URL/focus/labels/status and late-response retirement; required missing lane open, accepted-history refresh separate, no owner opening form/editor | NOT RUN | NONE RECORDED; actual versions/input/AT/context recorded when run, no emulation/static/native/host inference |
| P04-S01-INT-011 - source/task/check/evidence and S02 handoff | T014; AS-018-C07; D37 section14; protocol | Independent actual source/contract/local AC/VERIFY/required result/evidence/phase/PROGRESS/HANDOFF/DEC/BLK and receiving same code review | Current S01 agrees or exact gap stays open; real same-code oracle to S02 and all normal source/public/full seed/report/host obligations explicit | NOT RUN | NONE RECORDED; this authoring edits no sibling record, no phase/global completion |

All unrun checks remain NOT RUN and evidence NONE RECORDED. Planned commands/test paths are labeled planned. Inspect actual manifests/scripts/fixtures before execution; a command exit or screenshot alone is not the required assertion.

Mocks cannot establish real replica-set atomicity/races, native browser/AT/host behavior, complete edge CSV bytes or recoverable backups. Retain actual context/limitations and preserve FAIL history when fixing/rerunning.

## 8. Sprint exit acceptance

These are sprint gates, not duplicate atomic task checkboxes. Refine the concrete outcome and add any independent integration exit required by the master/phase.

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P04-S01-EXIT-001 | Actual canonical balances/immutable opening movements and real inventory/history APIs/UI work with one fully safe positive trusted opening/accepted-operation implementation from its first effect, exact source/use/currency evidence and truthful current recovery scope | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P04-S01-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P04-S01-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P04-S01-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P04-S01-EXIT-005 | Required safe intent/runner/coordinator/current guards/effect code and declared readiness proof existed before first real opening; no self/future-S02 cycle | INT-001/002; SG-04; P04-EXIT-007..010 | NONE RECORDED | NOT RUN | No temporary engine, hidden automatic retry, snapshot/no-op fence or untracked fixture |
| P04-S01-EXIT-006 | Actual positive/zero/invalid/virgin/source/use/currency atomic opening and independent source/effect/result facts pass | INT-003/004/007; P04-EXIT-011..013 scoped | NONE RECORDED | NOT RUN | Current required real opening proof cannot be delegated to S02; normal zero-return/count source histories stay explicit later |
| P04-S01-EXIT-007 | Real opening fault/replay/contention/majority recheck/restart/uncertainty/deadline/late cleanup tests pass before fixture handoff | INT-005/006; V31-01/05/06/09; P04-EXIT-015/016 contribution | NONE RECORDED | NOT RUN | Any required current FAIL/NOT RUN prevents completion; seam/static proof not actual driver acceptance |
| P04-S01-EXIT-008 | Actual own opening history/no-repair reconciliation and exact stock/movement query/UI/zero/error/context/group/date/filter/source behavior pass | INT-008/009; P04-EXIT-012/014/017 scoped | NONE RECORDED | NOT RUN | No public opening lookup/UI/repair, read stub/failed-query zero or phantom balance/source identity |
| P04-S01-EXIT-009 | Required current API/security/real replica/resource/browser/keyboard/NVDA/style/privacy checks pass with safe actual context and exact proof layer | INT-001..010; P04-EXIT-019 contribution; D34 | NONE RECORDED | NOT RUN | Required current lane missing stays open; full public/source/native-host scope not inferred |
| P04-S01-EXIT-010 | Task/contract/AC/VERIFY/evidence/records reconcile and exact same-code S02 handoff plus normal-source/first public K/full seed/host assertions remain assigned | T014/INT-011; P04-EXIT-020/021 contribution | NONE RECORDED | NOT RUN | S02 uncreated atomic association UNBOUND until authored; no automatic next file/work or full phase/release PASS |

A sprint is DONE only when its required exits pass; tasks, sprint, phase, requirement and release are different scopes. A component handoff does not globally verify later host/recovery/consumer assertions. Required FAIL/NOT RUN or unsafe unresolved effects stay open.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / task or exit link | Actual artifact/evidence |
| --- | --- | --- | --- |
| Canonical contracts/numeric/model/index/DTO foundation | PLANNED/reuse actual P01/P03 when present | T002/T003; exact D29/D30/D31 | NONE RECORDED |
| Single safe bounded runner/accepted coordinator/evidence/master/virgin/intake/effect readiness | PLANNED same implementation used S01 then S02 | T004-T007 and first-action gate; no competing engine | NONE RECORDED |
| Trusted internal positive opening and auditable isolated fixture producer | PLANNED, no public HTTP/owner form/standalone new command | T008/T009; exact self-source/key/effect/use/lock/result atomicity and safety proof | NONE RECORDED |
| Own OperationHistory/internal evidence/read-only current invariant scan | PLANNED exact private/read boundary | T010; safe recorded history, no key/digest/raw payload/repair or public opening action | NONE RECORDED |
| GET inventory/movements/detail exact APIs and three actual private read routes | PLANNED/reuse canonical earlier read support | T011/T012; real stock/history/context/zero/error/URL/source/units | NONE RECORDED |
| Independent current unit/API/real replica/driver/race/fault/read/browser/AT/resource evidence | PLANNED procedures only; no command run now | Local AC/VERIFY; T009/T013; INT-001..010 | NONE RECORDED; no test/evidence placeholders created |
| This sprint plan and future actual phase/traceability/progress/handoff associations | Only this Markdown authored now; other records unchanged | T014/INT-011 during authorized implementation | No runtime evidence or sibling status update |

| Receiving phase/sprint/task | Earned interface/data/behavior boundary | Producer evidence/contract | Remaining integration/host/recovery owner and state | Exact next action |
| --- | --- | --- | --- | --- |
| Planned [P04-S02](P04-S02_Atomic_Posting_Idempotency_and_Concurrency.md) | Real canonical safe opening/stock/read/runner/coordinator/evidence interfaces and independent current safety oracle | T002-T013 actual proof when earned; D17/D29-D31; SG-04 | S02 uncreated, actual atomic IDs UNBOUND; remaining generic reserve/release/ship/dispatch/count/public lookup/marker/recovery/wider fault/limit qualification NOT RUN | Verify actual same code/source/oracle/limits, extend it without replacing temporary opening; no missing current S01 safety deferred |
| Planned P05-P09 normal source actions through required S02 | Exact trusted same-session current stock/identity/use/lock/effect/accepted/recovery contracts and genuine opening fixture | Current S01 evidence not normal source acceptance; master dependencies remain | Actual receipts/complete reservations/last-unit sales/own ship-cancel/transfer legs/count/freshness/source key/events/real public accepted lookup and first K marker NOT RUN; tasks UNBOUND | Complete S02 prerequisite, then normal source coordinator and real browser/API/marker gate before first dispatch; no fake accepted source or direct totals |
| Planned P10/P12 inventory/reports/workload/integrated scenarios | Actual canonical query/group/count/threshold/date/source/no-repair and current read UI contracts | T010-T013 actual opening-populated read context when earned | Normal incoming/transit/populated negative/history, no-opening proposal oracle, full dashboard/CSV/representative workload/global child assertions NOT RUN | Reuse same owners, preserve independent +60/-30/-1 oracle and legal C32-01 incoming 9 correction before affected report; no S01-only dataset as full capacity proof |
| Planned P11 full sample/public/billing/landing | Frozen opening/accepted identity and approved target/private isolation/read foundation | D32/D35; actual minimal S01 fixture proof only | Full 34 accepted/30 movements prefix/drift/user edit preservation/redacted demo/search/public/captures/complete billing NOT RUN | Use all normal domain services/exact manifest; no startup/GET apply or sample publication from partial opening |
| Planned P13 actual host/backup/restore/release | Tracked command state/cleanup/evidence and invariant components with exact local layer/target limits | D35/D36 and actual S01 evidence; no host/restore proof now | Actual multi-member/native/proxy/shutdown/custody/backup/barrier/restore/security/older-prefix lost-tail/release NOT RUN | Establish actual target/readiness then earn required procedures; no no-effect/election/restore inference from local caller restart |
| Actual current record/next-task owner | Verified current S01 capability only when actual checks pass | Protocol/D37/Evidence and existing phase/PROGRESS/HANDOFF/DEC/BLK | No current run; S02/receiving atomic bindings UNBOUND | During authorized implementation record precise next ready task or missing input/capability/authority; this request updates none |

Do not hide a missing prerequisite to safely consume the claimed handoff. Planned downstream locators are labeled, actual absent associations remain UNBOUND and unqualified branches remain NOT RUN. Preserve exact shared contracts and source/history identity.

## 10. Risks, decisions, blockers and records

| Issue/decision reference or precise risk | Affected task/gate/criterion | Required resolution / owning record | Actual state and next action |
| --- | --- | --- | --- |
| Unsafe first opening because S02 title names posting engine | T004-T009; SG-04; EXIT005..007 | Master/schedule/P04: complete safe core before first effect, real opening proof before broad fixtures, S02 same code | NOT RUN; no temporary writer, pending claim, untracked opening or retrospective protection |
| Readiness test demands its own future positive acceptance | T003-T007/T008/T009 | Separate prerequisite exact code/policy/abort/no-op layer from first real earned opening/T009 qualification | NOT RUN; no circular dependency or generic opening claim from readiness; actual fixture handoff waits current safety proof |
| Canonical/model/index drift or raw coercion | T002/T003/T007 | D29/D30/D31 exact input/BSON/Long/Rev/identity/source/ordered V1 and installed constraints | NOT RUN; no raw request hash, broad upsert/reset, wrong source partition or unsafe number |
| Snapshot-only replay/no-op fences/nested commit | T004-T009 | D31 genuine current controls, same business session, accepted recheck/abort provisional/fresh majority reconfirm | NOT RUN; no replay write, current revision rebase or aborted-snapshot-only success |
| Ambiguous commit/deadline becomes false rollback/new body | T004/T005/T009 | Explicit commit state, exact bounded body-versus-commit handling and owned late command settlement | NOT RUN; no Promise.race/endSession/NoSuchTransaction/later denial as original no-effect; actual driver limits required |
| Opening input or fixture imports fake authority/zero/history | T003/T006-T009 | Typed internal 1..100 positive manifest/virgin target, no all-zero posting or fake owner/source/count/reservation/movement | NOT RUN; no public seed/opening/test endpoint or new standalone command; normal histories assigned later |
| Unit first use stales own repeated product or currency fixture impossible | T006/T008/T009 | Grouped one monotonic use change preserves original reviewed snapshot; existing monetary product already blocks currency edit | NOT RUN; actual legal producer overlap and first lock/provenance, no currency-free product/own-version rewrite |
| Positive history/count read replaced with stub or wrong totals | T010-T012 | Actual canonical read queries/coherent primary snapshot/visible-group full match/known-zero versus failure | NOT RUN; no fake balance/source ID, page sum, incoming-transit availability or hidden archived nonzero |
| Private output/key/marker or accepted history leaks/reverses | T003/T010-T013 | D13/D30 safe own history/epoch/privacy, opening excluded PublicAction/markers and new browser route | NOT RUN; accepted-history refresh failure distinct; actual public marker/accepted source integration S02+normal consumer |
| Full sample/report/native/host scope counted from opening | T013/T014; C32-01/G37-03 | D32 full manifest and owning report correction/public/normal source/target gates | NOT RUN; no sibling correction now or unrelated block; minimal fixture not 34-operation sample/full AS/V/release |
| Unsafe cleanup or missing required real lane | T001/T009/T013 | Independent owned resources/capability before actions, settle/reconcile then cleanup; actual required D34 browser/AT/style | NOT RUN; no private fallback/unsettled evidence deletion/mock-to-real/paid-native substitution |
| Forecast/unbound records hide required work | T014/all exits | Schedule owns forecast and protocol/D37/existing records own actual code/AC/check/evidence completion | NOT RUN; reforecast effort, keep required current FAIL/NOT RUN and exact later owners; no automatic S02 work |

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md) and [handoff](../HANDOFF.md) as their owners. This table links sprint impact; it is not another tracker.

During authorized implementation, update actual task/phase summaries, document 37, affected contracts and existing records under the protocol. Preserve unrelated changes and valid evidence. Reforecast central assumptions when justified instead of dropping acceptance to meet a window.

A request to author this sprint file alone writes only this file. It creates no phase/control/test/evidence/source/configuration file, performs no operational action and does not check a task. Application execution and any external/destructive action follow actual authorization.

The final [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) remains a separate evidence gate; authored task definitions and sprint completion do not establish release readiness.

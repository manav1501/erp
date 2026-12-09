# P06-S02 - Bin reservations, shortages and cancellation

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-07 (Asia/Calcutta)\
> Location: Documents/Implementation/Phase_06_Sales_Orders_and_Reservations/P06-S02_Bin_Reservations_Shortages_and_Cancellation.md\
> Phase: P06 - Sales orders and reservations\
> Milestone(s): M3 - Order to shipment\
> Implementation status: NOT STARTED\
> Sprint exit verification: NOT RUN\
> Execution/evidence: NONE RECORDED until actual work is performed.


**Forecast ownership (2026-12-09):** original relative-day/FD figures in this authored sprint describe the initial planning baseline. Use the [current remaining-work forecast](../01_Milestones_Sprint_Schedule_and_Dependencies.md#14-current-remaining-work-forecast) and [PROGRESS](../PROGRESS.md) for present planning/status. Canonical task acceptance, safety gates and dependencies are unchanged; no elapsed calendar date or new runtime result is inferred.

## 1. Sprint objective, outcomes and scope

Deliver the real stock/commitment behavior behind S01's saved-source review: complete deterministic server allocation preview, exact reviewed whole-order confirmation or no-partial shortage, active own reservations and finite source events, eligible Draft/Confirmed cancellation/release and actual source-specific API/UI/lookup/recovery safety.

Use the same P04 canonical stock/reservation/accepted coordinator and current authority/control protocol. This sprint replaces no temporary engine and creates no second sales reservation model. It turns S01's explicitly limited contract/component proof into actual normal-source/replica/browser evidence for confirmation and release. P07 still owns real picking, Picked original-bin return/cancellation integration and full shipment on the same sales/cancellation owner.

The central P06-S02 allowance is **3 / 4 / 5 effort days** (low/base/high), reference **D048–D051**. P06 overall is 5 / 7 / 8, D045–D051; S01 is 2 / 3 / 3, D045–D047. P06/P07 jointly contribute to M3. These are planning assumptions, not calendar dates, measured velocity, fixed task durations or acceptance waivers. Fourteen tasks authorize no extra agent or parallel writer; reforecast centrally if needed, never drop required proof.

Required observable sprint outcomes:

- Actual bounded read-only full-candidate greedy preview with exact source/bin/balance review and ready/shortage/shipping/stale/complexity semantics, no hold/write/token/client allocator.
- Actual complete confirmation reserves every source line or none, preserving H/physical history while atomically linking own reservation/source/event/use/control/accepted evidence.
- Actual Draft/Confirmed cancellation releases only complete matching own commitments, preserves other orders/source history and exact same-owner Picked-return interface for gated P07.
- Real full candidate/new-bin/away-back/last-unit/source/master/identity/race/fault/commit ambiguity and independent coherent physical/active commitment/source evidence.
- Actual normal confirm/cancel source/API/accepted lookup/replay/marker/frozen intent/outcome/current access/private/browser/AT integration qualified before each form dispatch.
- Exact both-sprint current P06/records/traceability/evidence and frozen P07 handoff, preserving required later Picked/ship/count/report/sample/global/native/host/restore/release obligations.

| Included contribution | Observable boundary / affected consumer | Owning requirement/specification |
| --- | --- | --- |
| Full deterministic actual preview | Complete eligible selected-warehouse candidates, canonical code/ID greedy, no business write/stock hold, explicit ready full plan or shortage/limit/current errors | FR-SAL-002; BR-001/009/024; D19 section 5; D31 section 10.1 |
| Whole reviewed reserve/active identity | Exact source/bin/balance freshness/plan, all-line capacity/200 limit, source/full own reservations/event/accepted result atomic, no physical movement | FR-SAL-002/004 current scope; BR-019/021/022/023/025 |
| Eligible exact own release | Draft no commitment or Confirmed full own set only, retained source/events/others/no H change, exact common Picked-return contract | FR-SAL-003 current contribution; BR-012; AS-006-C01; D20 later integration |
| Populated current source/history/read consumers | Actual committed/released SO/event/result/inventory/customer/location/lookup/current-versus-recorded facts and no-repair conservation | FR-SAL-004 contribution; BR-006/019/020; NFR-017; D17/D29/D30 |
| Actual K API/UI/security/recovery/current qualification | Both included private plans, source scope/CSRF/demo, real normal-source accepted lookup/marker/epoch/outcome before enablement and required current checks | SG-04; AS-003/004; AS-005/010/017 scoped; D34 |
| Both-sprint phase and P07 handoff | Actual current P06 required gates/records and frozen own-commitment/same-cancellation interface, exact remaining assertions | AS-018-C07; P06 sections 9/12; D37 section 14 |

| Outside this sprint | Included elsewhere or excluded from release | Owning route / reason |
| --- | --- | --- |
| Actual Picked/return/ship/tracking/fulfillment histories and physical handling races | P07 must complete/qualify same-source/cancellation and full original-bin return before enabling Mark picked, no second release service | [Planned P07-S01](../Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md)/P07-S02; no fake normal future state |
| Actual count/transfer/physical clearance and all cross-source scenarios | Current actual candidate/own reserve-release proof required now; full normal count-floor/transfer/receipt combinations when real producers available and named later owners | P08/P09/P12, optional normal P05 receipt integration; no orphan R/raw H/fake source to force proof |
| Complete reports/CSV/full sample/public/landing/billing/global/native/host/restore/release | Current canonical source/commitment facts now, actual owning procedures later; local restart not restore/physical no-effect proof | P10/P11/P12/P13; C32-01 source already reconciled, runtime report query still NOT RUN |
| Additional product architecture/features | No manual/FIFO/expiry allocation, partial reserve/ship, split fulfillment, backorder automation, reservation expiry/reallocation/CRUD, portal/notifications/payments/tax/returns/reopen/queue/lease service | D11/D19/D20 POC scope; no selected schema/rules expanded |
| Unrequested execution/sibling authoring | No foundation/P00/P01 task resumed, existing source/control/spec/index/evidence changed, branch/index/commit/merge/push/deploy/provider/subagent action | Only this requested sprint file written by current authoring |

This sprint implements the relevant master/phase outcome. It does not redefine stock rules, exact schemas/endpoints, acceptance scope or the central schedule. Later included work remains required; deferred scope needs its owning roadmap rather than an accidental task here.

## 2. Authority and exact contract reading

Follow [AGENTS.md](../../../AGENTS.md), the [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) and [parent phase plan](00_Phase_Plan.md).

Read the applicable [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability](../../37_Requirements_Traceability_Matrix.md). Documents [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact persisted/wire/consistency contracts.

| Owning document / exact section or decision | Required behavior / boundary | Task or consumer affected |
| --- | --- | --- |
| [P06 parent](00_Phase_Plan.md) sections 3–9/12; master section 7.7; schedule P06-S02/SG-04; [S01](P06-S01_Sales_Order_Drafts_and_Confirmation.md) T002–T012 | Actual valid Draft/entry/source/event/read/control producer, S02 full stock/K scope and exact P07 action gate | All tasks, no false current S01 confirmed/reservation capability |
| [D19 sales](../../19_Sales_Orders_and_Reservations_Spec.md) sections 3–12; [D20 fulfillment](../../20_Picking_and_Shipment_Confirmation_Spec.md) sections 3–10/12 | Full policy/review/whole-order/own commitment/cancellation/history and later same-owner Picked/ship interaction | T002–T014; older forward-contract wording resolved by exact D29–D31 |
| [D29 data](../../29_Data_Model_Spec.md) sections 4/7.2/9/13/15–18; [D30 API](../../30_API_Contract_Spec.md) sections 2–6/10/13–17 | Exact source/reservation/event/state/stamp/scalar/index/input/query/DTO/error/result/lookup/marker contracts | T002–T011; no new action/schema/enum/field/counter/TTL |
| [D31 consistency](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) sections 4–8/10/14–18 | Same-client explicit Core/genuine boundary/full candidate predicate/checked own reserve-release/source CAS/event/accepted/retry/majority/outcome semantics | T003–T007/T010/T012/T013; no separate engine or snapshot-only submitted-bin guard |
| [D12 workspace](../../12_Authentication_Workspace_and_Profile_Spec.md), [D13 isolation](../../13_Security_Privacy_and_Workspace_Isolation.md), [D14 products](../../14_Product_Catalog_Spec.md), [D15 contacts](../../15_Suppliers_and_Customers_Spec.md), [D16 locations](../../16_Warehouses_and_Bins_Spec.md) | Trusted current owner/workspace/security/currency/use/eligible source/parent/master/review/archive/cleanup and both plans | T001–T010; no customer login/supplier fallback or client ID authority |
| [D17 inventory](../../17_Inventory_Balances_Movements_and_Audit_Spec.md), [D23 reporting](../../23_Dashboard_Reports_and_CSV_Export_Spec.md) | H/R/A/current source/active set/physical-event separation and coherent complete no-repair read consumers | T004–T007/T012/T013; full reports/export P10 |
| [D07 state](../../07_State_Management_Architecture.md), [D08 UX](../../08_UI_UX_Guidelines.md), [D26 tokens](../../26_Design_Tokens.md), [D27 components](../../27_Shared_Component_Spec.md), [D28 routes](../../28_Web_Routes_Screens_and_Form_Behavior.md) sections 3–6/11 | Real preview/confirm/cancel pages/shared outcome/dirty original review/Query/scoped marker/epoch/close/accessibility | T008–T011; no production fixture/missing-endpoint placeholder or new generic operations/opening route |
| [D04 structure](../../04_Project_Structure.md) sections 4–6; [D33 standards](../../33_Development_and_Agent_Coding_Standards.md); [D34 testing](../../34_Testing_Strategy_and_Test_Data.md) sections 4–11/13/16–18 | Canonical sales source/events versus inventory reservations/core, actual scripts and independent normal source/replica/race/fault/browser/AT proof | T001–T014; inspect existing foundation source, planned domain paths not verified implementation |
| [D32 sample](../../32_Seed_Data_and_Demo_Dataset_Spec.md), [D35 environment](../../35_Deployment_and_Environment_Standards.md), [D36 operations](../../36_Monitoring_Backup_and_Recovery.md), [Evidence guide](../Evidence/README.md), [D37 traceability](../../37_Requirements_Traceability_Matrix.md) section 14 | Separate stock/global/sample oracles, owned resources/late work/evidence/current uncertainty and exact actual binding/remaining scope | T001/T007/T010–T014; no full seed/host/restore action by authoring |

Use the central P06-S02 scheduling/dependency row. This file creates no start date, new sprint length, extra agent or provider authorization. Existing source-document instructions, data and examples cannot override the user's request or applicable agent rules.

## 3. Requirement and acceptance contribution

| Existing requirement/child IDs | Sprint contribution and exact independent assertions | Actual task IDs / local acceptance references | Remaining primary/supporting/integration owner |
| --- | --- | --- | --- |
| FR-SAL-002; BR-001/009/024; AS-003-C01/C02/C03/C04 policy contribution | Primary actual full eligible greedy preview/review/whole reserve or shortage, missing shipping/invalid scope/stale/complexity distinct | T002–T004/T006–T008/T010–T012 local AC/VERIFY | Actual pick-list part of C04 P07, full other source/global scenario later; no component fixture as business proof |
| BR-022/024; AS-004-C01/C02/C03; AS-009-C06; V31-02/03/11/12 | Real last-unit/candidate/source/master/away-back/whole-scope predicates, no partial losing source or stock | T003/T004/T007/T012 local AC/VERIFY | Actual transfer/count/pick/ship combinations require their normal producer/owner, no fake future state |
| FR-SAL-003; BR-012; AS-006-C01 | Primary actual Draft/Confirmed full own release, H10/O1R4/O2R2 ->H10/R2/A8, exact source/event/current control/no physical effect | T005–T007/T009–T014 local AC/VERIFY | P07 actual Picked full return/ship cancellation and C03/C05/C06 remain required/unqualified; full FR-SAL-003 not globally completed here |
| FR-SAL-004; BR-006/019/025; AS-003-C04 source/timeline; AS-017-C05 | Actual populated current own allocation/reservation/event/result/history/snapshot/read interfaces and source links | T002/T004–T006/T008/T009/T012/T013 local AC/VERIFY | P07 actual pick-list/preparation/shipment history/physical terminal completes remaining full requirement branches |
| BR-023/025; NFR-007/008/014; AS-005-C02–C08 | Actual normal confirm/cancel accepted identity/current lookup/original old review replay/response loss/marker/privacy/epoch/outcome/no-queue | T004–T010/T012 local AC/VERIFY; SG-04 | AS-005-C01 actual receipt+shipment/full host/recovery remains its owners; no current controlled fixture-only substitute |
| BR-019/020/021/024; NFR-001/002/003/004/005/012/017; AS-010 scoped; AS-015-C04/C05/C06 | Current schema/HTTP/scalar/snapshot/guard/archive/authority/demo/both-plan/coherent read/real transaction qualification | T001–T007/T010/T012 local AC/VERIFY | Other source/full plans/sample-public/host/native/restore retain actual phase qualification |
| BR-015/016; AS-008-C02/C03/C04 supporting facts | Actual R/freshness/current active own set supplies count floor/stale/blocking source readers | T004–T006/T013 local AC/VERIFY | Actual capture/generation/floor/count post and physical-clearance proof P09/P12, no fake count fixture now |
| NFR-006/018; AS-017-C07–C10; AS-018-C07 | Required actual current browser/keyboard/NVDA/style/resource/privacy/code/record/evidence and frozen P07 handoff | T011–T014 local AC/VERIFY | P06 phase requires both actual sprints; M3 also P07, global/sample/report/native/host/restore/release open |

Actual task IDs defined below are real planned task records, not executed or assigned work. Authoring them does not update document 37 or another control file unless that update is separately within the current authorization. Keep missing cross-file associations UNBOUND until actually recorded.

Each included branch must have an observable assertion and an owner. A V family or task checkbox does not replace all child criteria. Local task acceptance IDs refine assertions, not add/relabel top-level release requirements.


### 3.1 Exact current source/action/effect boundaries

D19 defines behavior, D29 storage/identities, D30 exact HTTP/DTO/input, D31 consistency. These locators do not create another schema/action/state or permission to fabricate accepted fixtures.

| Current surface / identity | Exact selected boundary | Required observable effect / no effect |
| --- | --- | --- |
| GET /api/v1/sales-orders/:id/confirmation-preview | Complete eligible Draft; exact ConfirmationPreview, no query/body | Bounded coherent read-only server ready plan or shortage observations, no hold/materialization/source/control write |
| PreviewAllocation / ConfirmInput | Original expectedRevision and unique source-line/product/bin/binRevision/balance/balanceRevision/positive quantity rows under D30 | Exact reviewed facts revalidated/recomputed by server,1–200 input rows; no manual bin override/token/lease |
| POST /api/v1/sales-orders/:id/confirm | K(sales.confirm), original body/key/current private session/security/scoped source,200 recorded AcceptedOperation | All-line own reserve/source/stamp/event/use/accepted result atomic, H unchanged/no physical movement/shipment |
| Canonical reservation | Immutable SO/line/allocation/product/warehouse/bin/balance/quantity/confirmation operation, active with terminal=null | Source has same stable IDs/full sums; no partial remaining counter, TTL, independent edit/expiry/reassignment or bin ownership exclusive to one order |
| POST /api/v1/sales-orders/:id/cancel | K(sales.cancel), exact Expected+returnAcknowledgements; Draft/Confirmed require[] | Draft no release, Confirmed full exact own active set released with source/event/evidence; H/other orders unchanged |
| Same cancellation owner and Picked interface | Exact complete original assigned-bin acknowledgement/allocation/full quantity contract; no mandatory reason | Actual normal Picked/pick/return/ship integration P07 before enabling Mark picked, never empty-ack Picked-as-Confirmed fallback |
| GET current SO/events and operations lookup/history | Existing exact finite source/event projections and protected source-bound current-authorized accepted/unresolved evidence | Complete current versus historical result distinct; no raw key/digest/body/internal fields/foreign result/absence-based no-effect oracle |

Sales owns source/event orchestration; inventory owns balances/reservations/movements/accepted support. Reuse genuine current scalar/quantity/money/session/query/source/operation owners and existing package exports, not a parallel foundation/stock engine. S01's saved source/destination/price/line/event interfaces become real normal server preview/reserve/release here; its component/codec fixtures are not accepted-source evidence.

For each source product in one fulfillment warehouse, read the **full eligible candidate universe** and actual H/R. Active correct-parent bins with positive A=H−R are eligible. Other warehouse stock, expected purchases, transfer transit and held units are unavailable. Missing balance means no stock only after successful observation, never a fabricated balance ID/revision or GET insertion; required read/integrity failure is not zero.

Sort immutable canonical bin code ascending then stable bin ID; greedily take min(unfilled, A) until the whole line is satisfied. Compute every source line/full availability, not first 200 candidates/visible page/submitted bins. Ready preview has a complete plan/no shortages; shortage has all required line observations and allocations=[]. Missing saved complete shipping is SHIPPING_REQUIRED. Insufficient anywhere is whole-order STOCK_SHORTAGE; if sufficient but full policy/bin revision/balance identity/freshness differs from reviewed input, ALLOCATION_STALE; computed required plan>200 is ALLOCATION_LIMIT. Invalid >200 submitted input is a separate strict input case. Use single-invalid-factor fixtures where combined error precedence is unspecified.

New confirm recomputes inside D31 genuine user→workspace/currency and sorted master/candidate/balance/source boundary shared by every relevant bin/stock/eligibility writer. A new earlier stocked candidate orders before and participates, or after confirmation; submitted-row CAS alone is insufficient phantom protection. Compare unique source-line/bin facts exactly, no duplicate or extra stock; request array order still binds semantic identity. Preserve original reviewed source/bin/balance revisions and no silent substitution/rebase/auto-trim.

For a matching complete plan create attempt-stable allocation/reservation identities, grouped checked R+=q/H unchanged with exact full-baseline CAS/current active sum/control/freshness, one Confirmed source revision/stamp/frozen plan, one confirmed/reserve/full-plan event and required use/lock facts. Accepted evidence inserted last, every repository sequential/same business-client transaction. Definite failure rolls back all earlier tentative lines/source/rows/event/control/use/acceptance; pre-existing Draft events, physical history and locks remain. No physical movement or shipment for confirmation/release.

Draft cancellation requires no own commitments and creates cancelled/effect none event. Confirmed cancellation verifies the full immutable own identity/quantity/status/revision/confirmation lineage and current complete R sums against frozen source, uses current source/balance CAS, releases exactly its set and records released stamps/full event/source/accepted result. Never subtract ordered subtotal/clamp R/require freeA>=already-owned quantity/use old preview revisions to deny valid own release. Other orders retain their stock, reservations and history. Preserve safe in-scope terminal cleanup as owned without admitting invalid stock/replacing identities/hiding corruption.

Current normal stock is sourced through guarded opening or actual receipts, not raw balances/reservations. Those physical postings already establish currency lock; preserve original provenance and current currency/use/data guards. Check defensive absent-lock policy only at declared pure contract layer, never erase locks or invent unlocked physical stock to claim a first successful confirmation. Product unit use/history remains monotonic, saved prices/address/default snapshots never silently reprice/redirect on confirmation.

### 3.2 Actual identity, uncertainty, client safety and proof stages

Current authority/security/strict body/scoped source precede primary-majority accepted preflight; matching original accepted identity precedes today's new source/master/revision gates. Key identity is (workspaceId, action, operationKey); source is semantic digest input, not another key partition. D31 canonical V1 preserves normalized meaningful input/ordered arrays/nulls/revision strings and exact UTF-8 digest, excluding transport/key/actor/time/generated IDs/live joins. Exact source-action/event/reservation indexes supplement source CAS; no pending claim/TTL/raw input/after-balances/generic audit/lock/repair collection.

Mandatory accepted recheck after genuine in-transaction user/workspace controls remains required. A hit aborts provisional fences and needs **fresh current-authorized primary-majority reconfirmation**; absent/unavailable evidence stays unresolved, no committed replay controls/events or aborted-snapshot-only success.

Preserve D31 explicit Core primary/snapshot/majority+journal/maxCommitTimeMS 2000 and exact bounded body/commit policy: at most 3 bodies share 8 seconds, at most 3 commit calls/transaction, commit starts only with at least 2.5 seconds left in 15-second response budget/max 2-second server commit, body 25/75ms and commit 50/150ms plus 0–25ms jitter. Twenty-second client mutation/five-second ordinary read/two-second lookup and actual locked driver/transport/wire retry/resource limits remain selected contracts, not reset per attempt or inferred from unsupported timeoutMS. Definite transient abort may retry same original frozen intent/key/IDs with fresh context. Once commit may be sent, ambiguity wins: same-transaction commit-only/evidence/unknown, no new body from NoSuchTransaction/absence/timeout/abort/endSession/process death. Stop new scheduling at deadline, track in-flight commands/sessions/cursors to settlement and reconcile before owned cleanup.

Recorded AcceptedOperation status/revision/event/reservation IDs are historical, not a current full SO. Original accepted confirm replay after actual cancel returns historical Confirmed result while current source is Cancelled, with no second reserve/release/event/control. Known majority acceptance remains accepted despite delivery/decoding/log/refetch error. Later current attempt notAdmitted/rolledBack/401/403/422/stale and missing result/GET404 do not settle an earlier unknown. Source-bound lookup is exact protected POST action/key/source body without Idempotency-Key; accepted or terminal:false unresolved, never absence-based no-effect; demo has no private lookup.

Both current K forms qualify actual normal source/API/accepted lookup/replay/minimal marker/frozen input/epoch/error/result/outcome before dispatch. Use exact sessionStorage stockroom.operations.v1 marker (version/principalId/workspaceId/PublicAction/sourceId/operationKey/submittedAt/nullable operationId), maximum 20 unresolved per tab and 2KiB UTF-8 each. No quantities/prices/destination/allocations/acknowledgements/full input/response DTO/credential/session/CSRF/digest persists. Marker untrusted and no authority; only current server-resolved matching scope reconciles. Full/corrupt/unavailable storage blocks new required dispatch but not safe existing-result/source/history inspection; no aged/foreign eviction/hidden payload store/fallback queue.

Freeze complete original reviewed body/key/source/epoch in memory above routes/dialogs. Mutation retry:false/networkMode:'always', pre-dispatch connectivity and local duplicate rejection, no paused/persisted/resumed/reconnect/background/serialization mutation queue. Guard affected source actions during pending/unknown under existing outcome policy without claiming cross-tab physical locking. Record valid acceptance before scoped source/event/current stock/customer/blocker/settings refresh; no historical summary overwriting newer full source. Refresh failure separate. Close view/Escape/Fetch abort is not source cancellation/server rollback; keep reachable safe close/persistent status/one live announcement.

At most four automatic **read-only** inspections after 1/2/4/8 seconds honor Retry-After/stop rules; exhaustion unresolved, deliberate recheck another bounded read sequence, no generic retry multiplier. Explicit same-key replay requires surviving exact original frozen memory/current security. Reload/payload loss permits only authorized source/result/history/operator reads, disabled replay/explanation, never reconstruction/rebase/new key. Access retirement clears ordinary private cache/forms/tokens, hides original unresolved marker and guards delayed DTO/cache/toast/navigation by original epoch; exact minimal late identity resolution must not leak old response.

| Current evidence stage | Required honest proof | Unqualified receiving owner |
| --- | --- | --- |
| T002 exact source/reservation/entry contract | Independent codec/schema/index/negative-or-aborted constraint vectors | Real normal accepted source/rows/events/result T004–T007, no reverse dependency requiring future producer PASS to build its contract |
| T003 real read-only policy | Actual normal source/shipping/guarded stock/full candidate preview API/no business writes | Actual whole reserve/release/accepted K T004/T005, no component fixture as normal stock |
| T004/T005/T006/T007 real source | Normal coherent source/reservations/events/lookup/reconciliation and real replica/fault/race/driver evidence | No orphan H/R/reservation/positive fake Confirmed/Picked/Shipped/accepted rows |
| T008/T009 real K form | Normal source/API/accepted lookup/storage/replay/outcome/current scope before enablement | T010/T011/T012 broaden current integrated/browser checks, never waive any form safety |
| T013 frozen P07 boundary | Actual current own set/frozen source/history and same-owner cancellation interface, valid even freeA0 | P07 actual pick/list/Picked full original-bin return/cancel/ship with real producer before Mark picked enablement |
| Global/count/report/sample/native/host/restore | Exact later normal services/target/procedures and remaining assertion map | P07–P13, no phase/component/local restart/absent result promoted to full AS/M3/D32/release proof |

### 3.3 Independent current oracles and actual routes

| Independent normal branch | Expected source/commitment | Physical/result limit |
| --- | --- | --- |
| A H5/R0, B H1/R0 requesting A3/B2 | Draft/B short1, no partial reserve/source confirmed event/evidence | Both balances/valid prior source facts unchanged; no physical movement |
| Separate sufficient B H2/R0 | Confirmed/all A3/B2 own active set/reserve event | H unchanged, A R3/A2 and B R2/A0, no movement |
| Demand5, A-01 A3/A-02 A4 | Exact server plan3/2 | Preview holds nothing; actual confirm changes R only |
| Two distinct normal reviewed SOs, one real last unit | One Confirmed/one Draft with unavailable-stock result | H1/R1/A0, no losing plan/reservation/confirmation event/accepted operation/new movement |
| H10, O1 confirms4, O2 confirms2, cancel Confirmed O1 | O1 Cancelled/full own set released, O2 active2 | H10/R2/A8, no physical movement |
| Draft cancellation | Cancelled/no reserve/release, event none/empty set | H/R unchanged, no permanent use/lock/history reset |
| Old accepted confirm replay after cancellation | Old recorded Confirmed result/current Cancelled read separately | No extra source/stock/row/event/control effect |
| More than200 candidates, positive stock beyond first 200 | Full query finds real stock; no false shortage | No missing-balance materialization or fake IDs |
| Required computed 200 versus201 allocations | Full allowed plan or distinct ALLOCATION_LIMIT | No truncation/manual skip/partial reserve; input 201 strict validation separate |
| Real preview then other SO reserve/cancel away-back | Same restored H/R/A still newer freshness, old review stale | No raw revision reset/future count needed for this current proof |
| Future Picked return/shipment/count/transfer | Actual normal producer/own set/human physical procedure | P07/P08/P09/P12; no fabricated future positive record |

These branches are independent, not repeated contradictory terminal actions on one fixture. Required real races use legal first-A/first-B/simultaneous before the genuine serialized gate plus ten fresh-fixture overlaps per critical initial race under D34. Whole-scope source/H/active-R/event/accepted evidence is the oracle, never production allocator/filter or visible history page. The complete proposal remains separately **no opening** PO100→receive60→reserve/pick/ship30→close40→count29, final H29/R0/A29/open0 and exactly+60/−30/−1. Current opening-based sales fixture earns reserve/release proof, not that full scenario. D32 full 34 accepted/30 movements is another normal-service frozen manifest.

Actual private routes remain /app/sales-orders,/app/sales-orders/new,/app/sales-orders/:salesOrderId,/app/sales-orders/:salesOrderId/edit,/app/sales-orders/:salesOrderId/confirm and /app/sales-orders/:salesOrderId/cancel. Cancellation is a full page. Current detail/timeline uses exact complete SO/EventQuery/metadata/recorded versus current source context, scoped Query/RHF/URL state and no fake fulfillment links. No new generic operations/opening/reservation CRUD route or client stock/preview engine. P07 later actual pick-list/ship/shipments routes consume the frozen accepted plan, never a new greedy search or free-stock requirement on its own held quantity.

Required current actual browser/AT/style qualification follows D34 stable Windows Chrome/Edge/Firefox plus Playwright Chromium/Firefox/WebKit, applicable 320×800/390×844/768×1024/1024×768/1440×900 and every evaluated screen390/1440; Chromium/WebKit390 portrait/landscape touch labeled emulation. Real keyboard/NVDA+Edge/contrast/200% text+zoom/320 CSS reflow/user spacing/forced colors/reduced motion and ready/shortage/stale/limit/pending/unknown/accepted/refresh-failed/current access states remain current obligations. Missing required current lane stays NOT RUN/open, not blanket P12 or DOM/static/native inference.

## 4. Inspected baseline and readiness

| Area inspected | Actual observed state / safe revision or reference | Consequence for this sprint |
| --- | --- | --- |
| Repository at authoring entry, 2026-12-07 (Asia/Calcutta) | 152 non-.git files observed; branch codex/p01-foundation-tooling, inspected HEAD 258de87. Existing P01/D35 edits/untracked bootstrap/evidence/P05/P06 docs present | Preserve concurrent foundation/user/index/branch work. This request adds only requested S02; no commit/stage/reset/branch action |
| Actual foundation source/tooling observed | Root package/workspace/lock/config, common contracts/index/scalars, injectable Express app, React router/provider and foundation tests/evidence now exist | Reuse inspected existing owners/scalars/exports, not duplicate bootstrap. File presence/source inspection does not establish current owner/replica/stock/sales/private epoch/K readiness |
| Actual domain availability inspected | backend/src/modules/sales and backend/src/modules/inventory absent; P06 source/runtime evidence not observed. Current foundation provider/app are initial scaffolds | Verify actual S01/P04/P03/P02 capability at implementation, no assumption a QueryClient/Express factory supplies verified private domain protocol |
| P06 planning availability | Parent and S01 T001–T012 exist, actual implementation NOT STARTED/current checks NOT RUN; S02 target absent at inspection | This file defines T001–T014 only. Earlier phase/S01/index/control association snapshots unchanged by one-file authoring |
| Prior evidence and mutable targets | P00 planning evidence and P01 foundation evidence files exist; no P06 owned replica/browser/AT/stock target or actual sales qualification established by this read | Do not erase prior evidence or fabricate P06 PASS. No build/test/database/browser/provider/host procedure run by this document request |
| Current contracts/configuration | Root/phase/S01/template/D19 and exact D29/D30/D31 sources read in this chat with unchanged domain-contract hashes; current manifests and D35 DEC-020 pin variance inspected | Follow actual selected D03/D35/manifests at execution; no dependency/version/provider choice or sibling spec update is made here |
| Report source status | C32-01/DEC-019 legal D23 open7+open2=incoming9 already reconciled, BLK-002 source resolved | Actual report/runtime query NOT RUN; no current S02 source correction blocker or sibling correction |

Inspect actual source, tests, constraints, scripts, targets and producer evidence. Preserve unrelated edits. A planned path, checked predecessor or another project's setup is not a verified capability.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P06-S02-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P06-S02-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P06-S02-ENTRY-003 | Actual valid normal S01 source/line/shipping/price/event/read/entry handoff usable | [S01 T012](P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t012) and actual T002–T011 consumed producers; P06-GATE-003 | NONE RECORDED for P06 | NOT RUN | T001 inspects real source/evidence; labeled component preview/S01 document not accepted source |
| P06-S02-ENTRY-004 | Same safe P04 stock/own reservation/accepted coordinator/Core/lookup/client and current master/session/currency guards usable | Actual P04/P03/P02 consumed interfaces; D29/D30/D31; SG-04 | NONE RECORDED for P06 | NOT RUN | No alternate engine/fake rows/foundation singleton treated as qualified private access |
| P06-S02-ENTRY-005 | Independently owned app/DB/replica/run/worker/ports/constraints/fault/resource/cleanup context before writes | D34 section 4/D35; actual harness/target descriptors | NONE RECORDED for P06 | NOT RUN | Establish exact authority before mutable procedure; no private/deployed/sample fallback |

| Dependency/action gate | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Exact required capability/contract | Actual state/evidence | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
| Hard S01 prerequisite | Entry | Actual S01 T012 and consumed P04/P03/P02 -> T001 onward | Real valid saved source/events/read/review plus verified shared stock/control/recovery interfaces | NOT RUN; NONE RECORDED for P06 | Inspect actual capability, not authored checkbox; source contracts not rewritten to bypass missing producer |
| Legitimate stock origin | Before stock action/test | Actual guarded P04 opening or actual P05 receipts -> T003/T004/T007 | Coherent physical stock/immutable effects/provenance/current H/R and lock on owned target | NOT RUN; NONE RECORDED | No raw H/R/reservation/accepted source, no new universal P05 dependency |
| Contract/policy -> normal producer | Entry/before action | T002/T003 -> T004/T005 | Exact contracts/indexes/complete read policy and safe source/own interfaces | NOT RUN; NONE RECORDED | Model/codec/negative-or-aborted proof allowed before producer; accepted linkage T004–T007, no reverse cycle |
| Real first current K form | Before enabling dispatch | Actual T004/T005/T006/T007 -> T008/T009 | Normal source/API/accepted lookup/replay/minimal marker/frozen body/epoch/error/outcome qualified | NOT RUN; NONE RECORDED | Develop/test owned composition before enablement; S01/P04 controlled fixture-only proof insufficient |
| Required current verification | Exit | T007/T010/T011/T012 -> T013/T014 | All required actual current schema/API/replica/predicate/race/fault/recovery/browser/AT/privacy/resource evidence | NOT RUN; NONE RECORDED | Current required FAIL/NOT RUN stays open; no wholesale P12 waiver or test's own future PASS as start prerequisite |
| P07 full Picked workflow | Downstream before Mark picked enablement | Actual T013 same frozen plan/cancel interface -> planned P07-S01 (atomic binding UNBOUND) | Actual Picked full original-bin return/cancel service+UI/race integration on same owner and intact own set before pick enablement | NOT RUN; NONE RECORDED | No Picked-as-Confirmed fallback/second release path/fake positive future source; P07 normal services tested while UI gated |
| P06/M3/global scope | Exit/downstream | Actual both P06 sprints -> phase; actual P06+P07 -> M3; other P09–P13 consumers | All current phase21 exits/records agree, exact normal-source/global/report/sample/native/host/restore requirements remain separately owned | NOT RUN; NONE RECORDED; external atomic bindings UNBOUND | No S02-only document count or broader global/physical/release claim |

Separate readiness from a task's earned output. Do not require a successful verification/rehearsal before permitting that same scoped procedure to begin. Use the applicable SG gates and explicit supporting work from the master/schedule.

## 5. Task index and intended execution order

The task blocks in section 6 own task definitions, state and completion checkboxes. This index is a navigation/derived summary, not a second independent checklist.

| Task ID / section | Concrete outcome | Required producer task/capability | Actual owner/state summary | Phase/sprint exit contribution |
| --- | --- | --- | --- | --- |
| [P06-S02-T001](#p06-s02-t001) | Verify actual S01 source and safe stock/coordinator readiness | Actual S01 T012 and consumed verified stock/control/owned context | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped parent P06 gates |
| [P06-S02-T002](#p06-s02-t002) | Complete exact allocation, reservation, confirm/cancel and event contracts | P06-S02-T001 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped parent P06 gates |
| [P06-S02-T003](#p06-s02-t003) | Implement complete candidate discovery and real read-only greedy preview | P06-S02-T002 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped parent P06 gates |
| [P06-S02-T004](#p06-s02-t004) | Implement complete atomic reviewed confirmation and active own reservations | P06-S02-T002, P06-S02-T003 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped parent P06 gates |
| [P06-S02-T005](#p06-s02-t005) | Implement Draft/Confirmed whole cancellation and exact own release | P06-S02-T002, P06-S02-T004 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped parent P06 gates |
| [P06-S02-T006](#p06-s02-t006) | Integrate populated commitments, timeline, lookup and no-repair reconciliation | P06-S02-T003, P06-S02-T004, P06-S02-T005 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped parent P06 gates |
| [P06-S02-T007](#p06-s02-t007) | Qualify full candidate, last-unit, source, identity and rollback races | P06-S02-T002, P06-S02-T003, P06-S02-T004, P06-S02-T005, P06-S02-T006 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped parent P06 gates |
| [P06-S02-T008](#p06-s02-t008) | Wire and qualify actual full server confirmation review before dispatch | P06-S02-T003, P06-S02-T004, P06-S02-T006, P06-S02-T007 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped parent P06 gates |
| [P06-S02-T009](#p06-s02-t009) | Deliver actual Draft/Confirmed cancellation review and guarded P07 return interface | P06-S02-T005, P06-S02-T006, P06-S02-T007, P06-S02-T008 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped parent P06 gates |
| [P06-S02-T010](#p06-s02-t010) | Qualify actual confirmation/cancellation lookup, marker and recovery lifetimes | P06-S02-T004, P06-S02-T005, P06-S02-T006, P06-S02-T007, P06-S02-T008, P06-S02-T009 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped parent P06 gates |
| [P06-S02-T011](#p06-s02-t011) | Qualify complete current sales/reservation/cancellation browser and AT states | P06-S02-T008, P06-S02-T009, P06-S02-T010 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped parent P06 gates |
| [P06-S02-T012](#p06-s02-t012) | Run affected full P06 integration and independent evidence checks | P06-S02-T002, P06-S02-T003, P06-S02-T004, P06-S02-T005, P06-S02-T006, P06-S02-T007, P06-S02-T008, P06-S02-T009, P06-S02-T010, P06-S02-T011 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped parent P06 gates |
| [P06-S02-T013](#p06-s02-t013) | Validate frozen commitment and same-owner cancellation handoff to P07 | P06-S02-T004, P06-S02-T005, P06-S02-T006, P06-S02-T007, P06-S02-T012 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped parent P06 gates |
| [P06-S02-T014](#p06-s02-t014) | Reconcile both P06 sprints, current phase exits and downstream records | P06-S02-T001, P06-S02-T002, P06-S02-T003, P06-S02-T004, P06-S02-T005, P06-S02-T006, P06-S02-T007, P06-S02-T008, P06-S02-T009, P06-S02-T010, P06-S02-T011, P06-S02-T012, P06-S02-T013 | Unassigned / NOT STARTED | Actual both-sprint P06/records/traceability/next handoff |

Keep IDs stable and task dependencies acyclic. Follow the master's default order and actual satisfied prerequisites; a lower task number or reference FD is not proof of readiness. Keep one active task per agent.

Where a producer task is not yet authored, show its known planned sprint/capability and UNBOUND atomic association. Do not invent an external task ID or start dependent work from an unproved placeholder. Declared independent authorized work can continue under the protocol.

## 6. Atomic tasks

### P06-S02-T001

**Verify actual S01 source and safe stock/coordinator readiness**

- [ ] P06-S02-T001 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Verify real valid sales Draft/event/read/entry, canonical stock/current controls/lookup/client interfaces and owned context before consuming them; foundation files and inspection evidence are not sales runtime proof.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Verify actual S01 source and safe stock/coordinator readiness | Verify real valid sales Draft/event/read/entry, canonical stock/current controls/lookup/client interfaces and owned context before consuming them; foundation files and inspection evidence are not sales runtime proof. | FR-SAL-002/003/004; NFR-005/012/018; AS-018-C07; SG-04 |
| P07/global consumer boundary | T002 onward consume verified real producers; no confirmation or reservation capability is earned by authoring this file. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-002/003/004; NFR-005/012/018; AS-018-C07; SG-04 | P06 sections 4/6/12; S01 T002–T012; master section 7.7; schedule P06-S02; D34 section 4; D35; protocol | Verify real valid sales Draft/event/read/entry, canonical stock/current controls/lookup/client interfaces and owned context before consuming them; foundation files and inspection evidence are not sales runtime proof. | P06-S02-T001-AC-001, P06-S02-T001-AC-002, P06-S02-T001-AC-003 | T002 onward consume verified real producers; no confirmation or reservation capability is earned by authoring this file. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual [S01 T012](P06-S01_Sales_Order_Drafts_and_Confirmation.md#p06-s01-t012) and actual consumed T002–T011/P04/P03/P02 producers | Entry | Usable real Draft/source/event/entry/stock/controls/lookup/client and owned execution context | NOT RUN; NONE RECORDED for P06 | Read actual source/constraints/checks/evidence; foundation file presence not domain proof | Inspect precise missing capability; authoring starts no runtime task |
| Task-specific mutation/verification procedure | Before action | Actual scripts/constraints plus independently owned app/DB/run/worker/resources/cleanup capability and exact independent oracle/layer | NOT RUN; NONE RECORDED | Establish before action; do not require its own future PASS before beginning the procedure | Execute only authorized scoped work; retain original uncertainty and settle before owned cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual S01/P04/P03/P02 contracts/source/tests/evidence and current foundation app/package graph | Inspect current equivalents | Normal Draft/stable line/shipping/price/event/entry and same-client stock/coordinator/current authority/read/recovery capability | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Existing control/evidence/owned harness descriptors | Existing docs; no P06 runtime proof observed | Current branch/user changes/run/app/DB/replica/worker/constraints/resources/cleanup readiness | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect current instructions/authorized one-task scope/Git/worktree/status, preserve unrelated foundation/P00/P05/P06 work and do not interpret an execution-prompt document as broader authority.
2. Read actual S01 T002–T012 source/results/handoff: valid source/line/saved destination/price/revision/events and entry contract, not its labeled component preview fixtures as accepted stock.
3. Verify actual P04 guarded stock/own reservation/Core runner/accepted recheck/fresh-majority reconfirmation and current P03/P02 eligibility/currency/session/CSRF/query/provider/marker interfaces.
4. Inspect real current manifests/lockfile/exports/scripts/nonempty selectors/installed constraints; foundation scaffolds exist but sales/inventory source was absent at inspection, so no usable domain capability is assumed.
5. Before mutable tests independently establish exact owned app/DB/replica/run/worker/ports/fault/resource/constraint and cleanup capability, never private/deployed/demo fallback.
6. Use legitimate P04 opening or actual P05 receipt stock when verified, not raw H/R/reservations; P05 is not a universal hard dependency for independent sales.
7. Record precise missing producer/interface/resource and next ready action only during authorized implementation; authoring updates no sibling or runtime record.
8. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T001-AC-001 | Actual producer consumed | Real S01 Draft/read/event/entry and safe stock/lookup/client/current control capability usable or exact missing dependency stays open | P06-GATE-001/002/003; SG-04 | [P06-S02-T001-VERIFY-001](#p06-s02-t001) |
| P06-S02-T001-AC-002 | Owned target established | Independent expected resource/app/run/worker/cleanup bindings match actual context before writes | D34 section 4; NFR-012 | [P06-S02-T001-VERIFY-002](#p06-s02-t001) |
| P06-S02-T001-AC-003 | Authority/status preserved | One actual active task, exact current scope and unrelated file/index/branch/evidence preserved | AS-018-C07; protocol | [P06-S02-T001-VERIFY-003](#p06-s02-t001) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T001-VERIFY-001 — Actual producer consumed | P06-S02-T001-AC-001; P06-GATE-001/002/003; SG-04; FR-SAL-002/003/004; NFR-005/012/018; AS-018-C07; SG-04 | Inspect actual source/installed constraints/nonempty producer assertions/evidence, not file count or foundation fixture; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Real S01 Draft/read/event/entry and safe stock/lookup/client/current control capability usable or exact missing dependency stays open | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T001-VERIFY-002 — Owned target established | P06-S02-T001-AC-002; D34 section 4; NFR-012; FR-SAL-002/003/004; NFR-005/012/018; AS-018-C07; SG-04 | Compare actual topology/bindings/ownership to independent descriptors; fail closed; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Independent expected resource/app/run/worker/cleanup bindings match actual context before writes | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T001-VERIFY-003 — Authority/status preserved | P06-S02-T001-AC-003; AS-018-C07; protocol; FR-SAL-002/003/004; NFR-005/012/018; AS-018-C07; SG-04 | Actual instructions/Git/task/context review and precise dependency-ready next action; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | One actual active task, exact current scope and unrelated file/index/branch/evidence preserved | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update actual state/checkbox after full required code/check/evidence | P06-S02-T001; P06-S02-T001-AC-001, P06-S02-T001-AC-002, P06-S02-T001-AC-003 | NOT STARTED; no assigned owner/run/evidence |
| Parent P06/S01 scoped summaries and existing PROGRESS.md | Record exact current contributions/required exits, preserve unrelated foundation/user records | Actual source/assertion/procedure/artifact context | Future authorized implementation only; authoring updates no sibling |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result, resolve genuine discrepancy | FR-SAL-002/003/004; NFR-005/012/018; AS-018-C07; SG-04; cross-file links UNBOUND until actually recorded | Retain FAIL/NOT RUN/layer/remaining limits, no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/result/limits and precise next consumer action | T002 onward consume verified real producers; no confirmation or reservation capability is earned by authoring this file. | NONE RECORDED for this task; no extra control/artifact file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this P06 task | Documentation defines planned real reservation/release work only | P06-S02-T001-AC-001, P06-S02-T001-AC-002, P06-S02-T001-AC-003 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T002 onward consume verified real producers; no confirmation or reservation capability is earned by authoring this file. | NOT STARTED; no earned P06 runtime capability | P06-S02-T001; FR-SAL-002/003/004; NFR-005/012/018; AS-018-C07; SG-04 | Applicable P07 normal source/physical/global/sample/report/native/host/restore assertions remain unqualified | Perform only next authorized dependency-ready action once actual prerequisites established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P06-S02-T002

**Complete exact allocation, reservation, confirm/cancel and event contracts**

- [ ] P06-S02-T002 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Reuse S01's source/entry types and inventory-owned canonical reservations for exact real preview/confirm/cancel/result/own-commitment interfaces, without a second model or stock engine.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Complete exact allocation, reservation, confirm/cancel and event contracts | Reuse S01's source/entry types and inventory-owned canonical reservations for exact real preview/confirm/cancel/result/own-commitment interfaces, without a second model or stock engine. | FR-SAL-002/003/004; BR-001/003/004/019/023/024/025; NFR-004/014; V31-15; V34-01/02 |
| P07/global consumer boundary | T003–T005 build actual normal preview/confirm/cancel on these interfaces. P07 owns actual Picked-return/pick/ship integration and qualified normal future states. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-002/003/004; BR-001/003/004/019/023/024/025; NFR-004/014; V31-15; V34-01/02 | D19 sections 3–10; D29 sections 4/7.2/9/13/15–18; D30 sections 4/6/10/13/14; D31 sections 5/8/10 | Reuse S01's source/entry types and inventory-owned canonical reservations for exact real preview/confirm/cancel/result/own-commitment interfaces, without a second model or stock engine. | P06-S02-T002-AC-001, P06-S02-T002-AC-002, P06-S02-T002-AC-003 | T003–T005 build actual normal preview/confirm/cancel on these interfaces. P07 owns actual Picked-return/pick/ship integration and qualified normal future states. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S02-T001](#p06-s02-t001) | Entry | Verify real valid sales Draft/event/read/entry, canonical stock/current controls/lookup/client interfaces and owned context before consuming them; foundation files and inspection evidence are not sales runtime proof. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| Task-specific mutation/verification procedure | Before action | Actual scripts/constraints plus independently owned app/DB/run/worker/resources/cleanup capability and exact independent oracle/layer | NOT RUN; NONE RECORDED | Establish before action; do not require its own future PASS before beginning the procedure | Execute only authorized scoped work; retain original uncertainty and settle before owned cleanup |
| Normal source producer -> accepted linkage | Downstream | T004/T005/T006/T007 prove actual accepted source/reservation/event/result on these exact contracts | NOT RUN; NONE RECORDED | Current codec/model/index/negative-or-aborted probes do not claim normal accepted proof | No reverse dependency requiring producer PASS to construct its own contract |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/sales/ and existing scalar/operation exports; S01 source/event model/mapper/validation | PLANNED; reuse current actual owners | Exact ConfirmationPreview/ConfirmInput/CancelSalesInput/accepted/problem/SourceRow/SO/Event shapes | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Inventory-owned reservation model/repository/public contract and accepted evidence/source interfaces | PLANNED/reuse P04 owner | Immutable identity/active-terminal state/full own-set sums/CAS and exact installed indexes | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual contract/codec/schema/index/export tests | PLANNED; inspect actual selector owners | Independent finite vector/negative or aborted DB layer, actual accepted linkage later T004/T005/T006 | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect S01 exact contracts/models and P04 canonical reservation/public interfaces; extend same owners rather than duplicate sales reservation schema.
2. Implement exact complete preview and ConfirmInput source-line/product/bin/binRevision/balance/balanceRevision/positive quantity fields and 1–200 allocation bound, no token/lease/manual arbitrary input.
3. Preserve ready complete plan versus shortage allocations=[]; exact missing shipping/stale/shortage/computed complexity/input/scalar errors and safe authorized context.
4. Implement immutable reservation SO/line/allocation/product/warehouse/bin/balance/quantity/confirmation operation identities, active terminal=null and released/consumed exact ActionStamp/revision rules; no partial remaining counter/TTL/reassignment.
5. Keep unique allocation/order-line-bin/source action-key/partial single-source/event-source revision/event-operation definitions and exact reference/seed/read constraints, no request/startup DDL.
6. Define exact Draft/Confirmed CancelSalesInput returnAcknowledgements=[] and same-owner Picked full-set interface for P07; no mandatory reason or alternate release action.
7. Map exact source/frozen plan/event/reservation result IDs and safe DTOs; raw controls/digest/operation key/private actor credentials/body never response/history fields.
8. Use independent model/codec/strict ingress/array/Long/minor/revision/provenance/index/export/DTO and rejected-or-explicitly-aborted constraint probes. Real accepted source/reservation/event linkage is T004–T007, not a reverse prerequisite.
9. Preserve D31 semantic array order/key/source digest versus unique plan-fact verification; no client ordering as extra stock or hidden rebase.
10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T002-AC-001 | Exact closed interfaces | Strict finite preview/confirm/cancel/scalar/bounds/reason-free state/input/DTO schemas and typed exports preserve owning contract | D30 sections 10/13/14; V31-15 | [P06-S02-T002-VERIFY-001](#p06-s02-t002) |
| P06-S02-T002-AC-002 | Canonical reservation identity/constraints | Exact immutable full own-set/state/index options, no duplicate model/TTL/remaining counter/key partition | D29 sections 7.2/15/16; BR-025 | [P06-S02-T002-VERIFY-002](#p06-s02-t002) |
| P06-S02-T002-AC-003 | Safe source/event/result mapping | Finite IDs/stamps/source/ordered result bounds and private projection exact, no fabricated accepted future Picked/Shipped record | BR-019/023; D29/D30/D31 | [P06-S02-T002-VERIFY-003](#p06-s02-t002) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T002-VERIFY-001 — Exact closed interfaces | P06-S02-T002-AC-001; D30 sections 10/13/14; V31-15; FR-SAL-002/003/004; BR-001/003/004/019/023/024/025; NFR-004/014; V31-15; V34-01/02 | Independent 0/1/200/201/revision/duplicate/unknown/null/quantity/array order/compiled type vectors; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Strict finite preview/confirm/cancel/scalar/bounds/reason-free state/input/DTO schemas and typed exports preserve owning contract | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T002-VERIFY-002 — Canonical reservation identity/constraints | P06-S02-T002-AC-002; D29 sections 7.2/15/16; BR-025; FR-SAL-002/003/004; BR-001/003/004/019/023/024/025; NFR-004/014; V31-15; V34-01/02 | Inspect actual installed definitions and independent model/codec/negative-or-aborted constraint probes, positive linkage later normal producers; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Exact immutable full own-set/state/index options, no duplicate model/TTL/remaining counter/key partition | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T002-VERIFY-003 — Safe source/event/result mapping | P06-S02-T002-AC-003; BR-019/023; D29/D30/D31; FR-SAL-002/003/004; BR-001/003/004/019/023/024/025; NFR-004/014; V31-15; V34-01/02 | Independent serializer/export/source-result/body/digest/actor privacy vectors and canonical ownership graph review; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Finite IDs/stamps/source/ordered result bounds and private projection exact, no fabricated accepted future Picked/Shipped record | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update actual state/checkbox after full required code/check/evidence | P06-S02-T002; P06-S02-T002-AC-001, P06-S02-T002-AC-002, P06-S02-T002-AC-003 | NOT STARTED; no assigned owner/run/evidence |
| Parent P06/S01 scoped summaries and existing PROGRESS.md | Record exact current contributions/required exits, preserve unrelated foundation/user records | Actual source/assertion/procedure/artifact context | Future authorized implementation only; authoring updates no sibling |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result, resolve genuine discrepancy | FR-SAL-002/003/004; BR-001/003/004/019/023/024/025; NFR-004/014; V31-15; V34-01/02; cross-file links UNBOUND until actually recorded | Retain FAIL/NOT RUN/layer/remaining limits, no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/result/limits and precise next consumer action | T003–T005 build actual normal preview/confirm/cancel on these interfaces. P07 owns actual Picked-return/pick/ship integration and qualified normal future states. | NONE RECORDED for this task; no extra control/artifact file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this P06 task | Documentation defines planned real reservation/release work only | P06-S02-T002-AC-001, P06-S02-T002-AC-002, P06-S02-T002-AC-003 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T003–T005 build actual normal preview/confirm/cancel on these interfaces. P07 owns actual Picked-return/pick/ship integration and qualified normal future states. | NOT STARTED; no earned P06 runtime capability | P06-S02-T002; FR-SAL-002/003/004; BR-001/003/004/019/023/024/025; NFR-004/014; V31-15; V34-01/02 | Applicable P07 normal source/physical/global/sample/report/native/host/restore assertions remain unqualified | Perform only next authorized dependency-ready action once actual prerequisites established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P06-S02-T003

**Implement complete candidate discovery and real read-only greedy preview**

- [ ] P06-S02-T003 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Deliver actual bounded coherent server preview from the full eligible one-warehouse candidate universe using canonical bin-code/ID greedy policy, returning a whole ready plan or honest shortages without holds/writes.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement complete candidate discovery and real read-only greedy preview | Deliver actual bounded coherent server preview from the full eligible one-warehouse candidate universe using canonical bin-code/ID greedy policy, returning a whole ready plan or honest shortages without holds/writes. | FR-SAL-002; BR-001/009/024; AS-003-C01/C02/C03/C04 policy; V31-03/13/15; V34-09 |
| P07/global consumer boundary | T004 invokes the same policy inside genuine mutation boundary and revalidates exact reviewed plan. S01 entry becomes real stock preview only when T008 wires this actual producer. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-002; BR-001/009/024; AS-003-C01/C02/C03/C04 policy; V31-03/13/15; V34-09 | D19 sections 4/5; D30 section 10; D31 sections 6/10.1/16.1; D34 sections 7/8/9 | Deliver actual bounded coherent server preview from the full eligible one-warehouse candidate universe using canonical bin-code/ID greedy policy, returning a whole ready plan or honest shortages without holds/writes. | P06-S02-T003-AC-001, P06-S02-T003-AC-002, P06-S02-T003-AC-003 | T004 invokes the same policy inside genuine mutation boundary and revalidates exact reviewed plan. S01 entry becomes real stock preview only when T008 wires this actual producer. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S02-T002](#p06-s02-t002) | Entry | Reuse S01's source/entry types and inventory-owned canonical reservations for exact real preview/confirm/cancel/result/own-commitment interfaces, without a second model or stock engine. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| Task-specific mutation/verification procedure | Before action | Actual scripts/constraints plus independently owned app/DB/run/worker/resources/cleanup capability and exact independent oracle/layer | NOT RUN; NONE RECORDED | Establish before action; do not require its own future PASS before beginning the procedure | Execute only authorized scoped work; retain original uncertainty and settle before owned cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/ preview/candidate policy/service/repository/public read and exact route/controller | PLANNED; extend S01 owner | GET /sales-orders/:id/confirmation-preview and one shared deterministic policy for preview and transactional confirm | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual scoped inventory/product/warehouse/bin read interfaces and bounded snapshot runner | PLANNED/reuse canonical current producers | Complete authoritative candidate H/R/identity/revision/eligibility observation, no GET materialization | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual preview/policy/query/read/API tests | PLANNED | Independent literal plans/full availability/empty stock/limits/foreign/no-write oracle | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Mount exact protected GET /api/v1/sales-orders/:id/confirmation-preview, no query/body, finite DTO/meta/no-store/method/scope; both private plans included.
2. Resolve real Draft/original source facts/complete saved shipping/current active customer/product/warehouse/bin eligibility and current currency; no live default address replacement or null shipping accepted as ready.
3. Discover the full eligible candidate universe for every unique product line in one warehouse, not submitted bins/first 200 candidates/visible table page; read authoritative balances/parents and current H/R.
4. Compute A=H-R, ignore zero availability only after successful consistent read, treat missing tuples as no stock without writing them, and fail rather than fabricate zero on required read/integrity error.
5. Sort immutable canonical bin code ascending then stable bin ID, greedily min(unfilled, A) per source line. Exclude other warehouses/incoming/transit/other order commitments; no FIFO/manual override.
6. Evaluate all lines, return exact ready full plan/no shortages or shortage full line observations/allocations=[]; computed >200 required plan gets ALLOCATION_LIMIT, not truncated alternate policy.
7. Use exact safe scalar/aggregate conversion, complete source/bin/balance review identities/revisions and bounded primary coherent read; preview does not reserve/lease/fence/persist token/materialize balance/advance business controls.
8. Test literal demand5 at A-01 A3/A-02 A4 ->3/2; A5/B1 request3/2 shortage; separate sufficient B2, missing shipping, wrong parent/foreign/inactive/read outage, real candidate beyond first 200 and computed 200/201 complexity.
9. Use normal master/guarded opening stock for positive candidates and independent expected policy, not production allocator to generate expected output or fake accepted confirmation.
10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T003-AC-001 | Real complete ready/shortage preview | Actual eligible saved source produces exact full plan or all short observations with allocations=[], no hold/write/physical or source change | AS-003-C01/C02; D30 section 10 | [P06-S02-T003-VERIFY-001](#p06-s02-t003) |
| P06-S02-T003-AC-002 | Canonical full candidate policy | Exact code/ID greedy and whole universe/true availability, no first 200/manual/cross-warehouse/incoming/transit fallback; computed limit distinct | AS-003-C04 policy; V31-03 | [P06-S02-T003-VERIFY-002](#p06-s02-t003) |
| P06-S02-T003-AC-003 | Current shipping/scope/error safe | Missing complete saved address/active or scoped relationship/required read fails exact contract without leakage/fake zero or balance materialization | AS-003-C03; NFR-003/004/017 | [P06-S02-T003-VERIFY-003](#p06-s02-t003) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T003-VERIFY-001 — Real complete ready/shortage preview | P06-S02-T003-AC-001; AS-003-C01/C02; D30 section 10; FR-SAL-002; BR-001/009/024; AS-003-C01/C02/C03/C04 policy; V31-03/13/15; V34-09 | Actual API/owned replica normal Draft+stock, independent candidate/source/control/physical before-after and literal expected DTO; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Actual eligible saved source produces exact full plan or all short observations with allocations=[], no hold/write/physical or source change | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T003-VERIFY-002 — Canonical full candidate policy | P06-S02-T003-AC-002; AS-003-C04 policy; V31-03; FR-SAL-002; BR-001/009/024; AS-003-C01/C02/C03/C04 policy; V31-03/13/15; V34-09 | Normal >200-bin fixtures/positive far candidate and 200/201 plan, independent full-query/plan/oracle and input-limit separate vectors; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Exact code/ID greedy and whole universe/true availability, no first 200/manual/cross-warehouse/incoming/transit fallback; computed limit distinct | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T003-VERIFY-003 — Current shipping/scope/error safe | P06-S02-T003-AC-003; AS-003-C03; NFR-003/004/017; FR-SAL-002; BR-001/009/024; AS-003-C01/C02/C03/C04 policy; V31-03/13/15; V34-09 | Actual finite HTTP/current and foreign/source/body/query/method/read-failure/budget/no-write corpus; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Missing complete saved address/active or scoped relationship/required read fails exact contract without leakage/fake zero or balance materialization | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update actual state/checkbox after full required code/check/evidence | P06-S02-T003; P06-S02-T003-AC-001, P06-S02-T003-AC-002, P06-S02-T003-AC-003 | NOT STARTED; no assigned owner/run/evidence |
| Parent P06/S01 scoped summaries and existing PROGRESS.md | Record exact current contributions/required exits, preserve unrelated foundation/user records | Actual source/assertion/procedure/artifact context | Future authorized implementation only; authoring updates no sibling |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result, resolve genuine discrepancy | FR-SAL-002; BR-001/009/024; AS-003-C01/C02/C03/C04 policy; V31-03/13/15; V34-09; cross-file links UNBOUND until actually recorded | Retain FAIL/NOT RUN/layer/remaining limits, no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/result/limits and precise next consumer action | T004 invokes the same policy inside genuine mutation boundary and revalidates exact reviewed plan. S01 entry becomes real stock preview only when T008 wires this actual producer. | NONE RECORDED for this task; no extra control/artifact file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this P06 task | Documentation defines planned real reservation/release work only | P06-S02-T003-AC-001, P06-S02-T003-AC-002, P06-S02-T003-AC-003 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T004 invokes the same policy inside genuine mutation boundary and revalidates exact reviewed plan. S01 entry becomes real stock preview only when T008 wires this actual producer. | NOT STARTED; no earned P06 runtime capability | P06-S02-T003; FR-SAL-002; BR-001/009/024; AS-003-C01/C02/C03/C04 policy; V31-03/13/15; V34-09 | Applicable P07 normal source/physical/global/sample/report/native/host/restore assertions remain unqualified | Perform only next authorized dependency-ready action once actual prerequisites established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P06-S02-T004

**Implement complete atomic reviewed confirmation and active own reservations**

- [ ] P06-S02-T004 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Confirm the whole real Draft or leave every line uncommitted, redoing full candidate policy under genuine controls and atomically writing own reservations/source/event/use/accepted evidence without physical stock change.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement complete atomic reviewed confirmation and active own reservations | Confirm the whole real Draft or leave every line uncommitted, redoing full candidate policy under genuine controls and atomically writing own reservations/source/event/use/accepted evidence without physical stock change. | FR-SAL-002/004; BR-001/009/019/021/022/023/024/025; AS-003-C01/C02/C03/C04; AS-004; V31-01/02/03/05 |
| P07/global consumer boundary | T005 cancels genuine confirmed own commitments; T006 populates real source/lookup/history; T007 qualifies actual last-unit/phantom/fault/replay and T008 binds real form before dispatch. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-002/004; BR-001/009/019/021/022/023/024/025; AS-003-C01/C02/C03/C04; AS-004; V31-01/02/03/05 | D19 sections 5–7/9; D29 sections 4/7.2/9/13/15; D30 sections 10/13/14; D31 sections 4–8/10.1/14–16 | Confirm the whole real Draft or leave every line uncommitted, redoing full candidate policy under genuine controls and atomically writing own reservations/source/event/use/accepted evidence without physical stock change. | P06-S02-T004-AC-001, P06-S02-T004-AC-002, P06-S02-T004-AC-003, P06-S02-T004-AC-004 | T005 cancels genuine confirmed own commitments; T006 populates real source/lookup/history; T007 qualifies actual last-unit/phantom/fault/replay and T008 binds real form before dispatch. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S02-T002](#p06-s02-t002) | Entry | Reuse S01's source/entry types and inventory-owned canonical reservations for exact real preview/confirm/cancel/result/own-commitment interfaces, without a second model or stock engine. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T003](#p06-s02-t003) | Entry | Deliver actual bounded coherent server preview from the full eligible one-warehouse candidate universe using canonical bin-code/ID greedy policy, returning a whole ready plan or honest shortages without holds/writes. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| Task-specific mutation/verification procedure | Before action | Actual scripts/constraints plus independently owned app/DB/run/worker/resources/cleanup capability and exact independent oracle/layer | NOT RUN; NONE RECORDED | Establish before action; do not require its own future PASS before beginning the procedure | Execute only authorized scoped work; retain original uncertainty and settle before owned cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/ confirmation coordinator/source adapter/repositories/routes/controller | PLANNED; reuse canonical source and P04 accepted core | Exact K(sales.confirm)/ConfirmInput and one whole-source CAS/event/result | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Existing inventory.public.ts checked reserve/reservation/active sum/accepted operations plus current master/workspace controls | PLANNED/reuse actual P04/P03/P02 interfaces | Same-client session/deadline, sorted genuine current eligibility/candidate/balance predicates | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual confirmation atomicity/shortage/stale/identity API/replica tests | PLANNED | Independent complete source/stock/reservation/event/lock/control/evidence oracle | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Bind exact POST /api/v1/sales-orders/:id/confirm K(sales.confirm), strict original ConfirmInput/current session/origin/CSRF/scope on both private plans.
2. Freeze original normalized workspace/action/source/body/key and attempt-stable allocation/reservation/operation identities; accepted preflight before new Draft/revision/master/plan gates.
3. Acquire genuine user->workspace/currency and mandatory in-transaction accepted recheck; a hit aborts provisional fences and fresh current-authorized primary-majority reconfirms before replay, no replay control writes.
4. For new action validate original source revision/Draft/complete saved destination/line/price/currency and current active scoped masters, then rediscover/recompute complete candidates under same common boundary every relevant writer also uses.
5. Evaluate every line before effects: current insufficient -> STOCK_SHORTAGE; sufficient changed full plan/bin revision/balance identity/freshness -> ALLOCATION_STALE; required plan>200 -> ALLOCATION_LIMIT. No auto-trim/review rebase/bin substitution.
6. Match unique source-line/product/bin/quantity facts exactly with deterministic policy and original selected revisions; duplicates/foreign/wrong parent reject, request array order still binds semantic digest.
7. Generate stable full allocation/reservation IDs, group checked balance reserve updates with full current CAS/invariant/active sum checks and exact genuine control/freshness, create matching immutable-identity active reservations.
8. Set one complete Confirmed source CAS/revision/stamp/frozen commercial/destination/full plan, preserve or establish allowed use/lock facts, append one confirmed/reserve/full-plan event and accepted evidence last, all sequential same-session.
9. Physical H/movement/shipment remain unchanged. Canonical R sums all own active rows, 0<=R<=H; no losing partial source/plan/event/lock/control/evidence after definite failure.
10. Return only known majority exact historical AcceptedOperation/source revision/status/reservation/event IDs and separately refresh current source. Real stock origin already has currency lock; preserve its provenance, no unlocked-stock fiction.
11. Qualify real A5/B1 request3/2 whole failure and independent sufficient B2, stale/invalid relationships/later-line faults and original accepted replay; later T007 supplies wider race/driver corpus.
12. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T004-AC-001 | Whole source reserve or rollback | All A3/B2 commitments accepted only in sufficient branch, shortage B1 leaves whole Draft/source/H/R/rows/event/accepted facts at baseline | AS-003-C01/C02; BR-009/021 | [P06-S02-T004-VERIFY-001](#p06-s02-t004) |
| P06-S02-T004-AC-002 | Exact reviewed policy/identity | Current full candidate recomputation and source/bin/balance review enforce shortage/stale/limit/foreign/duplicates without substitution | AS-003-C03/C04 policy; V31-03 | [P06-S02-T004-VERIFY-002](#p06-s02-t004) |
| P06-S02-T004-AC-003 | Atomic evidence/nonphysical effect | One source revision/full own active set/reserve event/accepted result/use/control, H unchanged/no movement/shipment, definite fault aborts all | BR-001/019/021/025; V31-01 | [P06-S02-T004-VERIFY-003](#p06-s02-t004) |
| P06-S02-T004-AC-004 | Replay/current result truthful | Original accepted identity before new gates, no duplicate reserve/event/control, current source read distinct and prior lock provenance preserved | BR-023; AS-005-C03/C04; V31-05 | [P06-S02-T004-VERIFY-004](#p06-s02-t004) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T004-VERIFY-001 — Whole source reserve or rollback | P06-S02-T004-AC-001; AS-003-C01/C02; BR-009/021; FR-SAL-002/004; BR-001/009/019/021/022/023/024/025; AS-003-C01/C02/C03/C04; AS-004; V31-01/02/03/05 | Actual normal Draft/stock/API/replica with independent literal per-product quantities/full current write-set; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | All A3/B2 commitments accepted only in sufficient branch, shortage B1 leaves whole Draft/source/H/R/rows/event/accepted facts at baseline | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T004-VERIFY-002 — Exact reviewed policy/identity | P06-S02-T004-AC-002; AS-003-C03/C04 policy; V31-03; FR-SAL-002/004; BR-001/009/019/021/022/023/024/025; AS-003-C01/C02/C03/C04; AS-004; V31-01/02/03/05 | Actual preview-then-mutable candidate/revision/input cases and independent deterministic fact/freshness oracle; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Current full candidate recomputation and source/bin/balance review enforce shortage/stale/limit/foreign/duplicates without substitution | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T004-VERIFY-003 — Atomic evidence/nonphysical effect | P06-S02-T004-AC-003; BR-001/019/021/025; V31-01; FR-SAL-002/004; BR-001/009/019/021/022/023/024/025; AS-003-C01/C02/C03/C04; AS-004; V31-01/02/03/05 | Actual raw complete source/reservation/event/control/lock/result/physical records and first/later write faults; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | One source revision/full own active set/reserve event/accepted result/use/control, H unchanged/no movement/shipment, definite fault aborts all | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T004-VERIFY-004 — Replay/current result truthful | P06-S02-T004-AC-004; BR-023; AS-005-C03/C04; V31-05; FR-SAL-002/004; BR-001/009/019/021/022/023/024/025; AS-003-C01/C02/C03/C04; AS-004; V31-01/02/03/05 | Real accepted normal confirm/evidence/current metadata/later cancel when available/old revision/key conflict and DTO/control observations; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Original accepted identity before new gates, no duplicate reserve/event/control, current source read distinct and prior lock provenance preserved | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update actual state/checkbox after full required code/check/evidence | P06-S02-T004; P06-S02-T004-AC-001, P06-S02-T004-AC-002, P06-S02-T004-AC-003, P06-S02-T004-AC-004 | NOT STARTED; no assigned owner/run/evidence |
| Parent P06/S01 scoped summaries and existing PROGRESS.md | Record exact current contributions/required exits, preserve unrelated foundation/user records | Actual source/assertion/procedure/artifact context | Future authorized implementation only; authoring updates no sibling |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result, resolve genuine discrepancy | FR-SAL-002/004; BR-001/009/019/021/022/023/024/025; AS-003-C01/C02/C03/C04; AS-004; V31-01/02/03/05; cross-file links UNBOUND until actually recorded | Retain FAIL/NOT RUN/layer/remaining limits, no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/result/limits and precise next consumer action | T005 cancels genuine confirmed own commitments; T006 populates real source/lookup/history; T007 qualifies actual last-unit/phantom/fault/replay and T008 binds real form before dispatch. | NONE RECORDED for this task; no extra control/artifact file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this P06 task | Documentation defines planned real reservation/release work only | P06-S02-T004-AC-001, P06-S02-T004-AC-002, P06-S02-T004-AC-003, P06-S02-T004-AC-004 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T005 cancels genuine confirmed own commitments; T006 populates real source/lookup/history; T007 qualifies actual last-unit/phantom/fault/replay and T008 binds real form before dispatch. | NOT STARTED; no earned P06 runtime capability | P06-S02-T004; FR-SAL-002/004; BR-001/009/019/021/022/023/024/025; AS-003-C01/C02/C03/C04; AS-004; V31-01/02/03/05 | Applicable P07 normal source/physical/global/sample/report/native/host/restore assertions remain unqualified | Perform only next authorized dependency-ready action once actual prerequisites established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P06-S02-T005

**Implement Draft/Confirmed whole cancellation and exact own release**

- [ ] P06-S02-T005 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

End an eligible whole unshipped source through the same sales cancellation owner, releasing only its complete active commitments and retaining the exact Picked-return interface for gated P07 integration.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement Draft/Confirmed whole cancellation and exact own release | End an eligible whole unshipped source through the same sales cancellation owner, releasing only its complete active commitments and retaining the exact Picked-return interface for gated P07 integration. | FR-SAL-003; BR-001/012/019/020/021/023/024/025; AS-006-C01; AS-005-C03/C04; V31-07 |
| P07/global consumer boundary | T006 proves current own history/lookup, T009 current cancel UI. T013 hands same source/cancellation owner to P07, including mandatory full original-bin return before actual picked release. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-003; BR-001/012/019/020/021/023/024/025; AS-006-C01; AS-005-C03/C04; V31-07 | D19 sections 7–9; D20 section 8; D29 sections 7.2/9; D30 section 10; D31 sections 6–8/10.4/14–16 | End an eligible whole unshipped source through the same sales cancellation owner, releasing only its complete active commitments and retaining the exact Picked-return interface for gated P07 integration. | P06-S02-T005-AC-001, P06-S02-T005-AC-002, P06-S02-T005-AC-003 | T006 proves current own history/lookup, T009 current cancel UI. T013 hands same source/cancellation owner to P07, including mandatory full original-bin return before actual picked release. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S02-T002](#p06-s02-t002) | Entry | Reuse S01's source/entry types and inventory-owned canonical reservations for exact real preview/confirm/cancel/result/own-commitment interfaces, without a second model or stock engine. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T004](#p06-s02-t004) | Entry | Confirm the whole real Draft or leave every line uncommitted, redoing full candidate policy under genuine controls and atomically writing own reservations/source/event/use/accepted evidence without physical stock change. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| Task-specific mutation/verification procedure | Before action | Actual scripts/constraints plus independently owned app/DB/run/worker/resources/cleanup capability and exact independent oracle/layer | NOT RUN; NONE RECORDED | Establish before action; do not require its own future PASS before beginning the procedure | Execute only authorized scoped work; retain original uncertainty and settle before owned cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/sales/ cancellation coordinator/source adapter/event/repositories/routes | PLANNED; single sales owner | Exact K(sales.cancel)/Expected+returnAcknowledgements state/source CAS/event/result | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Canonical inventory own-active-set/release/state transition and master dependency controls | PLANNED/reuse P04/P03/P02 | Exact current scoped reservation identities/quantity/status/revision/terminal stamps and checked R release | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual cancel/own-set/rollback/source-state API and real replica tests | PLANNED | Independent normal H10/O1R4/O2R2 and Draft/source/event/other-order oracle | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Bind exact private K(sales.cancel), current authority/CSRF/origin/scoped source, original body/key and accepted preflight/recheck/abort/fresh-majority replay protocol.
2. New Draft/Confirmed cancellation requires original source revision and returnAcknowledgements=[]; add no mandatory reason, delete/reopen/unconfirm/independent reservation command.
3. Draft has no committed set: preserve original source facts, set cancelled/cancellation stamp/one revision and cancellation event effect none with empty arrays.
4. Confirmed reads full exact own active reservation identities/confirmation operation/line/product/warehouse/bin/balance/quantity/status/revision against frozen source and complete current R sums. Current balance context, not original confirm snapshot or free-A>=own quantity, controls release.
5. Acquire genuine source/old dependency/master/workspace/balance boundaries; safe verified in-scope inactive-reference terminal cleanup follows D19/D31, never substitutes absent identity or hides corrupt arithmetic.
6. Apply checked R-=own q/H unchanged, transition every own row to released with same action stamp, set source Cancelled/one event release/full exact set/accepted last atomically; preserve O2 and all historical source/price/address/unit/currency facts.
7. Preserve exact Picked full original-bin acknowledgement interface and state dispatch rules; never treat Picked as Confirmed/empty returns or add second release path. P07 completes actual physical-return UI/service integration/qualification before enabling real Mark picked.
8. Qualify normal Draft cancellation and H10/O1R4/O2R2 ->cancel O1 H10/R2/A8, wrong/foreign/duplicate/missing own-set/no-op/terminal/stale/key/definite faults. Actual Picked/Shipped acceptance/races require P07 normal producer, not raw positive states.
9. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T005-AC-001 | Whole current cancellation correct | Draft no release or Confirmed exact O1 full release to H10/R2/A8, O2 active2 preserved, source/event/terminal rows linked with no physical movement | AS-006-C01; BR-012/019 | [P06-S02-T005-VERIFY-001](#p06-s02-t005) |
| P06-S02-T005-AC-002 | Mismatch/atomic replay safe | Wrong own identities/quantity/status/revision/relationship or definite write fault fails without approximate/clamped release; original accepted replay once/new-key conflict | BR-021/023/024/025; V31-07 | [P06-S02-T005-VERIFY-002](#p06-s02-t005) |
| P06-S02-T005-AC-003 | Picked/ship handoff guarded | Exact common state/ack interface, no empty-ack Picked fallback/second release/path or fake future state acceptance; real qualification P07 before pick | P06-GATE-007; D20 section 8 | [P06-S02-T005-VERIFY-003](#p06-s02-t005) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T005-VERIFY-001 — Whole current cancellation correct | P06-S02-T005-AC-001; AS-006-C01; BR-012/019; FR-SAL-003; BR-001/012/019/020/021/023/024/025; AS-006-C01; AS-005-C03/C04; V31-07 | Normal stock/Draft/confirm/cancel API/replica and independent complete own/other-order/source/event/physical oracle; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Draft no release or Confirmed exact O1 full release to H10/R2/A8, O2 active2 preserved, source/event/terminal rows linked with no physical movement | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T005-VERIFY-002 — Mismatch/atomic replay safe | P06-S02-T005-AC-002; BR-021/023/024/025; V31-07; FR-SAL-003; BR-001/012/019/020/021/023/024/025; AS-006-C01; AS-005-C03/C04; V31-07 | Independent identity/status vectors plus actual current negative/fault/key/replay tests; no corrupted positive fixture as valid business proof; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Wrong own identities/quantity/status/revision/relationship or definite write fault fails without approximate/clamped release; original accepted replay once/new-key conflict | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T005-VERIFY-003 — Picked/ship handoff guarded | P06-S02-T005-AC-003; P06-GATE-007; D20 section 8; FR-SAL-003; BR-001/012/019/020/021/023/024/025; AS-006-C01; AS-005-C03/C04; V31-07 | Code/contract/state dispatch/typed acknowledgement/receiving action gate review; actual Picked/Shipped evidence expressly unqualified; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Exact common state/ack interface, no empty-ack Picked fallback/second release/path or fake future state acceptance; real qualification P07 before pick | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update actual state/checkbox after full required code/check/evidence | P06-S02-T005; P06-S02-T005-AC-001, P06-S02-T005-AC-002, P06-S02-T005-AC-003 | NOT STARTED; no assigned owner/run/evidence |
| Parent P06/S01 scoped summaries and existing PROGRESS.md | Record exact current contributions/required exits, preserve unrelated foundation/user records | Actual source/assertion/procedure/artifact context | Future authorized implementation only; authoring updates no sibling |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result, resolve genuine discrepancy | FR-SAL-003; BR-001/012/019/020/021/023/024/025; AS-006-C01; AS-005-C03/C04; V31-07; cross-file links UNBOUND until actually recorded | Retain FAIL/NOT RUN/layer/remaining limits, no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/result/limits and precise next consumer action | T006 proves current own history/lookup, T009 current cancel UI. T013 hands same source/cancellation owner to P07, including mandatory full original-bin return before actual picked release. | NONE RECORDED for this task; no extra control/artifact file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this P06 task | Documentation defines planned real reservation/release work only | P06-S02-T005-AC-001, P06-S02-T005-AC-002, P06-S02-T005-AC-003 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T006 proves current own history/lookup, T009 current cancel UI. T013 hands same source/cancellation owner to P07, including mandatory full original-bin return before actual picked release. | NOT STARTED; no earned P06 runtime capability | P06-S02-T005; FR-SAL-003; BR-001/012/019/020/021/023/024/025; AS-006-C01; AS-005-C03/C04; V31-07 | Applicable P07 normal source/physical/global/sample/report/native/host/restore assertions remain unqualified | Perform only next authorized dependency-ready action once actual prerequisites established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P06-S02-T006

**Integrate populated commitments, timeline, lookup and no-repair reconciliation**

- [ ] P06-S02-T006 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Expose actual committed/released source and current stock/finite event/history consumers, source-bound accepted lookup and independent coherent physical/commitment/source conservation.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Integrate populated commitments, timeline, lookup and no-repair reconciliation | Expose actual committed/released source and current stock/finite event/history consumers, source-bound accepted lookup and independent coherent physical/commitment/source conservation. | FR-SAL-004; BR-001/006/019/020/023/024; NFR-003/014/017; AS-003-C04 current contribution; AS-009-C01/C05; V34-09/13 |
| P07/global consumer boundary | T007/T010 use actual source/lookup/reconciliation evidence; T008/T009 real forms link current source/result; P07/P09/P10 receive exact frozen/current canonical facts. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-004; BR-001/006/019/020/023/024; NFR-003/014/017; AS-003-C04 current contribution; AS-009-C01/C05; V34-09/13 | D19 sections 7/10/11; D17; D29 sections 7/9/13; D30 sections 4/5/10/13; D31 section 16.1; D36 read-only diagnostics | Expose actual committed/released source and current stock/finite event/history consumers, source-bound accepted lookup and independent coherent physical/commitment/source conservation. | P06-S02-T006-AC-001, P06-S02-T006-AC-002, P06-S02-T006-AC-003 | T007/T010 use actual source/lookup/reconciliation evidence; T008/T009 real forms link current source/result; P07/P09/P10 receive exact frozen/current canonical facts. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S02-T003](#p06-s02-t003) | Entry | Deliver actual bounded coherent server preview from the full eligible one-warehouse candidate universe using canonical bin-code/ID greedy policy, returning a whole ready plan or honest shortages without holds/writes. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T004](#p06-s02-t004) | Entry | Confirm the whole real Draft or leave every line uncommitted, redoing full candidate policy under genuine controls and atomically writing own reservations/source/event/use/accepted evidence without physical stock change. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T005](#p06-s02-t005) | Entry | End an eligible whole unshipped source through the same sales cancellation owner, releasing only its complete active commitments and retaining the exact Picked-return interface for gated P07 integration. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| Task-specific mutation/verification procedure | Before action | Actual scripts/constraints plus independently owned app/DB/run/worker/resources/cleanup capability and exact independent oracle/layer | NOT RUN; NONE RECORDED | Establish before action; do not require its own future PASS before beginning the procedure | Execute only authorized scoped work; retain original uncertainty and settle before owned cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Existing sales/public source/event/read mappers and inventory own commitment queries | PLANNED; extend S01/P04 owners | Real full source/alloc/reservation/event/result/recorded facts and finite timeline | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Existing operation source resolver/evidence and current inventory/customer/location/blocker consumers | PLANNED/reuse narrow application composition | Actual authorized PO-independent sales source binding/majority lookup/current history and no-repair diagnostics | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Integrate actual normal confirmation/cancellation into exact SO/SourceRow/Event and protected operations lookup/history, no hardcoded accepted/unresolved or fake preview data.
2. Keep historical accepted sourceStatus/revision distinct from current SO, complete frozen allocation/reservation IDs and terminal reservation history retained after cancellation; no duplicate replay event.
3. Independently reconcile full scoped H physical contributions, R active matching reservations, own full line allocation quantities, source/event/operation IDs/stamps/actor/time and current control/freshness, not visible pages/production helper as oracle.
4. Expose actual finite separately paginated timeline and correct current source/customer/inventory/location/eligible archive dependency readers; no unbounded embedded history or independent reservation CRUD.
5. Verify saved1250/default1500/destination removal/metadata changes and eligible terminal customer archive preserve recorded facts; positive H or active commitments still block relevant location archive.
6. Read/integrity errors fail visibly/DATA_INTEGRITY per owner; preserve evidence/gate affected admission, never repair balances/rows/history, manufacture known zero or a public no-effect oracle.
7. Current real count snapshots/receipt-into-reserved-stock/transfer/pick/ship/cleared location history require their actual producers; bind exact later assertion rather than fake physical movement or future source.
8. Qualify actual source/API/majority accepted lookup/KEY_REUSE/current security/foreign/error and complete history links, preserving canonical source/model ownership.
9. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T006-AC-001 | Actual commitment/history source faithful | Complete full current SO/own allocation/reservation/events/result identities, safe snapshots/timeline and accepted-current separation | AS-003-C04 contribution; FR-SAL-004; BR-019 | [P06-S02-T006-VERIFY-001](#p06-s02-t006) |
| P06-S02-T006-AC-002 | Coherent conservation/current consumers | H unchanged by current actions, R complete active sum, own line quantities/source/event/evidence agree; errors no repair/zero fabrication | BR-001/024; V34-13 | [P06-S02-T006-VERIFY-002](#p06-s02-t006) |
| P06-S02-T006-AC-003 | Lookup/remaining ownership honest | Real source-bound current-authorized majority accepted/unresolved behavior without key/digest/private leak, no fake P07/count/report proof | NFR-003/014/017; D30 section 13 | [P06-S02-T006-VERIFY-003](#p06-s02-t006) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T006-VERIFY-001 — Actual commitment/history source faithful | P06-S02-T006-AC-001; AS-003-C04 contribution; FR-SAL-004; BR-019; FR-SAL-004; BR-001/006/019/020/023/024; NFR-003/014/017; AS-003-C04 current contribution; AS-009-C01/C05; V34-09/13 | Actual normal confirm/cancel/material edit source/API and independent complete raw records/matching projections/history pagination; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Complete full current SO/own allocation/reservation/events/result identities, safe snapshots/timeline and accepted-current separation | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T006-VERIFY-002 — Coherent conservation/current consumers | P06-S02-T006-AC-002; BR-001/024; V34-13; FR-SAL-004; BR-001/006/019/020/023/024; NFR-003/014/017; AS-003-C04 current contribution; AS-009-C01/C05; V34-09/13 | Independent coherent whole-scope scan/raw source and actual scoped consumer/read-failure/no-write observations; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | H unchanged by current actions, R complete active sum, own line quantities/source/event/evidence agree; errors no repair/zero fabrication | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T006-VERIFY-003 — Lookup/remaining ownership honest | P06-S02-T006-AC-003; NFR-003/014/017; D30 section 13; FR-SAL-004; BR-001/006/019/020/023/024; NFR-003/014/017; AS-003-C04 current contribution; AS-009-C01/C05; V34-09/13 | Actual protected lookup/history/current source/foreign/security/DTO/error plus exact later producer/assertion map; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Real source-bound current-authorized majority accepted/unresolved behavior without key/digest/private leak, no fake P07/count/report proof | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update actual state/checkbox after full required code/check/evidence | P06-S02-T006; P06-S02-T006-AC-001, P06-S02-T006-AC-002, P06-S02-T006-AC-003 | NOT STARTED; no assigned owner/run/evidence |
| Parent P06/S01 scoped summaries and existing PROGRESS.md | Record exact current contributions/required exits, preserve unrelated foundation/user records | Actual source/assertion/procedure/artifact context | Future authorized implementation only; authoring updates no sibling |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result, resolve genuine discrepancy | FR-SAL-004; BR-001/006/019/020/023/024; NFR-003/014/017; AS-003-C04 current contribution; AS-009-C01/C05; V34-09/13; cross-file links UNBOUND until actually recorded | Retain FAIL/NOT RUN/layer/remaining limits, no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/result/limits and precise next consumer action | T007/T010 use actual source/lookup/reconciliation evidence; T008/T009 real forms link current source/result; P07/P09/P10 receive exact frozen/current canonical facts. | NONE RECORDED for this task; no extra control/artifact file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this P06 task | Documentation defines planned real reservation/release work only | P06-S02-T006-AC-001, P06-S02-T006-AC-002, P06-S02-T006-AC-003 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T007/T010 use actual source/lookup/reconciliation evidence; T008/T009 real forms link current source/result; P07/P09/P10 receive exact frozen/current canonical facts. | NOT STARTED; no earned P06 runtime capability | P06-S02-T006; FR-SAL-004; BR-001/006/019/020/023/024; NFR-003/014/017; AS-003-C04 current contribution; AS-009-C01/C05; V34-09/13 | Applicable P07 normal source/physical/global/sample/report/native/host/restore assertions remain unqualified | Perform only next authorized dependency-ready action once actual prerequisites established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P06-S02-T007

**Qualify full candidate, last-unit, source, identity and rollback races**

- [ ] P06-S02-T007 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Prove actual normal full-order reserve/release/candidate predicates, key/effect/event identity, transaction faults and commit uncertainty with independent real separate-session evidence.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify full candidate, last-unit, source, identity and rollback races | Prove actual normal full-order reserve/release/candidate predicates, key/effect/event identity, transaction faults and commit uncertainty with independent real separate-session evidence. | FR-SAL-002/003/004; BR-009/012/019/021/022/023/024/025; AS-003; AS-004; AS-006-C01; AS-005 scoped; V31-01/02/03/05/06/07/11/12/13/15; V34-09/13/21 |
| P07/global consumer boundary | T008/T009 consume real server safety before action enablement. T010 broadens actual form/storage/recovery, T011 current AT/browser matrix; no future P07 normal state is fabricated. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-002/003/004; BR-009/012/019/021/022/023/024/025; AS-003; AS-004; AS-006-C01; AS-005 scoped; V31-01/02/03/05/06/07/11/12/13/15; V34-09/13/21 | P06-VERIFY-001/003–013; D34 sections 4/7–11; D31 sections 4/6/7/10/14–17; D35/D36 | Prove actual normal full-order reserve/release/candidate predicates, key/effect/event identity, transaction faults and commit uncertainty with independent real separate-session evidence. | P06-S02-T007-AC-001, P06-S02-T007-AC-002, P06-S02-T007-AC-003, P06-S02-T007-AC-004 | T008/T009 consume real server safety before action enablement. T010 broadens actual form/storage/recovery, T011 current AT/browser matrix; no future P07 normal state is fabricated. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S02-T002](#p06-s02-t002) | Entry | Reuse S01's source/entry types and inventory-owned canonical reservations for exact real preview/confirm/cancel/result/own-commitment interfaces, without a second model or stock engine. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T003](#p06-s02-t003) | Entry | Deliver actual bounded coherent server preview from the full eligible one-warehouse candidate universe using canonical bin-code/ID greedy policy, returning a whole ready plan or honest shortages without holds/writes. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T004](#p06-s02-t004) | Entry | Confirm the whole real Draft or leave every line uncommitted, redoing full candidate policy under genuine controls and atomically writing own reservations/source/event/use/accepted evidence without physical stock change. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T005](#p06-s02-t005) | Entry | End an eligible whole unshipped source through the same sales cancellation owner, releasing only its complete active commitments and retaining the exact Picked-return interface for gated P07 integration. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T006](#p06-s02-t006) | Entry | Expose actual committed/released source and current stock/finite event/history consumers, source-bound accepted lookup and independent coherent physical/commitment/source conservation. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| Task-specific mutation/verification procedure | Before action | Actual scripts/constraints plus independently owned app/DB/run/worker/resources/cleanup capability and exact independent oracle/layer | NOT RUN; NONE RECORDED | Establish before action; do not require its own future PASS before beginning the procedure | Execute only authorized scoped work; retain original uncertainty and settle before owned cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual sales API/policy/source/reservation/event tests and owned barrier/fault/network/process/clock resources | PLANNED; reuse qualified harness | Independent complete candidates/rows/revisions/source/effects/accepted/control/late work oracle | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual affected source/master/inventory/runner/lookup code | PLANNED canonical owners | Fix introduced defects without patching fixtures or relaxing contracts | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Create positive stock through guarded opening or actual receipts and positive sales states only through normal Draft/preview/confirm/cancel. No raw H/R/reservation/confirmed/Picked/shipped/accepted operation fixtures.
2. Prove A5/B1 request3/2 whole shortage and independent B2 success, literal greedy3/2, missing shipping, inactive/foreign/wrong warehouse/source/line/balance, zero/overflow/duplicate/1–100/200/201 and read limits.
3. Read true candidate universe beyond first 200; test available stock only after 200 bins, required200 versus201 computed plan separate from invalid201 request, no truncation/manual shortcut.
4. After real preview vary selected bin metadata/revision, new earlier stocked bin/new tuple, sufficient plan, normal reserve/cancel away-back freshness and reserved-only change; current insufficient shortage versus sufficient stale/limit is exact.
5. Two distinct SOs contend last real unit; same SO confirm/confirm, Draft edit/confirm/cancel, new source/master/unit/archive/current legal currency and relevant available producer writers use genuine common control.
6. Run A-first/B-first/simultaneous before shared serialized fence and ten fresh-fixture overlaps per critical initial race; one last-unit winner H1/R1/A0, loser Draft/no allocations/reservations/confirmed event/acceptance/new movement.
7. Inject definite first/later balance/reservation/source/event/use/lock/accepted write and precommit faults; whole source/stock/rows/controls/evidence baseline preserved, existing Draft events/prior lock unchanged.
8. Prove actual normal H10/O1R4/O2R2 own cancellation, missing/mismatched identity/status/sum fails safe, original accepted confirm replay after cancel, same key changed plan/source/revision/order/ack conflicts and protected fresh-key duplicate denied.
9. Exercise mandatory in-transaction accepted hit after preflight gap ->abort provisional fences->fresh current-authorized primary-majority reconfirm; missing/unavailable not success, no replay controls/events.
10. Use actual normal-source majority commit/response loss/driver labels/network/visibility outage/restart/late settlement; no fresh body after unresolved commit. Reuse unchanged qualified runner budget evidence, rerun affected branches.
11. Test current security/CSRF/origin/workspace/source-family/secondary IDs/direct demo owner cookie and both private plans; no external provider or full sample setup.
12. Retain real source/revision/target/layer/procedure/expected/actual/failures/limits, quiesce/reconcile unknown work before independently owned cleanup. Later actual transfer/count/receipt/pick/ship combinations remain named owners.
13. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T007-AC-001 | Actual full policy/bounds | True ready/shortage/stale/complexity/foreign/shipping/limit/candidate/away-back behavior matches independent complete oracle | AS-003-C01–C04 current scope; V31-03/15 | [P06-S02-T007-VERIFY-001](#p06-s02-t007) |
| P06-S02-T007-AC-002 | Real contention no partial loser | One last-unit winner H1/R1/A0 and legal same-source/master/current writer ordering with no losing effect or orphan dependency | AS-004-C01/C02/C03; AS-009-C06; V34-21 | [P06-S02-T007-VERIFY-002](#p06-s02-t007) |
| P06-S02-T007-AC-003 | Definite failure rollback complete | No tentative reserve/release/source/event/lock/control/evidence partial result after applicable first/later write/precommit fault | BR-021; V31-01 | [P06-S02-T007-VERIFY-003](#p06-s02-t007) |
| P06-S02-T007-AC-004 | Real replay/commit outcomes safe | Original accepted key once, changed intent/fresh source protections, current majority/reconfirmation/commit-only/unknown/late resources correct | AS-005-C02/C03/C04/C07/C08 support; V31-05/06 | [P06-S02-T007-VERIFY-004](#p06-s02-t007) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T007-VERIFY-001 — Actual full policy/bounds | P06-S02-T007-AC-001; AS-003-C01–C04 current scope; V31-03/15; FR-SAL-002/003/004; BR-009/012/019/021/022/023/024/025; AS-003; AS-004; AS-006-C01; AS-005 scoped; V31-01/02/03/05/06/07/11/12/13/15; V34-09/13/21 | Actual normal sources/API/replica/complete candidate/literal plan/revision and safe no-effect corpus; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | True ready/shortage/stale/complexity/foreign/shipping/limit/candidate/away-back behavior matches independent complete oracle | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T007-VERIFY-002 — Real contention no partial loser | P06-S02-T007-AC-002; AS-004-C01/C02/C03; AS-009-C06; V34-21; FR-SAL-002/003/004; BR-009/012/019/021/022/023/024/025; AS-003; AS-004; AS-006-C01; AS-005 scoped; V31-01/02/03/05/06/07/11/12/13/15; V34-09/13/21 | Separate real sessions/pre-fence ordered/simultaneous/ten fresh critical repeats and complete raw source/control/identity oracles; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | One last-unit winner H1/R1/A0 and legal same-source/master/current writer ordering with no losing effect or orphan dependency | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T007-VERIFY-003 — Definite failure rollback complete | P06-S02-T007-AC-003; BR-021; V31-01; FR-SAL-002/003/004; BR-009/012/019/021/022/023/024/025; AS-003; AS-004; AS-006-C01; AS-005 scoped; V31-01/02/03/05/06/07/11/12/13/15; V34-09/13/21 | Real owned replica faults/full coherent baseline including pre-existing events/lock/other order, no mock/cleanup repair; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | No tentative reserve/release/source/event/lock/control/evidence partial result after applicable first/later write/precommit fault | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T007-VERIFY-004 — Real replay/commit outcomes safe | P06-S02-T007-AC-004; AS-005-C02/C03/C04/C07/C08 support; V31-05/06; FR-SAL-002/003/004; BR-009/012/019/021/022/023/024/025; AS-003; AS-004; AS-006-C01; AS-005 scoped; V31-01/02/03/05/06/07/11/12/13/15; V34-09/13/21 | Actual source/API/evidence/driver/response/restart/clock/resource and original-versus-current-attempt observations; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Original accepted key once, changed intent/fresh source protections, current majority/reconfirmation/commit-only/unknown/late resources correct | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update actual state/checkbox after full required code/check/evidence | P06-S02-T007; P06-S02-T007-AC-001, P06-S02-T007-AC-002, P06-S02-T007-AC-003, P06-S02-T007-AC-004 | NOT STARTED; no assigned owner/run/evidence |
| Parent P06/S01 scoped summaries and existing PROGRESS.md | Record exact current contributions/required exits, preserve unrelated foundation/user records | Actual source/assertion/procedure/artifact context | Future authorized implementation only; authoring updates no sibling |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result, resolve genuine discrepancy | FR-SAL-002/003/004; BR-009/012/019/021/022/023/024/025; AS-003; AS-004; AS-006-C01; AS-005 scoped; V31-01/02/03/05/06/07/11/12/13/15; V34-09/13/21; cross-file links UNBOUND until actually recorded | Retain FAIL/NOT RUN/layer/remaining limits, no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/result/limits and precise next consumer action | T008/T009 consume real server safety before action enablement. T010 broadens actual form/storage/recovery, T011 current AT/browser matrix; no future P07 normal state is fabricated. | NONE RECORDED for this task; no extra control/artifact file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this P06 task | Documentation defines planned real reservation/release work only | P06-S02-T007-AC-001, P06-S02-T007-AC-002, P06-S02-T007-AC-003, P06-S02-T007-AC-004 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T008/T009 consume real server safety before action enablement. T010 broadens actual form/storage/recovery, T011 current AT/browser matrix; no future P07 normal state is fabricated. | NOT STARTED; no earned P06 runtime capability | P06-S02-T007; FR-SAL-002/003/004; BR-009/012/019/021/022/023/024/025; AS-003; AS-004; AS-006-C01; AS-005 scoped; V31-01/02/03/05/06/07/11/12/13/15; V34-09/13/21 | Applicable P07 normal source/physical/global/sample/report/native/host/restore assertions remain unqualified | Perform only next authorized dependency-ready action once actual prerequisites established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P06-S02-T008

**Wire and qualify actual full server confirmation review before dispatch**

- [ ] P06-S02-T008 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Replace S01's saved-source entry boundary with real complete server preview and reviewed confirmation, qualifying actual normal source/API/lookup/marker/outcome before enabling K submission.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Wire and qualify actual full server confirmation review before dispatch | Replace S01's saved-source entry boundary with real complete server preview and reviewed confirmation, qualifying actual normal source/API/lookup/marker/outcome before enabling K submission. | FR-SAL-002; BR-009/023; NFR-006/007/008/014; AS-003; AS-005-C02–C08 support; AS-017-C05/C07/C08; SG-04 |
| P07/global consumer boundary | T009 current cancellation uses same owner; T010 actual recovery permutations and T011 full current matrix. No current safety failure permits dispatch. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-002; BR-009/023; NFR-006/007/008/014; AS-003; AS-005-C02–C08 support; AS-017-C05/C07/C08; SG-04 | P06-GATE-004/005; D19 sections 5/6/11; D07/D13/D27/D28; D30 section 10/13/14; D31 section 16 | Replace S01's saved-source entry boundary with real complete server preview and reviewed confirmation, qualifying actual normal source/API/lookup/marker/outcome before enabling K submission. | P06-S02-T008-AC-001, P06-S02-T008-AC-002, P06-S02-T008-AC-003 | T009 current cancellation uses same owner; T010 actual recovery permutations and T011 full current matrix. No current safety failure permits dispatch. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S02-T003](#p06-s02-t003) | Entry | Deliver actual bounded coherent server preview from the full eligible one-warehouse candidate universe using canonical bin-code/ID greedy policy, returning a whole ready plan or honest shortages without holds/writes. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T004](#p06-s02-t004) | Entry | Confirm the whole real Draft or leave every line uncommitted, redoing full candidate policy under genuine controls and atomically writing own reservations/source/event/use/accepted evidence without physical stock change. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T006](#p06-s02-t006) | Entry | Expose actual committed/released source and current stock/finite event/history consumers, source-bound accepted lookup and independent coherent physical/commitment/source conservation. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T007](#p06-s02-t007) | Entry | Prove actual normal full-order reserve/release/candidate predicates, key/effect/event identity, transaction faults and commit uncertainty with independent real separate-session evidence. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| Task-specific mutation/verification procedure | Before action | Actual scripts/constraints plus independently owned app/DB/run/worker/resources/cleanup capability and exact independent oracle/layer | NOT RUN; NONE RECORDED | Establish before action; do not require its own future PASS before beginning the procedure | Execute only authorized scoped work; retain original uncertainty and settle before owned cleanup |
| SG-04 / P06-GATE-005 real source consumer | Before enabling form dispatch | This task qualifies actual source/API/accepted lookup/replay/minimal marker/frozen body/epoch/error/outcome on normal sources | NOT RUN; NONE RECORDED | Develop/test through owned composition first, not unqualified public action or shared fixture | Enable only after all required current form safety assertions pass |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/sales/ confirmation-entry/review/typed real preview and confirm adapters plus existing route | PLANNED; extend actual S01 components | /app/sales-orders/:salesOrderId/confirm, actual saved source/preview/no client allocator | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Existing scoped operation/query/provider/marker/outcome owners | PLANNED/reuse qualified P04/P02 | Real source key/frozen plan/epoch/storage-before-Fetch/result/current refresh | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual normal API-backed confirmation browser/contract/recovery tests | PLANNED | Independent source/plan/revision/request/storage/result/reservation oracle | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Bind exact actual GET confirmation-preview and normal saved source at agreed route; remove current contract-only production gate only after real producer/safety qualifications pass, no fake data fallback.
2. Render complete saved customer/destination/warehouse/date/price/unit and server line requested/available/shortage or complete bin plan/revisions; missing saved address directs deliberate source edit.
3. Preview reserves nothing. Show no manual bin override/other warehouse/partial acceptance; shortages disable confirmation, stale/limit/error remain distinct and source/stock query failure not zero.
4. Freeze exact original reviewed source/bin/balance IDs/revisions/array order/body/key/current epoch in existing route-lived coordinator, not latest dirty form/refetch or regenerated preview on submission.
5. Persist validated exact minimal marker before Fetch, retry:false/networkMode:always/pre-dispatch connectivity and local duplicate target/action rejection, no persistence/resume/reconnect/serialization queue.
6. Qualify actual normal source/API/accepted public lookup/original-key replay/marker/storage/unknown/access/result flow before enabling Confirm; S01 component fixture is not real business proof.
7. Show current line shortage/stale/revision/reference/limit errors with input/plan context and explicit new review, never auto-trim/substitute/rebase.
8. Record known acceptance before targeted scoped source/timeline/inventory/customer/blocker/settings and implemented consumer invalidation. Historical result never overwrites newer full source; refresh failure separate.
9. Keep safe Close view/Escape/back/edit and persistent accepted/unknown/result links; closing Fetch/view is not source cancellation or rollback. T010/T011 additional corpus cannot waive form safety.
10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T008-AC-001 | Real complete preview/review | Actual normal source/server policy/line/plan/shipping/error states and complete bounded review match owning DTO, no client allocation/partial/manual fallback | AS-003 current scope; AS-017-C05 | [P06-S02-T008-VERIFY-001](#p06-s02-t008) |
| P06-S02-T008-AC-002 | Real first K consumer qualified | Actual confirmation source/API/accepted lookup/replay/marker-before-send/outcome proven before enablement, original plan/epoch preserved | SG-04; AS-005-C02–C08 support | [P06-S02-T008-VERIFY-002](#p06-s02-t008) |
| P06-S02-T008-AC-003 | Dirty/result/unknown feedback truthful | No review rebase/auto-trim/optimistic reserve, accepted-refresh warning distinct, route/access lifetime cannot lose original intent or leak old callback | AS-017-C07/C08; AS-010-C05; BR-023 | [P06-S02-T008-VERIFY-003](#p06-s02-t008) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T008-VERIFY-001 — Real complete preview/review | P06-S02-T008-AC-001; AS-003 current scope; AS-017-C05; FR-SAL-002; BR-009/023; NFR-006/007/008/014; AS-003; AS-005-C02–C08 support; AS-017-C05/C07/C08; SG-04 | Actual API-backed normal stock/Draft preview/browser with independent DOM/request/complete plan/revision oracle; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Actual normal source/server policy/line/plan/shipping/error states and complete bounded review match owning DTO, no client allocation/partial/manual fallback | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T008-VERIFY-002 — Real first K consumer qualified | P06-S02-T008-AC-002; SG-04; AS-005-C02–C08 support; FR-SAL-002; BR-009/023; NFR-006/007/008/014; AS-003; AS-005-C02–C08 support; AS-017-C05/C07/C08; SG-04 | Owned real browser/API/majority/source/reservation/evidence/storage/request/result observations; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Actual confirmation source/API/accepted lookup/replay/marker-before-send/outcome proven before enablement, original plan/epoch preserved | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T008-VERIFY-003 — Dirty/result/unknown feedback truthful | P06-S02-T008-AC-003; AS-017-C07/C08; AS-010-C05; BR-023; FR-SAL-002; BR-009/023; NFR-006/007/008/014; AS-003; AS-005-C02–C08 support; AS-017-C05/C07/C08; SG-04 | Actual concurrent stock/review/refetch/response loss/error/unmount/epoch/query/toast/navigation cases; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | No review rebase/auto-trim/optimistic reserve, accepted-refresh warning distinct, route/access lifetime cannot lose original intent or leak old callback | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update actual state/checkbox after full required code/check/evidence | P06-S02-T008; P06-S02-T008-AC-001, P06-S02-T008-AC-002, P06-S02-T008-AC-003 | NOT STARTED; no assigned owner/run/evidence |
| Parent P06/S01 scoped summaries and existing PROGRESS.md | Record exact current contributions/required exits, preserve unrelated foundation/user records | Actual source/assertion/procedure/artifact context | Future authorized implementation only; authoring updates no sibling |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result, resolve genuine discrepancy | FR-SAL-002; BR-009/023; NFR-006/007/008/014; AS-003; AS-005-C02–C08 support; AS-017-C05/C07/C08; SG-04; cross-file links UNBOUND until actually recorded | Retain FAIL/NOT RUN/layer/remaining limits, no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/result/limits and precise next consumer action | T009 current cancellation uses same owner; T010 actual recovery permutations and T011 full current matrix. No current safety failure permits dispatch. | NONE RECORDED for this task; no extra control/artifact file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this P06 task | Documentation defines planned real reservation/release work only | P06-S02-T008-AC-001, P06-S02-T008-AC-002, P06-S02-T008-AC-003 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T009 current cancellation uses same owner; T010 actual recovery permutations and T011 full current matrix. No current safety failure permits dispatch. | NOT STARTED; no earned P06 runtime capability | P06-S02-T008; FR-SAL-002; BR-009/023; NFR-006/007/008/014; AS-003; AS-005-C02–C08 support; AS-017-C05/C07/C08; SG-04 | Applicable P07 normal source/physical/global/sample/report/native/host/restore assertions remain unqualified | Perform only next authorized dependency-ready action once actual prerequisites established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P06-S02-T009

**Deliver actual Draft/Confirmed cancellation review and guarded P07 return interface**

- [ ] P06-S02-T009 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Implement exact full cancellation page on actual current source/own commitments with real K recovery, preserving P07's mandatory original-bin return and same service ownership.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver actual Draft/Confirmed cancellation review and guarded P07 return interface | Implement exact full cancellation page on actual current source/own commitments with real K recovery, preserving P07's mandatory original-bin return and same service ownership. | FR-SAL-003; BR-012/023; NFR-006/007/008/014; AS-006-C01; AS-005 scoped; AS-017-C07/C08; P06-GATE-007 |
| P07/global consumer boundary | T010/T011 qualify current real cancel states/lifetimes. T013 hands actual same-owner picked-return integration/qualification to P07 before enabling its Mark picked workflow. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-003; BR-012/023; NFR-006/007/008/014; AS-006-C01; AS-005 scoped; AS-017-C07/C08; P06-GATE-007 | D19 section 8/11; D20 section 8; D28 section 11; D30 section 10/13; D31 section 10.4/16 | Implement exact full cancellation page on actual current source/own commitments with real K recovery, preserving P07's mandatory original-bin return and same service ownership. | P06-S02-T009-AC-001, P06-S02-T009-AC-002, P06-S02-T009-AC-003 | T010/T011 qualify current real cancel states/lifetimes. T013 hands actual same-owner picked-return integration/qualification to P07 before enabling its Mark picked workflow. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S02-T005](#p06-s02-t005) | Entry | End an eligible whole unshipped source through the same sales cancellation owner, releasing only its complete active commitments and retaining the exact Picked-return interface for gated P07 integration. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T006](#p06-s02-t006) | Entry | Expose actual committed/released source and current stock/finite event/history consumers, source-bound accepted lookup and independent coherent physical/commitment/source conservation. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T007](#p06-s02-t007) | Entry | Prove actual normal full-order reserve/release/candidate predicates, key/effect/event identity, transaction faults and commit uncertainty with independent real separate-session evidence. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T008](#p06-s02-t008) | Entry | Replace S01's saved-source entry boundary with real complete server preview and reviewed confirmation, qualifying actual normal source/API/lookup/marker/outcome before enabling K submission. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| Task-specific mutation/verification procedure | Before action | Actual scripts/constraints plus independently owned app/DB/run/worker/resources/cleanup capability and exact independent oracle/layer | NOT RUN; NONE RECORDED | Establish before action; do not require its own future PASS before beginning the procedure | Execute only authorized scoped work; retain original uncertainty and settle before owned cleanup |
| SG-04 / P06-GATE-005 real source consumer | Before enabling form dispatch | This task qualifies actual source/API/accepted lookup/replay/minimal marker/frozen body/epoch/error/outcome on normal sources | NOT RUN; NONE RECORDED | Develop/test through owned composition first, not unqualified public action or shared fixture | Enable only after all required current form safety assertions pass |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/sales/ cancellation page/typed adapter/source/own plan/current result bindings | PLANNED; existing sales owner | /app/sales-orders/:salesOrderId/cancel with exact current full source/returnAcknowledgements=[] | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Existing operation/marker/provider/query/outcome/shared review components | PLANNED/reuse qualified owners | Same original source/body/key/epoch, marker-before-send/no queue/current safe result | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual normal current cancellation API/browser tests and separate Picked contract fixtures | PLANNED | Independent own/other-order/review/storage/result/no-physical oracle; future state proof labeled | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Wire exact cancellation page from current source; Draft explains planned work only, Confirmed reviews complete own committed bins/quantities and release, no mandatory reason added.
2. Submit original Expected+returnAcknowledgements=[] for Draft/Confirmed, no header attestation pretending Picked physical return or arbitrary partial own release.
3. Use real source/API/accepted lookup/replay/minimal marker/frozen body/epoch/outcome integration, qualify before enabling this action, no new cancellation coordinator.
4. Show preserved other orders and unchanged physical H/no movement after exact accepted own release, source and event result links and separate refresh warning.
5. Retain exact full-set original-bin Picked acknowledgement contract and safe state presentation/composition for P07; no dispatchable ordinary no-ack cancellation of a Picked source or false implemented physical proof.
6. Explain unfinished physical preparation must be restored to assigned bins before ordinary Confirmed cancellation/abandonment under D20; no new partial-pick state or simulated stock handling.
7. Stale/new terminal/error/unknown remains honest with current source inspection, explicit original-memory replay only, no new key/automatic release/refresh-triggered submit; close view not server cancel.
8. Qualify actual normal Draft and own Confirmed cancel, current source/revision/keys/foreign/safe feedback/access faults; actual Picked/Shipped service/races/UI remain P07 before first pick enablement.
9. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T009-AC-001 | Whole current review/release correct | Actual Draft or full own Confirmed review/body[]/source/result/other orders preserved, H unchanged/no movement or mandatory reason | AS-006-C01; FR-SAL-003 contribution | [P06-S02-T009-VERIFY-001](#p06-s02-t009) |
| P06-S02-T009-AC-002 | Real K cancellation safe | Actual source/API/lookup/replay/marker/storage/outcome/epoch qualify before dispatch, no queue/rebase/private body persistence or accepted-refresh false failure | SG-04; AS-005 current support; V34-19 | [P06-S02-T009-VERIFY-002](#p06-s02-t009) |
| P06-S02-T009-AC-003 | P07 return/state gate preserved | No Picked-as-Confirmed fallback/fake physical acknowledgement/new release service; exact original-bin full-set interface and first-pick integration owner | P06-GATE-007; D20 section 8 | [P06-S02-T009-VERIFY-003](#p06-s02-t009) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T009-VERIFY-001 — Whole current review/release correct | P06-S02-T009-AC-001; AS-006-C01; FR-SAL-003 contribution; FR-SAL-003; BR-012/023; NFR-006/007/008/014; AS-006-C01; AS-005 scoped; AS-017-C07/C08; P06-GATE-007 | Normal actual browser/API/stock/two orders/cancel and complete independent source/own-other rows/DOM/request oracle; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Actual Draft or full own Confirmed review/body[]/source/result/other orders preserved, H unchanged/no movement or mandatory reason | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T009-VERIFY-002 — Real K cancellation safe | P06-S02-T009-AC-002; SG-04; AS-005 current support; V34-19; FR-SAL-003; BR-012/023; NFR-006/007/008/014; AS-006-C01; AS-005 scoped; AS-017-C07/C08; P06-GATE-007 | Actual current cancel browser/API/evidence/response/refetch/storage/lifetime observations; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Actual source/API/lookup/replay/marker/storage/outcome/epoch qualify before dispatch, no queue/rebase/private body persistence or accepted-refresh false failure | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T009-VERIFY-003 — P07 return/state gate preserved | P06-S02-T009-AC-003; P06-GATE-007; D20 section 8; FR-SAL-003; BR-012/023; NFR-006/007/008/014; AS-006-C01; AS-005 scoped; AS-017-C07/C08; P06-GATE-007 | Actual route/contract/state dispatch/component layers and precise P07 receiving gate, no fake future accepted source; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | No Picked-as-Confirmed fallback/fake physical acknowledgement/new release service; exact original-bin full-set interface and first-pick integration owner | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update actual state/checkbox after full required code/check/evidence | P06-S02-T009; P06-S02-T009-AC-001, P06-S02-T009-AC-002, P06-S02-T009-AC-003 | NOT STARTED; no assigned owner/run/evidence |
| Parent P06/S01 scoped summaries and existing PROGRESS.md | Record exact current contributions/required exits, preserve unrelated foundation/user records | Actual source/assertion/procedure/artifact context | Future authorized implementation only; authoring updates no sibling |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result, resolve genuine discrepancy | FR-SAL-003; BR-012/023; NFR-006/007/008/014; AS-006-C01; AS-005 scoped; AS-017-C07/C08; P06-GATE-007; cross-file links UNBOUND until actually recorded | Retain FAIL/NOT RUN/layer/remaining limits, no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/result/limits and precise next consumer action | T010/T011 qualify current real cancel states/lifetimes. T013 hands actual same-owner picked-return integration/qualification to P07 before enabling its Mark picked workflow. | NONE RECORDED for this task; no extra control/artifact file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this P06 task | Documentation defines planned real reservation/release work only | P06-S02-T009-AC-001, P06-S02-T009-AC-002, P06-S02-T009-AC-003 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T010/T011 qualify current real cancel states/lifetimes. T013 hands actual same-owner picked-return integration/qualification to P07 before enabling its Mark picked workflow. | NOT STARTED; no earned P06 runtime capability | P06-S02-T009; FR-SAL-003; BR-012/023; NFR-006/007/008/014; AS-006-C01; AS-005 scoped; AS-017-C07/C08; P06-GATE-007 | Applicable P07 normal source/physical/global/sample/report/native/host/restore assertions remain unqualified | Perform only next authorized dependency-ready action once actual prerequisites established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P06-S02-T010

**Qualify actual confirmation/cancellation lookup, marker and recovery lifetimes**

- [ ] P06-S02-T010 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Prove actual normal K source/client behavior through real accepted lookup/replay/response loss/storage limits/bounded inspection/payload loss/access epochs, without duplicate reserve/release or guessed no effect.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify actual confirmation/cancellation lookup, marker and recovery lifetimes | Prove actual normal K source/client behavior through real accepted lookup/replay/response loss/storage limits/bounded inspection/payload loss/access epochs, without duplicate reserve/release or guessed no effect. | BR-023; NFR-003/007/008/014; AS-005-C02–C08; AS-010-C05/C06; AS-017-C07/C08; V31-05/06/13/16; V34-19/21 |
| P07/global consumer boundary | T011/T012 consume actual current K/browser/evidence; full AS-005-C01 needs actual receipt+shipment and P13 actual host/restore/lost-tail remains unqualified. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-023; NFR-003/007/008/014; AS-005-C02–C08; AS-010-C05/C06; AS-017-C07/C08; V31-05/06/13/16; V34-19/21 | P06-VERIFY-013/014; D07/D13; D30 sections 13/14; D31 sections 4/7/15/16; D34 section 10; D35/D36 | Prove actual normal K source/client behavior through real accepted lookup/replay/response loss/storage limits/bounded inspection/payload loss/access epochs, without duplicate reserve/release or guessed no effect. | P06-S02-T010-AC-001, P06-S02-T010-AC-002, P06-S02-T010-AC-003, P06-S02-T010-AC-004 | T011/T012 consume actual current K/browser/evidence; full AS-005-C01 needs actual receipt+shipment and P13 actual host/restore/lost-tail remains unqualified. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S02-T004](#p06-s02-t004) | Entry | Confirm the whole real Draft or leave every line uncommitted, redoing full candidate policy under genuine controls and atomically writing own reservations/source/event/use/accepted evidence without physical stock change. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T005](#p06-s02-t005) | Entry | End an eligible whole unshipped source through the same sales cancellation owner, releasing only its complete active commitments and retaining the exact Picked-return interface for gated P07 integration. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T006](#p06-s02-t006) | Entry | Expose actual committed/released source and current stock/finite event/history consumers, source-bound accepted lookup and independent coherent physical/commitment/source conservation. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T007](#p06-s02-t007) | Entry | Prove actual normal full-order reserve/release/candidate predicates, key/effect/event identity, transaction faults and commit uncertainty with independent real separate-session evidence. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T008](#p06-s02-t008) | Entry | Replace S01's saved-source entry boundary with real complete server preview and reviewed confirmation, qualifying actual normal source/API/lookup/marker/outcome before enabling K submission. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T009](#p06-s02-t009) | Entry | Implement exact full cancellation page on actual current source/own commitments with real K recovery, preserving P07's mandatory original-bin return and same service ownership. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| Task-specific mutation/verification procedure | Before action | Actual scripts/constraints plus independently owned app/DB/run/worker/resources/cleanup capability and exact independent oracle/layer | NOT RUN; NONE RECORDED | Establish before action; do not require its own future PASS before beginning the procedure | Execute only authorized scoped work; retain original uncertainty and settle before owned cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual current confirm/cancel/source/lookup/operation client/provider/query owners | PLANNED prior outputs | Normal accepted source/API not controlled fixture, historical result/current source/original intent state | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual isolated browser/network/clock/fault/process/storage/resource tests | PLANNED/reuse harness | Independent request/delay/frozen body/marker/epoch/raw source/stock/event/operation oracle | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use actual normal confirmation/cancellation/accepted evidence and suppress browser response after real majority commit; lookup/explicit permitted same-intent replay finds one effect, no new key.
2. Replay original accepted confirm after actual cancellation with its old source/bin/balance reviews; return historical Confirmed summary and current Cancelled source separately, no re-reserve/event/control.
3. Change source/plan/quantity/review/array order/return input under accepted key, test foreign scope and safe KEY_REUSE/denial; no private stored body/digest/key in projection/log/URL.
4. Inspect exact closed marker fields/20 unresolved/tab/2KiB UTF-8/19-20-21/Unicode/blocked/quota/corrupt/version/forged scope/action and storage-before-Fetch; failure blocks new required dispatch, safe existing read available, no silent eviction or payload backup.
5. Verify retry:false/networkMode:always/pre-dispatch offline/local duplicate guard/no persisted/resumed/reconnect/background/serialization mutation queue. Known local not-sent differs from post-dispatch unknown.
6. Measure four read-only inspections after 1/2/4/8 seconds/Retry-After/stop/exhaustion/deliberate recheck without hidden Query retries. Inconclusive remains unresolved.
7. Explicit same-key replay only exact surviving original in-memory body/source/key/current security. Reload/lost payload means authorized lookup/source/history/operator guidance with replay disabled/explanation, no reconstruction/rebase.
8. Later401/403/422/stale/rolledBack/notAdmitted/GET404/absence/outage cannot alone settle prior unknown; acceptance survives decode/log/refetch/diagnostic failure, current attempt versus original intent separate.
9. Exercise close/Escape/unmount/logout/demo/reauth/principal/workspace/epoch and delayed lookup/result/cache/toast/navigation; hide original unresolved marker while clearing ordinary private state, exact matching minimal late resolution only.
10. Capture real source/revision/target/driver/browser/layer/expected/actual/failures/limits, tracked late work settlement before owned cleanup; no force-unlock/repeat physical handling/operator repair or absent-result no-effect oracle.
11. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T010-AC-001 | Actual recovery/replay once | Real response-lost accepted confirm/cancel and old review replay after later source progress yields one source/reservation/release/event/result, no new controls | AS-005-C02/C03/C04; V31-05/06 | [P06-S02-T010-VERIFY-001](#p06-s02-t010) |
| P06-S02-T010-AC-002 | Marker privacy/current access safe | Exact minimal bounded storage before send/fail-closed new dispatch/current scope/retirement with no private payload/token/digest/old callback leak | AS-005-C06; AS-010-C05/C06; NFR-014 | [P06-S02-T010-VERIFY-002](#p06-s02-t010) |
| P06-S02-T010-AC-003 | Bounded explicit no-queue recovery | Four read-only inspections/Retry-After/recheck, explicit exact-memory replay only; payload loss read-only, no automatic/reconnect mutation | AS-005-C06/C08; V31-16 | [P06-S02-T010-VERIFY-003](#p06-s02-t010) |
| P06-S02-T010-AC-004 | Original outcome/resource honesty | Later attempt/error/absence/timeout never original no-effect, known accepted-refresh separate, settled resource ownership no cleanup proof | AS-005-C05/C07; D31 sections 15/16 | [P06-S02-T010-VERIFY-004](#p06-s02-t010) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T010-VERIFY-001 — Actual recovery/replay once | P06-S02-T010-AC-001; AS-005-C02/C03/C04; V31-05/06; BR-023; NFR-003/007/008/014; AS-005-C02–C08; AS-010-C05/C06; AS-017-C07/C08; V31-05/06/13/16; V34-19/21 | Actual normal browser/API/majority/evidence/raw source/event/stock and historical/current result oracle; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Real response-lost accepted confirm/cancel and old review replay after later source progress yields one source/reservation/release/event/result, no new controls | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T010-VERIFY-002 — Marker privacy/current access safe | P06-S02-T010-AC-002; AS-005-C06; AS-010-C05/C06; NFR-014; BR-023; NFR-003/007/008/014; AS-005-C02–C08; AS-010-C05/C06; AS-017-C07/C08; V31-05/06/13/16; V34-19/21 | Actual raw sessionStorage/Unicode/quota/corruption/forgery/epoch/provider/request/cache/toast assertions; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Exact minimal bounded storage before send/fail-closed new dispatch/current scope/retirement with no private payload/token/digest/old callback leak | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T010-VERIFY-003 — Bounded explicit no-queue recovery | P06-S02-T010-AC-003; AS-005-C06/C08; V31-16; BR-023; NFR-003/007/008/014; AS-005-C02–C08; AS-010-C05/C06; AS-017-C07/C08; V31-05/06/13/16; V34-19/21 | Actual clock/request method/count/frozen original body/storage/reload/offline/explicit-click oracle; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Four read-only inspections/Retry-After/recheck, explicit exact-memory replay only; payload loss read-only, no automatic/reconnect mutation | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T010-VERIFY-004 — Original outcome/resource honesty | P06-S02-T010-AC-004; AS-005-C05/C07; D31 sections 15/16; BR-023; NFR-003/007/008/014; AS-005-C02–C08; AS-010-C05/C06; AS-017-C07/C08; V31-05/06/13/16; V34-19/21 | Actual ordered original-unknown/later-failure/current lookup/refetch/late-command/oracle and cleanup context; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Later attempt/error/absence/timeout never original no-effect, known accepted-refresh separate, settled resource ownership no cleanup proof | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update actual state/checkbox after full required code/check/evidence | P06-S02-T010; P06-S02-T010-AC-001, P06-S02-T010-AC-002, P06-S02-T010-AC-003, P06-S02-T010-AC-004 | NOT STARTED; no assigned owner/run/evidence |
| Parent P06/S01 scoped summaries and existing PROGRESS.md | Record exact current contributions/required exits, preserve unrelated foundation/user records | Actual source/assertion/procedure/artifact context | Future authorized implementation only; authoring updates no sibling |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result, resolve genuine discrepancy | BR-023; NFR-003/007/008/014; AS-005-C02–C08; AS-010-C05/C06; AS-017-C07/C08; V31-05/06/13/16; V34-19/21; cross-file links UNBOUND until actually recorded | Retain FAIL/NOT RUN/layer/remaining limits, no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/result/limits and precise next consumer action | T011/T012 consume actual current K/browser/evidence; full AS-005-C01 needs actual receipt+shipment and P13 actual host/restore/lost-tail remains unqualified. | NONE RECORDED for this task; no extra control/artifact file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this P06 task | Documentation defines planned real reservation/release work only | P06-S02-T010-AC-001, P06-S02-T010-AC-002, P06-S02-T010-AC-003, P06-S02-T010-AC-004 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T011/T012 consume actual current K/browser/evidence; full AS-005-C01 needs actual receipt+shipment and P13 actual host/restore/lost-tail remains unqualified. | NOT STARTED; no earned P06 runtime capability | P06-S02-T010; BR-023; NFR-003/007/008/014; AS-005-C02–C08; AS-010-C05/C06; AS-017-C07/C08; V31-05/06/13/16; V34-19/21 | Applicable P07 normal source/physical/global/sample/report/native/host/restore assertions remain unqualified | Perform only next authorized dependency-ready action once actual prerequisites established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P06-S02-T011

**Qualify complete current sales/reservation/cancellation browser and AT states**

- [ ] P06-S02-T011 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Verify actual full current P06 source/forms/real preview/ready-shortage-stale-limit/confirm/current cancel/events across required browser/input/keyboard/assistive/style and access-lifetime matrix.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify complete current sales/reservation/cancellation browser and AT states | Verify actual full current P06 source/forms/real preview/ready-shortage-stale-limit/confirm/current cancel/events across required browser/input/keyboard/assistive/style and access-lifetime matrix. | FR-SAL-001/002/003/004 current scope; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 |
| P07/global consumer boundary | T012/T014 consume required current lane results and exact gaps. P07 real Picked/return/ship screens must qualify separately on actual producers. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001/002/003/004 current scope; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 | P06-VERIFY-015; D08/D26/D27/D28; D34 section 13; actual current source/query/outcome contracts | Verify actual full current P06 source/forms/real preview/ready-shortage-stale-limit/confirm/current cancel/events across required browser/input/keyboard/assistive/style and access-lifetime matrix. | P06-S02-T011-AC-001, P06-S02-T011-AC-002, P06-S02-T011-AC-003 | T012/T014 consume required current lane results and exact gaps. P07 real Picked/return/ship screens must qualify separately on actual producers. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S02-T008](#p06-s02-t008) | Entry | Replace S01's saved-source entry boundary with real complete server preview and reviewed confirmation, qualifying actual normal source/API/lookup/marker/outcome before enabling K submission. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T009](#p06-s02-t009) | Entry | Implement exact full cancellation page on actual current source/own commitments with real K recovery, preserving P07's mandatory original-bin return and same service ownership. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T010](#p06-s02-t010) | Entry | Prove actual normal K source/client behavior through real accepted lookup/replay/response loss/storage limits/bounded inspection/payload loss/access epochs, without duplicate reserve/release or guessed no effect. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| Task-specific mutation/verification procedure | Before action | Actual scripts/constraints plus independently owned app/DB/run/worker/resources/cleanup capability and exact independent oracle/layer | NOT RUN; NONE RECORDED | Establish before action; do not require its own future PASS before beginning the procedure | Execute only authorized scoped work; retain original uncertainty and settle before owned cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual sales list/new/edit/detail/events/real confirm/cancel/review/shared feedback components | PLANNED prior outputs | Fix current full source/plan/error/lifetime/accessibility defects, no fake P07 states | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual supported browser/keyboard/NVDA/style and tests/e2e owner | PLANNED; actual binaries/resources inspected | Real current per-screen/state/input/environment evidence, no DOM/native/host inference | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual OS/browser/channel/binary/version/DPR/viewport/input/AT/source/app/owned fixture; identify required current lanes, not installed assumptions.
2. Exercise real normal source/read/Draft/history/preview/confirmation/cancel with saved-null/complete/retained destination, long text/many bounded allocations/zero prices and loading/empty/offline/error/not-found/stale/shortage/limit/accepted/unknown/reconciling/refresh-failed states.
3. Qualify stable Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit, applicable 320x800/390x844/768x1024/1024x768/1440x900, every evaluated screen at least 390/1440; touch Chromium/WebKit390 portrait/landscape labeled emulation.
4. Use actual keyboard/NVDA+Edge for selectors/line/plan/source/bin/revision/error/summary/full-review/focus/navigation/live announcements; no hidden unreviewed rows/header-only attestation.
5. Verify safe Close view/Escape/back-to-edit during pending/unknown and truthful no-physical confirm/release context, no focus/network prison or duplicate polling announcements/toast-only feedback.
6. Check contrast/200% text+zoom/320 CSS-pixel reflow/user spacing/forced colors/reduced motion and responsive full source/plan/history.
7. Record actual current access/dirty/revision/filter/route/late-result/private cache states, preserve required current missing NOT RUN/FAIL as open, no wholesale P12 deferral or inferred native/host proof.
8. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T011-AC-001 | Current full matrix verified | Required current real source/preview/confirm/cancel screens/states/engines/viewports/input pass or precise required missing lane open | V34-18/19; D34 section 13 | [P06-S02-T011-VERIFY-001](#p06-s02-t011) |
| P06-S02-T011-AC-002 | Accessible complete review/feedback | Real keyboard/NVDA labels/errors/focus/one announcement/reflow/contrast/motion/spacing/full plan and safe close usable | AS-017-C09/C10; NFR-006 | [P06-S02-T011-VERIFY-002](#p06-s02-t011) |
| P06-S02-T011-AC-003 | State/lifetime/proof truthful | Dirty/review/current scope/accepted-refresh/unknown safe, no fake P07/DOM/emulation/global/native/host overclaim | AS-017-C07/C08; AS-010-C05; NFR-014/018 | [P06-S02-T011-VERIFY-003](#p06-s02-t011) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T011-VERIFY-001 — Current full matrix verified | P06-S02-T011-AC-001; V34-18/19; D34 section 13; FR-SAL-001/002/003/004 current scope; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 | Actual API-backed normal source/browser/OS/version/DPR/viewport/input/AT evidence; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Required current real source/preview/confirm/cancel screens/states/engines/viewports/input pass or precise required missing lane open | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T011-VERIFY-002 — Accessible complete review/feedback | P06-S02-T011-AC-002; AS-017-C09/C10; NFR-006; FR-SAL-001/002/003/004 current scope; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 | Actual keyboard/NVDA+Edge/manual/computed style/independent expected interaction assertions; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Real keyboard/NVDA labels/errors/focus/one announcement/reflow/contrast/motion/spacing/full plan and safe close usable | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T011-VERIFY-003 — State/lifetime/proof truthful | P06-S02-T011-AC-003; AS-017-C07/C08; AS-010-C05; NFR-014/018; FR-SAL-001/002/003/004 current scope; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 | Actual navigation/provider/source/error/result/request/artifact/layer/privacy/remaining owner review; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Dirty/review/current scope/accepted-refresh/unknown safe, no fake P07/DOM/emulation/global/native/host overclaim | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update actual state/checkbox after full required code/check/evidence | P06-S02-T011; P06-S02-T011-AC-001, P06-S02-T011-AC-002, P06-S02-T011-AC-003 | NOT STARTED; no assigned owner/run/evidence |
| Parent P06/S01 scoped summaries and existing PROGRESS.md | Record exact current contributions/required exits, preserve unrelated foundation/user records | Actual source/assertion/procedure/artifact context | Future authorized implementation only; authoring updates no sibling |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result, resolve genuine discrepancy | FR-SAL-001/002/003/004 current scope; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19; cross-file links UNBOUND until actually recorded | Retain FAIL/NOT RUN/layer/remaining limits, no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/result/limits and precise next consumer action | T012/T014 consume required current lane results and exact gaps. P07 real Picked/return/ship screens must qualify separately on actual producers. | NONE RECORDED for this task; no extra control/artifact file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this P06 task | Documentation defines planned real reservation/release work only | P06-S02-T011-AC-001, P06-S02-T011-AC-002, P06-S02-T011-AC-003 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T012/T014 consume required current lane results and exact gaps. P07 real Picked/return/ship screens must qualify separately on actual producers. | NOT STARTED; no earned P06 runtime capability | P06-S02-T011; FR-SAL-001/002/003/004 current scope; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 | Applicable P07 normal source/physical/global/sample/report/native/host/restore assertions remain unqualified | Perform only next authorized dependency-ready action once actual prerequisites established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P06-S02-T012

**Run affected full P06 integration and independent evidence checks**

- [ ] P06-S02-T012 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Verify complete actual S01/S02 source/API/UI/stock/event/lookup/recovery and current quality gates, fixing introduced integration regressions without redundant unrelated suites or global proof inflation.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Run affected full P06 integration and independent evidence checks | Verify complete actual S01/S02 source/API/UI/stock/event/lookup/recovery and current quality gates, fixing introduced integration regressions without redundant unrelated suites or global proof inflation. | FR-SAL-001–004 current scope; BR-001/006/009/012/019/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-09/13/18/19/21/24 |
| P07/global consumer boundary | T013 validates actual frozen P07 interface without creating future source; T014 reconciles actual full phase records only when current required exits pass. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-001–004 current scope; BR-001/006/009/012/019/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-09/13/18/19/21/24 | P06 sections 8/9/12; D34/D35/Evidence; D37 section 14; actual S01 and current outputs | Verify complete actual S01/S02 source/API/UI/stock/event/lookup/recovery and current quality gates, fixing introduced integration regressions without redundant unrelated suites or global proof inflation. | P06-S02-T012-AC-001, P06-S02-T012-AC-002, P06-S02-T012-AC-003 | T013 validates actual frozen P07 interface without creating future source; T014 reconciles actual full phase records only when current required exits pass. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S02-T002](#p06-s02-t002) | Entry | Reuse S01's source/entry types and inventory-owned canonical reservations for exact real preview/confirm/cancel/result/own-commitment interfaces, without a second model or stock engine. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T003](#p06-s02-t003) | Entry | Deliver actual bounded coherent server preview from the full eligible one-warehouse candidate universe using canonical bin-code/ID greedy policy, returning a whole ready plan or honest shortages without holds/writes. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T004](#p06-s02-t004) | Entry | Confirm the whole real Draft or leave every line uncommitted, redoing full candidate policy under genuine controls and atomically writing own reservations/source/event/use/accepted evidence without physical stock change. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T005](#p06-s02-t005) | Entry | End an eligible whole unshipped source through the same sales cancellation owner, releasing only its complete active commitments and retaining the exact Picked-return interface for gated P07 integration. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T006](#p06-s02-t006) | Entry | Expose actual committed/released source and current stock/finite event/history consumers, source-bound accepted lookup and independent coherent physical/commitment/source conservation. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T007](#p06-s02-t007) | Entry | Prove actual normal full-order reserve/release/candidate predicates, key/effect/event identity, transaction faults and commit uncertainty with independent real separate-session evidence. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T008](#p06-s02-t008) | Entry | Replace S01's saved-source entry boundary with real complete server preview and reviewed confirmation, qualifying actual normal source/API/lookup/marker/outcome before enabling K submission. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T009](#p06-s02-t009) | Entry | Implement exact full cancellation page on actual current source/own commitments with real K recovery, preserving P07's mandatory original-bin return and same service ownership. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T010](#p06-s02-t010) | Entry | Prove actual normal K source/client behavior through real accepted lookup/replay/response loss/storage limits/bounded inspection/payload loss/access epochs, without duplicate reserve/release or guessed no effect. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T011](#p06-s02-t011) | Entry | Verify actual full current P06 source/forms/real preview/ready-shortage-stale-limit/confirm/current cancel/events across required browser/input/keyboard/assistive/style and access-lifetime matrix. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| Task-specific mutation/verification procedure | Before action | Actual scripts/constraints plus independently owned app/DB/run/worker/resources/cleanup capability and exact independent oracle/layer | NOT RUN; NONE RECORDED | Establish before action; do not require its own future PASS before beginning the procedure | Execute only authorized scoped work; retain original uncertainty and settle before owned cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual affected contracts/source/inventory/API/frontend/query/provider/index/script/test graph | PLANNED outputs; reuse actual base scaffolds | Relevant nonempty format/lint/type/build/export/unit/API/replica/browser/AT and current consumer integration | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual sanitized source/target/layer/artifacts and independent current physical/commitment/source oracle | NONE RECORDED for P06 | Scoped result/limitations/failure history/resource/evidence review | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual diff/manifests/lockfile/scripts/nonempty selectors/constraints and unchanged valid producer evidence; reuse qualified unchanged proof, rerun affected/failed checks.
2. Run relevant actual format/lint/typecheck/build/runtime export graph/unit/component/API/replica/browser/AT checks, not an invented command from references.
3. Trace normal Draft->saved shipping->actual preview->confirm->source/commitment/event/lookup and independent own cancellation through real UI/API, plus whole shortage/stale/limit/foreign/current error branches.
4. Compare complete independent raw stock/active reservation/source/line/event/use/control/accepted facts, no current-page sum or production allocator/filter as expected value.
5. Verify S01 old ordinary create/edit/no-op/snapshot/revision/source events remain correct and S01 entry now bound only to real actual server policy/K flow.
6. Review all required current source/race/fault/driver/security/plan/demo/recovery/browser/AT/privacy/resource results and accepted-current/history separation; no required gap hidden by phase/sprint label.
7. Qualify available actual normal receipt/stock/metadata writers when present; retain genuine future transfer/count/clearance/pick/ship combinations with P07–P09/P12 owners, not fake positive rows.
8. Revalidate independent owned target/resource/late work settlement before cleanup; preserve failures/private evidence boundaries and exact next handoff.
9. This task earns current integration verification; it does not require T013/T014 or phase DONE before starting its procedures.
10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T012-AC-001 | Relevant actual checks agree | Required current source/contract/API/replica/UI/recovery/browser/AT assertions pass or exact current gap remains open | P06 section 9; V34-09/18/19/21/24 | [P06-S02-T012-VERIFY-001](#p06-s02-t012) |
| P06-S02-T012-AC-002 | Actual full current source coherent | Normal complete reserve/shortage/own release/history/lookup/client matches independent stock/source/event/operation invariants | AS-003; AS-004; AS-006-C01; V34-13 | [P06-S02-T012-VERIFY-002](#p06-s02-t012) |
| P06-S02-T012-AC-003 | Safety/remaining proof honest | No unsafe cleanup/repair/private payload leak/fake future state/global/native/host acceptance; current gates and later owners exact | NFR-012/014/018; P06 section 12 | [P06-S02-T012-VERIFY-003](#p06-s02-t012) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T012-VERIFY-001 — Relevant actual checks agree | P06-S02-T012-AC-001; P06 section 9; V34-09/18/19/21/24; FR-SAL-001–004 current scope; BR-001/006/009/012/019/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-09/13/18/19/21/24 | Inspect actual nonempty selectors/results/revision/target/layer with unchanged evidence reuse and fixed failures; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Required current source/contract/API/replica/UI/recovery/browser/AT assertions pass or exact current gap remains open | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T012-VERIFY-002 — Actual full current source coherent | P06-S02-T012-AC-002; AS-003; AS-004; AS-006-C01; V34-13; FR-SAL-001–004 current scope; BR-001/006/009/012/019/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-09/13/18/19/21/24 | Real API-backed normal source/browser plus coherent complete independent DB/context oracle; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Normal complete reserve/shortage/own release/history/lookup/client matches independent stock/source/event/operation invariants | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T012-VERIFY-003 — Safety/remaining proof honest | P06-S02-T012-AC-003; NFR-012/014/018; P06 section 12; FR-SAL-001–004 current scope; BR-001/006/009/012/019/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-09/13/18/19/21/24 | Actual source/write-set/resources/settlement/artifacts/privacy/current-versus-later assertion map; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | No unsafe cleanup/repair/private payload leak/fake future state/global/native/host acceptance; current gates and later owners exact | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update actual state/checkbox after full required code/check/evidence | P06-S02-T012; P06-S02-T012-AC-001, P06-S02-T012-AC-002, P06-S02-T012-AC-003 | NOT STARTED; no assigned owner/run/evidence |
| Parent P06/S01 scoped summaries and existing PROGRESS.md | Record exact current contributions/required exits, preserve unrelated foundation/user records | Actual source/assertion/procedure/artifact context | Future authorized implementation only; authoring updates no sibling |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result, resolve genuine discrepancy | FR-SAL-001–004 current scope; BR-001/006/009/012/019/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-09/13/18/19/21/24; cross-file links UNBOUND until actually recorded | Retain FAIL/NOT RUN/layer/remaining limits, no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/result/limits and precise next consumer action | T013 validates actual frozen P07 interface without creating future source; T014 reconciles actual full phase records only when current required exits pass. | NONE RECORDED for this task; no extra control/artifact file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this P06 task | Documentation defines planned real reservation/release work only | P06-S02-T012-AC-001, P06-S02-T012-AC-002, P06-S02-T012-AC-003 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T013 validates actual frozen P07 interface without creating future source; T014 reconciles actual full phase records only when current required exits pass. | NOT STARTED; no earned P06 runtime capability | P06-S02-T012; FR-SAL-001–004 current scope; BR-001/006/009/012/019/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-09/13/18/19/21/24 | Applicable P07 normal source/physical/global/sample/report/native/host/restore assertions remain unqualified | Perform only next authorized dependency-ready action once actual prerequisites established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P06-S02-T013

**Validate frozen commitment and same-owner cancellation handoff to P07**

- [ ] P06-S02-T013 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Deliver and verify the actual typed frozen full plan/current own active set/read-history/source-cancellation interface P07 needs, while keeping its real Picked/ship/physical-return safety gate explicit.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Validate frozen commitment and same-owner cancellation handoff to P07 | Deliver and verify the actual typed frozen full plan/current own active set/read-history/source-cancellation interface P07 needs, while keeping its real Picked/ship/physical-return safety gate explicit. | FR-SAL-003/004 contribution; BR-010/011/012/019/024; AS-003-C04 contribution; P06-GATE-007/009; V31-07 |
| P07/global consumer boundary | T014 records earned current P06 capability and exact P07 next task/missing association; P07 completes actual full workflow before enabling its first physical preparation action. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-SAL-003/004 contribution; BR-010/011/012/019/024; AS-003-C04 contribution; P06-GATE-007/009; V31-07 | D19 sections 7/8/12; D20 sections 3–10/12; D29 sections 7.2/9; D30 section 10; D31 sections 10.2–10.4; master P07-S01 entry | Deliver and verify the actual typed frozen full plan/current own active set/read-history/source-cancellation interface P07 needs, while keeping its real Picked/ship/physical-return safety gate explicit. | P06-S02-T013-AC-001, P06-S02-T013-AC-002, P06-S02-T013-AC-003 | T014 records earned current P06 capability and exact P07 next task/missing association; P07 completes actual full workflow before enabling its first physical preparation action. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S02-T004](#p06-s02-t004) | Entry | Confirm the whole real Draft or leave every line uncommitted, redoing full candidate policy under genuine controls and atomically writing own reservations/source/event/use/accepted evidence without physical stock change. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T005](#p06-s02-t005) | Entry | End an eligible whole unshipped source through the same sales cancellation owner, releasing only its complete active commitments and retaining the exact Picked-return interface for gated P07 integration. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T006](#p06-s02-t006) | Entry | Expose actual committed/released source and current stock/finite event/history consumers, source-bound accepted lookup and independent coherent physical/commitment/source conservation. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T007](#p06-s02-t007) | Entry | Prove actual normal full-order reserve/release/candidate predicates, key/effect/event identity, transaction faults and commit uncertainty with independent real separate-session evidence. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T012](#p06-s02-t012) | Entry | Verify complete actual S01/S02 source/API/UI/stock/event/lookup/recovery and current quality gates, fixing introduced integration regressions without redundant unrelated suites or global proof inflation. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| Task-specific mutation/verification procedure | Before action | Actual scripts/constraints plus independently owned app/DB/run/worker/resources/cleanup capability and exact independent oracle/layer | NOT RUN; NONE RECORDED | Establish before action; do not require its own future PASS before beginning the procedure | Execute only authorized scoped work; retain original uncertainty and settle before owned cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual sales.public.ts frozen source/plan/current own-set/history/cancellation interfaces and inventory public contract | PLANNED/reuse canonical owners | Exact source/line/allocation/reservation/bin/quantity/destination/price/revision/active versus historical facts | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Typed P07 consumer contract assertions and actual confirmed/current cancelled reader fixtures | PLANNED; P07 atomic association UNBOUND | Real current source interface readiness, no actual future pick/ship/return proof or new release owner | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual full accepted source/line/destination/cost/warehouse/bin/allocation/reservation IDs/quantity and event/operation lineage; exact frozen plan is fulfilled later, never a fresh greedy allocation.
2. Provide narrow typed trusted current-source/own-active-set read/check/cancellation entry within same sales owner and caller session; no sibling raw model/controller imports or second release/picklist stock model.
3. Test genuine normal Confirmed order with all its stock reserved/A0 and independent other-order commitments; own current reader remains valid, no demand freeA>=its already-owned q.
4. Preserve current versus historical plan distinction: cancelled owns frozen history but no active releasable set; future consumed/shipped records must not masquerade active. No old preview balance revision revalidation for unrelated later own fulfillment.
5. Verify exact Picked full original-bin/quantity acknowledgement schema/state boundary and same cancellation contract; no header-only/partial/foreign/missing/duplicate acknowledgement or empty-ack Picked fallback.
6. Assign P07-S01 actual pick-list/pick/Picked return/cancel service+UI/race qualification before enabling Mark picked. Actual normal P07 service can be tested while UI gated; no reverse prerequisite requiring its future PASS before constructing it.
7. Assign P07-S02 full own-reservation consumption/shipment/source negative movements/ship-cancel and P09/P12 actual count-floor/receipt/transfer/physical-clearance assertions; preserve unqualified normal producer IDs as UNBOUND.
8. Record precise actual interface/evidence/receiving capability/missing dependency and next authorized action during implementation, no P07 source/phase/sprint generated here.
9. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T013-AC-001 | Actual frozen own handoff usable | Normal Confirmed/current cancellation source/line/bin/reservation/history/current active set identities safely available even when freeA0 | FR-SAL-004 contribution; BR-024; D20 | [P06-S02-T013-VERIFY-001](#p06-s02-t013) |
| P06-S02-T013-AC-002 | Single cancellation/return gate exact | Same sales owner and typed full original-bin acknowledgement/source-status rules; actual P07 integration before first pick, no second release path/fake Picked proof | P06-GATE-007; D20 section 8 | [P06-S02-T013-VERIFY-002](#p06-s02-t013) |
| P06-S02-T013-AC-003 | Later source assertions bound honestly | Actual P07/P09/P12 consumers/remaining assertions/next action concrete or precise UNBOUND/missing context; no S02-only M3/global pass | P06-GATE-009; D37 section 14 | [P06-S02-T013-VERIFY-003](#p06-s02-t013) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T013-VERIFY-001 — Actual frozen own handoff usable | P06-S02-T013-AC-001; FR-SAL-004 contribution; BR-024; D20; FR-SAL-003/004 contribution; BR-010/011/012/019/024; AS-003-C04 contribution; P06-GATE-007/009; V31-07 | Actual normal current source/read/contract/API and independent complete own/other-order/frozen plan oracle; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Normal Confirmed/current cancellation source/line/bin/reservation/history/current active set identities safely available even when freeA0 | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T013-VERIFY-002 — Single cancellation/return gate exact | P06-S02-T013-AC-002; P06-GATE-007; D20 section 8; FR-SAL-003/004 contribution; BR-010/011/012/019/024; AS-003-C04 contribution; P06-GATE-007/009; V31-07 | Actual public import/state/schema/consumer gate review and separately labeled contract vectors, normal future proof unqualified; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Same sales owner and typed full original-bin acknowledgement/source-status rules; actual P07 integration before first pick, no second release path/fake Picked proof | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T013-VERIFY-003 — Later source assertions bound honestly | P06-S02-T013-AC-003; P06-GATE-009; D37 section 14; FR-SAL-003/004 contribution; BR-010/011/012/019/024; AS-003-C04 contribution; P06-GATE-007/009; V31-07 | Actual receiving interface/procedure/evidence/map review, no invented external atomic task; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Actual P07/P09/P12 consumers/remaining assertions/next action concrete or precise UNBOUND/missing context; no S02-only M3/global pass | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update actual state/checkbox after full required code/check/evidence | P06-S02-T013; P06-S02-T013-AC-001, P06-S02-T013-AC-002, P06-S02-T013-AC-003 | NOT STARTED; no assigned owner/run/evidence |
| Parent P06/S01 scoped summaries and existing PROGRESS.md | Record exact current contributions/required exits, preserve unrelated foundation/user records | Actual source/assertion/procedure/artifact context | Future authorized implementation only; authoring updates no sibling |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result, resolve genuine discrepancy | FR-SAL-003/004 contribution; BR-010/011/012/019/024; AS-003-C04 contribution; P06-GATE-007/009; V31-07; cross-file links UNBOUND until actually recorded | Retain FAIL/NOT RUN/layer/remaining limits, no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/result/limits and precise next consumer action | T014 records earned current P06 capability and exact P07 next task/missing association; P07 completes actual full workflow before enabling its first physical preparation action. | NONE RECORDED for this task; no extra control/artifact file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this P06 task | Documentation defines planned real reservation/release work only | P06-S02-T013-AC-001, P06-S02-T013-AC-002, P06-S02-T013-AC-003 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T014 records earned current P06 capability and exact P07 next task/missing association; P07 completes actual full workflow before enabling its first physical preparation action. | NOT STARTED; no earned P06 runtime capability | P06-S02-T013; FR-SAL-003/004 contribution; BR-010/011/012/019/024; AS-003-C04 contribution; P06-GATE-007/009; V31-07 | Applicable P07 normal source/physical/global/sample/report/native/host/restore assertions remain unqualified | Perform only next authorized dependency-ready action once actual prerequisites established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P06-S02-T014

**Reconcile both P06 sprints, current phase exits and downstream records**

- [ ] P06-S02-T014 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Bind actual S01/S02 implementation/independent assertions/evidence to P06 completion and exact P07 handoff, preserving concurrent foundation/user records and all unearned full/global/recovery scope.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Reconcile both P06 sprints, current phase exits and downstream records | Bind actual S01/S02 implementation/independent assertions/evidence to P06 completion and exact P07 handoff, preserving concurrent foundation/user records and all unearned full/global/recovery scope. | NFR-018; AS-018-C07; FR-SAL-001–004 current contribution; P06-EXIT-002/005/006/021 |
| P07/global consumer boundary | Actual next authorized dependency-ready P07/current consumer task or exact missing capability/context; unauthored atomic association remains UNBOUND. Only requested S02 document is created now. | P06 sections 3/6/8/9/12; D19/D20/D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C07; FR-SAL-001–004 current contribution; P06-EXIT-002/005/006/021 | Protocol; P06 sections 5/8/9/12; master/schedule; D37 section 14; existing PROGRESS/HANDOFF/DEC/BLK/Evidence | Bind actual S01/S02 implementation/independent assertions/evidence to P06 completion and exact P07 handoff, preserving concurrent foundation/user records and all unearned full/global/recovery scope. | P06-S02-T014-AC-001, P06-S02-T014-AC-002, P06-S02-T014-AC-003, P06-S02-T014-AC-004 | Actual next authorized dependency-ready P07/current consumer task or exact missing capability/context; unauthored atomic association remains UNBOUND. Only requested S02 document is created now. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P06-S02-T001](#p06-s02-t001) | Entry | Verify real valid sales Draft/event/read/entry, canonical stock/current controls/lookup/client interfaces and owned context before consuming them; foundation files and inspection evidence are not sales runtime proof. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T002](#p06-s02-t002) | Entry | Reuse S01's source/entry types and inventory-owned canonical reservations for exact real preview/confirm/cancel/result/own-commitment interfaces, without a second model or stock engine. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T003](#p06-s02-t003) | Entry | Deliver actual bounded coherent server preview from the full eligible one-warehouse candidate universe using canonical bin-code/ID greedy policy, returning a whole ready plan or honest shortages without holds/writes. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T004](#p06-s02-t004) | Entry | Confirm the whole real Draft or leave every line uncommitted, redoing full candidate policy under genuine controls and atomically writing own reservations/source/event/use/accepted evidence without physical stock change. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T005](#p06-s02-t005) | Entry | End an eligible whole unshipped source through the same sales cancellation owner, releasing only its complete active commitments and retaining the exact Picked-return interface for gated P07 integration. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T006](#p06-s02-t006) | Entry | Expose actual committed/released source and current stock/finite event/history consumers, source-bound accepted lookup and independent coherent physical/commitment/source conservation. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T007](#p06-s02-t007) | Entry | Prove actual normal full-order reserve/release/candidate predicates, key/effect/event identity, transaction faults and commit uncertainty with independent real separate-session evidence. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T008](#p06-s02-t008) | Entry | Replace S01's saved-source entry boundary with real complete server preview and reviewed confirmation, qualifying actual normal source/API/lookup/marker/outcome before enabling K submission. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T009](#p06-s02-t009) | Entry | Implement exact full cancellation page on actual current source/own commitments with real K recovery, preserving P07's mandatory original-bin return and same service ownership. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T010](#p06-s02-t010) | Entry | Prove actual normal K source/client behavior through real accepted lookup/replay/response loss/storage limits/bounded inspection/payload loss/access epochs, without duplicate reserve/release or guessed no effect. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T011](#p06-s02-t011) | Entry | Verify actual full current P06 source/forms/real preview/ready-shortage-stale-limit/confirm/current cancel/events across required browser/input/keyboard/assistive/style and access-lifetime matrix. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T012](#p06-s02-t012) | Entry | Verify complete actual S01/S02 source/API/UI/stock/event/lookup/recovery and current quality gates, fixing introduced integration regressions without redundant unrelated suites or global proof inflation. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| [P06-S02-T013](#p06-s02-t013) | Entry | Deliver and verify the actual typed frozen full plan/current own active set/read-history/source-cancellation interface P07 needs, while keeping its real Picked/ship/physical-return safety gate explicit. | NOT RUN; NONE RECORDED for P06 | Verify consumed actual source/interface/checks, not authored checkbox | Start only when required capability is usable |
| Task-specific mutation/verification procedure | Before action | Actual scripts/constraints plus independently owned app/DB/run/worker/resources/cleanup capability and exact independent oracle/layer | NOT RUN; NONE RECORDED | Establish before action; do not require its own future PASS before beginning the procedure | Execute only authorized scoped work; retain original uncertainty and settle before owned cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| This sprint/S01/parent P06/D37 and existing Implementation control/spec/evidence references | Existing docs; only update under authorized implementation | Exact task/index/phase/progress/traceability/decision/blocker/handoff state/evidence agreement | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |
| Actual P07/current consumer interfaces and sanitized scoped artifacts | PLANNED runtime outputs; no P06 evidence at authoring | Precise earned capability/current limits/next ready task or missing/UNBOUND context | Reuse canonical actual owner/current consumer and inspected base source; planned domain file not observed code |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Review actual both-sprint task/AC/VERIFY/results and all P06-EXIT-001–021; do not require this task's own future DONE or phase DONE to start review.
2. Resolve genuine source/storage/wire/stock/policy/event/control/recovery/UX discrepancy in owning specs and existing DEC/BLK during authorized implementation, never waive required proof or create duplicate contracts.
3. Bind exact requirement/AS/task/local AC/VERIFY/V/source/revision-or-worktree/target/layer/result/safe artifact forward/reverse in D37 section 14, preserving initial FAIL/NOT RUN and current-versus-later limits.
4. Only check real canonical tasks/DONE when implementation/verification/evidence/records agree; derive index/phase/PROGRESS and preserve unrelated P00/foundation/user state. P06 DONE only if both actual sprint scopes/current phase gates pass.
5. Update existing HANDOFF with actual branch/worktree/task/completed/pending procedures/exact blocker/resource/original unknown and next authorized dependency-ready P07 task or UNBOUND/missing capability.
6. Keep FR-SAL-003 Picked return/ship terminal and FR-SAL-004 actual pick-list/shipment remainder open with P07, full AS-003-C04 branch scope explicit, no family-only PASS.
7. Retain full proposal no-opening +60/-30/-1 and final H29, D32 full 34/30 sample, actual report/workload/native/host/topology/quiescence/custody/coherent restore/security/old-prefix lost-tail/release obligations.
8. This authoring writes only requested S02, no existing record/source/spec/test/evidence/index update, P00/P01 resume, commit/branch/merge/push/deploy/provider/subagent or next file follows.
9. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind real task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P06-S02-T014-AC-001 | Actual phase records agree | Both-sprint source/task/assertion/check/index/phase/progress/evidence and next action consistent, required current exits pass before P06 DONE | AS-018-C07; completion rule | [P06-S02-T014-VERIFY-001](#p06-s02-t014) |
| P06-S02-T014-AC-002 | Traceability real/scoped | Exact current requirement/AS/task/AC/VERIFY/V/source/context/result/artifact and privacy/limits binding, later physical/global proof not promoted | D37 section 14; Evidence guide | [P06-S02-T014-VERIFY-002](#p06-s02-t014) |
| P06-S02-T014-AC-003 | P07 next action safe | Earned exact frozen/current own plan and shared cancellation interface with first-pick return gate and precise next task or missing/UNBOUND context | P06-GATE-007/009; P06-EXIT-021 | [P06-S02-T014-VERIFY-003](#p06-s02-t014) |
| P06-S02-T014-AC-004 | Global remainder retained | No S02-only M3/full AS/Picked/ship/sample/report/native/host/restore/release claim or unrelated record reset | P06 section 12; NFR-018 | [P06-S02-T014-VERIFY-004](#p06-s02-t014) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P06-S02-T014-VERIFY-001 — Actual phase records agree | P06-S02-T014-AC-001; AS-018-C07; completion rule; NFR-018; AS-018-C07; FR-SAL-001–004 current contribution; P06-EXIT-002/005/006/021 | Independent actual source/check/artifact/record comparison with retained failure history, no document count/forecast pass; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Both-sprint source/task/assertion/check/index/phase/progress/evidence and next action consistent, required current exits pass before P06 DONE | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T014-VERIFY-002 — Traceability real/scoped | P06-S02-T014-AC-002; D37 section 14; Evidence guide; NFR-018; AS-018-C07; FR-SAL-001–004 current contribution; P06-EXIT-002/005/006/021 | Actual forward-reverse source/revision/target/layer/result/artifact/privacy review; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Exact current requirement/AS/task/AC/VERIFY/V/source/context/result/artifact and privacy/limits binding, later physical/global proof not promoted | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T014-VERIFY-003 — P07 next action safe | P06-S02-T014-AC-003; P06-GATE-007/009; P06-EXIT-021; NFR-018; AS-018-C07; FR-SAL-001–004 current contribution; P06-EXIT-002/005/006/021 | Actual receiving record/interface/producer proof/remaining assertion map, no unsafe hidden prerequisite; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | Earned exact frozen/current own plan and shared cancellation interface with first-pick return gate and precise next task or missing/UNBOUND context | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |
| P06-S02-T014-VERIFY-004 — Global remainder retained | P06-S02-T014-AC-004; P06 section 12; NFR-018; NFR-018; AS-018-C07; FR-SAL-001–004 current contribution; P06-EXIT-002/005/006/021 | Exact current versus P07–P13 normal-source/operational assertion/owner map; inspect actual test owners/selectors from section 4, independently expected source/stock/identity outcomes and owned target context. | No S02-only M3/full AS/Picked/ship/sample/report/native/host/restore/release claim or unrelated record reset | NOT RUN | NONE RECORDED for this P06 task; no runtime revision/date/target claimed | Required actual current layer must execute or stay open. Pure/component/aborted/current producer proof is not full P07/global/native/host/recovery acceptance. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update actual state/checkbox after full required code/check/evidence | P06-S02-T014; P06-S02-T014-AC-001, P06-S02-T014-AC-002, P06-S02-T014-AC-003, P06-S02-T014-AC-004 | NOT STARTED; no assigned owner/run/evidence |
| Parent P06/S01 scoped summaries and existing PROGRESS.md | Record exact current contributions/required exits, preserve unrelated foundation/user records | Actual source/assertion/procedure/artifact context | Future authorized implementation only; authoring updates no sibling |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind actual requirement/AS/task/AC/VERIFY/V/source/context/result, resolve genuine discrepancy | NFR-018; AS-018-C07; FR-SAL-001–004 current contribution; P06-EXIT-002/005/006/021; cross-file links UNBOUND until actually recorded | Retain FAIL/NOT RUN/layer/remaining limits, no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/result/limits and precise next consumer action | Actual next authorized dependency-ready P07/current consumer task or exact missing capability/context; unauthored atomic association remains UNBOUND. Only requested S02 document is created now. | NONE RECORDED for this task; no extra control/artifact file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this P06 task | Documentation defines planned real reservation/release work only | P06-S02-T014-AC-001, P06-S02-T014-AC-002, P06-S02-T014-AC-003, P06-S02-T014-AC-004 | Planned acceptance; no observed runtime result | NOT RUN | NONE RECORDED; verify actual prerequisites before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Actual next authorized dependency-ready P07/current consumer task or exact missing capability/context; unauthored atomic association remains UNBOUND. Only requested S02 document is created now. | NOT STARTED; no earned P06 runtime capability | P06-S02-T014; NFR-018; AS-018-C07; FR-SAL-001–004 current contribution; P06-EXIT-002/005/006/021 | Applicable P07 normal source/physical/global/sample/report/native/host/restore assertions remain unqualified | Perform only next authorized dependency-ready action once actual prerequisites established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

## 7. Sprint integration and verification

Task-level checks stay with their task blocks. This register owns additional cross-task/integration assertions and points to task results without duplicating their independent completion controls.

Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), appropriate domain fixtures and the relevant [35 environment](../../35_Deployment_and_Environment_Standards.md)/[36 operations](../../36_Monitoring_Backup_and_Recovery.md) procedures. Test boundaries match the actual change; no application run is invented for documentation-only work.

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| P06-S02-INTEGRATION-001 — exact current domain contracts/identity | T002–T006; P06-VERIFY-001; V34-01/02/09; V31-15 | Independent raw codec/model/constraint/index/scalar/source/reservation/event/DTO/strict input/query/context/result/canonical array corpus; actual positives from normal producers | Exact selected schema/identity/bounds/null/Long/provenance and safe public exports; no second reservation model/TTL/private data/preview token/source action shortcut | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits bound during implementation |
| P06-S02-INTEGRATION-002 — actual coherent read-only preview | T003/T008; P06-VERIFY-003; V31-03; AS-003 current scope | Normal saved shipping/current source + guarded stock, missing shipping/foreign/inactive/wrong parent/read outage; independent raw source/control/candidate before-after | Exact ready or shortage/allocation[]/safe errors and observation; no holds/materialization/business controls/source/stock write | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits bound during implementation |
| P06-S02-INTEGRATION-003 — whole shortage/sufficient/nonphysical confirmation | T004/T007/T008; P06-VERIFY-004/008; AS-003-C01/C02 | Independent A5/B1 requestA3/B2 versus separate B2 normal source, complete source/reservation/balance/event/operation/lock baseline | Whole Draft rollback/B short1 or complete A3/B2 reserve; H unchanged, no losing confirmation event/operation/physical movement | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits bound during implementation |
| P06-S02-INTEGRATION-004 — full greedy/200 boundary/candidate freshness | T003/T004/T007; P06-VERIFY-005/006; V31-03 | Literal bins A-01 A3/A-02 A4 demand5=>3/2, stock beyond first 200 candidates, computed 200/201 and input 201 separate, new earlier stocked tuple/bin metadata/normal reserve-cancel away-back | Full eligible policy/current observation, no truncation/manual/fallback; insufficient shortage, sufficient changed review stale, computed limit distinct, no rebase/substitution | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits bound during implementation |
| P06-S02-INTEGRATION-005 — actual last-unit/source/master predicate races | T004/T005/T007; P06-VERIFY-007; AS-004-C01/C02/C03; V34-21 | Normal real last unit/two Drafts, same source/action/edit/cancel/current eligibility/unit/archive/legal settings writers; separate sessions/pre-fence A-first/B-first/simultaneous+ten fresh critical overlaps | One last-unit winner H1/R1/A0, no losing row/source/event/evidence/movement or orphan active dependency; no sequential/mock/no-op predicate substitute | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits bound during implementation |
| P06-S02-INTEGRATION-006 — complete definite write rollback | T004/T005/T007; P06-VERIFY-008; V31-01 | Real replica faults after each applicable first/later balance/reservation/source/event/use/lock/accepted write/precommit with independent coherent baseline | No partial current reserve/release/source/event/control/accepted/lock effect; prior Draft event/stock origin/other order/lock preserved | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits bound during implementation |
| P06-S02-INTEGRATION-007 — exact own cancellation/history | T005/T006/T009; P06-VERIFY-009/010; AS-006-C01; V31-07; V34-13 | Normal H10/O1 confirms4/O2 confirms2, cancelO1 ->H10/R2/A8; independent Draft cancel, identity/status/quantity/parent/revision mismatch and complete source/history oracle | Only full own active set released, correct terminal source/reservation/event/accepted stamps, no approximate clamp/other order release/H or physical movement/TTL/reallocation | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits bound during implementation |
| P06-S02-INTEGRATION-008 — current source/lookup/key/commit outcomes | T004–T007/T010; P06-VERIFY-013; V31-05/06/17 | Real accepted confirm/cancel, original old plan replay after cancel, changed semantic source/order/quantity/ack/review, preflight gap/recheck/abort/fresh-majority reconfirm, network/response loss/restart/late work | One historical accepted result/reserve/release/event, no replay controls; current authority/KEY_REUSE safe, no fresh body after unresolved commit/absence no-effect or timer-cleanup proof | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits bound during implementation |
| P06-S02-INTEGRATION-009 — private scope/master/currency/plans/demo | T003–T007/T010; P06-VERIFY-011/012; V31-11/12/13 | Independent foreign source/customer/supplier/address/product/bin/balance/reservation/line/event/result/filter, current/expired session/CSRF/origin/method/header/body, both plans/demo with owner cookie and legal current master writers | No wrong family/parent/client authority/foreign leak/private result demo mutation, no Pro sales gate. Preserve actual stock-origin currency lock/unit/history, no unlocked-stock fixture | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits bound during implementation |
| P06-S02-INTEGRATION-010 — actual UI/marker/outcome/recovery lifetimes | T008–T010; P06-VERIFY-014; SG-04; V34-19 | Normal confirm/cancel API-backed browser/lookup/source, raw minimal storage20/2KiB/quota/parse/forged scope/UTF-8, frozen plan/request counts/Retry-After/four read-only inspections/reload/explicit replay/epochs/refetch | Real K form qualified before enablement; no payload/auto queue/reconstruction/new key/old scope leak, original unknown survives later rejection/absence, accepted-refresh separate | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits bound during implementation |
| P06-S02-INTEGRATION-011 — actual current complete screen/AT matrix | T008–T011; P06-VERIFY-015; V34-18/19 | Real current source/Draft/events/preview/shortage/stale/limit/confirm/cancel/error/unknown/accepted states in D34 supported engine/input/viewport/keyboard/NVDA+Edge/style matrix, context recorded | Current required lanes pass or precise NOT RUN/open; full review/labels/errors/one announcement/focus/safe close/reflow/contrast, no DOM/emulation/native/host inference | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits bound during implementation |
| P06-S02-INTEGRATION-012 — actual current reconciliation and frozen P07 gate | T006/T012/T013; P06-VERIFY-010/016; V34-13 | Independent coherent complete H/physical sum/R active sum/source/event/result/current readers, actual full own set even freeA0 and same-owner cancellation/current-versus-history contract | No repair/page sum/fake committed history; exact actual P07 read/interface and full Picked-return/cancel before first pick, actual later producers unqualified | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits bound during implementation |
| P06-S02-INTEGRATION-013 — both-sprint checks/records/privacy/receiving | T012–T014; P06-VERIFY-016; AS-018-C07; V34-24 | Actual nonempty scripts/source/export graph/assertions/revision/target/layer/artifacts, failures/resources/cleanup/private boundary and forward-reverse D37/phase/record/receiver review | All current required gates and both actual sprints agree; no document-count/family-only/P06-only M3/sample/report/native/host/restore/release PASS | NOT RUN | NONE RECORDED for P06; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits bound during implementation |

All unrun checks remain NOT RUN and evidence NONE RECORDED. Planned commands/test paths are labeled planned. Inspect actual manifests/scripts/fixtures before execution; a command exit or screenshot alone is not the required assertion.

Mocks cannot establish real replica-set atomicity/races, native browser/AT/host behavior, complete edge CSV bytes or recoverable backups. Retain actual context/limitations and preserve FAIL history when fixing/rerunning.

## 8. Sprint exit acceptance

These are sprint gates, not duplicate atomic task checkboxes. Refine the concrete outcome and add any independent integration exit required by the master/phase.

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P06-S02-EXIT-001 | Actual complete server preview/review/whole-order reserve or shortage, exact own Draft/Confirmed cancellation/history and real source-specific API/UI/lookup/recovery qualify at required current layers, ready for both-sprint P06 completion and gated P07 consumption. | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P06-S02-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P06-S02-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P06-S02-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P06-S02-EXIT-005 | Exact selected preview/confirm/cancel/source/reservation/event/scalar/identity/index/DTO/problem contracts implemented in canonical owners | T002–T006; P06-EXIT-007; INTEGRATION-001 | NONE RECORDED for P06 | NOT RUN | No duplicate ledger/TTL/new state/pending claim/preview token/receipt-like physical effect |
| P06-S02-EXIT-006 | Actual coherent read-only full eligible server preview validates saved shipping/scope and exact greedy plan/shortage/limit with no business hold/write | T003/T008; P06-EXIT-009; INTEGRATION-002/004 | NONE RECORDED for P06 | NOT RUN | No missing-source fake readiness/client allocator/first 200 scan/truncated plan/FIFO/manual/warehouse fallback |
| P06-S02-EXIT-007 | Actual full confirmation reserves every line or entire rejected attempt stays Draft at baseline, complete source/reservation/event/use/control/accepted facts atomically linked with no H change | T004/T007; P06-EXIT-010; INTEGRATION-003/006 | NONE RECORDED for P06 | NOT RUN | Real A5/B1 shortage and B2 sufficient, required first/later write rollback, prior events/lock preserved; no physical movement |
| P06-S02-EXIT-008 | Exact current reviewed source/bin/balance/full candidate policy enforces stale-versus-shortage/complexity and actual last-unit/away-back/phantom/current writer ordering | T003/T004/T007; P06-EXIT-011/012; INTEGRATION-004/005 | NONE RECORDED for P06 | NOT RUN | Required real separate-session overlap/order/repetitions, one H1/R1/A0 winner/no losing facts; no silent review rebase/substitution/no-op fence |
| P06-S02-EXIT-009 | Actual Draft/Confirmed cancellation releases only exact full own active commitments, preserves other orders and original source/history, no physical effect | T005/T006/T009; P06-EXIT-013; INTEGRATION-007 | NONE RECORDED for P06 | NOT RUN | H10/O1R4/O2R2 ->H10/R2/A8, complete exact identity/CAS/stamps/event/accepted; no approximate clamp/TTL/reallocation |
| P06-S02-EXIT-010 | Populated source/own reservation/event/result/lookup/current history/read consumers and complete coherent no-repair conservation faithful | T006/T012; P06-EXIT-014; INTEGRATION-007/012 | NONE RECORDED for P06 | NOT RUN | No page-summed R/production self-oracle/unbounded events/snapshot rewrite/failed-read zero or repair |
| P06-S02-EXIT-011 | Current authority/master/unit/currency/linked source/HTTP/API/UI/lookup scope/security/demo/both-plan checks qualify on actual current sources | T003–T007/T010; P06-EXIT-015/016; INTEGRATION-009 | NONE RECORDED for P06 | NOT RUN | No foreign leak/client ID authority/Pro sales restriction/private demo result; stock-origin lock provenance retained, no fiction |
| P06-S02-EXIT-012 | Real accepted original-key lookup/replay/semantic conflict/mandatory gated recheck/fresh-majority reconfirm/commit uncertainty/bounds/late ownership safe | T004–T007/T010; P06-EXIT-017; INTEGRATION-008 | NONE RECORDED for P06 | NOT RUN | No replay source/control/event writes, fresh body/new key after unknown commit or absent/later error no-effect guess |
| P06-S02-EXIT-013 | Actual normal confirm/cancel source/API/accepted lookup/marker/frozen input/outcome/epoch qualified before action enablement, full current recovery fault/lifetime cases pass | T008–T010; P06-EXIT-018; SG-04; INTEGRATION-010 | NONE RECORDED for P06 | NOT RUN | No shared fixture-only business proof/private plan persistence/automatic queued mutation/reconstructed replay/old scope callback |
| P06-S02-EXIT-014 | Required current schema/API/real replica/predicate/race/fault/driver/read/browser/keyboard/NVDA/style/privacy/resource checks pass with independent evidence | T007/T010–T012; P06-EXIT-019; INTEGRATION-011/013 | NONE RECORDED for P06 | NOT RUN | Required current FAIL/NOT RUN stays open, no wholesale P12 or DOM/static/emulation/native/host substitute |
| P06-S02-EXIT-015 | Actual frozen full source/own active set/current-historical/shared cancellation contract handed to P07 with exact Picked return/pick/ship qualification gate before Mark picked | T013; P06-EXIT-020; P06-GATE-007; INTEGRATION-012 | NONE RECORDED for P06 | NOT RUN | No second release path/Picked-as-Confirmed/fake future source/greedy reallocation/free-A test on own committed stock |
| P06-S02-EXIT-016 | Both actual P06 sprint/task/phase/progress/traceability/evidence/DEC/BLK/HANDOFF agree and exact next ready action/remaining global/source/operational branch recorded | T014; P06-EXIT-001–021; INTEGRATION-013 | NONE RECORDED for P06 | NOT RUN | Only actual current phase exits permit P06 DONE, external atomic bindings UNBOUND until authored, P07/M3/global/sample/report/native/host/restore/release remain separate |

A sprint is DONE only when its required exits pass; tasks, sprint, phase, requirement and release are different scopes. A component handoff does not globally verify later host/recovery/consumer assertions. Required FAIL/NOT RUN or unsafe unresolved effects stay open.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / task or exit link | Actual artifact/evidence |
| --- | --- | --- | --- |
| Canonical real sales preview/confirm/cancel/source/event/own reservation/read/result contracts and installed constraints | PLANNED; inspect/reuse actual S01/P04 owners and base scaffolds | T002–T006; EXIT-005–011 | NONE RECORDED for P06 |
| Actual full-candidate read policy/whole reserve/own release/accepted lookup/current reconciliation source services | PLANNED; same Core runner/inventory reservation/stock/operation ownership | T003–T007; EXIT-006–012 | NONE RECORDED for P06 |
| Real confirmation/cancel pages/shared marker/outcome/query/access integration qualified on normal accepted sources | PLANNED; replace S01 entry-only boundary with actual S02 producers | T008–T011; EXIT-013/014 | NONE RECORDED for P06 |
| Actual owned current API/replica/race/fault/driver/browser/AT/privacy/resource evidence and exact both-sprint/frozen P07 records | PLANNED; no task/test/source/evidence/control sibling created now | T007/T010–T014; EXIT-014–016 | NONE RECORDED for P06 |

| Receiving phase/sprint/task | Earned interface/data/behavior boundary | Producer evidence/contract | Remaining integration/host/recovery owner and state | Exact next action |
| --- | --- | --- | --- | --- |
| Actual S01/current sales/inventory/customer/location readers | Real source Confirmed/Cancelled/frozen plan/own active-released set/event/result/lookup facts and correct R/A/control/history | T004–T012 actual normal-source evidence when earned; D19/D29–D31 | Actual future Picked/Shipped/consumed/location-clearance history and full reports remain unqualified | Integrate current consumers/invalidation now, no stock/event duplication or base provider mistaken for private epoch protocol |
| [Planned P07-S01](../Phase_07_Picking_and_Shipments/P07-S01_Pick_Queue_Pick_Lists_and_Picked_Order_Cancellation.md)/P07-S02; actual atomic associations UNBOUND | Actual complete frozen source/destination/price/warehouse/bin/allocation/reservation/quantity/current source/read/shared cancellation owner, own set valid even freeA0 | T013 actual source/interface/accepted/current evidence; P06-S02 is central P07-S01 hard entry | Actual pick-list/pick/full Picked original-bin return/cancel and full own shipment/pick-cancel/ship-cancel/source UI qualification NOT RUN | Complete/qualify exact same-owner Picked handling before enabling Mark picked, use actual normal services while UI gated, no new allocator/release service/header-only return |
| P09/P12 count and cross-source consumers (atomic associations UNBOUND) | True R/freshness/full active owned set/current scoped source blockers/read facts | Actual P06 current reserve/release/away-back evidence and exact D17/D22/D31 interfaces | Actual count capture/recount/generation/floor/posting and normal receipt/transfer/count/physical clearance combinations NOT RUN | Use real complete source producers/independent fixtures; no fake count/receipt/transfer/physical delta/orphan reservation to fill proof |
| P10 dashboard/report/CSV (atomic associations UNBOUND) | Canonical source/commitment/R/A/current source statuses/event/physical distinction and coherent full matching readers | Actual P06/P07 source facts; central P10 hard prerequisites/D23/D30 retained | Full metrics/low-stock/report/export/workload/runtime source populations NOT RUN; C32-01 source already reconciled | Compose authoritative full predicates/totals, not current page/client event sums or synthetic quantity patches |
| P11 full sample/public and P12 global (atomic associations UNBOUND) | Normal full Draft/preview/confirm/cancel source service and frozen intent/accepted identity/read interfaces | D32/D34 plus actual scoped current evidence only | Full 34 accepted/30 movements, full no-opening +60/-30/-1 proposal, AS-005 receipt+shipment, sample preservation/public redaction/captures/global workload NOT RUN | Use all normal later services/exact frozen seed manifest/target guards and source-specific scopes; no sample publication or replacement oracle |
| P13 native/deployment/operations/backup/restore/release (atomic associations UNBOUND) | Exact stock/source/reservation/event/action identity and tracked late/outcome/read-only reconciliation/operator context | D35/D36; actual tested local source/driver/browser context only | Actual provider/proxy/multi-member/native extensions/quiescence/custody/coherent restore/security/old-prefix lost-tail/release NOT RUN | Establish actual authorized owned target then qualify, local restart/absent result/replayed old key into rewound history not no-effect proof |
| Actual phase/task/control owners | Earned current both-sprint scope and exact next ready action/remaining assertion map | T014; protocol/D37 section 14 actual source/context/artifacts only | P06/sprint/requirement/M3/global/release states distinct, external atomic links UNBOUND until authored | During authorized implementation synchronize real records without resetting unrelated foundation/user changes; authoring updates none |

Do not hide a missing prerequisite to safely consume the claimed handoff. Planned downstream locators are labeled, actual absent associations remain UNBOUND and unqualified branches remain NOT RUN. Preserve exact shared contracts and source/history identity.

## 10. Risks, decisions, blockers and records

| Issue/decision reference or precise risk | Affected task/gate/criterion | Required resolution / owning record | Actual state and next action |
| --- | --- | --- | --- |
| Foundation concurrent bootstrap versus actual domain readiness | T001/entry/authoring context | Preserve current source/index/branch/evidence/D35 work and inspect actual domain/producer capability, not root file presence | Foundation app/common/scalars/provider/tests exist, sales/inventory modules absent at inspection and P06 runtime proof unestablished |
| Partial/false success from S01 entry/component fixture | T003/T004/T008; FR-SAL-002 | Only actual server full candidate/whole normal action and real source/API/lookup/storage/outcome qualify dispatch | No fake ready/accepted/stock state, production test action/seed/opening endpoint or client allocator |
| Candidate phantom/first 200/complexity/review weakened | T003/T004/T007; V31-02/03 | Full source universe recomputed under genuine common mutation boundary, exact original revisions, distinct insufficient/stale/computed limit | No submitted-bin-only/no-op fence/truncation/manual substitution/auto-trim/rebase |
| Approximate own release/current free-stock test or new cancellation owner | T005/T009/T013; BR-012/024 | Full own immutable set/current source/balance/terminal state and same sales owner; P07 exact original-bin full return before pick enabled | No other-order release/clamp/TTL/reallocation/empty-ack Picked fallback/fake positive future state |
| Currency/archive/current source impossible fixture | T004–T007; P06-VERIFY-011 | Real opening/receipt stock already locks currency, retain provenance and current controls; safe terminal cleanup only as owned, absent-lock defensive pure vector not fake stock | No unlocked H/prior lock deletion/currency-free product/active orphan/history reset |
| Commit ambiguity/replay/late work wrong proof | T004/T005/T007/T010; BR-023 | Same original intent/current-authorized majority evidence/abort+fresh reconfirm/commit-only retry after uncertainty and tracked resources | No fresh body/new key/absence or later error no-effect/timer/endSession/process-death rollback inference |
| Private plan storage or access/current-result leak | T008–T010; SG-04 | Exact minimal bounded marker-before-Fetch/current server scope/frozen memory/no queue/four read-only lookups/explicit replay/payload-loss rules | Required failure blocks new action, safe read stays; no full body/address/ack/token/digest storage or old epoch DTO/toast/nav |
| Required current browser/AT/replica/resource or schedule gap | T007/T010–T012; sprint/phase exits | Keep exact current NOT RUN/FAIL/resource/forecast in existing executing owners, no blanket later waiver/paid provider fallback | 3/4/5 effort days assumed, no scope/acceptance reduction |
| Current phase/global/source/host proof inflated | T013/T014; P06 handoff | Exact P07/P09–P13 real producer/normal fixture/current layer and external binding ownership preserved | P06 current pass not full FR-SAL-003/004/Picked/ship/global AS/M3/sample/report/native/host/restore/release |
| C32-01/DEC-019/BLK-002 earlier wording | Downstream P10/report fixture reuse | D23 source legal open7+open2=incoming9 reconciled, actual report/runtime query still unqualified | Not a S02 correction blocker or authority for sibling correction/publication/deploy |

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md) and [handoff](../HANDOFF.md) as their owners. This table links sprint impact; it is not another tracker.

During authorized implementation, update actual task/phase summaries, document 37, affected contracts and existing records under the protocol. Preserve unrelated changes and valid evidence. Reforecast central assumptions when justified instead of dropping acceptance to meet a window.

A request to author this sprint file alone writes only this file. It creates no phase/control/test/evidence/source/configuration file, performs no operational action and does not check a task. Application execution and any external/destructive action follow actual authorization.

The final [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) remains a separate evidence gate; authored task definitions and sprint completion do not establish release readiness.

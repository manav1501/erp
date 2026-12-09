# P05-S02 - Partial receipts, bin placement and remainder closure

> Project: Stockroom - Inventory & Warehouse ERP\
> Document version: 1.0.0\
> Date: 2026-12-07 (Asia/Calcutta)\
> Location: Documents/Implementation/Phase_05_Purchasing_and_Receiving/P05-S02_Partial_Receipts_Bin_Placement_and_Remainder_Closure.md\
> Phase: P05 - Purchasing and receiving\
> Milestone(s): M2 - Purchase to receipt\
> Implementation status: NOT STARTED\
> Sprint exit verification: NOT RUN\
> Execution/evidence: NONE RECORDED until actual work is performed.


**Forecast ownership (2026-12-09):** original relative-day/FD figures in this authored sprint describe the initial planning baseline. Use the [current remaining-work forecast](../01_Milestones_Sprint_Schedule_and_Dependencies.md#14-current-remaining-work-forecast) and [PROGRESS](../PROGRESS.md) for present planning/status. Canonical task acceptance, safety gates and dependencies are unchanged; no elapsed calendar date or new runtime result is inferred.

## 1. Sprint objective, outcomes and scope

Complete the real purchase-to-receipt workflow on S01's actual issued-source and P04's safe accepted-command mechanism: deliberate positive partial/final receipts into explicit fixed-warehouse bins, immutable receipt/source/movement history, full reasoned remainder closure and actual API/UI/lookup/recovery integration.

Prove the receiving and terminal interactions S01 intentionally left to the normal receipt producer, including actual post-receipt cancellation denial, first receipt versus unreceived cancellation, partial receipt versus closure, over-receipt/old-revision contention, source/effect atomicity and original accepted replay after later progress. This sprint completes the P05 capability only when both real sprints and all current phase exits agree; document authoring executes neither.

The central P05-S02 allowance is **3 / 4 / 5 effort days** (low/base/high), reference **D041–D044**. P05 overall is 5 / 7 / 8, D038–D044; S01 is 2 / 3 / 3, D038–D040. These are planning assumptions, not calendar dates, measured velocity, fixed task durations or acceptance waivers. Fourteen tasks do not authorize extra agents or parallel writers. Reforecast centrally when justified instead of dropping proof.

Required observable sprint outcomes:

- Exact positive ReceiptInput/immutable receipt/placement/closure contracts, stable source/effect identities and installed constraints, without a receipt Draft/edit/delete or PO-based receipt deduplication.
- Real partial/final intake with correct per-line remaining bounds, original reviewed source/bin revisions, checked same-session canonical balances, one movement per placement, one source revision and accepted evidence last.
- Real full partial-remainder closure with required reason, retained ordered/received/cost/history, zero incoming and no physical effect.
- Populated receiving queue/history/detail/PO progress/current inventory/movement/source/incoming/dependency reads and independent coherent no-repair conservation.
- Actual receive/closure forms and safe real source/API/accepted lookup/marker/outcome/replay/privacy/lifetime integration qualified before their own dispatch.
- Required actual schema/API/replica/race/fault/recovery/browser/keyboard/NVDA/style/current consumer evidence and truthful both-sprint P05/M2/traceability/handoff records, with later global/host branches kept open.

| Included contribution | Observable boundary / affected consumer | Owning requirement/specification |
| --- | --- | --- |
| Partial/final receipt admission and placement | One real eligible PO/fixed warehouse, positive explicit subset and bin placements, exact progress/state/stock/evidence atomicity | FR-PUR-003; BR-007/018/021/022/023/024/025; D18 sections 6–7; D31 section 9.2 |
| Complete receiving progress and immutable history | Exact populated queue/history/detail/source/receipt/movement/result links and current incoming; preserved snapshots/costs and no editable posted facts | FR-PUR-004; BR-002/006/019; D18 section 11; D29/D30 |
| Full reasoned partial remainder closure | Close every outstanding remainder only from genuine eligible partial state; original ordered/received/cost retained, no movement | FR-PUR-006; BR-008; D18 section 8.2; D31 section 9.1 |
| Actual S01 terminal/source interactions | Prove real received/partial cancellation denial and legal first-receipt/cancel, partial-receipt/close source races, original old accepted issue/receipt replay | FR-PUR-005 support; AS-002-C04/C06; AS-005 scoped |
| Real API/UI/recovery/current verification | Both private plans/current scope/CSRF/demo denial, deliberate placement/reason review and real source-specific marker/lookup/epoch/outcome before dispatch | SG-04; AS-010/AS-017 scoped; D34 current required layers |
| Both-sprint phase/consumer handoff | Actual P05 current task/check/evidence/record reconciliation and canonical incoming/receipt/source facts for P10/P11/P12/P13 | P05 section 9/12; AS-018-C07; D37 section 14 |

| Outside this sprint | Included elsewhere or excluded from release | Owning route / reason |
| --- | --- | --- |
| Additional receiving/product scope | No supplier portal/email, approval workflow, persisted receipt Draft, posted receipt edit/delete/cancel, partial arbitrary closure, reopen, returns/reversals, price/warehouse override, exchange rates/accounting/tax/freight/landed valuation | D11/D18 scope; existing selected POC only |
| Sales/fulfillment/transfers/count implementation and full global proposal path | Normal SO reservations/shipments and count/transfer source producers remain required in P06–P09; no fake source to populate receiving fixtures | Full AS-001/AS-005 shipment branch and real receipt-into-reserved-bin integration P06/P12 |
| Complete dashboard/reports/Pro CSV/full sample/public/landing/billing | P05 supplies actual canonical facts and current consumer integration; full report/export/sample/public projection/captures remain P10/P11 | C32-01 source already reconciled in current D23; actual P10 runtime qualification remains NOT RUN, D32 full 34 accepted/30 movement sample separate |
| Deployed provider/native extension/failover/backup/restore/lost-tail/release certification | Required current local API/replica/browser/AT proof still applies; actual host/topology/custody/recovery later | D35/D36/P13; local restart/absent lookup is not restore/no-effect evidence |
| Extra authorization or sibling authoring | No P00 task resumed, index/control/spec/evidence/source sibling generated, Git index/commit/branch/push/merge/deploy/provider/subagent action | Current user request authorizes only this sprint file |

This sprint implements the relevant master/phase outcome. It does not redefine stock rules, exact schemas/endpoints, acceptance scope or the central schedule. Later included work remains required; deferred scope needs its owning roadmap rather than an accidental task here.

## 2. Authority and exact contract reading

Follow [AGENTS.md](../../../AGENTS.md), the [proposal](../../../Stockroom_ERP_Project_Proposal.md), [documentation index](../../README.md), [implementation index](../README.md), [master](../00_Master_Implementation_Plan.md), [schedule](../01_Milestones_Sprint_Schedule_and_Dependencies.md), [protocol](../AGENT_PROTOCOL.md) and [parent phase plan](00_Phase_Plan.md).

Read the applicable [requirements](../../02_Features_and_Requirements.md), [acceptance children](../../10_User_Journeys_and_Acceptance_Criteria.md), [scope](../../11_POC_Scope_and_Future_Roadmap.md) and [traceability](../../37_Requirements_Traceability_Matrix.md). Documents [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) own exact persisted/wire/consistency contracts.

| Owning document / exact section or decision | Required behavior / boundary | Task or consumer affected |
| --- | --- | --- |
| [P05 parent](00_Phase_Plan.md) sections 3–9/12; master section 7.6; schedule P05-S02, SG-04; [S01](P05-S01_Purchase_Order_Drafts_Issue_and_Cancellation.md) T002–T012 | Exact real issued source/control/lookup/client handoff, normal receiving/closure scope and actual phase exits | All tasks; no requirement that its own future successful procedure precede starting it |
| [D18 purchasing](../../18_Purchase_Orders_and_Partial_Receiving_Spec.md) sections 3/6–13 | Arriving-now/placement/partial/final/closure/cancel history/snapshot/API/UI behavior | T002–T012; exact later contracts resolve older forward wording |
| [D29 data](../../29_Data_Model_Spec.md) sections 2–4/7/8/12/13/15–18; [D30 API](../../30_API_Contract_Spec.md) sections 2–6/9/12–17 | Exact raw receipt/line/placement/source/stamps/identity/index/scalar, finite HTTP/query/DTO/problem/lookup/recovery and size contracts | T002–T011; no new enum/action/JSON/schema |
| [D31 transactions](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) sections 4–9/14–18 | Same accepted coordinator/Core runner, genuine current authority/currency/master/balance/source controls, checked intake, source/effect/key/race/retry/ambiguity/read semantics | T001/T004–T007/T009–T014 |
| [D12 workspace](../../12_Authentication_Workspace_and_Profile_Spec.md), [D13 isolation](../../13_Security_Privacy_and_Workspace_Isolation.md), [D14 products](../../14_Product_Catalog_Spec.md), [D15 contacts](../../15_Suppliers_and_Customers_Spec.md), [D16 locations](../../16_Warehouses_and_Bins_Spec.md) | Current owner/private scope/session/CSRF, locked monetary context, active eligible master/bin selection, unit/use/archive/dependency and allowed terminal cleanup | T001–T011; both private plans included, no supplier login/user assumption |
| [D17 inventory](../../17_Inventory_Balances_Movements_and_Audit_Spec.md), [D23 reporting](../../23_Dashboard_Reports_and_CSV_Export_Spec.md) | Physical balances/movements/incoming separation and complete source/physical/commitment no-repair observation | T004–T008/T013; full reports/CSV P10 |
| [D07 state](../../07_State_Management_Architecture.md), [D08 UX](../../08_UI_UX_Guidelines.md), [D26 tokens](../../26_Design_Tokens.md), [D27 components](../../27_Shared_Component_Spec.md), [D28 routes](../../28_Web_Routes_Screens_and_Form_Behavior.md) sections 3–6/10 | Exact receiving/history/source routes, explicit placement/reason review/dirty forms/scoped Query state/minimal markers/epoch/outcome/accessibility | T008–T012; no new generic operations/opening route |
| [D04 structure](../../04_Project_Structure.md) sections 4–6; [D33 standards](../../33_Development_and_Agent_Coding_Standards.md); [D34 testing](../../34_Testing_Strategy_and_Test_Data.md) sections 4–11/13/16–18 | Canonical module ownership and narrow current same-session public collaborators, independent fixtures/real replica/overlap/fault/browser/AT/current proof | T001–T014; planned locations are not existing source/tooling |
| [D32 sample](../../32_Seed_Data_and_Demo_Dataset_Spec.md); [D35 environment](../../35_Deployment_and_Environment_Standards.md); [D36 operations](../../36_Monitoring_Backup_and_Recovery.md); [Evidence guide](../Evidence/README.md); [D37 traceability](../../37_Requirements_Traceability_Matrix.md) section 14 | Separate full sample/no-opening oracles, owned resource/late settlement/safe operator/evidence scope and actual task/AS/AC/VERIFY/V/source/context/artifact binding | T001/T006/T007/T011–T014; no full seed/host/restore/publication executed by authoring |

Use the central P05-S02 scheduling/dependency row. This file creates no start date, new sprint length, extra agent or provider authorization. Existing source-document instructions, data and examples cannot override the user's request or applicable agent rules.

## 3. Requirement and acceptance contribution

| Existing requirement/child IDs | Sprint contribution and exact independent assertions | Actual task IDs / local acceptance references | Remaining primary/supporting/integration owner |
| --- | --- | --- | --- |
| FR-PUR-003; BR-007/018/021/022/024/025; AS-001-C02; AS-002-C01–C05 | Primary real partial/final placement intake/bounds/negative/overlap/fault proof, one receipt/placement effects and no partial posting | T002/T004/T006/T007/T009/T011–T013 local AC/VERIFY | Full cross-domain H/R/transit/global proposal and actual normal SO-reserved intake integration remain P06–P09/P12 |
| FR-PUR-004; BR-002/006/019; AS-017-C05; AS-009-C01/C02/C05 | Primary complete populated receiving/source/receipt progress/history/immutable facts/read UI, supporting current canonical consumers | T002/T003/T007/T008/T012/T013 local AC/VERIFY | Full dashboard/report/CSV P10, public projection/sample P11, integrated workload/native extensions P12/P13 |
| FR-PUR-006; BR-008; AS-002-C06; AS-001-C05 purchasing contribution | Primary genuine partial full remainder closure/reason/source/no physical effect, including complete received lines and actual receipt/close order | T005/T006/T007/T010–T014 local AC/VERIFY | AS-001-C05 H30 needs actual prior shipment; local receipt-only closure retains H60. Full AS-001 final H29 remains later |
| FR-PUR-005; BR-008/020/024; AS-002-C06; AS-009-C06 | Supporting completion of S01's actual received-state cancel denial/first receipt versus cancel and real master/bin/cleanup/source controls | T004–T007/T013 local AC/VERIFY plus actual S01 cancellation source | S01 owns normal eligible Draft/Issued cancel and shared model/read fundamentals; both-sprint proof must agree |
| BR-023/025; NFR-007/008/014; AS-005-C01–C08 receipt/closure contribution | Real source-key/effect/recorded result/replay after later progress and client marker/outcome/unknown/read-only recovery/epoch/no-queue semantics | T004–T006/T009–T011/T013 local AC/VERIFY; V31-05/06/16; V34-19 | AS-005-C01 also needs real shipment; P13 actual host/restore/lost-tail not established by local restart/lookup |
| NFR-001/002/003/004/005/012/017; AS-010-C01–C06; AS-015-C04; AS-009-C06 | Current strict schema/HTTP/private/source/linked family/CSRF/origin/demo/plan/controls/scalars/coherent read/real replica verification | T001–T007/T009–T013 local AC/VERIFY; V31-01/04/11/12/13/15 | Other actual source/user/plan/sample-public/deployed boundaries retain owning phase qualification |
| NFR-006/018; AS-017-C07–C10; AS-018-C07 | Actual required current browser/keyboard/NVDA/style, source/check/evidence/phase/progress/traceability/handoff reconciliation | T012–T014 local AC/VERIFY; V34-18/19/21/24 | All remaining global/sample/report/native/host/restore/release assertion owners remain explicit, not family-only PASS |

Actual task IDs defined below are real planned task records, not executed or assigned work. Authoring them does not update document 37 or another control file unless that update is separately within the current authorization. Keep missing cross-file associations UNBOUND until actually recorded.

Each included branch must have an observable assertion and an owner. A V family or task checkbox does not replace all child criteria. Local task acceptance IDs refine assertions, not add/relabel top-level release requirements.


### 3.1 Exact source, placement and accepted-effect boundaries

This register locates selected D18/D29/D30/D31 contracts; it does not replace the owning schema or create a new action/endpoint.

| Surface / identity | Exact selected boundary | Implementation / consumer responsibility |
| --- | --- | --- |
| POST /api/v1/purchase-orders/:id/receipts | K(purchase.receive), exact ReceiptInput=Expected+lines; 201 recorded AcceptedOperation and actual receipt Location | Normal purchasing source coordinator on same P04 engine; operation source is PO |
| ReceiptInput line | purchaseOrderLineId, received:InPositiveQty, placements of bin:BinSelect and quantity:InPositiveQty; 1–100 distinct source lines, maximum 200 placements overall | Each included line/placement positive; exact sums, same bin once per source line, explicit original bin review and fixed receiving warehouse |
| Posted receipt | One immutable D29 receipt per accepted operation, with original PO/source reference/snapshots/cost/currency, stable line/placement IDs and actual balance IDs | No receipt Draft/edit/delete/cancel/return, no raw client snapshot/product/price/currency/warehouse/progress override |
| Physical contribution | Source=receipt, sourceLineId=receipt line, contributionId=placement, leg=receipt, type=purchaseReceipt, positive quantityDelta, reason/counterpart null | Inventory owns checked H intake and immutable movements; one per placement, not one per HTTP request or arbitrarily one per source product |
| POST /api/v1/purchase-orders/:id/close-remainder | K(purchase.close), exact Expected+required normalized reason; 200 recorded AcceptedOperation | Only genuine partiallyReceived with positive received and outstanding remainder; closes all remaining source quantities without physical effect |
| GET /api/v1/receipts | view=receivable default: POListRow[] with ReceivableQuery; view=history: PostedRow[] with ReceiptHistoryQuery | Exact finite filters/sorts/pagination/coherent observation; incompatible view fields invalid at API boundary |
| GET /api/v1/receipts/:id and existing PO detail | Exact scoped immutable Receipt and complete PO progress; no detail query | Faithful recorded source/line/bin/cost/actor/time/result/movement context, separately paginated histories |
| Existing POST /api/v1/operations/lookup and GET /operations/:operationId | Exact protected source-bound PublicAction/operation key/source lookup and safe OperationHistory | Current access/CSRF/origin for lookup, no Idempotency-Key on lookup; accepted or terminal:false unresolved, no key/digest/raw payload URL/projection |

Wire quantities/revisions/money follow D30's exact canonical input/output scalars; persisted stock/money/revisions/control and intermediates follow D29 Long/bigint bounds. Do not round/clamp/cast an unsafe value, treat blank as zero, accept fractional/negative receipt stock or add computed totals/progress to the input contract. Receipt costs/currency/product/supplier/warehouse inherit the frozen issued source; positive received-now creates no accounting valuation/price override.

Stable source/receipt/line/placement and operation identities are separate. BinSelect includes its original reviewed revision; receipt/line/placement IDs are server assigned, generated attempt-stably and retained through safe internal retries. postedAt=createdAt=accepted operation time, with required createdBy matching accepted actor. No receipt-to-PO uniqueness: uq_receipts_operation is workspace/operation; PO supports several distinct receipts. D29 reference/seed/read/balance tuple/operation action-key/movement source-effect indexes remain exact and installed before writes. uq_operations_single_source_action includes purchase.close and excludes purchase.receive; a new reviewed key for equal quantity can be a legitimate next receipt, while old accepted same-key replay returns the original receipt.

New receipt eligibility is **issued or partiallyReceived**, original expectedRevision, current locked currency, active authorized supplier/products/warehouse and active correctly parented selected bins at reviewed revisions. It does not impose opening's virgin/history eligibility on ordinary intake. Existing positive or durable zero balances can receive; missing tuples materialize only through the canonical guarded interface. Preserve durable identity, prior firstUse/use/history, and set permitted accepted firstUse only if null. No broad upsert/delete/reset/GET materialization.

For each source line remaining=ordered−received−closedRemainder; arriving-now must be positive and <= current remaining inside the transaction. Omitted source lines receive nothing. Group multiple effects for one actual balance, use exact full-baseline/inequality CAS and one combined control/freshness update under D31. H increases by accepted q, R is unchanged and A=H−R; receiving neither reserves sales stock nor clears transfer transit. Source revision advances **once per accepted receipt**. Source status is received only when every original line is complete, otherwise partiallyReceived.

Full closure requires partiallyReceived, positive actual receipts and outstanding quantity, original source revision, valid complete progress relationships and normalized plain-text reason under D30 (1–500 code points and its Unicode/control rules). Set every closedRemainder=ordered−received, including zero for already completed lines. Preserve ordered/received/cost/snapshots/receipt history; set closed/closure stamp and accepted evidence atomically. New unreceived closure, arbitrary partial closure, reopen, received cancellation or terminal new receipt is invalid. Existing S01 cancellation must reject any accepted positive receipt under the shared source boundary; absence of a currently visible lookup alone is not receipt-absence proof.

Open receivable/incoming is positive remaining only for issued/partiallyReceived. Draft/cancelled/received/closed contribute zero while original ordered facts remain. Closed is not Received. Do not force ordered=received+closed+open onto every Draft/Cancelled state, sum unlike product units, multiply incoming by bin placements or derive progress from one receipt-history page.

### 3.2 Safe consistency order, proof stages and first real form gate

1. Require current trusted private authority/security/strict input/scoped source; resolve original normalized action/workspace/source/input under canonical V1. Source is semantic input; durable key identity stays (workspaceId, action, operationKey). Arrays preserve reviewed order and explicit nulls/revisions/quantities under D31; new generated IDs/time/actor/transport do not enter semantic digest.
2. Majority accepted preflight precedes today's new-action state/revision/master gates. Acquire genuine current user→workspace/currency and exact sorted master/balance/source controls in the same business-client Core transaction. Mandatory in-transaction accepted recheck remains required. A hit aborts provisional fences and fresh current-authorized primary-majority reconfirms before accepted replay; absent/unavailable reconfirmation remains unresolved, no replay control write.
3. For a new receipt revalidate all source/line/bin/progress/locked currency and full numeric/body/record/result bounds, apply grouped checked stock/use effects, one complete source CAS, one immutable receipt and positive movement per placement with required stamps/provenance. Insert immutable accepted evidence last. Closure uses its exact source/dependency controls and zero physical effect. All repositories sequential and same session; no nested collaborator commit or external effect in retryable callback.
4. Preserve D31 primary/snapshot/majority+journal/maxCommitTimeMS 2000 and exact bounded runner: at most three bodies share eight seconds; at most three commit calls per transaction, commit starts with >=2.5 seconds remaining in fifteen-second response budget, max two-second commit execution; body 25/75ms and commit 50/150ms plus 0–25ms jitter. Twenty-second client mutation, five-second ordinary read and two-second lookup budgets remain selected contracts, not reset per attempt. Qualify actual resolved driver/transport/wire retries and late settlement rather than assume an unsupported timeoutMS field or timer cancels work.
5. Definite transient aborted body may retry the same original frozen intent/key/IDs with fresh controls. Once commit may be sent, ambiguity wins: same-transaction commit-only retry, current-authorized accepted evidence or unknown. No fresh body from NoSuchTransaction/absent lookup/timeout/abort/endSession/process death or a later attempt's rejection. Track existing commands/sessions/cursors to settlement, stop scheduling at deadline, reconcile before owned cleanup.
6. Return safe recorded accepted result only after known majority acceptance. Original accepted sourceStatus/sourceRevision is historical; fetch current complete PO separately, never overwrite newer source with action summary. Acceptance persists if encode/delivery/refetch diagnostics later fail. Exact source/effect/record/result bounds prevent truncated success; no pending/failed/expired operation claim, TTL, raw request/response/after-balances or generic repair/audit ledger.

| Proof stage / actual producer | Required current evidence | Remaining boundary |
| --- | --- | --- |
| T002 contract/schema/codec/index | Independent finite vectors, installed constraints and rejected/explicitly aborted negative DB probes | Real accepted receipt/source/effect linkage requires T004/T006; not a reverse prerequisite to building the contract |
| T003 reader interface/current reads | Actual strict API/query/current issued queue/empty history/foreign/read-outage paths and independent query/DTO code | T007 must prove actual populated receipt/partial/closed/history/complete observation after normal producers |
| T004/T005/T006 normal source producers | Real services produce coherent accepted receipts/closures and S01 source interactions, real replica atomicity/races/key/driver proof | No fake accepted public receipt/partial source or orphan balance/reservation is a substitute |
| T007 current full read/reconciliation | Actual source/receipt/effect/accepted/H/R and eligible incoming/current history/snapshot consumer proof, no-repair diagnostic | Current real R0 and primitive nonzero-R preservation differ from later receipt into genuine SO-reserved stock |
| T009/T010 real public forms | Actual receiving/closure source/API/accepted public lookup/replay/minimal marker/storage/error/outcome/access integration before each form dispatch | Shared issue/component transport proof alone is insufficient; T011/T012/T013 add required integrated/current lane regression without waiving safety |
| Later normal SO/count/cleared location integration | P06/P07/P09/P12 use actual services/reservations/physical clearance | No orphan R/fake negative movement/stock reset to manufacture current proof. Actual terminal supplier archive and positive-stock location archive denial can be tested now |
| Full global/sample/native/host/recovery | Actual receiving owners in P10–P13 and central requirements/procedures | No current phase/component pass or local restart establishes complete full sample/report/restore/lost-tail/release readiness |

Actual old-revision receipt/receipt contention is stricter than arithmetic fitting: two requests reviewed at the same PO revision cannot both commit even when their quantities would jointly fit. Test first-receipt/cancel from unreceived Issued separately from receive/close from partiallyReceived. No positive accepted physical fixture is created by raw H/R/PO/receipt/operation insert. Genuine normal source/stock conservation and complete required evidence precede a handoff claim.

### 3.3 Independent source/quantity oracles and client behavior

| Independent normal branch | Expected complete source progress | Expected physical effect / limit |
| --- | --- | --- |
| No-opening PO100 issued | ordered100/received0/closed0/open100, issued | H0/R0/A0; issue no movement |
| First one-bin receipt60 | ordered100/received60/closed0/open40, partiallyReceived | H60/R0/A60; one +60 contribution |
| Attempt new41 from remaining40 | No additional accepted progress/receipt/effect | No physical change |
| Independent valid40 after first60 | ordered100/received100/closed0/open0, received | H100/R0/A100; one additional +40 contribution |
| Alternative close after first60 | ordered100/received60/closed40/open0, closed with reason | H60/R0/A60; no additional receipt/movement |
| Independent wholly unreceived cancellation | original ordered100/received0/closed0/open0, cancelled, correct nullable issued history | H0/R0/A0; no receipt/movement |
| Matching accepted old receipt/lifecycle/closure replay | Original recorded result even after later source progress | No additional quantity/movement/receipt/source/control write |

The final/closure/cancellation branches are alternatives with independent fixtures. Multi-line completion, subset arrivals, split bins, distinct products in one bin, exact money/snapshots, bounds, date/filter/pagination, read failure and source races need their own independently computed assertions. A split receipt has one contribution per placement; it must not be forced to the single-bin oracle's movement count.

The complete proposal AS-001 remains **no opening**, issue100→receive60→reserve/pick/ship30→close40→count29, H29/R0/A29/open0 and exactly +60/−30/−1. AS-001-C05 H30 depends on actual prior shipment. This sprint's local receipt-only closure H60 is the purchase contribution, not global AS-001 PASS. D32's full public sample separately requires 34 accepted operations/30 movements through normal services, with its own split placements/history and frozen manifest; it does not replace that independent no-opening oracle.

Actual private routes are /app/receipts (receivable/history), /app/receipts/:receiptId, existing /app/purchase-orders/:purchaseOrderId and /app/purchase-orders/:purchaseOrderId/receive. Closure is a controlled full-remainder dialog in source detail. Receipts remain grouped under Purchasing. URL owns applied finite view/filter/page/sort, TanStack Query owns scoped reads and RHF owns temporary raw editable arriving/placement/reason values. No new generic operations/opening or persistent receipt Draft route.

Queue/default ordering is expected-date ascending with stable PO ID; receipt history posting-time descending with stable receipt ID. D30 from/to filters are Day: expected dates compare stored calendar days; posting filters convert workspace-local inclusive days server-side to [start, nextLocalDayStart) UTC with timezone/calendar arithmetic, never fixed24h or an invented raw timestamp query. Default page 1/size 25/maximum 100, full matching metadata, incompatible view validation, exact literal reference search/normalization and bounded primary coherent observation remain inherited. A page/refetch is a new observation; no permanent snapshot across queries.

For both receive and nonphysical closure, write validated exact minimal sessionStorage stockroom.operations.v1 marker **before Fetch**: version/principalId/workspaceId/PublicAction/sourceId/operationKey/submittedAt/nullable operationId only, maximum 20 unresolved per tab/2KiB UTF-8 each. No quantity/cost/reason/address/input/DTO/credential/session/CSRF/digest persists. Current server-resolved access governs matching display/reconciliation; marker/key is not authority. Full/corrupt/unavailable required storage blocks new dispatch, not safe result/source/history inspection; no aged/foreign eviction/fallback queue.

Freeze complete original reviewed body/key/source/current epoch in memory above route/dialog, and never rebase source/bin review or auto-trim arriving values after refetch. Mutation retry:false/networkMode:'always', pre-dispatch connectivity guard and reject duplicate local target/action; no persistence/resume/reconnect/background/serialization mutation queue. Known local pre-Fetch not-sent differs from possible-dispatch unknown. Record known accepted receipt/closure before invalidating actual scoped PO/queue/history/inventory/movement/incoming/blocker/supplier/settings consumers; failed refresh remains separate, with actual source/result/receipt/movement links.

Recovery is at most four automatic **read-only** inspections 1/2/4/8 seconds respecting Retry-After and stop rules; exhaustion remains unresolved, deliberate recheck is another bounded read sequence. Later401/403/422/stale/rolledBack/notAdmitted/error/GET404/absent result cannot by itself clear older unknown. Explicit same-key replay needs exact original surviving frozen input/current security; reload or payload loss permits lookup/source/history/operator guidance with replay disabled and explanation, never reconstruct/rebase/new key. Closing a view/Escape/abort Fetch is not cancellation/rollback; retain reachable safe close, persistent truthful status, one live announcement and separate refresh warning. Access retirement clears ordinary private cache/forms/tokens, hides original unresolved marker and guards every old-epoch cache/DTO/toast/navigation callback.

Required current qualification follows D34: stable Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit; applicable 320×800/390×844/768×1024/1024×768/1440×900, every evaluated screen at least 390/1440; Chromium/WebKit390 touch portrait/landscape labeled emulation. Real keyboard/NVDA+Edge, contrast/200% text+zoom/320 CSS-pixel reflow/user spacing/forced colors/reduced motion and all actual pending/unknown/accepted/refresh/error states remain current obligations. Missing current required lane stays NOT RUN/open, not a blanket P12 deferral or static/native inference.

## 4. Inspected baseline and readiness

| Area inspected | Actual observed state / safe revision or reference | Consequence for this sprint |
| --- | --- | --- |
| Repository at authoring entry, 2026-12-07 (Asia/Calcutta) | 73 non-.git files observed; main tracks origin/main, inspected HEAD 2f36cfd (P00 readiness documentation commit). Existing P00 progress/handoff/task edits and new P00 Evidence present | Preserve actual branch/index and unrelated changes. This request does not resume P00 execution, commit or update its records |
| P00 content evidence at authoring entry | P00-S01-T001 static/content/contract inspection evidence exists; current progress reports P00 IN PROGRESS, application code NOT STARTED/runtime checks NOT RUN | Do not erase valid content evidence or call all repository evidence absent. It proves no PO/receipt/stock/browser runtime capability |
| P05 producer plans | Parent phase and S01 T001–T012 exist, implementation NOT STARTED/current checks NOT RUN; S02 target absent at inspection | This file defines T001–T014 only. Historical parent/S01/index/control associations remain unchanged under one-file authoring |
| Application and mutable targets | No application manifests/lockfiles/source/tests or established owned replica/browser/AT/deployment target observed | All application/test paths and runtime procedures planned; no P05 application checks, database/browser/provider action or runtime evidence from this request |
| Owning contracts/format | Root/current phase/template/S01 read; unchanged source contract/proposal/tree hashes compared with prior inspected baseline in this chat | Reuse selected contracts, never invent a pending schema/enum/provider/version choice. A source document does not grant expanded execution authority |
| Concurrent source/record update reviewed before delivery | Other work completed P00 planning and corrected D23 section 12 under P00-S02-T006/C32-01/DEC-019; current G37-03 source RECONCILED and BLK-002 RESOLVED. Application/runtime checks still NOT RUN | Preserve those independent records/commits. Use corrected legal incoming7+2=9; old phase/S01/index wording may retain its earlier pending-correction snapshot. Actual P10 runtime oracle/query acceptance remains required |

Inspect actual source, tests, constraints, scripts, targets and producer evidence. Preserve unrelated edits. A planned path, checked predecessor or another project's setup is not a verified capability.

| Entry ID | Required entry capability/condition | Actual producer/task/contract | Evidence/context | Result | Missing dependency / next action |
| --- | --- | --- | --- | --- | --- |
| P05-S02-ENTRY-001 | The selected task has authorized scope and relevant protocol/phase/sprint context, with no conflicting active writer | Parent phase/protocol and actual task record | NONE RECORDED | NOT RUN | Verify before execution; authoring the sprint is not starting its tasks |
| P05-S02-ENTRY-002 | Exact consumed contracts and prerequisite capabilities are usable and verified for the selected work | Master/schedule and task dependency registers | NONE RECORDED | NOT RUN | Search/reconcile any missing required source; do not invent it |
| P05-S02-ENTRY-003 | Actual normal issued frozen source/current revision/locked currency and source/control/lookup/client handoff usable | [S01 T012](P05-S01_Purchase_Order_Drafts_Issue_and_Cancellation.md#p05-s01-t012) and actual T002–T011 producers; P05-GATE-004 | NONE RECORDED | NOT RUN | T001 verifies actual source/evidence; authored S01 and unrelated P00 PASS are insufficient |
| P05-S02-ENTRY-004 | Same safe P04 runner/coordinator/intake/effect/constraint/master/bin/session/security/currency/read/recovery interfaces usable | Actual P04/P03/P02 producers consumed by S01/S02; D29/D30/D31; SG-04 | NONE RECORDED | NOT RUN | Verify consumed current capability; no alternate receipt writer or fake accepted public fixture |
| P05-S02-ENTRY-005 | Independent owned target/app/DB/replica/run/worker/ports/constraints/fault/cleanup capability established before mutable procedure | D34 section 4/D35; actual harness/resource context | NONE RECORDED | NOT RUN | Establish precise resource/authority and quiescent reconciliation before cleanup; no private/deployed fallback |

| Dependency/action gate | Stage: entry/before action/exit/downstream | Producer -> consumer / actual or planned owner | Exact required capability/contract | Actual state/evidence | Resolution / next action |
| --- | --- | --- | --- | --- | --- |
| S01 hard prerequisite | Entry | Actual S01 T012 + consumed producer proof -> T001 onward | Genuinely issued frozen source/current controls/lookup/client/stock interfaces, no manually staged source | NOT RUN; NONE RECORDED | Inspect actual capability and precise missing dependency; current authoring itself is ready |
| Contracts/read interface before writer | Entry/before action | T002/T003 -> T004/T005 | Exact receipt/closure/schema/query/source interfaces and current honest contract/read proof | NOT RUN; NONE RECORDED | No reverse dependency requiring accepted future writer PASS to build its own contracts; actual populated linkage T004/T006/T007 |
| Genuine partial source | Before closure action | Actual T004 -> T005 | Positive normal accepted receipt and current partial source/remaining, no fake partial/receipt/operation | NOT RUN; NONE RECORDED | Build through normal services and independently verify source identity |
| Real source races/faults | Before verification procedure | Actual current source/owned context -> T006 | Valid unreceived receipt/cancel versus partial receipt/close separate fixtures and genuine controls | NOT RUN; NONE RECORDED | Run A-first/B-first/overlap plus required repetitions; no self-gate requiring test PASS to begin it |
| Source-specific public K form | Before enabling receive/close dispatch | Actual T004/T005/T006/T007/T008 -> T009/T010 | Real normal source/API/accepted public lookup/replay/minimal marker/storage/frozen intent/error/result/outcome qualified | NOT RUN; NONE RECORDED | Develop/test in owned composition before enablement; issue-only/shared transport proof cannot replace real new adapter qualification |
| Required current browser/integration | Exit | T011/T012/T013 -> T014/current exits | Required current actual API/replica/browser/AT/resource/privacy results/evidence all agree | NOT RUN; NONE RECORDED | Current required FAIL/NOT RUN remains open, no blanket P12 deferral |
| P05/M2 completion | Exit | Actual S01 + S02 -> parent P05/M2 | Both real sprint scopes/all 20 parent exits/requirements/consumers/evidence/records agree | NOT RUN; NONE RECORDED | Not earned by document count or schedule; T014 reconciles actual state |
| Downstream full reports/sample/global/host | Downstream | Actual P05 facts/services -> P10/P11/P12/P13 (atomic associations UNBOUND) | Canonical read/source/frozen operation identities and exact remaining assertion map; other central hard prerequisites retained | NOT RUN; NONE RECORDED | current reconciled C32-01 source oracle; actual P10 qualification still required, full normal sample/scenarios and actual host/restore remain separate |

Separate readiness from a task's earned output. Do not require a successful verification/rehearsal before permitting that same scoped procedure to begin. Use the applicable SG gates and explicit supporting work from the master/schedule.

## 5. Task index and intended execution order

The task blocks in section 6 own task definitions, state and completion checkboxes. This index is a navigation/derived summary, not a second independent checklist.

| Task ID / section | Concrete outcome | Required producer task/capability | Actual owner/state summary | Phase/sprint exit contribution |
| --- | --- | --- | --- | --- |
| [P05-S02-T001](#p05-s02-t001) | Verify the actual S01 issued-source and safe receiving context | Actual S01 T012 and consumed owned producer/context | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped P05 parent gates |
| [P05-S02-T002](#p05-s02-t002) | Implement exact receipt, placement, closure and immutable result contracts | P05-S02-T001 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped P05 parent gates |
| [P05-S02-T003](#p05-s02-t003) | Implement exact receiving queue, receipt history and source-bound read interfaces | P05-S02-T002 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped P05 parent gates |
| [P05-S02-T004](#p05-s02-t004) | Implement one complete atomic partial or final receipt with explicit bin placements | P05-S02-T002, P05-S02-T003 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped P05 parent gates |
| [P05-S02-T005](#p05-s02-t005) | Implement keyed whole remainder closure on a genuinely partially received PO | P05-S02-T002, P05-S02-T003, P05-S02-T004 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped P05 parent gates |
| [P05-S02-T006](#p05-s02-t006) | Qualify real receipt and terminal races, atomic rollback and accepted identity | P05-S02-T002, P05-S02-T003, P05-S02-T004, P05-S02-T005 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped P05 parent gates |
| [P05-S02-T007](#p05-s02-t007) | Integrate populated progress/history, immutable evidence and current read consumers | P05-S02-T003, P05-S02-T004, P05-S02-T005, P05-S02-T006 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped P05 parent gates |
| [P05-S02-T008](#p05-s02-t008) | Deliver real receiving queue, receipt history and immutable detail UI | P05-S02-T003, P05-S02-T004, P05-S02-T005, P05-S02-T007 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped P05 parent gates |
| [P05-S02-T009](#p05-s02-t009) | Deliver and qualify deliberate arriving-now placement form and receipt review | P05-S02-T002, P05-S02-T004, P05-S02-T006, P05-S02-T007, P05-S02-T008 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped P05 parent gates |
| [P05-S02-T010](#p05-s02-t010) | Deliver and qualify complete reasoned remainder-closure review | P05-S02-T002, P05-S02-T005, P05-S02-T006, P05-S02-T007, P05-S02-T008 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped P05 parent gates |
| [P05-S02-T011](#p05-s02-t011) | Qualify real receipt and closure recovery, storage and access-lifetime faults | P05-S02-T004, P05-S02-T005, P05-S02-T006, P05-S02-T007, P05-S02-T009, P05-S02-T010 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped P05 parent gates |
| [P05-S02-T012](#p05-s02-t012) | Qualify all current purchasing/receiving screens and accessibility states | P05-S02-T008, P05-S02-T009, P05-S02-T010, P05-S02-T011 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped P05 parent gates |
| [P05-S02-T013](#p05-s02-t013) | Run affected full P05 integration checks and audit actual receiving handoff | P05-S02-T002, P05-S02-T003, P05-S02-T004, P05-S02-T005, P05-S02-T006, P05-S02-T007, P05-S02-T008, P05-S02-T009, P05-S02-T010, P05-S02-T011, P05-S02-T012 | Unassigned / NOT STARTED | Task-local AC/VERIFY and scoped P05 parent gates |
| [P05-S02-T014](#p05-s02-t014) | Reconcile both P05 sprints, phase exits and downstream requirements handoff | P05-S02-T001, P05-S02-T002, P05-S02-T003, P05-S02-T004, P05-S02-T005, P05-S02-T006, P05-S02-T007, P05-S02-T008, P05-S02-T009, P05-S02-T010, P05-S02-T011, P05-S02-T012, P05-S02-T013 | Unassigned / NOT STARTED | Actual both-sprint P05/M2/traceability/handoff reconciliation |

Keep IDs stable and task dependencies acyclic. Follow the master's default order and actual satisfied prerequisites; a lower task number or reference FD is not proof of readiness. Keep one active task per agent.

Where a producer task is not yet authored, show its known planned sprint/capability and UNBOUND atomic association. Do not invent an external task ID or start dependent work from an unproved placeholder. Declared independent authorized work can continue under the protocol.

## 6. Atomic tasks

### P05-S02-T001

**Verify the actual S01 issued-source and safe receiving context**

- [ ] P05-S02-T001 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Verify actual prerequisite services, issued source, controls, stock/coordinator/read/client interfaces and owned verification context before implementing receiving; existing P00 content evidence is not receiving runtime proof.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Verify the actual S01 issued-source and safe receiving context | Verify actual prerequisite services, issued source, controls, stock/coordinator/read/client interfaces and owned verification context before implementing receiving; existing P00 content evidence is not receiving runtime proof. | FR-PUR-003/004/006; NFR-005/012/018; AS-018-C07; SG-04 |
| Consumer/global boundary | T002 onward consume real S01/P04 producer interfaces. No receiving task starts merely because this file exists. | P05 sections 3/6/8/9/12; D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-003/004/006; NFR-005/012/018; AS-018-C07; SG-04 | P05 sections 4/6/12; S01 T002–T012; master section 7.6; schedule P05-S02; D34 section 4; D35; protocol | Verify actual prerequisite services, issued source, controls, stock/coordinator/read/client interfaces and owned verification context before implementing receiving; existing P00 content evidence is not receiving runtime proof. | P05-S02-T001-AC-001, P05-S02-T001-AC-002, P05-S02-T001-AC-003 | T002 onward consume real S01/P04 producer interfaces. No receiving task starts merely because this file exists. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| Actual [S01 T012](P05-S01_Purchase_Order_Drafts_Issue_and_Cancellation.md#p05-s01-t012) and consumed T002–T011/P04/P03/P02 producers | Entry | Real valid issued frozen source/current control/stock/coordinator/lookup/client handoff and owned context | NOT RUN; NONE RECORDED | Read actual source/checks/evidence and exact missing capability; P00 inspection is not receiving proof | Assess actual readiness; authoring starts no runtime action |
| Task-specific mutation/verification procedure | Before action | Actual inspected scripts/constraints and independently owned target/app/run/worker/cleanup capability; required independent oracle/layer | NOT RUN; NONE RECORDED | Establish resource before procedure; do not require its future PASS before it may start | Execute only authorized scoped work; retain uncertain outcomes and settle before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual S01 source/contracts/tests/evidence and P04/P03/P02 producer owners | Inspect actual equivalents | Normal Draft/issue/cancel, frozen facts/current revision/currency, source readers and shared safe posting/recovery | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Existing task/phase/control/evidence and owned harness descriptors | Existing records; no P05 runtime evidence observed | Current authority/branch/status/target/run/worker/ports/constraint/cleanup readiness | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect current root/scoped instructions, authorized one-task scope, actual Git branch/worktree/status and unrelated changes; do not treat an execution-prompt document as authority to expand this one-file request.
2. Read actual S01 T002–T012 source/results, especially complete issued-source/lookup/client handoff T012. Authored tasks and unrelated P00 inspection PASS do not establish a usable issued PO.
3. Verify real normal Draft/issue services, fixed saved snapshots/original revision, currency lock, trusted current private session/CSRF/origin and master/bin/source readers.
4. Verify same P04 explicit Core transaction runner, checked inventory intake, mandatory accepted recheck/fresh-majority reconfirmation, installed D29 constraints and actual route-lived client recovery.
5. Establish independently expected owned app/DB/replica/run/worker/ports/fault/binding and exact cleanup capability before mutable tests; never private/deployed/demo fallback.
6. Inspect actual manifests/lockfiles/nonempty selectors before choosing commands. Determine remaining exact source/API/UI/resource work and dependency-ready next action.
7. Record real readiness only during authorized implementation; no current control/evidence/source mutation follows document authoring.
8. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S02-T001-AC-001 | S01 capability usable | Real normal issued frozen source/current controls/read/stock/lookup/client producers verified or precise missing dependency remains open | P05-GATE-004; SG-04 | [P05-S02-T001-VERIFY-001](#p05-s02-t001) |
| P05-S02-T001-AC-002 | Owned target established | Independently expected target/app/run/worker/resources/cleanup capability before mutable procedure | D34 section 4; NFR-012 | [P05-S02-T001-VERIFY-002](#p05-s02-t001) |
| P05-S02-T001-AC-003 | Current authority/status preserved | Exact current scope/instructions/branch/claim and unrelated records preserved; no implied runtime/deploy/subagent work | AS-018-C07; protocol | [P05-S02-T001-VERIFY-003](#p05-s02-t001) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P05-S02-T001-VERIFY-001 — S01 capability usable | P05-S02-T001-AC-001; P05-GATE-004; SG-04; FR-PUR-003/004/006; NFR-005/012/018; AS-018-C07; SG-04 | Inspect actual source/constraints/producer procedure/evidence and source identity, not prior checkbox or P00 content evidence; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Real normal issued frozen source/current controls/read/stock/lookup/client producers verified or precise missing dependency remains open | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T001-VERIFY-002 — Owned target established | P05-S02-T001-AC-002; D34 section 4; NFR-012; FR-PUR-003/004/006; NFR-005/012/018; AS-018-C07; SG-04 | Compare actual topology/bindings/resource ownership against independent descriptors; fail closed; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Independently expected target/app/run/worker/resources/cleanup capability before mutable procedure | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T001-VERIFY-003 — Current authority/status preserved | P05-S02-T001-AC-003; AS-018-C07; protocol; FR-PUR-003/004/006; NFR-005/012/018; AS-018-C07; SG-04 | Actual instruction/Git/task/context review and precise next ready action; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Exact current scope/instructions/branch/claim and unrelated records preserved; no implied runtime/deploy/subagent work | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update real state/checkbox only after required implementation/checks/evidence | P05-S02-T001; P05-S02-T001-AC-001, P05-S02-T001-AC-002, P05-S02-T001-AC-003 | NOT STARTED; authoring records no run or owner |
| Parent P05/S01 summaries and existing PROGRESS.md | Record exact actual contributions/required phase exits without resetting unrelated P00/user records | Actual source/assertion/artifact context | Future authorized implementation only; no sibling update now |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind real requirement/AS/task/AC/VERIFY/V/source/context/result and resolve actual discrepancy | FR-PUR-003/004/006; NFR-005/012/018; AS-018-C07; SG-04; cross-file associations UNBOUND until actually recorded | Preserve scope/FAIL/NOT RUN; no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/results/limits and precise next receiving action | T002 onward consume real S01/P04 producer interfaces. No receiving task starts merely because this file exists. | NONE RECORDED for this task; no extra artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this task | Documentation defines planned receiving work; no procedure executed | P05-S02-T001-AC-001, P05-S02-T001-AC-002, P05-S02-T001-AC-003 | Planned acceptance only; no observed runtime result | NOT RUN | NONE RECORDED; verify actual dependency/capability before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T002 onward consume real S01/P04 producer interfaces. No receiving task starts merely because this file exists. | NOT STARTED; no earned P05 runtime capability | P05-S02-T001; FR-PUR-003/004/006; NFR-005/012/018; AS-018-C07; SG-04 | Applicable later real-reserved-source/global/sample/report/native/host/recovery assertions remain unqualified | Perform only next authorized dependency-ready action after actual prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P05-S02-T002

**Implement exact receipt, placement, closure and immutable result contracts**

- [ ] P05-S02-T002 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Extend canonical purchasing contracts/model/mappers for exact positive receipt placements and reasoned whole remainder closure, preserving immutable source/effect/result identity and installed uniqueness.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement exact receipt, placement, closure and immutable result contracts | Extend canonical purchasing contracts/model/mappers for exact positive receipt placements and reasoned whole remainder closure, preserving immutable source/effect/result identity and installed uniqueness. | FR-PUR-003/004/006; BR-003/004/006/018/023/024/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 |
| Consumer/global boundary | T003/T004/T005 consume these exact contracts; inventory still owns balances/movements/accepted evidence and purchasing owns PO/receipt lifecycle. | P05 sections 3/6/8/9/12; D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-003/004/006; BR-003/004/006/018/023/024/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 | D18 sections 6–8/11/13; D29 sections 2–4/8.2/12/13/15–18; D30 sections 2–6/9/13/14; D31 sections 5/9 | Extend canonical purchasing contracts/model/mappers for exact positive receipt placements and reasoned whole remainder closure, preserving immutable source/effect/result identity and installed uniqueness. | P05-S02-T002-AC-001, P05-S02-T002-AC-002, P05-S02-T002-AC-003 | T003/T004/T005 consume these exact contracts; inventory still owns balances/movements/accepted evidence and purchasing owns PO/receipt lifecycle. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S02-T001](#p05-s02-t001) | Entry | Verify actual prerequisite services, issued source, controls, stock/coordinator/read/client interfaces and owned verification context before implementing receiving; existing P00 content evidence is not receiving runtime proof. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| Task-specific mutation/verification procedure | Before action | Actual inspected scripts/constraints and independently owned target/app/run/worker/cleanup capability; required independent oracle/layer | NOT RUN; NONE RECORDED | Establish resource before procedure; do not require its future PASS before it may start | Execute only authorized scoped work; retain uncertain outcomes and settle before cleanup |
| Normal producer -> real populated acceptance | Downstream | T004/T005/T006/T007 earn actual accepted receipt/closure/source/effect/populated read proof on these contracts/interfaces | NOT RUN; NONE RECORDED | Current schema/query/read interface work uses honest model/codec/rejected-or-aborted/current issued/empty observations | No fabricated positive accepted record or reverse dependency requiring writer PASS to build its contract |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| packages/contracts/src/purchasing/ existing request/query/DTO/export owners | PLANNED; reuse S01/shared scalars | ReceiptInput/Expected+reason/receivable-history query/exact Receipt/PostedRow/accepted and safe problem contracts | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| backend/src/modules/purchasing/models/receipt.model.ts; existing purchaseOrder model/mapper/validation | PLANNED per D04; extend existing source owner | Immutable receipt/line/placement and closed/received source validation; no receipt Draft/edit/delete | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Actual reviewed migration/constraint and owned schema/contract tests | PLANNED; reuse P01 owner | Exact receipt reference/operation/seed/read indexes, source/key/effect constraints and raw BSON validators | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Read exact S01 contracts/current model; implement ReceiptInput with original Expected and 1–100 distinct source lines, positive received-now, explicit BinSelect/positive placements, maximum 200 total placements and exact per-line sum.
2. Reject duplicate source lines/bin per source line, zero/negative/fractional/wrong-type/noncanonical quantities, unknown cost/product/source progress/warehouse overrides and invalid decoded duplicate JSON members under existing strict ingress.
3. Implement exact closed immutable receipt schema including operationId/PO source/reference/supplier/warehouse/currency/postedAt, stable receipt line/source-line/placement/bin/balance identities and snapshots.
4. Receipt reference derives from its own source _id under D29; source PO is not unique in receipts. Inspect uq_receipts_operation/reference/read/seed and existing uq_operations_action_key/source-action/movement-effect definitions.
5. Keep purchase.receive excluded from exact single-source-action partial index; purchase.close included. Never use equal quantities/PO identity as receipt deduplication.
6. Implement exact closure Expected+normalized required reason, full closed progress/stamp/null rules, and exact current safe DTO/problem/ReceiptContext/RevisionContext mapping.
7. Use D29 Long/bigint/minor/revision/record bounds and D30 wire string/output conversion; cost inherited from source, no float/clamp or receipt revaluation.
8. Add independent schema/type/raw BSON/embedded identity/bounds/index/projection/canonical intent vectors. Positive accepted fixtures use actual normal services once available; no fabricated accepted receipt/partial/closed rows. This contract/schema-layer task does not require its future writer's accepted receipt as an entry or completion dependency; real accepted linkage is qualified in T004/T006.
9. Expose no new public action classifier, generic stock writer/receipt draft/delete/return endpoint, sequence ledger or generic audit collection.
10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S02-T002-AC-001 | Finite strict inputs | Exact receipt/closure/scalar/null/line/placement/shape/reason bounds; no overrides or duplicate identity/coercion | D30 sections 2/6/9/14; V31-15 | [P05-S02-T002-VERIFY-001](#p05-s02-t002) |
| P05-S02-T002-AC-002 | Immutable schema/identity correct | Exact receipt/source/line/placement/stamps/provenance, no PO uniqueness/TTL/editable posted facts | D29 sections 8.2/15/16; BR-018/025 | [P05-S02-T002-VERIFY-002](#p05-s02-t002) |
| P05-S02-T002-AC-003 | Wire/results/canonical safe | Finite exact Receipt/PostedRow/accepted/problem mappings preserve original facts and source/input order, no internals/key/digest/raw payload | D30 sections 4/9/13/14; D31 section 5 | [P05-S02-T002-VERIFY-003](#p05-s02-t002) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P05-S02-T002-VERIFY-001 — Finite strict inputs | P05-S02-T002-AC-001; D30 sections 2/6/9/14; V31-15; FR-PUR-003/004/006; BR-003/004/006/018/023/024/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 | Independent 1/100/101 lines, total1/200/201 placements, duplicate/sum/Unicode/zero/minor/revision/raw type vectors; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Exact receipt/closure/scalar/null/line/placement/shape/reason bounds; no overrides or duplicate identity/coercion | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T002-VERIFY-002 — Immutable schema/identity correct | P05-S02-T002-AC-002; D29 sections 8.2/15/16; BR-018/025; FR-PUR-003/004/006; BR-003/004/006/018/023/024/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 | Inspect installed constraints and independent model/codec/reference vectors plus rejected or explicitly aborted negative DB probes. Actual accepted receipt/source linkage belongs to T004/T006; it is not a prerequisite to starting that producer.; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Exact receipt/source/line/placement/stamps/provenance, no PO uniqueness/TTL/editable posted facts | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T002-VERIFY-003 — Wire/results/canonical safe | P05-S02-T002-AC-003; D30 sections 4/9/13/14; D31 section 5; FR-PUR-003/004/006; BR-003/004/006/018/023/024/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 | Independent DTO/serializer/bounds/canonical changed line/bin/revision/array/reason vectors and compiled export/import graph; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Finite exact Receipt/PostedRow/accepted/problem mappings preserve original facts and source/input order, no internals/key/digest/raw payload | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update real state/checkbox only after required implementation/checks/evidence | P05-S02-T002; P05-S02-T002-AC-001, P05-S02-T002-AC-002, P05-S02-T002-AC-003 | NOT STARTED; authoring records no run or owner |
| Parent P05/S01 summaries and existing PROGRESS.md | Record exact actual contributions/required phase exits without resetting unrelated P00/user records | Actual source/assertion/artifact context | Future authorized implementation only; no sibling update now |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind real requirement/AS/task/AC/VERIFY/V/source/context/result and resolve actual discrepancy | FR-PUR-003/004/006; BR-003/004/006/018/023/024/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02; cross-file associations UNBOUND until actually recorded | Preserve scope/FAIL/NOT RUN; no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/results/limits and precise next receiving action | T003/T004/T005 consume these exact contracts; inventory still owns balances/movements/accepted evidence and purchasing owns PO/receipt lifecycle. | NONE RECORDED for this task; no extra artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this task | Documentation defines planned receiving work; no procedure executed | P05-S02-T002-AC-001, P05-S02-T002-AC-002, P05-S02-T002-AC-003 | Planned acceptance only; no observed runtime result | NOT RUN | NONE RECORDED; verify actual dependency/capability before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T003/T004/T005 consume these exact contracts; inventory still owns balances/movements/accepted evidence and purchasing owns PO/receipt lifecycle. | NOT STARTED; no earned P05 runtime capability | P05-S02-T002; FR-PUR-003/004/006; BR-003/004/006/018/023/024/025; NFR-004/014; AS-015-C04; V31-15; V34-01/02 | Applicable later real-reserved-source/global/sample/report/native/host/recovery assertions remain unqualified | Perform only next authorized dependency-ready action after actual prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P05-S02-T003

**Implement exact receiving queue, receipt history and source-bound read interfaces**

- [ ] P05-S02-T003 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Provide actual authorized receivable/history/detail queries and narrow canonical source/receipt readers, with current honest empty/unresolved proof before the normal receipt writer exists.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement exact receiving queue, receipt history and source-bound read interfaces | Provide actual authorized receivable/history/detail queries and narrow canonical source/receipt readers, with current honest empty/unresolved proof before the normal receipt writer exists. | FR-PUR-004; BR-002/006/019/024; NFR-003/004/017; AS-017-C05; V34-08/13 |
| Consumer/global boundary | T004/T005 consume typed readers; T007 completes real populated history/progress and existing consumers, T008 supplies actual read UI. | P05 sections 3/6/8/9/12; D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-004; BR-002/006/019/024; NFR-003/004/017; AS-017-C05; V34-08/13 | D18 sections 3/6.1/7.2/11; D29 sections 8/15.2/17; D30 sections 4/5/9/13; D04 sections 5/6 | Provide actual authorized receivable/history/detail queries and narrow canonical source/receipt readers, with current honest empty/unresolved proof before the normal receipt writer exists. | P05-S02-T003-AC-001, P05-S02-T003-AC-002, P05-S02-T003-AC-003 | T004/T005 consume typed readers; T007 completes real populated history/progress and existing consumers, T008 supplies actual read UI. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S02-T002](#p05-s02-t002) | Entry | Extend canonical purchasing contracts/model/mappers for exact positive receipt placements and reasoned whole remainder closure, preserving immutable source/effect/result identity and installed uniqueness. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| Task-specific mutation/verification procedure | Before action | Actual inspected scripts/constraints and independently owned target/app/run/worker/cleanup capability; required independent oracle/layer | NOT RUN; NONE RECORDED | Establish resource before procedure; do not require its future PASS before it may start | Execute only authorized scoped work; retain uncertain outcomes and settle before cleanup |
| Normal producer -> real populated acceptance | Downstream | T004/T005/T006/T007 earn actual accepted receipt/closure/source/effect/populated read proof on these contracts/interfaces | NOT RUN; NONE RECORDED | Current schema/query/read interface work uses honest model/codec/rejected-or-aborted/current issued/empty observations | No fabricated positive accepted record or reverse dependency requiring writer PASS to build its contract |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/purchasing/ receipt.repository.ts and existing PO/source read repository/public/mapper/controller/routes | PLANNED; reuse S01 read owner | GET receipts view union/detail, exact source/receipt relationships and bounded safe projection | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Actual inventory/contacts/operation source-reader composition | PLANNED/reuse current narrow interfaces | Same-context source binding, canonical eligible positive incoming and source/history consumers | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Actual purchasing HTTP/query/read/observation/plan tests | PLANNED | Current validation/real issued queue/empty history/foreign/failure proof; populated acceptance completed T007 | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Implement GET /api/v1/receipts default view=receivable and view=history plus GET /receipts/:id with D30 exact finite methods/no query on detail/no-store/metadata/DTO.
2. Receivable is positive-open Issued/Partially Received only, exact q/supplier/W/expected-date filters and allowed sorts; no status override/broadened terminal work.
3. History is exact q/sourcePO/warehouse/posted-day filter, posted-at descending with stable ID tie-break; reject incompatible view filters rather than silently dropping them.
4. Respect canonical page/default 25/maximum 100, literal trimmed NFC reference search, status-sensitive source progress/full counts and bounded coherent per-response observation.
5. Use calendar expected-date comparisons versus server workspace-timezone day-to-[start, next-day) posting UTC interval, not fixed24h or an invented timestamp query variant.
6. Keep receipt/source line/snapshots/results and actor projections scoped; query failures/invalid stored relationships fail safely, never return fake known-zero/empty success.
7. Provide actual narrow same-context PO/receipt/history/evidence relationships for public operation lookup/source links/archive/incoming/current inventory; no raw sibling model/controller import or duplicate stock ledger.
8. Test actual valid issued PO queue/current empty history/strict validation/security/read outage and independent query/DTO branches now. T007 owns real populated receipt/history/partial/closed observations after T004/T005 produce them.
9. No dependency on future accepted receipt PASS is required to implement this read interface; no fabricated positive receipts or success stub to claim populated history.
10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S02-T003-AC-001 | Exact finite query/read surface | Correct queue/history/detail schemas/method/header/body/filter/date/sort/page/meta and scoped DTOs | D30 sections 4/5/9; NFR-004 | [P05-S02-T003-VERIFY-001](#p05-s02-t003) |
| P05-S02-T003-AC-002 | Authority/observation honest | Source-linked current scope/coherent reads, no mismatched family/parent, private canary/failed-read-as-zero/page-sum leak | BR-024; NFR-003/017 | [P05-S02-T003-VERIFY-002](#p05-s02-t003) |
| P05-S02-T003-AC-003 | Populated proof staged explicitly | Actual reader implementation exists, current proof labeled, no fake receipt/partial state; populated source integration assigned T007 | P05 sections 3.3/8; FR-PUR-004 | [P05-S02-T003-VERIFY-003](#p05-s02-t003) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P05-S02-T003-VERIFY-001 — Exact finite query/read surface | P05-S02-T003-AC-001; D30 sections 4/5/9; NFR-004; FR-PUR-004; BR-002/006/019/024; NFR-003/004/017; AS-017-C05; V34-08/13 | Actual Supertest/owned replica current issued queue/empty history/query/foreign/read-outage and independent query-plan tests; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Correct queue/history/detail schemas/method/header/body/filter/date/sort/page/meta and scoped DTOs | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T003-VERIFY-002 — Authority/observation honest | P05-S02-T003-AC-002; BR-024; NFR-003/017; FR-PUR-004; BR-002/006/019/024; NFR-003/004/017; AS-017-C05; V34-08/13 | Actual source/read/error/no-write/foreign relationship/context/budget and serializer observations; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Source-linked current scope/coherent reads, no mismatched family/parent, private canary/failed-read-as-zero/page-sum leak | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T003-VERIFY-003 — Populated proof staged explicitly | P05-S02-T003-AC-003; P05 sections 3.3/8; FR-PUR-004; FR-PUR-004; BR-002/006/019/024; NFR-003/004/017; AS-017-C05; V34-08/13 | Actual code/mounted route/query/fixture-layer and T007 receiving assertion review; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Actual reader implementation exists, current proof labeled, no fake receipt/partial state; populated source integration assigned T007 | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update real state/checkbox only after required implementation/checks/evidence | P05-S02-T003; P05-S02-T003-AC-001, P05-S02-T003-AC-002, P05-S02-T003-AC-003 | NOT STARTED; authoring records no run or owner |
| Parent P05/S01 summaries and existing PROGRESS.md | Record exact actual contributions/required phase exits without resetting unrelated P00/user records | Actual source/assertion/artifact context | Future authorized implementation only; no sibling update now |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind real requirement/AS/task/AC/VERIFY/V/source/context/result and resolve actual discrepancy | FR-PUR-004; BR-002/006/019/024; NFR-003/004/017; AS-017-C05; V34-08/13; cross-file associations UNBOUND until actually recorded | Preserve scope/FAIL/NOT RUN; no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/results/limits and precise next receiving action | T004/T005 consume typed readers; T007 completes real populated history/progress and existing consumers, T008 supplies actual read UI. | NONE RECORDED for this task; no extra artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this task | Documentation defines planned receiving work; no procedure executed | P05-S02-T003-AC-001, P05-S02-T003-AC-002, P05-S02-T003-AC-003 | Planned acceptance only; no observed runtime result | NOT RUN | NONE RECORDED; verify actual dependency/capability before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T004/T005 consume typed readers; T007 completes real populated history/progress and existing consumers, T008 supplies actual read UI. | NOT STARTED; no earned P05 runtime capability | P05-S02-T003; FR-PUR-004; BR-002/006/019/024; NFR-003/004/017; AS-017-C05; V34-08/13 | Applicable later real-reserved-source/global/sample/report/native/host/recovery assertions remain unqualified | Perform only next authorized dependency-ready action after actual prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P05-S02-T004

**Implement one complete atomic partial or final receipt with explicit bin placements**

- [ ] P05-S02-T004 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Accept only positive reviewed arriving quantities into eligible fixed-warehouse bins, atomically advancing complete PO progress with canonical intake, immutable receipt/movements/use and accepted evidence on the same P04 mechanism.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement one complete atomic partial or final receipt with explicit bin placements | Accept only positive reviewed arriving quantities into eligible fixed-warehouse bins, atomically advancing complete PO progress with canonical intake, immutable receipt/movements/use and accepted evidence on the same P04 mechanism. | FR-PUR-003/004; BR-001/003/004/007/018/021/022/023/024/025; AS-001-C02; AS-002-C01/C02/C03/C05; V31-01/04/05/09/15 |
| Consumer/global boundary | T005 can close genuine partial source; T006 qualifies actual source races/faults, T007 proves populated reads/conservation, T009 integrates actual receiving form before dispatch. | P05 sections 3/6/8/9/12; D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-003/004; BR-001/003/004/007/018/021/022/023/024/025; AS-001-C02; AS-002-C01/C02/C03/C05; V31-01/04/05/09/15 | D18 sections 6/7/9/10; D29 sections 4/7/8/12/13/15; D30 sections 9/13/14; D31 sections 4–9/14–16 | Accept only positive reviewed arriving quantities into eligible fixed-warehouse bins, atomically advancing complete PO progress with canonical intake, immutable receipt/movements/use and accepted evidence on the same P04 mechanism. | P05-S02-T004-AC-001, P05-S02-T004-AC-002, P05-S02-T004-AC-003, P05-S02-T004-AC-004 | T005 can close genuine partial source; T006 qualifies actual source races/faults, T007 proves populated reads/conservation, T009 integrates actual receiving form before dispatch. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S02-T002](#p05-s02-t002) | Entry | Extend canonical purchasing contracts/model/mappers for exact positive receipt placements and reasoned whole remainder closure, preserving immutable source/effect/result identity and installed uniqueness. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T003](#p05-s02-t003) | Entry | Provide actual authorized receivable/history/detail queries and narrow canonical source/receipt readers, with current honest empty/unresolved proof before the normal receipt writer exists. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| Task-specific mutation/verification procedure | Before action | Actual inspected scripts/constraints and independently owned target/app/run/worker/cleanup capability; required independent oracle/layer | NOT RUN; NONE RECORDED | Establish resource before procedure; do not require its future PASS before it may start | Execute only authorized scoped work; retain uncertain outcomes and settle before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/purchasing/services/receivePurchaseOrder.ts; source/receipt repositories and exact route/controller | PLANNED per D04; extend S01 owners | Single trusted receiving coordinator/source CAS/receipt/effect/result mapping | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Existing inventory.public.ts checked intake/tuple/movement/accepted core and master/workspace controls | PLANNED/reuse actual P04/P03/P02 interfaces | Nonoptional same business session/deadline, canonical sorted controls/checked effects | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Actual receiving atomicity/validation/idempotency API/replica tests | PLANNED | Independent complete source/receipt/balance/movement/use/accepted oracle | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Bind POST /api/v1/purchase-orders/:id/receipts to exact K(purchase.receive), strict ReceiptInput/current private auth/origin/CSRF on both plans; no generic receipt create or Pro restriction.
2. Resolve scoped PO/source and accepted intent before new state/master/revision gates. Freeze exact original normalized body/source/key and attempt-stable receipt/line/placement/operation identities.
3. Use same explicit Core runner; acquire genuine current user/workspace/currency controls and mandatory accepted recheck. A hit aborts provisional fences and fresh current-authorized primary-majority reconfirms before replay.
4. For new action require issued/partiallyReceived/original PO revision/locked currency and current active in-scope supplier/products/warehouse plus every selected BinSelect original revision/correct parent; no hidden refreshed selection.
5. Validate all source lines once, positive received-now<=ordered-received-closedRemainder and complete placement sums/overall bounds. Read canonical progress inside the transaction; no browser subtotal or page history as authority.
6. Preallocate IDs once, group canonical balances by product/bin, resolve/materialize only allowed real tuples through inventory, check numeric bounds/current invariants and apply positive intake with exact full-baseline CAS and proper firstUse/control/freshness.
7. Keep R unchanged; received stock does not implicitly reserve/ship/fulfill/resolve transfer transit. Record original issued product/cost/currency/supplier/warehouse facts in receipt, preserving active bin snapshot and exact placement balance IDs.
8. Update all included source received quantities and one complete PO revision/state CAS. Header received only if every source line is fully received, otherwise partiallyReceived; original commercial fields remain frozen.
9. Insert one immutable receipt and one positive movement per placement, movement source=receipt/sourceLineId=receiptLine/contributionId=placement/leg=receipt/type=purchaseReceipt/reason and counterpart null. Persist required typed source/use/stamps and accepted evidence last, all sequentially in same session.
10. Return 201 exact recorded AcceptedOperation with actual receipt Location/receiptId/movement IDs only after known majority commit; current PO/stock reads separate. Enforce record/result/response bounds before success rather than truncating.
11. Verify normal issue100->receive60/open40 and independent valid40/final and invalid41/no-effect branches plus subset/split/second same-bin-product/overflow/later-line rejection/definite faults through actual normal producers.
12. Preserve original-key accepted receipt replay before today's new source state/revision gates; a fresh reviewed/keyed later equal-quantity receipt remains legitimate while source bounds allow it. No catch-skip duplicate movement or PO-based deduplication.
13. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S02-T004-AC-001 | Real partial/final intake bounded | Normal60 produces partial/open40/+60; invalid41 no accepted effect, valid40 finishes all lines; omitted lines receive nothing | AS-001-C02; AS-002-C01/C02; V34-08 | [P05-S02-T004-VERIFY-001](#p05-s02-t004) |
| P05-S02-T004-AC-002 | Placements/relations whole | Valid subset/split positive placement effects exact; duplicate/foreign/inactive/wrong-parent/stale/sum/bound failures reject whole intent | AS-002-C03/C05; BR-007/024 | [P05-S02-T004-VERIFY-002](#p05-s02-t004) |
| P05-S02-T004-AC-003 | Atomic identity/facts consistent | PO revision once, original snapshots/costs, correct immutable receipt/movement/source/use/evidence; R unchanged, no duplicate or partial failure | BR-018/021/025; V31-01/09 | [P05-S02-T004-VERIFY-003](#p05-s02-t004) |
| P05-S02-T004-AC-004 | Accepted retry versus new receipt distinct | Original body/key replays same receipt without changes after later progress; changed intent conflicts and legitimate new reviewed key is not deduplicated | BR-023; AS-005-C01/C03/C04 receipt contribution | [P05-S02-T004-VERIFY-004](#p05-s02-t004) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P05-S02-T004-VERIFY-001 — Real partial/final intake bounded | P05-S02-T004-AC-001; AS-001-C02; AS-002-C01/C02; V34-08; FR-PUR-003/004; BR-001/003/004/007/018/021/022/023/024/025; AS-001-C02; AS-002-C01/C02/C03/C05; V31-01/04/05/09/15 | Actual normal Draft/issue/receipt services/API/owned replica with independent exact source/physical/receipt/operation records; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Normal60 produces partial/open40/+60; invalid41 no accepted effect, valid40 finishes all lines; omitted lines receive nothing | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T004-VERIFY-002 — Placements/relations whole | P05-S02-T004-AC-002; AS-002-C03/C05; BR-007/024; FR-PUR-003/004; BR-001/003/004/007/018/021/022/023/024/025; AS-001-C02; AS-002-C01/C02/C03/C05; V31-01/04/05/09/15 | Actual real multi-line/200-placement boundary/API/replica and independent per-placement IDs/quantities/full before-after oracle; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Valid subset/split positive placement effects exact; duplicate/foreign/inactive/wrong-parent/stale/sum/bound failures reject whole intent | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T004-VERIFY-003 — Atomic identity/facts consistent | P05-S02-T004-AC-003; BR-018/021/025; V31-01/09; FR-PUR-003/004; BR-001/003/004/007/018/021/022/023/024/025; AS-001-C02; AS-002-C01/C02/C03/C05; V31-01/04/05/09/15 | Actual raw scoped records/BSON/constraints and definite first/later write faults with coherent complete physical/commitment/source oracle; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | PO revision once, original snapshots/costs, correct immutable receipt/movement/source/use/evidence; R unchanged, no duplicate or partial failure | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T004-VERIFY-004 — Accepted retry versus new receipt distinct | P05-S02-T004-AC-004; BR-023; AS-005-C01/C03/C04 receipt contribution; FR-PUR-003/004; BR-001/003/004/007/018/021/022/023/024/025; AS-001-C02; AS-002-C01/C02/C03/C05; V31-01/04/05/09/15 | Real accepted receipt/source/result lookup/old-revision replay/changed bin-order/quantity/revision/key and successive current-reviewed receipt assertions; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Original body/key replays same receipt without changes after later progress; changed intent conflicts and legitimate new reviewed key is not deduplicated | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update real state/checkbox only after required implementation/checks/evidence | P05-S02-T004; P05-S02-T004-AC-001, P05-S02-T004-AC-002, P05-S02-T004-AC-003, P05-S02-T004-AC-004 | NOT STARTED; authoring records no run or owner |
| Parent P05/S01 summaries and existing PROGRESS.md | Record exact actual contributions/required phase exits without resetting unrelated P00/user records | Actual source/assertion/artifact context | Future authorized implementation only; no sibling update now |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind real requirement/AS/task/AC/VERIFY/V/source/context/result and resolve actual discrepancy | FR-PUR-003/004; BR-001/003/004/007/018/021/022/023/024/025; AS-001-C02; AS-002-C01/C02/C03/C05; V31-01/04/05/09/15; cross-file associations UNBOUND until actually recorded | Preserve scope/FAIL/NOT RUN; no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/results/limits and precise next receiving action | T005 can close genuine partial source; T006 qualifies actual source races/faults, T007 proves populated reads/conservation, T009 integrates actual receiving form before dispatch. | NONE RECORDED for this task; no extra artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this task | Documentation defines planned receiving work; no procedure executed | P05-S02-T004-AC-001, P05-S02-T004-AC-002, P05-S02-T004-AC-003, P05-S02-T004-AC-004 | Planned acceptance only; no observed runtime result | NOT RUN | NONE RECORDED; verify actual dependency/capability before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T005 can close genuine partial source; T006 qualifies actual source races/faults, T007 proves populated reads/conservation, T009 integrates actual receiving form before dispatch. | NOT STARTED; no earned P05 runtime capability | P05-S02-T004; FR-PUR-003/004; BR-001/003/004/007/018/021/022/023/024/025; AS-001-C02; AS-002-C01/C02/C03/C05; V31-01/04/05/09/15 | Applicable later real-reserved-source/global/sample/report/native/host/recovery assertions remain unqualified | Perform only next authorized dependency-ready action after actual prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P05-S02-T005

**Implement keyed whole remainder closure on a genuinely partially received PO**

- [ ] P05-S02-T005 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Close all outstanding quantities only from eligible real partiallyReceived source with required reason, retaining receipt/ordered/cost history and no physical intake, deduction or reversal.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Implement keyed whole remainder closure on a genuinely partially received PO | Close all outstanding quantities only from eligible real partiallyReceived source with required reason, retaining receipt/ordered/cost history and no physical intake, deduction or reversal. | FR-PUR-006; BR-002/006/008/019/020/021/023/024/025; AS-001-C05 purchasing contribution; AS-002-C06; AS-005-C03/C04 |
| Consumer/global boundary | T006 qualifies actual closure/receipt races and S01 replay after new source progress; T010 supplies complete reasoned closure review and actual client recovery integration. | P05 sections 3/6/8/9/12; D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-006; BR-002/006/008/019/020/021/023/024/025; AS-001-C05 purchasing contribution; AS-002-C06; AS-005-C03/C04 | D18 sections 3/8.2/8.3/9/10; D29 sections 8.1/13/15; D30 sections 9/13/14; D31 sections 6/7/9.1/14–16 | Close all outstanding quantities only from eligible real partiallyReceived source with required reason, retaining receipt/ordered/cost history and no physical intake, deduction or reversal. | P05-S02-T005-AC-001, P05-S02-T005-AC-002, P05-S02-T005-AC-003 | T006 qualifies actual closure/receipt races and S01 replay after new source progress; T010 supplies complete reasoned closure review and actual client recovery integration. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S02-T002](#p05-s02-t002) | Entry | Extend canonical purchasing contracts/model/mappers for exact positive receipt placements and reasoned whole remainder closure, preserving immutable source/effect/result identity and installed uniqueness. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T003](#p05-s02-t003) | Entry | Provide actual authorized receivable/history/detail queries and narrow canonical source/receipt readers, with current honest empty/unresolved proof before the normal receipt writer exists. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T004](#p05-s02-t004) | Entry | Accept only positive reviewed arriving quantities into eligible fixed-warehouse bins, atomically advancing complete PO progress with canonical intake, immutable receipt/movements/use and accepted evidence on the same P04 mechanism. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| Task-specific mutation/verification procedure | Before action | Actual inspected scripts/constraints and independently owned target/app/run/worker/cleanup capability; required independent oracle/layer | NOT RUN; NONE RECORDED | Establish resource before procedure; do not require its future PASS before it may start | Execute only authorized scoped work; retain uncertain outcomes and settle before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| backend/src/modules/purchasing/services/closePurchaseRemainder.ts and source adapter/repository/routes | PLANNED per D04; reuse S01 source owner | Exact Expected+reason, full source state/progress CAS/closure stamp/accepted result | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Existing shared current authority/master dependency/evidence/lookup interfaces | PLANNED/reuse canonical producers | Genuine cleanup controls, safe archived-reference retention and source-bound accepted replay | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Actual closure/source-history/rollback/replay tests | PLANNED | Normal issue100/receive60/close40 and complete independent zero-physical oracle | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Bind POST /api/v1/purchase-orders/:id/close-remainder to K(purchase.close), strict Expected+normalized required reason and current private security; both plans included.
2. Use exact original accepted identity precedence/current authority/strict body/scoped source and mandatory gated recheck/abort/fresh-majority reconfirmation; new source gates cannot preempt original accepted replay.
3. For a new closure require original source revision, partiallyReceived, positive cumulative receipt and positive remaining quantity; verify canonical complete progress/receipt relationships, not a visible page.
4. Acquire D31 genuine source/master/workspace/dependency-removal controls in exact order; expressly allowed in-scope inactive-reference cleanup may end expectation but never silently substitute masters or hide inconsistent received history.
5. Set every line closedRemainder=ordered-received (including zero on already completed lines), preserve ordered/received/cost/currency/snapshots, set closed/closure reason/stamp and one source revision as one complete CAS.
6. Append accepted evidence last in same transaction. Create no receipt/movement/H/R/firstUse/revaluation/reset/return; preserve existing permanent lock/unit history.
7. Return historical exact AcceptedOperation sourceRevision/status; current source/incoming refresh separate. Matching original-key closure replay returns original result; fresh-key repeat protected source action rejected.
8. Verify normal no-opening100/receive60/close40 -> ordered100/received60/closed40/open0/H60/R0/A60 and no new movement; independent multi-line completed-line-zero closure and reason/terminal/stale/foreign/rollback cases.
9. Do not claim AS-001-C05 global H30 without the real later shipment. Unreceived source cancels, fully received source has nothing to close, and arbitrary partial closure/reopen remains unsupported.
10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S02-T005-AC-001 | Whole valid closure retained | Real partial100/60 closes all 40 with original facts/reason/provenance/open0 and unchanged H60/R0/A60 | FR-PUR-006; AS-002-C06; AS-001-C05 contribution | [P05-S02-T005-VERIFY-001](#p05-s02-t005) |
| P05-S02-T005-AC-002 | Eligibility/reason/cleanup exact | Invalid blank/oversize/control/Unicode reason, unreceived/received/terminal/stale/foreign new command safely denied; permitted cleanup follows current guards | BR-008/020/024; D18 section 8 | [P05-S02-T005-VERIFY-002](#p05-s02-t005) |
| P05-S02-T005-AC-003 | Atomic replay source unchanged | Definite failure leaves no partial closure/control/evidence; original accepted key replays, changed reason/revision/source conflicts, new-key duplicate denied | BR-021/023/025; V31-01/05 | [P05-S02-T005-VERIFY-003](#p05-s02-t005) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P05-S02-T005-VERIFY-001 — Whole valid closure retained | P05-S02-T005-AC-001; FR-PUR-006; AS-002-C06; AS-001-C05 contribution; FR-PUR-006; BR-002/006/008/019/020/021/023/024/025; AS-001-C05 purchasing contribution; AS-002-C06; AS-005-C03/C04 | Actual normal receipt->closure API/replica, independent multi-line source/receipt/effect/accepted before-after; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Real partial100/60 closes all 40 with original facts/reason/provenance/open0 and unchanged H60/R0/A60 | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T005-VERIFY-002 — Eligibility/reason/cleanup exact | P05-S02-T005-AC-002; BR-008/020/024; D18 section 8; FR-PUR-006; BR-002/006/008/019/020/021/023/024/025; AS-001-C05 purchasing contribution; AS-002-C06; AS-005-C03/C04 | Actual real valid-state API plus independent strict reason/cleanup/predicate/full-history checks, no fake positive source; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Invalid blank/oversize/control/Unicode reason, unreceived/received/terminal/stale/foreign new command safely denied; permitted cleanup follows current guards | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T005-VERIFY-003 — Atomic replay source unchanged | P05-S02-T005-AC-003; BR-021/023/025; V31-01/05; FR-PUR-006; BR-002/006/008/019/020/021/023/024/025; AS-001-C05 purchasing contribution; AS-002-C06; AS-005-C03/C04 | Real same-session faults/current source-progress/majority/source-key conflict and raw source/control/result assertions; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Definite failure leaves no partial closure/control/evidence; original accepted key replays, changed reason/revision/source conflicts, new-key duplicate denied | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update real state/checkbox only after required implementation/checks/evidence | P05-S02-T005; P05-S02-T005-AC-001, P05-S02-T005-AC-002, P05-S02-T005-AC-003 | NOT STARTED; authoring records no run or owner |
| Parent P05/S01 summaries and existing PROGRESS.md | Record exact actual contributions/required phase exits without resetting unrelated P00/user records | Actual source/assertion/artifact context | Future authorized implementation only; no sibling update now |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind real requirement/AS/task/AC/VERIFY/V/source/context/result and resolve actual discrepancy | FR-PUR-006; BR-002/006/008/019/020/021/023/024/025; AS-001-C05 purchasing contribution; AS-002-C06; AS-005-C03/C04; cross-file associations UNBOUND until actually recorded | Preserve scope/FAIL/NOT RUN; no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/results/limits and precise next receiving action | T006 qualifies actual closure/receipt races and S01 replay after new source progress; T010 supplies complete reasoned closure review and actual client recovery integration. | NONE RECORDED for this task; no extra artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this task | Documentation defines planned receiving work; no procedure executed | P05-S02-T005-AC-001, P05-S02-T005-AC-002, P05-S02-T005-AC-003 | Planned acceptance only; no observed runtime result | NOT RUN | NONE RECORDED; verify actual dependency/capability before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T006 qualifies actual closure/receipt races and S01 replay after new source progress; T010 supplies complete reasoned closure review and actual client recovery integration. | NOT STARTED; no earned P05 runtime capability | P05-S02-T005; FR-PUR-006; BR-002/006/008/019/020/021/023/024/025; AS-001-C05 purchasing contribution; AS-002-C06; AS-005-C03/C04 | Applicable later real-reserved-source/global/sample/report/native/host/recovery assertions remain unqualified | Perform only next authorized dependency-ready action after actual prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P05-S02-T006

**Qualify real receipt and terminal races, atomic rollback and accepted identity**

- [ ] P05-S02-T006 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Prove receiving/closure and S01 cancellation interactions on genuine normal PO/receipt services with real separate-session overlap, complete fault/driver/evidence oracles and no partial or duplicate intake.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify real receipt and terminal races, atomic rollback and accepted identity | Prove receiving/closure and S01 cancellation interactions on genuine normal PO/receipt services with real separate-session overlap, complete fault/driver/evidence oracles and no partial or duplicate intake. | FR-PUR-003/004/005/006; BR-007/008/018/021/022/023/024/025; AS-002-C01–C06; AS-005 receipt contribution; AS-009-C06; V31-01/04/05/06/11/12/13/15; V34-08/13/21 |
| Consumer/global boundary | T007 completes actual populated read/reconciliation consumers; T009/T010/T011 use real server source/lookup/fault evidence before enabling their own dispatch. | P05 sections 3/6/8/9/12; D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-003/004/005/006; BR-007/008/018/021/022/023/024/025; AS-002-C01–C06; AS-005 receipt contribution; AS-009-C06; V31-01/04/05/06/11/12/13/15; V34-08/13/21 | P05-VERIFY-001/004–011; D34 sections 4/7–11; D31 sections 4/7/9/14/15/17; D35/D36 | Prove receiving/closure and S01 cancellation interactions on genuine normal PO/receipt services with real separate-session overlap, complete fault/driver/evidence oracles and no partial or duplicate intake. | P05-S02-T006-AC-001, P05-S02-T006-AC-002, P05-S02-T006-AC-003, P05-S02-T006-AC-004, P05-S02-T006-AC-005 | T007 completes actual populated read/reconciliation consumers; T009/T010/T011 use real server source/lookup/fault evidence before enabling their own dispatch. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S02-T002](#p05-s02-t002) | Entry | Extend canonical purchasing contracts/model/mappers for exact positive receipt placements and reasoned whole remainder closure, preserving immutable source/effect/result identity and installed uniqueness. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T003](#p05-s02-t003) | Entry | Provide actual authorized receivable/history/detail queries and narrow canonical source/receipt readers, with current honest empty/unresolved proof before the normal receipt writer exists. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T004](#p05-s02-t004) | Entry | Accept only positive reviewed arriving quantities into eligible fixed-warehouse bins, atomically advancing complete PO progress with canonical intake, immutable receipt/movements/use and accepted evidence on the same P04 mechanism. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T005](#p05-s02-t005) | Entry | Close all outstanding quantities only from eligible real partiallyReceived source with required reason, retaining receipt/ordered/cost history and no physical intake, deduction or reversal. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| Task-specific mutation/verification procedure | Before action | Actual inspected scripts/constraints and independently owned target/app/run/worker/cleanup capability; required independent oracle/layer | NOT RUN; NONE RECORDED | Establish resource before procedure; do not require its future PASS before it may start | Execute only authorized scoped work; retain uncertain outcomes and settle before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual purchasing contract/API/receipt/closure/source tests and owned barrier/fault/process harness | PLANNED task outputs | Real schema/source/tuple/quantity/effect/constraint/commit/control oracle | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Canonical source/stock/master/operation code under T002–T005 and S01 cancellation | PLANNED/reuse current owners | Fix introduced state/cancellation/read/replay/control gaps without separate engine | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Task-owned safe Evidence artifacts under existing conventions | NONE RECORDED at authoring | Actual revision/target/layer/procedure/expected/actual/failure history/limits | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Establish current actual selectors/scripts/locked driver/installed constraints and owned fixtures; create all positive source/receipt/closure/issued/cancelled records through normal services.
2. Run exact valid60/invalid41/valid40, subset/multi-line/split placement/same-bin-different-products and all line/bin/quantity/revision/record/result bounds with independent expected values.
3. Overlap two old-revision receipts for remaining40: one accepted40, loser unchanged. Also overlap amounts that would jointly fit; original same PO revision still cannot both win; deliberate fresh review needed.
4. Use separate unreceived Issued first-receipt versus cancel fixture and partiallyReceived receive versus close fixture; test both legal orderings and genuine overlap, never an already-invalid partial cancellation as the only race.
5. Prove actual positive-receipt cancellation denial in partial/received, new edit/issue/receive/close/cancel terminal denial and matching old accepted issue/cancel/receive/close replay where that action actually existed.
6. Exercise same-key identical and changed semantic source/revision/line/placement order/bin quantity/reason overlap, protected source-action fresh-key closure and legitimate successive equal-quantity receipts at fresh reviewed revisions.
7. Inject definite fault after each applicable balance/use/control/source/receipt/movement/lock/accepted write and before commit, including after earlier successful lines. Compare complete coherent baseline and unrelated facts, not cleanup/repaired stock.
8. Run A-first/B-first/true simultaneous pre-fence barriers plus ten fresh-fixture overlaps per critical initial race under D34; no barrier requiring both past the common genuine gate.
9. Exercise active bin/master/archive/selection/current session/currency/legal settings writers using real controls; no currency-free product fiction or orphan accepted inactive dependency.
10. Qualify actual receipt and closure accepted lookup/current authority/old revision replay and mandatory in-transaction hit/abort/fresh-majority reconfirmation; matching replay commits no new controls.
11. Use actual normal source majority commit/response loss/network/UnknownTransactionCommitResult/visibility outage/restart/late-command settlement. Reuse valid unchanged runner bounds, rerun affected driver branches; no fresh body after unresolved commit.
12. Verify current/foreign/wrong-family/CSRF/origin/security/demo-owner-cookie denial and Starter/Pro included behavior. Never create full public seed or host topology from this test task.
13. Capture actual source/fixture/original-versus-attempt/resource/constraint/results/limits and retained FAIL history; quiesce/reconcile before independently owned cleanup.
14. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S02-T006-AC-001 | Actual bound/placement/terminal cases | Valid complete receipts/closures and invalid41/bin/shape/stale/state/reason branches enforce whole source/effect invariants | AS-002-C01/C02/C03/C06; V34-08 | [P05-S02-T006-VERIFY-001](#p05-s02-t006) |
| P05-S02-T006-AC-002 | Real competing source orders safe | Exactly one valid remaining40 receipt, same old revision never both accepts; first receive/cancel and partial receive/close follow one legal ordering | AS-002-C04/C06; V31-04; V34-21 | [P05-S02-T006-VERIFY-002](#p05-s02-t006) |
| P05-S02-T006-AC-003 | Definite complete fault rollback | No partial source/receipt/H/R/movement/use/lock/accepted/control acceptance at required write boundary | AS-002-C05; V31-01 | [P05-S02-T006-VERIFY-003](#p05-s02-t006) |
| P05-S02-T006-AC-004 | Real identity/ambiguity proof | Original accepted replay after later progress once, changed intent conflict/new-key protections correct, distinct genuine receipt allowed, uncertain original never guessed failed | AS-005-C01–C04/C07/C08 receipt contribution; V31-05/06 | [P05-S02-T006-VERIFY-004](#p05-s02-t006) |
| P05-S02-T006-AC-005 | Authority/control/resource scope honest | Actual current scope/master/archive/plan/security guards and late-work/evidence ownership correct; no fake source/native/restore/global PASS | AS-009-C06; NFR-003/012/014/018 | [P05-S02-T006-VERIFY-005](#p05-s02-t006) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P05-S02-T006-VERIFY-001 — Actual bound/placement/terminal cases | P05-S02-T006-AC-001; AS-002-C01/C02/C03/C06; V34-08; FR-PUR-003/004/005/006; BR-007/008/018/021/022/023/024/025; AS-002-C01–C06; AS-005 receipt contribution; AS-009-C06; V31-01/04/05/06/11/12/13/15; V34-08/13/21 | Actual Supertest/replica normal-source corpus, independent exact source/receipt/effect/physical counts; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Valid complete receipts/closures and invalid41/bin/shape/stale/state/reason branches enforce whole source/effect invariants | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T006-VERIFY-002 — Real competing source orders safe | P05-S02-T006-AC-002; AS-002-C04/C06; V31-04; V34-21; FR-PUR-003/004/005/006; BR-007/008/018/021/022/023/024/025; AS-002-C01–C06; AS-005 receipt contribution; AS-009-C06; V31-01/04/05/06/11/12/13/15; V34-08/13/21 | Separate real sessions/legal fixtures/A-first/B-first/simultaneous/ten fresh overlaps and explicit source/control oracle; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Exactly one valid remaining40 receipt, same old revision never both accepts; first receive/cancel and partial receive/close follow one legal ordering | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T006-VERIFY-003 — Definite complete fault rollback | P05-S02-T006-AC-003; AS-002-C05; V31-01; FR-PUR-003/004/005/006; BR-007/008/018/021/022/023/024/025; AS-002-C01–C06; AS-005 receipt contribution; AS-009-C06; V31-01/04/05/06/11/12/13/15; V34-08/13/21 | Actual replica first/later write faults and independent coherent full raw before-after; no mock/cleanup substitute; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | No partial source/receipt/H/R/movement/use/lock/accepted/control acceptance at required write boundary | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T006-VERIFY-004 — Real identity/ambiguity proof | P05-S02-T006-AC-004; AS-005-C01–C04/C07/C08 receipt contribution; V31-05/06; FR-PUR-003/004/005/006; BR-007/008/018/021/022/023/024/025; AS-002-C01–C06; AS-005 receipt contribution; AS-009-C06; V31-01/04/05/06/11/12/13/15; V34-08/13/21 | Actual normal receipt/closure/old issue replay/API/source/evidence/driver/restart and original-versus-attempt observations; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Original accepted replay after later progress once, changed intent conflict/new-key protections correct, distinct genuine receipt allowed, uncertain original never guessed failed | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T006-VERIFY-005 — Authority/control/resource scope honest | P05-S02-T006-AC-005; AS-009-C06; NFR-003/012/014/018; FR-PUR-003/004/005/006; BR-007/008/018/021/022/023/024/025; AS-002-C01–C06; AS-005 receipt contribution; AS-009-C06; V31-01/04/05/06/11/12/13/15; V34-08/13/21 | Real canary/control/writer/runtime layer/ownership/failure history/privacy and cleanup review; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Actual current scope/master/archive/plan/security guards and late-work/evidence ownership correct; no fake source/native/restore/global PASS | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update real state/checkbox only after required implementation/checks/evidence | P05-S02-T006; P05-S02-T006-AC-001, P05-S02-T006-AC-002, P05-S02-T006-AC-003, P05-S02-T006-AC-004, P05-S02-T006-AC-005 | NOT STARTED; authoring records no run or owner |
| Parent P05/S01 summaries and existing PROGRESS.md | Record exact actual contributions/required phase exits without resetting unrelated P00/user records | Actual source/assertion/artifact context | Future authorized implementation only; no sibling update now |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind real requirement/AS/task/AC/VERIFY/V/source/context/result and resolve actual discrepancy | FR-PUR-003/004/005/006; BR-007/008/018/021/022/023/024/025; AS-002-C01–C06; AS-005 receipt contribution; AS-009-C06; V31-01/04/05/06/11/12/13/15; V34-08/13/21; cross-file associations UNBOUND until actually recorded | Preserve scope/FAIL/NOT RUN; no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/results/limits and precise next receiving action | T007 completes actual populated read/reconciliation consumers; T009/T010/T011 use real server source/lookup/fault evidence before enabling their own dispatch. | NONE RECORDED for this task; no extra artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this task | Documentation defines planned receiving work; no procedure executed | P05-S02-T006-AC-001, P05-S02-T006-AC-002, P05-S02-T006-AC-003, P05-S02-T006-AC-004, P05-S02-T006-AC-005 | Planned acceptance only; no observed runtime result | NOT RUN | NONE RECORDED; verify actual dependency/capability before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T007 completes actual populated read/reconciliation consumers; T009/T010/T011 use real server source/lookup/fault evidence before enabling their own dispatch. | NOT STARTED; no earned P05 runtime capability | P05-S02-T006; FR-PUR-003/004/005/006; BR-007/008/018/021/022/023/024/025; AS-002-C01–C06; AS-005 receipt contribution; AS-009-C06; V31-01/04/05/06/11/12/13/15; V34-08/13/21 | Applicable later real-reserved-source/global/sample/report/native/host/recovery assertions remain unqualified | Perform only next authorized dependency-ready action after actual prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P05-S02-T007

**Integrate populated progress/history, immutable evidence and current read consumers**

- [ ] P05-S02-T007 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Complete actual populated PO/receipt/current inventory/movement/incoming/supplier/archive/operation source reads and independent no-repair reconciliation on genuine receiving and closure history.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Integrate populated progress/history, immutable evidence and current read consumers | Complete actual populated PO/receipt/current inventory/movement/incoming/supplier/archive/operation source reads and independent no-repair reconciliation on genuine receiving and closure history. | FR-PUR-004; BR-001/002/006/018/019/020/024; NFR-003/014/017; AS-009-C01/C02/C05; AS-017-C05; V34-08/13 |
| Consumer/global boundary | T008 uses actual populated reads; T009/T010 link accepted source/receipt/movement destinations; T014 hands canonical facts to P10/P11/P12 without duplicate ledger. | P05 sections 3/6/8/9/12; D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-004; BR-001/002/006/018/019/020/024; NFR-003/014/017; AS-009-C01/C02/C05; AS-017-C05; V34-08/13 | D18 sections 3/7.2/8/11; D17; D29 sections 8/12/13/17; D30 sections 4/5/9/12/13; D31 section 16.1; D36 read-only invariant boundary | Complete actual populated PO/receipt/current inventory/movement/incoming/supplier/archive/operation source reads and independent no-repair reconciliation on genuine receiving and closure history. | P05-S02-T007-AC-001, P05-S02-T007-AC-002, P05-S02-T007-AC-003, P05-S02-T007-AC-004 | T008 uses actual populated reads; T009/T010 link accepted source/receipt/movement destinations; T014 hands canonical facts to P10/P11/P12 without duplicate ledger. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S02-T003](#p05-s02-t003) | Entry | Provide actual authorized receivable/history/detail queries and narrow canonical source/receipt readers, with current honest empty/unresolved proof before the normal receipt writer exists. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T004](#p05-s02-t004) | Entry | Accept only positive reviewed arriving quantities into eligible fixed-warehouse bins, atomically advancing complete PO progress with canonical intake, immutable receipt/movements/use and accepted evidence on the same P04 mechanism. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T005](#p05-s02-t005) | Entry | Close all outstanding quantities only from eligible real partiallyReceived source with required reason, retaining receipt/ordered/cost history and no physical intake, deduction or reversal. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T006](#p05-s02-t006) | Entry | Prove receiving/closure and S01 cancellation interactions on genuine normal PO/receipt services with real separate-session overlap, complete fault/driver/evidence oracles and no partial or duplicate intake. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| Task-specific mutation/verification procedure | Before action | Actual inspected scripts/constraints and independently owned target/app/run/worker/cleanup capability; required independent oracle/layer | NOT RUN; NONE RECORDED | Establish resource before procedure; do not require its future PASS before it may start | Execute only authorized scoped work; retain uncertain outcomes and settle before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual purchasing PO/receipt repositories/mappers/public read composition and current inventory/movement/supplier/archive consumers | PLANNED; reuse canonical owners | Populated progress/receipt pagination/source/effect/current incoming/dependency facts and safe historical links | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Existing protected operation source/receipt relationship readers and inventory no-repair diagnostic interface | PLANNED/reuse P04/S01 | Recorded versus current result and coherent full source/physical/commitment evidence | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Actual read/history/reconciliation/immutability tests | PLANNED | Independent coherent scope-wide oracle, not current page or production helper | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use actual T004/T005 normal histories to complete T003's populated queue/history/detail/PO-source read proof and remove any genuine mismatch, not fill fake DTO defaults.
2. Show complete source ordered/received/closed/open facts, immutable receipt source/line/placement/cost/location/actor/result context and distinct current versus recorded master labels.
3. Paginate accumulated receipts independently; construct more than one history page through normal small receipts/fresh source review, not raw repeated IDs or unlimited embedded source arrays.
4. Compare full source received quantities to all accepted immutable receipts, each receipt to positive movement contributions/accepted operation/balance identities and actual whole-scope H/R physical/commitment totals.
5. Treat read/relationship/invariant failure as bounded unavailable/DATA_INTEGRITY, retain evidence and gate affected admission per existing policy; never patch balances/history or create a generic repair/no-effect oracle.
6. Verify exact eligible purchase incoming changes100->40->0 and only physical receipt deltas, no placement-multiplied source totals, page sum, unrelated-unit header sum, failed-read-as-zero or receipt consumption of transit.
7. Exercise historical snapshots after permitted product/default/contact/address/warehouse/bin metadata changes and legal later archives while keeping source/history readable; receipt/movement update/delete/return/status shortcuts remain rejected.
8. Integrate actual current inventory/movement/source/receipt/supplier and archive-dependency public read consumers with canonical scope/observation; full dashboard/report/CSV remains P10.
9. Wire real accepted receipt/closure and old S01 issue results into source-bound lookup/history with finite safe DTO; historical accepted source status/revision never replaces current source/progress.
10. Positive tests with actual reserved stock require a genuine later SO service; retain R-nonzero kernel proof at declared primitive layer now and assign normal receipt-into-reserved-bin integration to P06/P12, never fabricate orphan R/reservations.
11. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S02-T007-AC-001 | Populated source/history correct | Actual queue/PO/history/detail/full matching metadata/links reflect complete received/closed facts and immutable recorded context | FR-PUR-004; AS-017-C05; V34-08/13 | [P05-S02-T007-VERIFY-001](#p05-s02-t007) |
| P05-S02-T007-AC-002 | Coherent conservation/no repair | Complete physical/receipt/source/operation/use identities and H/R invariants reconcile; discrepancies fail visibly without repair/zero fabrication | BR-001/018/019; V34-13 | [P05-S02-T007-VERIFY-002](#p05-s02-t007) |
| P05-S02-T007-AC-003 | History/current consumers faithful | 1250 saved cost/address/labels remain historical, current source/accepted result separate, archive and read consumers safe; no mutable receipt route | AS-009-C01/C02/C05; NFR-003/014/017 | [P05-S02-T007-VERIFY-003](#p05-s02-t007) |
| P05-S02-T007-AC-004 | Later reservation/report proof retained | No orphan commitment fixture/full global report/native/restore acceptance; exact later integration owner and current real R0 proof labeled | P05 section 12; NFR-018 | [P05-S02-T007-VERIFY-004](#p05-s02-t007) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P05-S02-T007-VERIFY-001 — Populated source/history correct | P05-S02-T007-AC-001; FR-PUR-004; AS-017-C05; V34-08/13; FR-PUR-004; BR-001/002/006/018/019/020/024; NFR-003/014/017; AS-009-C01/C02/C05; AS-017-C05; V34-08/13 | Real normal >one-page receipt/source fixture, exact filters/dates/sorts/current state and independent complete record oracle; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Actual queue/PO/history/detail/full matching metadata/links reflect complete received/closed facts and immutable recorded context | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T007-VERIFY-002 — Coherent conservation/no repair | P05-S02-T007-AC-002; BR-001/018/019; V34-13; FR-PUR-004; BR-001/002/006/018/019/020/024; NFR-003/014/017; AS-009-C01/C02/C05; AS-017-C05; V34-08/13 | Independent coherent full scoped scan/raw accepted records, injected read/integrity failure and observed no-write diagnostic effects; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Complete physical/receipt/source/operation/use identities and H/R invariants reconcile; discrepancies fail visibly without repair/zero fabrication | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T007-VERIFY-003 — History/current consumers faithful | P05-S02-T007-AC-003; AS-009-C01/C02/C05; NFR-003/014/017; FR-PUR-004; BR-001/002/006/018/019/020/024; NFR-003/014/017; AS-009-C01/C02/C05; AS-017-C05; V34-08/13 | Actual metadata/legal archive/history/immutability/operation projection/current consumer API and import/privacy review; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | 1250 saved cost/address/labels remain historical, current source/accepted result separate, archive and read consumers safe; no mutable receipt route | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T007-VERIFY-004 — Later reservation/report proof retained | P05-S02-T007-AC-004; P05 section 12; NFR-018; FR-PUR-004; BR-001/002/006/018/019/020/024; NFR-003/014/017; AS-009-C01/C02/C05; AS-017-C05; V34-08/13 | Actual fixture/write-set/layer/receiver map including normal receipt into real reserved stock in P06/P12; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | No orphan commitment fixture/full global report/native/restore acceptance; exact later integration owner and current real R0 proof labeled | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update real state/checkbox only after required implementation/checks/evidence | P05-S02-T007; P05-S02-T007-AC-001, P05-S02-T007-AC-002, P05-S02-T007-AC-003, P05-S02-T007-AC-004 | NOT STARTED; authoring records no run or owner |
| Parent P05/S01 summaries and existing PROGRESS.md | Record exact actual contributions/required phase exits without resetting unrelated P00/user records | Actual source/assertion/artifact context | Future authorized implementation only; no sibling update now |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind real requirement/AS/task/AC/VERIFY/V/source/context/result and resolve actual discrepancy | FR-PUR-004; BR-001/002/006/018/019/020/024; NFR-003/014/017; AS-009-C01/C02/C05; AS-017-C05; V34-08/13; cross-file associations UNBOUND until actually recorded | Preserve scope/FAIL/NOT RUN; no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/results/limits and precise next receiving action | T008 uses actual populated reads; T009/T010 link accepted source/receipt/movement destinations; T014 hands canonical facts to P10/P11/P12 without duplicate ledger. | NONE RECORDED for this task; no extra artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this task | Documentation defines planned receiving work; no procedure executed | P05-S02-T007-AC-001, P05-S02-T007-AC-002, P05-S02-T007-AC-003, P05-S02-T007-AC-004 | Planned acceptance only; no observed runtime result | NOT RUN | NONE RECORDED; verify actual dependency/capability before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T008 uses actual populated reads; T009/T010 link accepted source/receipt/movement destinations; T014 hands canonical facts to P10/P11/P12 without duplicate ledger. | NOT STARTED; no earned P05 runtime capability | P05-S02-T007; FR-PUR-004; BR-001/002/006/018/019/020/024; NFR-003/014/017; AS-009-C01/C02/C05; AS-017-C05; V34-08/13 | Applicable later real-reserved-source/global/sample/report/native/host/recovery assertions remain unqualified | Perform only next authorized dependency-ready action after actual prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P05-S02-T008

**Deliver real receiving queue, receipt history and immutable detail UI**

- [ ] P05-S02-T008 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Provide actual authorized API-backed receiving work/history/detail and complete PO progress/receipt links with exact view/filter/date/state semantics before adding posting forms.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver real receiving queue, receipt history and immutable detail UI | Provide actual authorized API-backed receiving work/history/detail and complete PO progress/receipt links with exact view/filter/date/state semantics before adding posting forms. | FR-PUR-004; NFR-003/006/007/017; AS-017-C05/C07/C08; V34-08/18 |
| Consumer/global boundary | T009 adds deliberate receive form/review on these actual sources; T010 adds closure review; T012 qualifies full current screen/AT matrix. | P05 sections 3/6/8/9/12; D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-004; NFR-003/006/007/017; AS-017-C05/C07/C08; V34-08/18 | D07/D08/D26/D27; D18 sections 6/7.2/11/12; D28 sections 3–6/10; D30 sections 4/5/9 | Provide actual authorized API-backed receiving work/history/detail and complete PO progress/receipt links with exact view/filter/date/state semantics before adding posting forms. | P05-S02-T008-AC-001, P05-S02-T008-AC-002, P05-S02-T008-AC-003 | T009 adds deliberate receive form/review on these actual sources; T010 adds closure review; T012 qualifies full current screen/AT matrix. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S02-T003](#p05-s02-t003) | Entry | Provide actual authorized receivable/history/detail queries and narrow canonical source/receipt readers, with current honest empty/unresolved proof before the normal receipt writer exists. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T004](#p05-s02-t004) | Entry | Accept only positive reviewed arriving quantities into eligible fixed-warehouse bins, atomically advancing complete PO progress with canonical intake, immutable receipt/movements/use and accepted evidence on the same P04 mechanism. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T005](#p05-s02-t005) | Entry | Close all outstanding quantities only from eligible real partiallyReceived source with required reason, retaining receipt/ordered/cost history and no physical intake, deduction or reversal. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T007](#p05-s02-t007) | Entry | Complete actual populated PO/receipt/current inventory/movement/incoming/supplier/archive/operation source reads and independent no-repair reconciliation on genuine receiving and closure history. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| Task-specific mutation/verification procedure | Before action | Actual inspected scripts/constraints and independently owned target/app/run/worker/cleanup capability; required independent oracle/layer | NOT RUN; NONE RECORDED | Establish resource before procedure; do not require its future PASS before it may start | Execute only authorized scoped work; retain uncertain outcomes and settle before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/purchasing/ receipt/queue/history/detail API/query-key/views and existing PO detail | PLANNED; reuse actual S01 feature owners | Exact view schemas/recorded progress/source/result/movement links and safe read state | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| frontend/src/pages/purchasing/ thin route wrappers/navigation and shared tables/read/error/date components | PLANNED per D04/D28 | /app/receipts,/app/receipts/:receiptId, existing source detail; no new receipt Draft route | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Actual purchasing component/API-backed browser read tests | PLANNED | Independent URL/query/state/link/read-DTO/current-scope oracle | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Wire exact /app/receipts default receivable/history views and /app/receipts/:receiptId, plus existing /app/purchase-orders/:purchaseOrderId source links, through actual feature/query/provider owners.
2. Translate D28 URL view/filter/date/page/sort/reset explicitly into D30 finite schemas; incompatible view filters are deliberately cleared by visible UI navigation rules, never silently dropped by API.
3. Render eligible positive-open source queue, full receipt history metadata/pagination and actual immutable receipt detail with source/line/placement/product/unit/cost/currency/bin/time/actor/result/movement context as owning DTOs permit.
4. Update PO detail complete ordered/received/closed/open per line and separately paginated actual receipt history, no unbounded DTO/history-page subtotal/unlike-unit header quantity.
5. Keep historical source snapshot and current labels/status distinct and only use authorized safe links to real routes; do not invent /app/operations,/app/opening or public repair/action URL.
6. Implement actual loading/paused/offline/no eligible receipts/no history/no matches/error-without-data/same-query refreshing/stale/not-found/invalid-filter states; failed read never means zero open/known-empty.
7. Guard access epoch/filter/query transitions and late responses with actual scoped key factories; no retired/other-view placeholder data, unauthorized cache fill or private demo link.
8. Use actual normal partial/final/closed receipt fixtures and 25+ matching rows where needed, verify links and keyboard/read layouts; posting controls remain gated until T009/T010 safety integration.
9. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S02-T008-AC-001 | Exact views/queries/navigation | Real queue/history/detail/PO progress views match exact API predicates/filter/page/date/sort and working source/receipt/movement links | FR-PUR-004; AS-017-C05 | [P05-S02-T008-VERIFY-001](#p05-s02-t008) |
| P05-S02-T008-AC-002 | Read/history semantics truthful | Complete per-line progress and recorded cost/location context, no page sum/unlike-unit total/error-as-zero or current DTO overwrite | BR-006/019; NFR-017 | [P05-S02-T008-VERIFY-002](#p05-s02-t008) |
| P05-S02-T008-AC-003 | Access/read feedback usable | All current finite states/filter/scope/epoch transitions safe with accessible labels/keyboard and no retired/demo cache leakage | AS-017-C07/C08; AS-010-C05 | [P05-S02-T008-VERIFY-003](#p05-s02-t008) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P05-S02-T008-VERIFY-001 — Exact views/queries/navigation | P05-S02-T008-AC-001; FR-PUR-004; AS-017-C05; FR-PUR-004; NFR-003/006/007/017; AS-017-C05/C07/C08; V34-08/18 | Actual API-backed browser with normal populated fixtures and independent URL/request/DTO/row/link assertions; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Real queue/history/detail/PO progress views match exact API predicates/filter/page/date/sort and working source/receipt/movement links | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T008-VERIFY-002 — Read/history semantics truthful | P05-S02-T008-AC-002; BR-006/019; NFR-017; FR-PUR-004; NFR-003/006/007/017; AS-017-C05/C07/C08; V34-08/18 | Actual complete receipt history/metadata/renames/read failure/current-versus-recorded browser observations; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Complete per-line progress and recorded cost/location context, no page sum/unlike-unit total/error-as-zero or current DTO overwrite | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T008-VERIFY-003 — Access/read feedback usable | P05-S02-T008-AC-003; AS-017-C07/C08; AS-010-C05; FR-PUR-004; NFR-003/006/007/017; AS-017-C05/C07/C08; V34-08/18 | Actual provider/browser/error/late-query/view switch/navigation/DOM/request observations; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | All current finite states/filter/scope/epoch transitions safe with accessible labels/keyboard and no retired/demo cache leakage | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update real state/checkbox only after required implementation/checks/evidence | P05-S02-T008; P05-S02-T008-AC-001, P05-S02-T008-AC-002, P05-S02-T008-AC-003 | NOT STARTED; authoring records no run or owner |
| Parent P05/S01 summaries and existing PROGRESS.md | Record exact actual contributions/required phase exits without resetting unrelated P00/user records | Actual source/assertion/artifact context | Future authorized implementation only; no sibling update now |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind real requirement/AS/task/AC/VERIFY/V/source/context/result and resolve actual discrepancy | FR-PUR-004; NFR-003/006/007/017; AS-017-C05/C07/C08; V34-08/18; cross-file associations UNBOUND until actually recorded | Preserve scope/FAIL/NOT RUN; no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/results/limits and precise next receiving action | T009 adds deliberate receive form/review on these actual sources; T010 adds closure review; T012 qualifies full current screen/AT matrix. | NONE RECORDED for this task; no extra artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this task | Documentation defines planned receiving work; no procedure executed | P05-S02-T008-AC-001, P05-S02-T008-AC-002, P05-S02-T008-AC-003 | Planned acceptance only; no observed runtime result | NOT RUN | NONE RECORDED; verify actual dependency/capability before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T009 adds deliberate receive form/review on these actual sources; T010 adds closure review; T012 qualifies full current screen/AT matrix. | NOT STARTED; no earned P05 runtime capability | P05-S02-T008; FR-PUR-004; NFR-003/006/007/017; AS-017-C05/C07/C08; V34-08/18 | Applicable later real-reserved-source/global/sample/report/native/host/recovery assertions remain unqualified | Perform only next authorized dependency-ready action after actual prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P05-S02-T009

**Deliver and qualify deliberate arriving-now placement form and receipt review**

- [ ] P05-S02-T009 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Implement the real fixed-source receive form and full placement review with exact original source/bin revisions and same P04 minimal-marker/outcome mechanism, qualifying its real API/lookup/replay/storage integration before dispatch.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver and qualify deliberate arriving-now placement form and receipt review | Implement the real fixed-source receive form and full placement review with exact original source/bin revisions and same P04 minimal-marker/outcome mechanism, qualifying its real API/lookup/replay/storage integration before dispatch. | FR-PUR-003; BR-007/023/024; NFR-006/007/008/014; AS-002-C01/C03; AS-005-C02–C08 receipt contribution; AS-017-C05/C07/C08; SG-04 |
| Consumer/global boundary | T011 broadens integrated real receipt/closure recovery fault/lifetime corpus; T012 qualifies full current UI/AT. No failing form safety assertion is deferred past enabling dispatch. | P05 sections 3/6/8/9/12; D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-003; BR-007/023/024; NFR-006/007/008/014; AS-002-C01/C03; AS-005-C02–C08 receipt contribution; AS-017-C05/C07/C08; SG-04 | P05-GATE-005; D18 sections 6/10/12; D07/D13/D27/D28 section 10; D30 sections 9/13/14; D31 section 16 | Implement the real fixed-source receive form and full placement review with exact original source/bin revisions and same P04 minimal-marker/outcome mechanism, qualifying its real API/lookup/replay/storage integration before dispatch. | P05-S02-T009-AC-001, P05-S02-T009-AC-002, P05-S02-T009-AC-003, P05-S02-T009-AC-004 | T011 broadens integrated real receipt/closure recovery fault/lifetime corpus; T012 qualifies full current UI/AT. No failing form safety assertion is deferred past enabling dispatch. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S02-T002](#p05-s02-t002) | Entry | Extend canonical purchasing contracts/model/mappers for exact positive receipt placements and reasoned whole remainder closure, preserving immutable source/effect/result identity and installed uniqueness. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T004](#p05-s02-t004) | Entry | Accept only positive reviewed arriving quantities into eligible fixed-warehouse bins, atomically advancing complete PO progress with canonical intake, immutable receipt/movements/use and accepted evidence on the same P04 mechanism. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T006](#p05-s02-t006) | Entry | Prove receiving/closure and S01 cancellation interactions on genuine normal PO/receipt services with real separate-session overlap, complete fault/driver/evidence oracles and no partial or duplicate intake. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T007](#p05-s02-t007) | Entry | Complete actual populated PO/receipt/current inventory/movement/incoming/supplier/archive/operation source reads and independent no-repair reconciliation on genuine receiving and closure history. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T008](#p05-s02-t008) | Entry | Provide actual authorized API-backed receiving work/history/detail and complete PO progress/receipt links with exact view/filter/date/state semantics before adding posting forms. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| Task-specific mutation/verification procedure | Before action | Actual inspected scripts/constraints and independently owned target/app/run/worker/cleanup capability; required independent oracle/layer | NOT RUN; NONE RECORDED | Establish resource before procedure; do not require its future PASS before it may start | Execute only authorized scoped work; retain uncertain outcomes and settle before cleanup |
| Actual normal K consumer safety | Before enabling form dispatch | This task must qualify real source/API/accepted lookup/replay/marker/frozen intent/outcome before enabling its action | NOT RUN; NONE RECORDED | Develop/test within owned composition first; do not expose unqualified mutation | Earn actual safety assertions, then enable only on pass |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/purchasing/ receiving form/review/typed receipt adapter and actual route wrapper | PLANNED; reuse S01/P04 feature/provider owners | /app/purchase-orders/:purchaseOrderId/receive, explicit included lines/placements and exact ReceiptInput | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Existing operation coordinator/marker/recovery/outcome/provider/query factories and shared fields/selectors/tables | PLANNED/reuse actual canonical components | Frozen source/input/key/epoch, pre-dispatch marker, no automatic mutation/queue and truthful result | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Actual API-backed receipt form/recovery tests under isolated purchasing browser owner | PLANNED | Independent DOM/raw input/bin revision/request/storage/accepted source/effect/lookup oracle | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Wire exact receive route from real queue/source. Load actual eligible PO/current original revision/progress; fixed supplier/products/warehouse/cost/currency are recorded context, not editable receipt fields.
2. Start no lines as already arrived/reviewed and no blank=receive-all; owner deliberately includes valid source lines, positive arriving quantities and positive active matching BinSelect placements.
3. Preserve field-array UI keys separately from source-line identity; stable receipt/line/placement IDs are server-owned after acceptance, not browser-supplied source overrides.
4. Validate exact sum/duplicate line/bin/quantity/100-source-line/200-total-placement bounds with raw text zero/blank distinctions; permit different products in one valid bin, never hidden auto-add/drop/trim.
5. Freeze original PO revision and explicit reviewed bin revisions; background source/selector/progress refresh never silently advances them or overwrites dirty values. Stale/remaining conflict preserves input and requires deliberate refresh/review.
6. Review complete original ordered/prior received/closed/open/arriving per line and every placement/product/unit/cost/currency/source/warehouse, not current visible table page.
7. Integrate exact K(purchase.receive) through same route-lived P04 owner: current scope/frozen complete body/key/epoch, exact minimal marker before Fetch, retry:false/networkMode:always/pre-dispatch guard and reject duplicate local target/action rather than queue.
8. Use exact real accepted receipt result/Location/receiptId/source/movement links. Record known acceptance before invalidation and separately refetch current PO/queue/history/inventory/movements/supplier/blockers/settings as affected using scoped keys.
9. Qualify real receipt API/accepted public lookup/original same-key replay/current source progression/marker storage/privacy/unknown/payload-loss/access-lifetime and error/result flow before enabling dispatch; no controlled public fixture or opening form substitute.
10. Show definitive field/remaining/foreign-safe/revision errors with persistent summary and source line mapping, accepted-refresh failure separately and unknown without fresh-key/automatic replay.
11. Keep reachable Back to editing/Close view/Escape and outcome owner across navigation; close/abort Fetch never claims server rollback. Full matrix/regression T011/T012 cannot waive any current form safety requirement.
12. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S02-T009-AC-001 | Deliberate exact form/review | Only reviewed positive arriving subset/placements with correct source/bin identities/revisions/sums/bounds; full visible review and fixed source facts | FR-PUR-003; AS-017-C05; D18 section 6 | [P05-S02-T009-VERIFY-001](#p05-s02-t009) |
| P05-S02-T009-AC-002 | Stale/dirty inputs preserved | Refetch/remaining/bin changes cannot rebase/trim/reprice; error context maps safely and deliberate re-review required | AS-002-C01/C03; AS-017-C07/C08 | [P05-S02-T009-VERIFY-002](#p05-s02-t009) |
| P05-S02-T009-AC-003 | Real K integration qualified | Actual receipt source/API/accepted lookup/replay/marker-before-Fetch/outcome/result links proven before dispatch enablement; no duplicate stock or stored payload | SG-04; AS-005-C02–C08 receipt contribution | [P05-S02-T009-VERIFY-003](#p05-s02-t009) |
| P05-S02-T009-AC-004 | Outcomes/lifetime truthful | Known accepted survives failed refresh, unknown persists without replacement key, navigation/access epochs protect old callbacks and safe close | AS-005-C05/C06/C07/C08; AS-010-C05 | [P05-S02-T009-VERIFY-004](#p05-s02-t009) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P05-S02-T009-VERIFY-001 — Deliberate exact form/review | P05-S02-T009-AC-001; FR-PUR-003; AS-017-C05; D18 section 6; FR-PUR-003; BR-007/023/024; NFR-006/007/008/014; AS-002-C01/C03; AS-005-C02–C08 receipt contribution; AS-017-C05/C07/C08; SG-04 | Actual normal-source/API-backed form DOM/request/raw scalar/bin revision/100-200 bounds/complete review tests; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Only reviewed positive arriving subset/placements with correct source/bin identities/revisions/sums/bounds; full visible review and fixed source facts | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T009-VERIFY-002 — Stale/dirty inputs preserved | P05-S02-T009-AC-002; AS-002-C01/C03; AS-017-C07/C08; FR-PUR-003; BR-007/023/024; NFR-006/007/008/014; AS-002-C01/C03; AS-005-C02–C08 receipt contribution; AS-017-C05/C07/C08; SG-04 | Actual concurrent receipt/bin metadata/source delayed refetch and independent dirty/revision/error before-after oracle; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Refetch/remaining/bin changes cannot rebase/trim/reprice; error context maps safely and deliberate re-review required | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T009-VERIFY-003 — Real K integration qualified | P05-S02-T009-AC-003; SG-04; AS-005-C02–C08 receipt contribution; FR-PUR-003; BR-007/023/024; NFR-006/007/008/014; AS-002-C01/C03; AS-005-C02–C08 receipt contribution; AS-017-C05/C07/C08; SG-04 | Owned actual browser+normal receipt/API/majority evidence with raw storage/request/frozen body/lookup/result/effect oracle; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Actual receipt source/API/accepted lookup/replay/marker-before-Fetch/outcome/result links proven before dispatch enablement; no duplicate stock or stored payload | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T009-VERIFY-004 — Outcomes/lifetime truthful | P05-S02-T009-AC-004; AS-005-C05/C06/C07/C08; AS-010-C05; FR-PUR-003; BR-007/023/024; NFR-006/007/008/014; AS-002-C01/C03; AS-005-C02–C08 receipt contribution; AS-017-C05/C07/C08; SG-04 | Actual response loss/refetch/storage/reload/current-scope/route/provider/cache/toast/navigation observations; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Known accepted survives failed refresh, unknown persists without replacement key, navigation/access epochs protect old callbacks and safe close | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update real state/checkbox only after required implementation/checks/evidence | P05-S02-T009; P05-S02-T009-AC-001, P05-S02-T009-AC-002, P05-S02-T009-AC-003, P05-S02-T009-AC-004 | NOT STARTED; authoring records no run or owner |
| Parent P05/S01 summaries and existing PROGRESS.md | Record exact actual contributions/required phase exits without resetting unrelated P00/user records | Actual source/assertion/artifact context | Future authorized implementation only; no sibling update now |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind real requirement/AS/task/AC/VERIFY/V/source/context/result and resolve actual discrepancy | FR-PUR-003; BR-007/023/024; NFR-006/007/008/014; AS-002-C01/C03; AS-005-C02–C08 receipt contribution; AS-017-C05/C07/C08; SG-04; cross-file associations UNBOUND until actually recorded | Preserve scope/FAIL/NOT RUN; no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/results/limits and precise next receiving action | T011 broadens integrated real receipt/closure recovery fault/lifetime corpus; T012 qualifies full current UI/AT. No failing form safety assertion is deferred past enabling dispatch. | NONE RECORDED for this task; no extra artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this task | Documentation defines planned receiving work; no procedure executed | P05-S02-T009-AC-001, P05-S02-T009-AC-002, P05-S02-T009-AC-003, P05-S02-T009-AC-004 | Planned acceptance only; no observed runtime result | NOT RUN | NONE RECORDED; verify actual dependency/capability before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T011 broadens integrated real receipt/closure recovery fault/lifetime corpus; T012 qualifies full current UI/AT. No failing form safety assertion is deferred past enabling dispatch. | NOT STARTED; no earned P05 runtime capability | P05-S02-T009; FR-PUR-003; BR-007/023/024; NFR-006/007/008/014; AS-002-C01/C03; AS-005-C02–C08 receipt contribution; AS-017-C05/C07/C08; SG-04 | Applicable later real-reserved-source/global/sample/report/native/host/recovery assertions remain unqualified | Perform only next authorized dependency-ready action after actual prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P05-S02-T010

**Deliver and qualify complete reasoned remainder-closure review**

- [ ] P05-S02-T010 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Expose a deliberate full partial remainder review/reason action on the actual PO detail, reusing the same keyed marker/outcome recovery and preserving physical/source history semantics.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Deliver and qualify complete reasoned remainder-closure review | Expose a deliberate full partial remainder review/reason action on the actual PO detail, reusing the same keyed marker/outcome recovery and preserving physical/source history semantics. | FR-PUR-006; BR-008/023; NFR-006/007/008/014; AS-002-C06; AS-005-C02–C08 closure support; AS-017-C07/C08; SG-04 |
| Consumer/global boundary | T011/T012 verify integrated recovery and current full closure states. Real receipt/close races remain T006; full AS-001 H30 requires actual later sales/shipment. | P05 sections 3/6/8/9/12; D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-006; BR-008/023; NFR-006/007/008/014; AS-002-C06; AS-005-C02–C08 closure support; AS-017-C07/C08; SG-04 | D18 sections 8.2/8.3/10/12; D27/D28 section 10; D30 sections 9/13/14; D31 sections 9.1/16 | Expose a deliberate full partial remainder review/reason action on the actual PO detail, reusing the same keyed marker/outcome recovery and preserving physical/source history semantics. | P05-S02-T010-AC-001, P05-S02-T010-AC-002, P05-S02-T010-AC-003 | T011/T012 verify integrated recovery and current full closure states. Real receipt/close races remain T006; full AS-001 H30 requires actual later sales/shipment. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S02-T002](#p05-s02-t002) | Entry | Extend canonical purchasing contracts/model/mappers for exact positive receipt placements and reasoned whole remainder closure, preserving immutable source/effect/result identity and installed uniqueness. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T005](#p05-s02-t005) | Entry | Close all outstanding quantities only from eligible real partiallyReceived source with required reason, retaining receipt/ordered/cost history and no physical intake, deduction or reversal. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T006](#p05-s02-t006) | Entry | Prove receiving/closure and S01 cancellation interactions on genuine normal PO/receipt services with real separate-session overlap, complete fault/driver/evidence oracles and no partial or duplicate intake. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T007](#p05-s02-t007) | Entry | Complete actual populated PO/receipt/current inventory/movement/incoming/supplier/archive/operation source reads and independent no-repair reconciliation on genuine receiving and closure history. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T008](#p05-s02-t008) | Entry | Provide actual authorized API-backed receiving work/history/detail and complete PO progress/receipt links with exact view/filter/date/state semantics before adding posting forms. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| Task-specific mutation/verification procedure | Before action | Actual inspected scripts/constraints and independently owned target/app/run/worker/cleanup capability; required independent oracle/layer | NOT RUN; NONE RECORDED | Establish resource before procedure; do not require its future PASS before it may start | Execute only authorized scoped work; retain uncertain outcomes and settle before cleanup |
| Actual normal K consumer safety | Before enabling form dispatch | This task must qualify real source/API/accepted lookup/replay/marker/frozen intent/outcome before enabling its action | NOT RUN; NONE RECORDED | Develop/test within owned composition first; do not expose unqualified mutation | Earn actual safety assertions, then enable only on pass |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| frontend/src/features/purchasing/ actual PO detail closure dialog/review and typed close adapter | PLANNED; reuse S01 component/query owner | Complete current reviewed remainder and exact Expected+reason, no new standalone closure route | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Existing P04 operation/marker/outcome/query/provider and shared labeled reason/review/error components | PLANNED/reuse canonical owners | Same pre-dispatch current scope/frozen intent/unknown/accepted-current separation | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Actual closure API-backed browser/recovery tests | PLANNED | Independent full-source/reason/raw request/storage/result/no-physical oracle | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Render closure only from genuine eligible partial source/current scope; no unreceived source closure, arbitrary line subset/amount selector or reopen.
2. Present all source lines with original ordered/cumulative received/remaining/to-close, including completed lines with zero closure, before explicit confirmation; label Closed distinct from Received.
3. Require exact normalized plain-text reason with owning Unicode/control/length rules; persist only in request/in-memory reviewed intent, never marker/log/storage payload.
4. Freeze original expectedRevision/full reviewed reason/source/key/epoch. If source progress changed preserve useful input and require deliberate refresh/review; no silent rebase/receive-as-closed.
5. Use same existing K(purchase.close) marker-before-Fetch, duplicate guard, no queue/automatic mutation and route-lived outcome owner as issue/cancel/receive.
6. Qualify actual normal partial receipt->closure API/accepted lookup/old-key replay/reason key conflict/minimal storage/access/errors/result/outcome before enabling this action; no issue-only shared-component pass as substitute.
7. Show preserved100/60/40/open0 with unchanged H60 in receipt-only fixture; no claim that closure shipped/removed stock or that all ordered units arrived.
8. Record accepted closure before current source/incoming/blocker refresh; keep refresh warning/current-versus-historical source/unknown/explicit same-memory replay/payload-loss semantics and safe Close view/Escape.
9. Verify source later metadata/state/current security/denied new action versus original accepted replay and safe current source/result links; receipt history remains untouched.
10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S02-T010-AC-001 | Full closure review/reason correct | Actual complete remaining line review and required normalized reason, no partial closure/unreceived/received eligibility mistake or private reason persistence | FR-PUR-006; AS-002-C06; D18 section 8.2 | [P05-S02-T010-VERIFY-001](#p05-s02-t010) |
| P05-S02-T010-AC-002 | Real closure consumer safe | Actual source/API/accepted lookup/replay/key conflicts/minimal marker/outcome/lifetimes qualified before enablement | SG-04; AS-005 closure support; V34-19 | [P05-S02-T010-VERIFY-002](#p05-s02-t010) |
| P05-S02-T010-AC-003 | Physical/result semantics honest | No movement/intake/deduction/history rewrite, Closed distinct from Received, accepted-refresh/unknown/navigation feedback remains truthful | BR-008; AS-005-C05/C07; AS-017-C07/C08 | [P05-S02-T010-VERIFY-003](#p05-s02-t010) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P05-S02-T010-VERIFY-001 — Full closure review/reason correct | P05-S02-T010-AC-001; FR-PUR-006; AS-002-C06; D18 section 8.2; FR-PUR-006; BR-008/023; NFR-006/007/008/014; AS-002-C06; AS-005-C02–C08 closure support; AS-017-C07/C08; SG-04 | Actual normal partial source/browser/strict reason/DOM/request/storage and independent complete reviewed-source assertions; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Actual complete remaining line review and required normalized reason, no partial closure/unreceived/received eligibility mistake or private reason persistence | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T010-VERIFY-002 — Real closure consumer safe | P05-S02-T010-AC-002; SG-04; AS-005 closure support; V34-19; FR-PUR-006; BR-008/023; NFR-006/007/008/014; AS-002-C06; AS-005-C02–C08 closure support; AS-017-C07/C08; SG-04 | Owned real closure API/browser/evidence/request/storage/response fault and old/current source oracle; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Actual source/API/accepted lookup/replay/key conflicts/minimal marker/outcome/lifetimes qualified before enablement | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T010-VERIFY-003 — Physical/result semantics honest | P05-S02-T010-AC-003; BR-008; AS-005-C05/C07; AS-017-C07/C08; FR-PUR-006; BR-008/023; NFR-006/007/008/014; AS-002-C06; AS-005-C02–C08 closure support; AS-017-C07/C08; SG-04 | Actual independent physical/source/receipt/movement/result plus UI/refetch/error/close observations; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | No movement/intake/deduction/history rewrite, Closed distinct from Received, accepted-refresh/unknown/navigation feedback remains truthful | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update real state/checkbox only after required implementation/checks/evidence | P05-S02-T010; P05-S02-T010-AC-001, P05-S02-T010-AC-002, P05-S02-T010-AC-003 | NOT STARTED; authoring records no run or owner |
| Parent P05/S01 summaries and existing PROGRESS.md | Record exact actual contributions/required phase exits without resetting unrelated P00/user records | Actual source/assertion/artifact context | Future authorized implementation only; no sibling update now |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind real requirement/AS/task/AC/VERIFY/V/source/context/result and resolve actual discrepancy | FR-PUR-006; BR-008/023; NFR-006/007/008/014; AS-002-C06; AS-005-C02–C08 closure support; AS-017-C07/C08; SG-04; cross-file associations UNBOUND until actually recorded | Preserve scope/FAIL/NOT RUN; no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/results/limits and precise next receiving action | T011/T012 verify integrated recovery and current full closure states. Real receipt/close races remain T006; full AS-001 H30 requires actual later sales/shipment. | NONE RECORDED for this task; no extra artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this task | Documentation defines planned receiving work; no procedure executed | P05-S02-T010-AC-001, P05-S02-T010-AC-002, P05-S02-T010-AC-003 | Planned acceptance only; no observed runtime result | NOT RUN | NONE RECORDED; verify actual dependency/capability before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T011/T012 verify integrated recovery and current full closure states. Real receipt/close races remain T006; full AS-001 H30 requires actual later sales/shipment. | NOT STARTED; no earned P05 runtime capability | P05-S02-T010; FR-PUR-006; BR-008/023; NFR-006/007/008/014; AS-002-C06; AS-005-C02–C08 closure support; AS-017-C07/C08; SG-04 | Applicable later real-reserved-source/global/sample/report/native/host/recovery assertions remain unqualified | Perform only next authorized dependency-ready action after actual prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P05-S02-T011

**Qualify real receipt and closure recovery, storage and access-lifetime faults**

- [ ] P05-S02-T011 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Verify the actual receive/close consumers across real accepted lookup, response loss, bounded read-only recovery, original intent replay, reload/payload loss and access retirement without duplicate physical or terminal effects.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify real receipt and closure recovery, storage and access-lifetime faults | Verify the actual receive/close consumers across real accepted lookup, response loss, bounded read-only recovery, original intent replay, reload/payload loss and access retirement without duplicate physical or terminal effects. | BR-023; NFR-003/007/008/014; AS-005-C01–C08 receipt/closure contribution; AS-010-C05/C06; AS-017-C07/C08; V31-05/06/13/16; V34-19/21 |
| Consumer/global boundary | T012/T013 consume actual real form/lookup/recovery results. Full AS-005-C01 also requires later actual shipment; host/restore/lost-tail recovery remains P13. | P05 sections 3/6/8/9/12; D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| BR-023; NFR-003/007/008/014; AS-005-C01–C08 receipt/closure contribution; AS-010-C05/C06; AS-017-C07/C08; V31-05/06/13/16; V34-19/21 | P05-VERIFY-009/010/013; D07/D13; D30 sections 13/14; D31 sections 4/7/15/16; D34 section 10; D35/D36 | Verify the actual receive/close consumers across real accepted lookup, response loss, bounded read-only recovery, original intent replay, reload/payload loss and access retirement without duplicate physical or terminal effects. | P05-S02-T011-AC-001, P05-S02-T011-AC-002, P05-S02-T011-AC-003, P05-S02-T011-AC-004 | T012/T013 consume actual real form/lookup/recovery results. Full AS-005-C01 also requires later actual shipment; host/restore/lost-tail recovery remains P13. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S02-T004](#p05-s02-t004) | Entry | Accept only positive reviewed arriving quantities into eligible fixed-warehouse bins, atomically advancing complete PO progress with canonical intake, immutable receipt/movements/use and accepted evidence on the same P04 mechanism. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T005](#p05-s02-t005) | Entry | Close all outstanding quantities only from eligible real partiallyReceived source with required reason, retaining receipt/ordered/cost history and no physical intake, deduction or reversal. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T006](#p05-s02-t006) | Entry | Prove receiving/closure and S01 cancellation interactions on genuine normal PO/receipt services with real separate-session overlap, complete fault/driver/evidence oracles and no partial or duplicate intake. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T007](#p05-s02-t007) | Entry | Complete actual populated PO/receipt/current inventory/movement/incoming/supplier/archive/operation source reads and independent no-repair reconciliation on genuine receiving and closure history. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T009](#p05-s02-t009) | Entry | Implement the real fixed-source receive form and full placement review with exact original source/bin revisions and same P04 minimal-marker/outcome mechanism, qualifying its real API/lookup/replay/storage integration before dispatch. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T010](#p05-s02-t010) | Entry | Expose a deliberate full partial remainder review/reason action on the actual PO detail, reusing the same keyed marker/outcome recovery and preserving physical/source history semantics. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| Task-specific mutation/verification procedure | Before action | Actual inspected scripts/constraints and independently owned target/app/run/worker/cleanup capability; required independent oracle/layer | NOT RUN; NONE RECORDED | Establish resource before procedure; do not require its future PASS before it may start | Execute only authorized scoped work; retain uncertain outcomes and settle before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual receiving/closure/S01 action adapters and existing protected operation lookup/history/recovery owner | PLANNED prior outputs | Real source-bound accepted/current/unknown and mutation-versus-inspection identity behavior | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Actual isolated API/browser/network/clock/fault/process/storage/query/provider test owners | PLANNED; reuse existing harness | Independent requests/delays/frozen body/storage/epoch/current source/physical effect oracle | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Use real normal receipt/closure API/accepted records and original expected body/key/source, not injected accepted public rows or shared controlled transport as business proof.
2. Suppress browser response after real majority commit; verify original outcome becomes uncertain then exact current-authorized source-bound lookup/allowed explicit replay finds one accepted effect.
3. Replay receipt original body/key after actual later receipts/closure, and old S01 issue original body/key after partial/closed source; recorded old status/revision differs legitimately from current PO.
4. Change quantity/bin/revision/array order/reason/source under accepted key and inspect safe conflict without new effect; both plans and current access apply, no today's new-state/Pro gates preempt historical result.
5. Inspect raw exact minimal marker fields/20 unresolved/2 KiB UTF-8/19-20-21/Unicode/parse/version/corrupt/blocked/quota/forged scope/action/storage-before-Fetch branches; no private payload/quantity/cost/reason/DTO/token/digest persistence or silent eviction.
6. Verify retry:false/networkMode:always/known-local-offline precheck/local duplicate rejection and no persisted/resumed/reconnect/background/serialization mutation queue; distinguish not-sent current attempt from possible-dispatch original unknown.
7. Measure at most four read-only inspections 1/2/4/8 seconds, Retry-After stop/access denial/unavailability/exhaustion/deliberate recheck with no generic retry multiplier.
8. Require explicit original in-memory frozen same-key replay/current security only. Reload/lost body leaves read-only lookup/source/history/operator guidance and disabled replay explanation, not reconstruction/rebase/new key.
9. Test later 401/403/422/stale/rolledBack/notAdmitted, absent result/GET404/outage and delayed commit evidence; none alone settles prior unknown. Known acceptance survives response decoding/diagnostic/refetch error.
10. Exercise real route/dialog unmount/close/Escape, logout/demo/reauth/principal/workspace/epoch retirement and late accepted/cache/toast/navigation, hiding original unresolved marker while clearing ordinary private state.
11. Record exact real source/driver/browser/target/layer/fault/resource/expected/actual/limits; quiesce/reconcile before owned cleanup; persistent uncertainty no force-unlock/extra physical handling/new-key guess.
12. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S02-T011-AC-001 | Real accepted recovery once | Real committed receipt/closure response loss and original replay after later progress recover exact recorded result with no duplicate physical/source/control effect | AS-005-C01/C02/C03/C04 contribution; V31-05/06 | [P05-S02-T011-VERIFY-001](#p05-s02-t011) |
| P05-S02-T011-AC-002 | Storage/access scope safe | Exact minimal bounded storage before send and fail-closed new dispatch/current scope/hidden retirement without payload/credential/old callback leak | AS-005-C06; AS-010-C05/C06; NFR-014 | [P05-S02-T011-VERIFY-002](#p05-s02-t011) |
| P05-S02-T011-AC-003 | Bounded explicit recovery/no queue | Four read-only inspections/Retry-After/exhaustion/recheck, explicit original-memory replay only and no reconnect/persisted mutation; payload loss read-only | AS-005-C06/C08; V31-16 | [P05-S02-T011-VERIFY-003](#p05-s02-t011) |
| P05-S02-T011-AC-004 | Original unknown/accepted truthful | Later current attempt denial/absence/timeout cannot declare original failed; accepted refresh failure separate; resource cleanup cannot manufacture proof | AS-005-C05/C07; D31 section 15/16; D36 | [P05-S02-T011-VERIFY-004](#p05-s02-t011) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P05-S02-T011-VERIFY-001 — Real accepted recovery once | P05-S02-T011-AC-001; AS-005-C01/C02/C03/C04 contribution; V31-05/06; BR-023; NFR-003/007/008/014; AS-005-C01–C08 receipt/closure contribution; AS-010-C05/C06; AS-017-C07/C08; V31-05/06/13/16; V34-19/21 | Actual browser/API/majority/receipt/source/operation/movement and current-versus-recorded result before-after; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Real committed receipt/closure response loss and original replay after later progress recover exact recorded result with no duplicate physical/source/control effect | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T011-VERIFY-002 — Storage/access scope safe | P05-S02-T011-AC-002; AS-005-C06; AS-010-C05/C06; NFR-014; BR-023; NFR-003/007/008/014; AS-005-C01–C08 receipt/closure contribution; AS-010-C05/C06; AS-017-C07/C08; V31-05/06/13/16; V34-19/21 | Actual raw browser storage/Unicode/quota/corruption/forgery/provider/epoch/delayed result and independent no-send/cache/toast oracle; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Exact minimal bounded storage before send and fail-closed new dispatch/current scope/hidden retirement without payload/credential/old callback leak | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T011-VERIFY-003 — Bounded explicit recovery/no queue | P05-S02-T011-AC-003; AS-005-C06/C08; V31-16; BR-023; NFR-003/007/008/014; AS-005-C01–C08 receipt/closure contribution; AS-010-C05/C06; AS-017-C07/C08; V31-05/06/13/16; V34-19/21 | Actual independent clock/request method/count/frozen body/storage/reload/offline/explicit-click observations; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Four read-only inspections/Retry-After/exhaustion/recheck, explicit original-memory replay only and no reconnect/persisted mutation; payload loss read-only | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T011-VERIFY-004 — Original unknown/accepted truthful | P05-S02-T011-AC-004; AS-005-C05/C07; D31 section 15/16; D36; BR-023; NFR-003/007/008/014; AS-005-C01–C08 receipt/closure contribution; AS-010-C05/C06; AS-017-C07/C08; V31-05/06/13/16; V34-19/21 | Actual ordered old-unknown/later-failure/majority visibility/refetch/late-command/source-history/cleanup observations; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Later current attempt denial/absence/timeout cannot declare original failed; accepted refresh failure separate; resource cleanup cannot manufacture proof | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update real state/checkbox only after required implementation/checks/evidence | P05-S02-T011; P05-S02-T011-AC-001, P05-S02-T011-AC-002, P05-S02-T011-AC-003, P05-S02-T011-AC-004 | NOT STARTED; authoring records no run or owner |
| Parent P05/S01 summaries and existing PROGRESS.md | Record exact actual contributions/required phase exits without resetting unrelated P00/user records | Actual source/assertion/artifact context | Future authorized implementation only; no sibling update now |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind real requirement/AS/task/AC/VERIFY/V/source/context/result and resolve actual discrepancy | BR-023; NFR-003/007/008/014; AS-005-C01–C08 receipt/closure contribution; AS-010-C05/C06; AS-017-C07/C08; V31-05/06/13/16; V34-19/21; cross-file associations UNBOUND until actually recorded | Preserve scope/FAIL/NOT RUN; no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/results/limits and precise next receiving action | T012/T013 consume actual real form/lookup/recovery results. Full AS-005-C01 also requires later actual shipment; host/restore/lost-tail recovery remains P13. | NONE RECORDED for this task; no extra artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this task | Documentation defines planned receiving work; no procedure executed | P05-S02-T011-AC-001, P05-S02-T011-AC-002, P05-S02-T011-AC-003, P05-S02-T011-AC-004 | Planned acceptance only; no observed runtime result | NOT RUN | NONE RECORDED; verify actual dependency/capability before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T012/T013 consume actual real form/lookup/recovery results. Full AS-005-C01 also requires later actual shipment; host/restore/lost-tail recovery remains P13. | NOT STARTED; no earned P05 runtime capability | P05-S02-T011; BR-023; NFR-003/007/008/014; AS-005-C01–C08 receipt/closure contribution; AS-010-C05/C06; AS-017-C07/C08; V31-05/06/13/16; V34-19/21 | Applicable later real-reserved-source/global/sample/report/native/host/recovery assertions remain unqualified | Perform only next authorized dependency-ready action after actual prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P05-S02-T012

**Qualify all current purchasing/receiving screens and accessibility states**

- [ ] P05-S02-T012 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Verify actual full P05 screens and affected S01 views at the required current browser/input/keyboard/assistive/style/state layers, recording every missing lane as open acceptance.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Qualify all current purchasing/receiving screens and accessibility states | Verify actual full P05 screens and affected S01 views at the required current browser/input/keyboard/assistive/style/state layers, recording every missing lane as open acceptance. | FR-PUR-001–006; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 |
| Consumer/global boundary | T013/T014 consume actual current lane assertions and required missing conditions. P05 completion cannot waive an applicable current browser/AT gap. | P05 sections 3/6/8/9/12; D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-001–006; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 | P05-VERIFY-012–014; D08/D26/D27/D28; D34 section 13; actual current source/query/recovery contracts | Verify actual full P05 screens and affected S01 views at the required current browser/input/keyboard/assistive/style/state layers, recording every missing lane as open acceptance. | P05-S02-T012-AC-001, P05-S02-T012-AC-002, P05-S02-T012-AC-003, P05-S02-T012-AC-004 | T013/T014 consume actual current lane assertions and required missing conditions. P05 completion cannot waive an applicable current browser/AT gap. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S02-T008](#p05-s02-t008) | Entry | Provide actual authorized API-backed receiving work/history/detail and complete PO progress/receipt links with exact view/filter/date/state semantics before adding posting forms. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T009](#p05-s02-t009) | Entry | Implement the real fixed-source receive form and full placement review with exact original source/bin revisions and same P04 minimal-marker/outcome mechanism, qualifying its real API/lookup/replay/storage integration before dispatch. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T010](#p05-s02-t010) | Entry | Expose a deliberate full partial remainder review/reason action on the actual PO detail, reusing the same keyed marker/outcome recovery and preserving physical/source history semantics. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T011](#p05-s02-t011) | Entry | Verify the actual receive/close consumers across real accepted lookup, response loss, bounded read-only recovery, original intent replay, reload/payload loss and access retirement without duplicate physical or terminal effects. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| Task-specific mutation/verification procedure | Before action | Actual inspected scripts/constraints and independently owned target/app/run/worker/cleanup capability; required independent oracle/layer | NOT RUN; NONE RECORDED | Establish resource before procedure; do not require its future PASS before it may start | Execute only authorized scoped work; retain uncertain outcomes and settle before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual purchasing/receiving/PO/receipt/review/closure/shared feedback components and targeted tests | PLANNED task outputs | Fix current route/read/form/review/error/history/lifetime defects, reuse canonical UI | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Actual supported browser/input/keyboard/NVDA/style procedure and tests/e2e/ owner | PLANNED; inspect actual binaries/resources/scripts | Real current per-screen/state/environment observations, no native/host inference | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual browser/channel/version/OS/DPR/viewport/input/AT/app/source/fixture context and required current lanes; isolate mutable sessions/browser state.
2. Exercise real queue/history/receipt detail/receive form/full placement review/closure dialog/result and affected source/list/Draft/issue/cancel/history views with normal partial/final/closed/cancelled fixtures.
3. Cover loading/empty/no eligible/no matches/offline/error/stale/bin unavailable/remaining conflict/reason validation/accepted/unknown/reconciling/accepted-refresh-failed/current scope states, long text/many placements and full bounded review.
4. Qualify supported stable Windows Chrome/Edge/Firefox and Playwright Chromium/Firefox/WebKit, applicable 320x800/390x844/768x1024/1024x768/1440x900 and every evaluated screen at least 390/1440.
5. Touch Chromium/WebKit390 portrait/landscape is emulation labeled as such. No actual native device claim follows from it.
6. Use actual keyboard/NVDA+Edge for labels/source/line/bin/reason controls, row additions/removals, summaries/errors/links/dialog focus/live status; one announcement, no polling focus theft/toast-only loss.
7. Verify reachable Close view/Escape/back-to-edit during pending/unknown, no focus/network prison or implied server rollback; complete review covers all placements and closing remainders.
8. Check contrast/200% text+zoom/320 CSS-pixel reflow/user spacing/forced colors/reduced motion and responsive tables/detail/review under D34.
9. Record actual evidence and unavailable condition. Required current browser/AT/style lane NOT RUN/FAIL blocks its acceptance and cannot be deferred wholesale to P12; native/host extensions remain later owners.
10. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S02-T012-AC-001 | Full current matrix qualified | Actual P05 screens/states/engines/viewports/input lanes pass or remain explicit required open | V34-18/19; D34 section 13 | [P05-S02-T012-VERIFY-001](#p05-s02-t012) |
| P05-S02-T012-AC-002 | Keyboard/AT/style usable | Real labels/error/focus/announcements/complete reviews/reflow/contrast/spacing/motion and links usable | AS-017-C09/C10; NFR-006 | [P05-S02-T012-VERIFY-002](#p05-s02-t012) |
| P05-S02-T012-AC-003 | Truthful feedback/lifetime safe | Pending/unknown safe close and source/dirty/revision/error/accepted-refresh/current access states preserved | AS-017-C07/C08; AS-010-C05 | [P05-S02-T012-VERIFY-003](#p05-s02-t012) |
| P05-S02-T012-AC-004 | Evidence/limits honest | No unrun lane/DOM/emulation/native/host/public dataset or global AS inference | NFR-014/018; P05 section 12 | [P05-S02-T012-VERIFY-004](#p05-s02-t012) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P05-S02-T012-VERIFY-001 — Full current matrix qualified | P05-S02-T012-AC-001; V34-18/19; D34 section 13; FR-PUR-001–006; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 | API-backed normal fixture browser/OS/version/DPR/viewport/input/current state evidence, no static/engine substitution; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Actual P05 screens/states/engines/viewports/input lanes pass or remain explicit required open | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T012-VERIFY-002 — Keyboard/AT/style usable | P05-S02-T012-AC-002; AS-017-C09/C10; NFR-006; FR-PUR-001–006; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 | Actual keyboard/NVDA+Edge/manual/computed style and independent expected interaction observations; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Real labels/error/focus/announcements/complete reviews/reflow/contrast/spacing/motion and links usable | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T012-VERIFY-003 — Truthful feedback/lifetime safe | P05-S02-T012-AC-003; AS-017-C07/C08; AS-010-C05; FR-PUR-001–006; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 | Actual navigation/provider/error/source/lookup/storage/late-result/DOM/request observations; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Pending/unknown safe close and source/dirty/revision/error/accepted-refresh/current access states preserved | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T012-VERIFY-004 — Evidence/limits honest | P05-S02-T012-AC-004; NFR-014/018; P05 section 12; FR-PUR-001–006; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 | Actual artifact/privacy/environment/source/layer/remaining owner review; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | No unrun lane/DOM/emulation/native/host/public dataset or global AS inference | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update real state/checkbox only after required implementation/checks/evidence | P05-S02-T012; P05-S02-T012-AC-001, P05-S02-T012-AC-002, P05-S02-T012-AC-003, P05-S02-T012-AC-004 | NOT STARTED; authoring records no run or owner |
| Parent P05/S01 summaries and existing PROGRESS.md | Record exact actual contributions/required phase exits without resetting unrelated P00/user records | Actual source/assertion/artifact context | Future authorized implementation only; no sibling update now |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind real requirement/AS/task/AC/VERIFY/V/source/context/result and resolve actual discrepancy | FR-PUR-001–006; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19; cross-file associations UNBOUND until actually recorded | Preserve scope/FAIL/NOT RUN; no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/results/limits and precise next receiving action | T013/T014 consume actual current lane assertions and required missing conditions. P05 completion cannot waive an applicable current browser/AT gap. | NONE RECORDED for this task; no extra artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this task | Documentation defines planned receiving work; no procedure executed | P05-S02-T012-AC-001, P05-S02-T012-AC-002, P05-S02-T012-AC-003, P05-S02-T012-AC-004 | Planned acceptance only; no observed runtime result | NOT RUN | NONE RECORDED; verify actual dependency/capability before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T013/T014 consume actual current lane assertions and required missing conditions. P05 completion cannot waive an applicable current browser/AT gap. | NOT STARTED; no earned P05 runtime capability | P05-S02-T012; FR-PUR-001–006; NFR-003/006/007/008/014; AS-017-C05/C07/C08/C09/C10; AS-010-C05; V34-18/19 | Applicable later real-reserved-source/global/sample/report/native/host/recovery assertions remain unqualified | Perform only next authorized dependency-ready action after actual prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P05-S02-T013

**Run affected full P05 integration checks and audit actual receiving handoff**

- [ ] P05-S02-T013 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Verify the complete implemented purchase-to-receipt source/API/UI/effect/recovery interfaces and required current evidence, fixing introduced cross-task regressions before phase/consumer handoff.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Run affected full P05 integration checks and audit actual receiving handoff | Verify the complete implemented purchase-to-receipt source/API/UI/effect/recovery interfaces and required current evidence, fixing introduced cross-task regressions before phase/consumer handoff. | FR-PUR-001–006; BR-001/002/005/006/007/008/018/019/020/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-08/13/19/21/24 |
| Consumer/global boundary | T014 reconciles both-sprint P05/M2 evidence and records only if all required current phase exits actually pass; authoring does not execute this review. | P05 sections 3/6/8/9/12; D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| FR-PUR-001–006; BR-001/002/005/006/007/008/018/019/020/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-08/13/19/21/24 | P05 sections 8/9/12; D34/D35/Evidence; D37 section 14; S01/T001–T012 current outputs | Verify the complete implemented purchase-to-receipt source/API/UI/effect/recovery interfaces and required current evidence, fixing introduced cross-task regressions before phase/consumer handoff. | P05-S02-T013-AC-001, P05-S02-T013-AC-002, P05-S02-T013-AC-003, P05-S02-T013-AC-004 | T014 reconciles both-sprint P05/M2 evidence and records only if all required current phase exits actually pass; authoring does not execute this review. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S02-T002](#p05-s02-t002) | Entry | Extend canonical purchasing contracts/model/mappers for exact positive receipt placements and reasoned whole remainder closure, preserving immutable source/effect/result identity and installed uniqueness. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T003](#p05-s02-t003) | Entry | Provide actual authorized receivable/history/detail queries and narrow canonical source/receipt readers, with current honest empty/unresolved proof before the normal receipt writer exists. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T004](#p05-s02-t004) | Entry | Accept only positive reviewed arriving quantities into eligible fixed-warehouse bins, atomically advancing complete PO progress with canonical intake, immutable receipt/movements/use and accepted evidence on the same P04 mechanism. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T005](#p05-s02-t005) | Entry | Close all outstanding quantities only from eligible real partiallyReceived source with required reason, retaining receipt/ordered/cost history and no physical intake, deduction or reversal. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T006](#p05-s02-t006) | Entry | Prove receiving/closure and S01 cancellation interactions on genuine normal PO/receipt services with real separate-session overlap, complete fault/driver/evidence oracles and no partial or duplicate intake. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T007](#p05-s02-t007) | Entry | Complete actual populated PO/receipt/current inventory/movement/incoming/supplier/archive/operation source reads and independent no-repair reconciliation on genuine receiving and closure history. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T008](#p05-s02-t008) | Entry | Provide actual authorized API-backed receiving work/history/detail and complete PO progress/receipt links with exact view/filter/date/state semantics before adding posting forms. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T009](#p05-s02-t009) | Entry | Implement the real fixed-source receive form and full placement review with exact original source/bin revisions and same P04 minimal-marker/outcome mechanism, qualifying its real API/lookup/replay/storage integration before dispatch. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T010](#p05-s02-t010) | Entry | Expose a deliberate full partial remainder review/reason action on the actual PO detail, reusing the same keyed marker/outcome recovery and preserving physical/source history semantics. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T011](#p05-s02-t011) | Entry | Verify the actual receive/close consumers across real accepted lookup, response loss, bounded read-only recovery, original intent replay, reload/payload loss and access retirement without duplicate physical or terminal effects. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T012](#p05-s02-t012) | Entry | Verify actual full P05 screens and affected S01 views at the required current browser/input/keyboard/assistive/style/state layers, recording every missing lane as open acceptance. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| Task-specific mutation/verification procedure | Before action | Actual inspected scripts/constraints and independently owned target/app/run/worker/cleanup capability; required independent oracle/layer | NOT RUN; NONE RECORDED | Establish resource before procedure; do not require its future PASS before it may start | Execute only authorized scoped work; retain uncertain outcomes and settle before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| Actual affected S01/S02 contracts/backend/frontend/public readers/constraints/scripts/tests | PLANNED implemented outputs; inspect actual graph/scripts | Relevant nonempty source/quality/build/type/unit/API/replica/browser/AT integration and regression checks | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Actual independent source/effect/read/operation/client/resource artifacts | NONE RECORDED for P05 at authoring | Exact source/revision-or-worktree/target/layer/procedure/expected/actual/limits and valid unchanged proof | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Inspect actual diff/source/constraints/manifests/lockfiles/scripts/nonempty selectors and valid unchanged S01/P04 evidence; rerun affected/failed checks and reuse unchanged contextual proof.
2. Run relevant format/lint/typecheck/build/export graph/unit/component/API/real replica/browser/AT checks required by current scope, no unrelated repeated full suite without change/failure/exit reason.
3. Trace normal no-opening PO100->issue->receive60 through actual queue/form/receipt/source/inventory/movement/lookup/result UI. Independently branch invalid41, valid40/final, partial60/close40 and wholly unreceived cancel.
4. Compare complete independent PO/receipt/physical/operation/use/control facts and current incoming100->40->0; ensure archived/history/current source/recorded result/query observation and snapshots faithful across actual consumers.
5. Confirm original accepted issue/receipt/close replay after later legal progress and schema/source/key/constraint/rollback/race/security/plan/demo behavior through the same engine, no residual stub/alternate ledger/unsafe public operation.
6. Verify actual form safety qualified before enablement and required real marker/lookup/replay/payload-loss/unknown/accepted-refresh/no-queue/epoch/current browser/AT results; required current gaps remain open.
7. Audit S01 cancellation now rejects actual received sources and receipt/cancel race uses real unreceived source; cleanup cannot erase positive receipt history or use cancellation in place of closure.
8. Review future interfaces for P10 incoming/report source, P11 normal seed/frozen identities/public projections, P12 full no-opening scenario/real SO reservation integration and P13 late-work/recovery; exact receiving associations UNBOUND until authored.
9. Verify privacy/evidence/owned resource settlement and cleanup safety, retain failures; no private/deployed fallback, repair patch, no-effect oracle or global/native/host/sample/restore overclaim.
10. Do not require task14/phase DONE before this review; it earns current verification/readiness, T014 then reconciles actual completion records.
11. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S02-T013-AC-001 | Current full P05 checks agree | All required actual nonempty source/schema/API/replica/UI/recovery/browser/AT checks pass or exact required gap remains open | P05 section 9; V34-08/19/21/24 | [P05-S02-T013-VERIFY-001](#p05-s02-t013) |
| P05-S02-T013-AC-002 | Actual purchase workflow coherent | Issue/no physical, partial/final/close/cancel/source/receipt/movement/incoming/result consumers match independent legal branches | AS-001-C01/C02/C05 contributions; AS-002-C01–C06; V34-13 | [P05-S02-T013-VERIFY-002](#p05-s02-t013) |
| P05-S02-T013-AC-003 | Receiving source handoff complete | Canonical source/stock/evidence/lookup/client/read/dependency interfaces safe for real downstream consumption | P05-EXIT-020; D37 section 14 | [P05-S02-T013-VERIFY-003](#p05-s02-t013) |
| P05-S02-T013-AC-004 | Limits/privacy/resources honest | No unsafe cleanup/repair/private payload leak or current required gap hidden; global seed/report/reserved-source/native/host/restore still unqualified | NFR-012/014/018; P05 section 12 | [P05-S02-T013-VERIFY-004](#p05-s02-t013) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P05-S02-T013-VERIFY-001 — Current full P05 checks agree | P05-S02-T013-AC-001; P05 section 9; V34-08/19/21/24; FR-PUR-001–006; BR-001/002/005/006/007/008/018/019/020/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-08/13/19/21/24 | Inspect actual scripts/assertions/results/revision/target/layer with valid unchanged evidence reuse and fixed failures; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | All required actual nonempty source/schema/API/replica/UI/recovery/browser/AT checks pass or exact required gap remains open | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T013-VERIFY-002 — Actual purchase workflow coherent | P05-S02-T013-AC-002; AS-001-C01/C02/C05 contributions; AS-002-C01–C06; V34-13; FR-PUR-001–006; BR-001/002/005/006/007/008/018/019/020/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-08/13/19/21/24 | Real normal-source API/browser/coherent complete DB oracle, no fabricated later business scenario; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Issue/no physical, partial/final/close/cancel/source/receipt/movement/incoming/result consumers match independent legal branches | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T013-VERIFY-003 — Receiving source handoff complete | P05-S02-T013-AC-003; P05-EXIT-020; D37 section 14; FR-PUR-001–006; BR-001/002/005/006/007/008/018/019/020/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-08/13/19/21/24 | Actual public graph/current consumer/source identity/proof and planned receiving assertion review; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Canonical source/stock/evidence/lookup/client/read/dependency interfaces safe for real downstream consumption | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T013-VERIFY-004 — Limits/privacy/resources honest | P05-S02-T013-AC-004; NFR-012/014/018; P05 section 12; FR-PUR-001–006; BR-001/002/005/006/007/008/018/019/020/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-08/13/19/21/24 | Actual fixture/write-set/resource/settlement/artifact/remaining owner/source-layer review; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | No unsafe cleanup/repair/private payload leak or current required gap hidden; global seed/report/reserved-source/native/host/restore still unqualified | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update real state/checkbox only after required implementation/checks/evidence | P05-S02-T013; P05-S02-T013-AC-001, P05-S02-T013-AC-002, P05-S02-T013-AC-003, P05-S02-T013-AC-004 | NOT STARTED; authoring records no run or owner |
| Parent P05/S01 summaries and existing PROGRESS.md | Record exact actual contributions/required phase exits without resetting unrelated P00/user records | Actual source/assertion/artifact context | Future authorized implementation only; no sibling update now |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind real requirement/AS/task/AC/VERIFY/V/source/context/result and resolve actual discrepancy | FR-PUR-001–006; BR-001/002/005/006/007/008/018/019/020/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-08/13/19/21/24; cross-file associations UNBOUND until actually recorded | Preserve scope/FAIL/NOT RUN; no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/results/limits and precise next receiving action | T014 reconciles both-sprint P05/M2 evidence and records only if all required current phase exits actually pass; authoring does not execute this review. | NONE RECORDED for this task; no extra artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this task | Documentation defines planned receiving work; no procedure executed | P05-S02-T013-AC-001, P05-S02-T013-AC-002, P05-S02-T013-AC-003, P05-S02-T013-AC-004 | Planned acceptance only; no observed runtime result | NOT RUN | NONE RECORDED; verify actual dependency/capability before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| T014 reconciles both-sprint P05/M2 evidence and records only if all required current phase exits actually pass; authoring does not execute this review. | NOT STARTED; no earned P05 runtime capability | P05-S02-T013; FR-PUR-001–006; BR-001/002/005/006/007/008/018/019/020/021/022/023/024/025; NFR-005/012/014/018; AS-018-C07; V34-08/13/19/21/24 | Applicable later real-reserved-source/global/sample/report/native/host/recovery assertions remain unqualified | Perform only next authorized dependency-ready action after actual prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

### P05-S02-T014

**Reconcile both P05 sprints, phase exits and downstream requirements handoff**

- [ ] P05-S02-T014 complete: required implementation, verification, evidence and owning record updates passed.

| Execution field | Initial actual state / update rule |
| --- | --- |
| Task status | NOT STARTED |
| Active implementer/owner | Unassigned; claim through this record/protocol before execution |
| Branch/worktree/change context | NONE RECORDED |
| Required verification | NOT RUN |
| Execution/evidence | NONE RECORDED |
| Blocking condition | None assessed as an executing task; inspect the dependencies below before starting |

#### 1. Objective and scope

Bind actual S01/S02 implementation/assertions/evidence to P05/M2 completion and exact downstream next action, preserving all unrelated records and unearned global/native/host obligations.

| Included behavior / excluded or later boundary | Concrete observable scope / consumer | Requirement or owning route |
| --- | --- | --- |
| Reconcile both P05 sprints, phase exits and downstream requirements handoff | Bind actual S01/S02 implementation/assertions/evidence to P05/M2 completion and exact downstream next action, preserving all unrelated records and unearned global/native/host obligations. | NFR-018; AS-018-C07; FR-PUR-001–006; P05-EXIT-002/005/006/020 |
| Consumer/global boundary | Actual next authorized dependency-ready consumer task or exact missing capability/context; receiving atomic IDs UNBOUND until authored. Only the requested S02 sprint document is created now. | P05 sections 3/6/8/9/12; D29/D30/D31 |

An atomic task is a complete reviewable unit of work, not one file or one MongoDB transaction. Include every affected API/UI/operator consumer required by this assigned outcome. A separately scoped shared primitive must state the real consumer contract and later integration owner, without claiming the whole feature complete.

#### 2. Exact requirements and contracts

| Existing requirement / AS child ID(s) | Exact owning document/section/decision | Task contribution / independent branch | Local acceptance reference(s) | Remaining owner/phase/sprint if outside this task |
| --- | --- | --- | --- | --- |
| NFR-018; AS-018-C07; FR-PUR-001–006; P05-EXIT-002/005/006/020 | Protocol; P05 sections 5/8/9/12; master/schedule; D37 section 14; existing PROGRESS/HANDOFF/DEC/BLK/Evidence | Bind actual S01/S02 implementation/assertions/evidence to P05/M2 completion and exact downstream next action, preserving all unrelated records and unearned global/native/host obligations. | P05-S02-T014-AC-001, P05-S02-T014-AC-002, P05-S02-T014-AC-003, P05-S02-T014-AC-004 | Actual next authorized dependency-ready consumer task or exact missing capability/context; receiving atomic IDs UNBOUND until authored. Only the requested S02 sprint document is created now. |

Read applicable root/phase/protocol instructions and actual existing code/tests before editing. [29](../../29_Data_Model_Spec.md), [30](../../30_API_Contract_Spec.md) and [31](../../31_Inventory_Transactions_Concurrency_and_Idempotency.md) retain storage/wire/consistency authority. Task prose cannot invent another enum, allocation rule or retry contract.

#### 3. Dependencies and readiness

| Producer task or planned locator/capability | Stage: entry/before action/exit/downstream | Required observable capability / exact contract | Actual inspected proof/result | Missing condition / resolution | Safe next action |
| --- | --- | --- | --- | --- | --- |
| [P05-S02-T001](#p05-s02-t001) | Entry | Verify actual prerequisite services, issued source, controls, stock/coordinator/read/client interfaces and owned verification context before implementing receiving; existing P00 content evidence is not receiving runtime proof. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T002](#p05-s02-t002) | Entry | Extend canonical purchasing contracts/model/mappers for exact positive receipt placements and reasoned whole remainder closure, preserving immutable source/effect/result identity and installed uniqueness. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T003](#p05-s02-t003) | Entry | Provide actual authorized receivable/history/detail queries and narrow canonical source/receipt readers, with current honest empty/unresolved proof before the normal receipt writer exists. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T004](#p05-s02-t004) | Entry | Accept only positive reviewed arriving quantities into eligible fixed-warehouse bins, atomically advancing complete PO progress with canonical intake, immutable receipt/movements/use and accepted evidence on the same P04 mechanism. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T005](#p05-s02-t005) | Entry | Close all outstanding quantities only from eligible real partiallyReceived source with required reason, retaining receipt/ordered/cost history and no physical intake, deduction or reversal. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T006](#p05-s02-t006) | Entry | Prove receiving/closure and S01 cancellation interactions on genuine normal PO/receipt services with real separate-session overlap, complete fault/driver/evidence oracles and no partial or duplicate intake. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T007](#p05-s02-t007) | Entry | Complete actual populated PO/receipt/current inventory/movement/incoming/supplier/archive/operation source reads and independent no-repair reconciliation on genuine receiving and closure history. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T008](#p05-s02-t008) | Entry | Provide actual authorized API-backed receiving work/history/detail and complete PO progress/receipt links with exact view/filter/date/state semantics before adding posting forms. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T009](#p05-s02-t009) | Entry | Implement the real fixed-source receive form and full placement review with exact original source/bin revisions and same P04 minimal-marker/outcome mechanism, qualifying its real API/lookup/replay/storage integration before dispatch. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T010](#p05-s02-t010) | Entry | Expose a deliberate full partial remainder review/reason action on the actual PO detail, reusing the same keyed marker/outcome recovery and preserving physical/source history semantics. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T011](#p05-s02-t011) | Entry | Verify the actual receive/close consumers across real accepted lookup, response loss, bounded read-only recovery, original intent replay, reload/payload loss and access retirement without duplicate physical or terminal effects. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T012](#p05-s02-t012) | Entry | Verify actual full P05 screens and affected S01 views at the required current browser/input/keyboard/assistive/style/state layers, recording every missing lane as open acceptance. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| [P05-S02-T013](#p05-s02-t013) | Entry | Verify the complete implemented purchase-to-receipt source/API/UI/effect/recovery interfaces and required current evidence, fixing introduced cross-task regressions before phase/consumer handoff. | NOT RUN; NONE RECORDED | Verify actual consumed source/interface/check readiness; authored checkbox is not usable capability | Start only when required consumed capability is verified |
| Task-specific mutation/verification procedure | Before action | Actual inspected scripts/constraints and independently owned target/app/run/worker/cleanup capability; required independent oracle/layer | NOT RUN; NONE RECORDED | Establish resource before procedure; do not require its future PASS before it may start | Execute only authorized scoped work; retain uncertain outcomes and settle before cleanup |

Verify the capability rather than trusting a checkbox. Classify internal action readiness and earned acceptance correctly; do not add a self-dependency or require this task's own future output before beginning it.

Use actual producer task IDs when authored; otherwise state UNBOUND and the known planned sprint/capability. An unproved prerequisite does not permit execution. Continue unrelated authorized ready work only under the protocol and one-active-task rule.

#### 4. Existing implementation and expected files

| Existing or planned path / owner | Inspected baseline or explicit planned availability | Required change / interface responsibility | Affected consumer / ownership boundary |
| --- | --- | --- | --- |
| This sprint, S01 and parent P05 phase, D37 and existing Implementation control records | Existing docs; update only under authorized implementation | Exact actual task/index/phase/progress/traceability/evidence/decision/blocker/handoff reconciliation, no reset of P00/user work | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |
| Actual receiving consumer interfaces and scoped artifacts | PLANNED future task outputs; no P05 evidence at authoring | Exact earned capability/local versus global assertions and next ready task or UNBOUND association | Reuse actual canonical owner and affected current consumers; inspect equivalents before editing |

Use [04 structure](../../04_Project_Structure.md) and [33 coding standards](../../33_Development_and_Agent_Coding_Standards.md). Reuse current contracts/services/components/tests; inspect package scripts/lockfiles and preserve unrelated edits. Planned file paths are implementation intent, not existing code/evidence.

#### 5. Ordered implementation steps

1. Review actual both-sprint task/AC/VERIFY/results and all P05-EXIT-001–020; do not require this task's own future DONE or phase DONE before beginning its review.
2. Resolve real storage/wire/source/state/quantity/control/replay/reader/UX discrepancy in owning specifications and existing DEC/BLK during authorized implementation, never silently relax a gate.
3. Bind exact requirement/AS/task/local AC/VERIFY/V/source/revision-or-worktree/target/layer/result/safe artifact through D37 section 14, forward and reverse; preserve original FAIL/NOT RUN and current-versus-global limits.
4. Set each canonical task checkbox/DONE only after its required implementation/check/evidence/records agree; derive index/phase/PROGRESS rather than maintain competing task checklists.
5. Complete P05/M2 only if actual both-sprint current exits and actual required source/API/replica/browser/AT/consumer evidence pass; S01 or S02 document existence is not phase progress.
6. Update existing HANDOFF with actual branch/worktree/task, completed/pending procedures, exact blockers/resource/outcome uncertainty and concrete next authorized dependency-ready action; external atomic task association remains UNBOUND until authored.
7. Hand P10 exact purchase incoming/source/receipt/movement read facts with other source hard prerequisites/current reconciled C32-01 source oracle; hand P11 normal service/frozen accepted seed identities and safe projection boundary; hand P12 complete scenario/real reserved-stock integration assertions.
8. Preserve P13 actual topology/provider/proxy/native extensions/quiescence/custody/coherent restore/security/old-prefix lost-tail gates; local restart/lookup/absence does not establish those outcomes.
9. Keep full AS-001 H30 closure/H29 final and three movements, full AS-005 receipt+shipment, D32 full 34/30 sample, full report/CSV/workload and global release separate until actual complete qualification.
10. Current request writes only this sprint; no existing phase/progress/handoff/traceability/evidence/index/spec is changed, no P00 task resumed and no commit/merge/push/deploy/next-file creation follows.
11. Run each independent acceptance procedure below at its required actual layer, fix introduced failures and retain original FAIL/NOT RUN history. During authorized implementation only, bind task/phase/progress/traceability/evidence/handoff and affected owning contracts.

Steps must be specific to this outcome: actual owners/files, required behavior, integration, independent assertions and record updates. Generic “implement/test/update” wording alone is insufficient. Keep dependent changes ordered, including all operations within one transaction; independent searches/check processes are a different case.

For affected mutations follow the real scope/user/workspace/control/transaction protocol, exact accepted identity and truthful outcome handling. No direct balance patch, unsafe temporary writer, duplicate posting engine, public seed/reset route or fictitious accepted UI state is a shortcut.

#### 6. Observable acceptance

| Task-local AC ID | Trigger / independent precondition | Required observable result and relevant unchanged/no-effect boundary | Existing AS child / exact contract branch | Verification procedure reference |
| --- | --- | --- | --- | --- |
| P05-S02-T014-AC-001 | Both-sprint records reconcile | Actual task/assertion/check/index/phase/progress/evidence and next action agree, P05/M2 only when required current exits pass | AS-018-C07; protocol completion rule | [P05-S02-T014-VERIFY-001](#p05-s02-t014) |
| P05-S02-T014-AC-002 | Traceability real and scoped | Exact requirement/AS/task/AC/VERIFY/V/source/context/result/artifact associations and retained failures/privacy | D37 section 14; Evidence guide | [P05-S02-T014-VERIFY-002](#p05-s02-t014) |
| P05-S02-T014-AC-003 | Downstream next action concrete | Actual safe source/read/stock/operation/client interfaces and exact next ready task or missing/UNBOUND context recorded | P05-EXIT-020; master/schedule | [P05-S02-T014-VERIFY-003](#p05-s02-t014) |
| P05-S02-T014-AC-004 | Global/recovery obligations retained | Complete no-opening/sample/receipt+shipment/report/native/host/restore/release proof remains owned and unqualified until earned | P05 section 12; NFR-018 | [P05-S02-T014-VERIFY-004](#p05-s02-t014) |

Split independently necessary branches into distinct assertions. Positive/negative, foreign/inactive/archived/stale/terminal, plan, precision, fault/race/replay and UI state cases apply according to this task's behavior; do not copy irrelevant tests or omit required ones.

“No new effect for this attempt” must not claim that a previous unknown operation rolled back. A rendered control, helper pass, equal current stock or absent lookup is not full business acceptance.

#### 7. Verification plan and actual results

| Planned/actual procedure ID / test or command location | Local AC / existing AS / V / contract references | Independent fixture/oracle and required safe target/layer | Expected assertion | Actual result | Existing evidence / revision / environment / date | Limitation / next action |
| --- | --- | --- | --- | --- | --- | --- |
| P05-S02-T014-VERIFY-001 — Both-sprint records reconcile | P05-S02-T014-AC-001; AS-018-C07; protocol completion rule; NFR-018; AS-018-C07; FR-PUR-001–006; P05-EXIT-002/005/006/020 | Independent actual S01/S02 source/check/phase/control/artifact review; no document-count PASS; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Actual task/assertion/check/index/phase/progress/evidence and next action agree, P05/M2 only when required current exits pass | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T014-VERIFY-002 — Traceability real and scoped | P05-S02-T014-AC-002; D37 section 14; Evidence guide; NFR-018; AS-018-C07; FR-PUR-001–006; P05-EXIT-002/005/006/020 | Actual forward-reverse binding/source/revision/target/layer/artifact review; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Exact requirement/AS/task/AC/VERIFY/V/source/context/result/artifact associations and retained failures/privacy | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T014-VERIFY-003 — Downstream next action concrete | P05-S02-T014-AC-003; P05-EXIT-020; master/schedule; NFR-018; AS-018-C07; FR-PUR-001–006; P05-EXIT-002/005/006/020 | Inspect actual receiving capabilities/records/producer evidence; no invented external task ID or unsafe hidden prerequisite; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Actual safe source/read/stock/operation/client interfaces and exact next ready task or missing/UNBOUND context recorded | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |
| P05-S02-T014-VERIFY-004 — Global/recovery obligations retained | P05-S02-T014-AC-004; P05 section 12; NFR-018; NFR-018; AS-018-C07; FR-PUR-001–006; P05-EXIT-002/005/006/020 | Exact remaining assertion/consumer/action gate map; component/phase pass never promoted to global acceptance; actual test owners/selectors are inspected from section 4, with independent expected source/physical/identity outcomes and owned target context. | Complete no-opening/sample/receipt+shipment/report/native/host/restore/release proof remains owned and unqualified until earned | NOT RUN | NONE RECORDED for this P05 task; no runtime revision/date/target is claimed | Execute required actual layer. Current required gaps stay open; normal later source/native/host/global branches are not credited from narrower proof. |

Use [34](../../34_Testing_Strategy_and_Test_Data.md)'s exact appropriate layers/fixtures and [35](../../35_Deployment_and_Environment_Standards.md)/[36](../../36_Monitoring_Backup_and_Recovery.md) for affected native/host/operator work. Planned commands/locations are labeled; actual scripts/targets must exist before running. Initial result is NOT RUN with evidence NONE RECORDED.

PASS needs the independent assertion on its recorded scope/context. FAIL remains visible until fixed/rerun; NOT RUN states the missing execution/dependency. A mock, planned command, fabricated target or screenshot slot is not PASS. A test deliberately exercising an unknown outcome may pass that precise expected assertion; it still cannot establish no-effect of the original intent.

Use owned synthetic targets for destructive tests and actual replica-set overlap/faults where required. Isolate mutable fixtures/browser/session state. Never fall back to private/deployed data or publish private backup/credential/session material as evidence.

#### 8. Required record updates

| Owning record | Required update / triggering condition | Actual association or evidence to bind | Planned versus actual completion / limitation |
| --- | --- | --- | --- |
| This task and derived section 5 index | Claim/update real state/checkbox only after required implementation/checks/evidence | P05-S02-T014; P05-S02-T014-AC-001, P05-S02-T014-AC-002, P05-S02-T014-AC-003, P05-S02-T014-AC-004 | NOT STARTED; authoring records no run or owner |
| Parent P05/S01 summaries and existing PROGRESS.md | Record exact actual contributions/required phase exits without resetting unrelated P00/user records | Actual source/assertion/artifact context | Future authorized implementation only; no sibling update now |
| D37/affected owning specs and existing DECISIONS_LOG.md/BLOCKERS_AND_OPEN_QUESTIONS.md | Bind real requirement/AS/task/AC/VERIFY/V/source/context/result and resolve actual discrepancy | NFR-018; AS-018-C07; FR-PUR-001–006; P05-EXIT-002/005/006/020; cross-file associations UNBOUND until actually recorded | Preserve scope/FAIL/NOT RUN; no invented task/decision/evidence |
| Existing Evidence guide and HANDOFF.md | Record sanitized actual procedure/results/limits and precise next receiving action | Actual next authorized dependency-ready consumer task or exact missing capability/context; receiving atomic IDs UNBOUND until authored. Only the requested S02 sprint document is created now. | NONE RECORDED for this task; no extra artifact/control file created by authoring |

During authorized execution, this task block owns its state/checkbox; the task index derives its summary. Update affected phase/progress/traceability/contracts/decisions/blockers and existing handoff under the protocol. A document-only request defining this task does not perform those updates or create missing controls.

#### 9. Execution observations and resumable handoff

| Actual run/change context | Observed procedure/change | Local AC/check reference | Expected / actual observation | Result | Existing evidence / limitation / next action |
| --- | --- | --- | --- | --- | --- |
| No assigned owner/branch/revision/run/target recorded for this task | Documentation defines planned receiving work; no procedure executed | P05-S02-T014-AC-001, P05-S02-T014-AC-002, P05-S02-T014-AC-003, P05-S02-T014-AC-004 | Planned acceptance only; no observed runtime result | NOT RUN | NONE RECORDED; verify actual dependency/capability before execution |

| Remaining step or receiving owner | Earned capability / current state | Evidence or exact dependency | Required follow-up / unqualified branch | Concrete next action |
| --- | --- | --- | --- | --- |
| Actual next authorized dependency-ready consumer task or exact missing capability/context; receiving atomic IDs UNBOUND until authored. Only the requested S02 sprint document is created now. | NOT STARTED; no earned P05 runtime capability | P05-S02-T014; NFR-018; AS-018-C07; FR-PUR-001–006; P05-EXIT-002/005/006/020 | Applicable later real-reserved-source/global/sample/report/native/host/recovery assertions remain unqualified | Perform only next authorized dependency-ready action after actual prerequisites are established |

Use real observed facts; until execution, state no run/evidence recorded without inventing a date, commit, test result or owner. Keep credentials/session/CSRF/private payloads and operation keys/digests out of ordinary notes/evidence.

A lost response, abort, timeout or process death can leave a business intent unknown. Follow current-authorized lookup or permitted exact frozen replay under document 31/36; never reconstruct a lost command, clear uncertainty or post with a new key to guess the outcome.

Check the single task checkbox and set DONE only when this task's full required implementation, applicable acceptance/verification, real evidence and owning records agree. Required FAIL/NOT RUN, hidden consumer work or unresolved safety conditions prevent completion. Explicit later obligations stay owned/open and do not become a global feature/requirement pass.

## 7. Sprint integration and verification

Task-level checks stay with their task blocks. This register owns additional cross-task/integration assertions and points to task results without duplicating their independent completion controls.

Use [34 testing](../../34_Testing_Strategy_and_Test_Data.md), appropriate domain fixtures and the relevant [35 environment](../../35_Deployment_and_Environment_Standards.md)/[36 operations](../../36_Monitoring_Backup_and_Recovery.md) procedures. Test boundaries match the actual change; no application run is invented for documentation-only work.

| Integration assertion / procedure | Exact task/AC/AS/V/contract reference | Independent fixture / required layer and safe target | Expected observable result | Actual result | Existing evidence / revision / environment / limitation |
| --- | --- | --- | --- | --- | --- |
| P05-S02-INTEGRATION-001 — exact receiving/closure storage and wire contracts | T002/T004/T005; P05-VERIFY-001; V34-01/02/08; V31-15 | Independent model/codec/raw BSON/validator/index/embedded identity/canonical/source/DTO/header/body/query/limit corpus; actual normal positive records after producer exists | Exact strict shape/Long/minor/revision/null/bounds/identity/provenance; no PO-unique receipt/TTL/raw payload/posted edit shortcut | NOT RUN | NONE RECORDED for P05; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during execution |
| P05-S02-INTEGRATION-002 — no-opening partial/final/over-receipt | T004/T006/T007/T009; P05-VERIFY-005; AS-001-C02; AS-002-C01/C02 | Actual normal issue100->receive60 one bin, then independent invalid41 versus valid40 branches; coherent complete source/receipt/effect/operation/physical oracle | Partial/open40/H60 then invalid unchanged or final/open0/H100; received-only stock, exact immutable result and movements | NOT RUN | NONE RECORDED for P05; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during execution |
| P05-S02-INTEGRATION-003 — subset/split/multi-line/placement bounds | T002/T004/T006/T009; P05-VERIFY-006; AS-002-C03/C05 | Actual normal multi-product/multi-bin/subset/matching shared bin/different units, 100-line/200-placement and adjacent invalid corpus, later-line failure | Only explicit positive arrivals; all or none, exact sums/active same parent/bin reviews, no receive-all/auto-trim/source/cost override | NOT RUN | NONE RECORDED for P05; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during execution |
| P05-S02-INTEGRATION-004 — full partial remainder closure | T005/T006/T007/T010; P05-VERIFY-004; AS-002-C06; AS-001-C05 contribution | Actual normal partial100/60 then close40 and multi-line completed-line-zero/reason/eligibility/terminal/source error alternatives | Closed ordered100/received60/closed40/open0, H60/R0/A60 in receipt-only fixture, no receipt/movement/revaluation/lock reset | NOT RUN | NONE RECORDED for P05; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during execution |
| P05-S02-INTEGRATION-005 — real terminal and competing receipt orders | T006/T013; P05-VERIFY-007; AS-002-C04/C06; V31-04; V34-21 | Separate remaining40 same-old-revision receipts, jointly fitting old revisions, unreceived first-receipt/cancel, partial receive/close; separate sessions/A-first/B-first/simultaneous plus ten fresh overlaps per critical initial race | One legal source ordering; no over-receive/double received-and-closed/stale speculative update, actual positive-receipt cancel denial | NOT RUN | NONE RECORDED for P05; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during execution |
| P05-S02-INTEGRATION-006 — complete definite atomic rollback | T004–T006/T013; P05-VERIFY-008; AS-002-C05; V31-01 | Fault after each applicable control/use/first-later balance/source/receipt/movement/lock/accepted write and before commit in real owned replica; independent full baseline | No partial source/stock/receipt/movement/use/lock/evidence/control effect for definite aborted attempt; existing unrelated facts preserved | NOT RUN | NONE RECORDED for P05; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during execution |
| P05-S02-INTEGRATION-007 — durable key/source/effect/replay distinction | T004–T007/T011; P05-VERIFY-009; AS-005-C01/C03/C04 receipt contribution; V31-05 | Actual same-key accepted receipt overlap/restart/replay after later receipt/closure, old issue after partial/closed, changed source/revision/array/bin/reason and new reviewed equal receipt | One old accepted result/effect set, conflict changed intent, protected closure fresh-key repeat denied, genuine successive purchase.receive permitted | NOT RUN | NONE RECORDED for P05; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during execution |
| P05-S02-INTEGRATION-008 — majority recheck/commit ambiguity/late ownership | T004–T006/T011; P05-VERIFY-010; V31-06/17 | Real preflight-gap in-transaction accepted hit/abort/fresh current-authorized majority reconfirmation, response loss/driver network/visibility outage/restart/budget/resource observations | No replay control write or aborted-snapshot-only success; no new body after unresolved commit; absence/timeout/later error not original no-effect, settlement before cleanup | NOT RUN | NONE RECORDED for P05; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during execution |
| P05-S02-INTEGRATION-009 — current scope/master/security/plan/demo | T003–T007/T009–T011; P05-VERIFY-011; V31-11/12/13 | Real source/line/receipt/product/supplier/customer/warehouse/bin/filter/result foreign canaries, current active/stale/master/archive/bin writers and session/CSRF/origin/method/header/shape, both private plans/demo owner-cookie | No foreign disclose/business mutation/wrong-family/parent source or inactive intake, both plans included; allowed cleanup/history under exact controls, no private result demo bypass | NOT RUN | NONE RECORDED for P05; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during execution |
| P05-S02-INTEGRATION-010 — populated coherent history/current reads | T003/T007/T008/T013; P05-VERIFY-012; V34-08/13 | Normal >one-page history/partial/final/closed/cancelled sources, metadata changes/legal archives, full raw receipt/source/physical/commitment evidence and read failure/date/query plan context | Faithful snapshots/progress/actor/result/links, incoming100->40->0 and separate physical deltas, no page sum/unlike-unit/failed-read zero or repair | NOT RUN | NONE RECORDED for P05; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during execution |
| P05-S02-INTEGRATION-011 — real form/marker/frozen intent/recovery | T009–T011; P05-VERIFY-013; V31-16; V34-19; SG-04 | Actual normal receipt/closure API-backed browser, source/lookup/evidence/stock and raw storage/request/frozen body/epoch/response-loss/refetch/reload/current security oracle | Minimal marker before Fetch, 20/2KiB safety, bounded four read-only inspections, explicit same-memory replay only, no payload/queue/reconstruction/new-key guess/old scope leak | NOT RUN | NONE RECORDED for P05; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during execution |
| P05-S02-INTEGRATION-012 — complete current browser/AT/style matrix | T008–T012; P05-VERIFY-014; V34-18/19 | Actual full receiving/history/placement/review/closure and affected S01 screens in required D34 engine/input/viewport/keyboard/NVDA+Edge/style/states, context recorded | Current required lanes pass or remain open NOT RUN; complete review/error/close/focus/announcement/reflow/contrast and truthful result/refresh/unknown | NOT RUN | NONE RECORDED for P05; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during execution |
| P05-S02-INTEGRATION-013 — both-sprint actual checks/records/consumer handoff | T013/T014; P05-VERIFY-015; AS-018-C07; V34-24 | Actual nonempty scripts/assertions/source/revision/target/layer/artifacts and forward-reverse requirements/AC/VERIFY/V/record/receiver/privacy/resource review | Required current code/check/evidence/records agree for both P05 sprints; later source/sample/global/report/native/host/restore remains exact owned/open | NOT RUN | NONE RECORDED for P05; planned procedure. Actual source/revision-or-worktree/target/layer/environment/result/limits required during execution |

All unrun checks remain NOT RUN and evidence NONE RECORDED. Planned commands/test paths are labeled planned. Inspect actual manifests/scripts/fixtures before execution; a command exit or screenshot alone is not the required assertion.

Mocks cannot establish real replica-set atomicity/races, native browser/AT/host behavior, complete edge CSV bytes or recoverable backups. Retain actual context/limitations and preserve FAIL history when fixing/rerunning.

## 8. Sprint exit acceptance

These are sprint gates, not duplicate atomic task checkboxes. Refine the concrete outcome and add any independent integration exit required by the master/phase.

| Exit ID | Required observable outcome | Source assertion / record | Actual evidence/context | Result | Blocking gap / next action |
| --- | --- | --- | --- | --- | --- |
| P05-S02-EXIT-001 | Actual partial/final receiving/placement/history/progress and full reasoned remainder closure, with complete source/stock/evidence/lookup/recovery/API/UI integration and required independent current verification, are ready for safe P05 completion and downstream use. | Exact sprint/phase criteria and independent assertions | NONE RECORDED | NOT RUN | Complete the concrete outcome and required consumer integration |
| P05-S02-EXIT-002 | Every required task is authored/bound, its implementation and required verification pass, and its canonical checkbox/state agree | Section 6 task records and derived index | NONE RECORDED | NOT RUN | Do not omit unbound, blocked or unverified acceptance |
| P05-S02-EXIT-003 | All sprint-scope task/integration branches pass at their required layer; later qualification remains explicitly owned/open | Task checks, section 7 and owning procedures | NONE RECORDED | NOT RUN | No family-only PASS, mock substitute or silent waiver |
| P05-S02-EXIT-004 | Contracts/consumers, real evidence, phase/traceability/progress and existing handoff/blocker/decision records reconcile | Existing owning records and protocol | NONE RECORDED | NOT RUN | Resolve discrepancies and synchronize actual results |
| P05-S02-EXIT-005 | Exact receipt/placement/closure raw/wire/scalar/identity/index/DTO/query/problem contracts are implemented and actual required constraints installed | T002–T005; P05-EXIT-007; INTEGRATION-001 | NONE RECORDED for P05 | NOT RUN | No pending ledger/receipt Draft/PO-unique receipt/request-time DDL/raw input or new enum/schema |
| P05-S02-EXIT-006 | Real partial/final/subset/split positive intake enforces original source/bin review and current remaining/whole placement bounds | T004/T006/T009; P05-EXIT-011; INTEGRATION-002/003 | NONE RECORDED for P05 | NOT RUN | Normal60/open40, invalid41/no effect, valid40/final and all current negative/boundary cases required |
| P05-S02-EXIT-007 | Accepted source revision/receipt/placement/movement/balance/use/operation identities agree atomically or complete definite attempt aborts | T004/T006/T007; P05-EXIT-012; INTEGRATION-003/006 | NONE RECORDED for P05 | NOT RUN | One source revision, movement per placement, R unchanged and coherent complete no-repair oracle; no orphan effect/zero movement/partial line |
| P05-S02-EXIT-008 | Full eligible partial remainder closure requires reason, retains ordered/received/cost/receipt history and makes zero physical change | T005/T006/T010; P05-EXIT-010 closure contribution; INTEGRATION-004 | NONE RECORDED for P05 | NOT RUN | Unreceived cancels, fully received no closure, completed lines closed0; Closed distinct from Received, no arbitrary subset/reopen |
| P05-S02-EXIT-009 | Actual remaining40/same-old-revision/first-receipt-cancel/partial-receipt-close and current master/bin/source races have one legal ordering | T006/T013; P05-EXIT-013; INTEGRATION-005/009 | NONE RECORDED for P05 | NOT RUN | Required actual overlap/order/repetition and received cancellation denial; no impossible fixture or stale auto-trim/rebase |
| P05-S02-EXIT-010 | Real accepted receipt/closure and original S01 lifecycle history lookup/replay after later progress preserve exact source/key/effect/current-authority identity | T004–T007/T011; P05-EXIT-014; INTEGRATION-007 | NONE RECORDED for P05 | NOT RUN | Matching original accepted before new gates, changed intent conflicts, same PO legitimate successive receipt not deduplicated |
| P05-S02-EXIT-011 | Real current-majority/reconfirmation/driver/body-versus-commit/response loss/bounds/late ownership/unknown semantics qualify | T006/T011/T013; P05-EXIT-015; INTEGRATION-008 | NONE RECORDED for P05 | NOT RUN | No replay controls or fresh body after unknown commit, timeout/absence/later attempt no original no-effect; no unsafe cleanup |
| P05-S02-EXIT-012 | Receiving/source/receipt/history/private API/UI and all linked reads/writes enforce scope/family/security/demo and both included private plans | T003–T011; P05-EXIT-016; INTEGRATION-009 | NONE RECORDED for P05 | NOT RUN | No foreign leak/inactive intake/CSRF-origin bypass/private result demo proxy or accidental Pro purchasing restriction |
| P05-S02-EXIT-013 | Populated queue/history/PO/receipt/current inventory/movements/incoming/dependency/lookup reads and real routes are coherent and faithful | T003/T007/T008/T013; P05-EXIT-017; INTEGRATION-010 | NONE RECORDED for P05 | NOT RUN | Complete full matching metadata/line progress/recorded facts/links, no page sum/mixed units/failed-read zero/unbounded embedded history/repair |
| P05-S02-EXIT-014 | Actual receiving and closure forms qualify real source/API/accepted lookup/replay/marker/frozen intent/outcome before own dispatch, and full recovery/access fault corpus passes | T009–T011; P05-EXIT-018; SG-04; INTEGRATION-011 | NONE RECORDED for P05 | NOT RUN | No shared-component-only substitution/persisted payload/queued automatic mutation/reconstructed replay/old-scope callback/current-error clearing unknown |
| P05-S02-EXIT-015 | Required current real schema/API/replica/control/fault/browser/keyboard/NVDA/style/resource/privacy checks pass with independent scoped evidence | T006/T011–T013; P05-EXIT-019; INTEGRATION-012/013 | NONE RECORDED for P05 | NOT RUN | Current required FAIL/NOT RUN remains open; no DOM/emulation/static/native/host substitution or blanket P12 deferral |
| P05-S02-EXIT-016 | Actual S01/S02 task/phase/progress/traceability/evidence/DEC/BLK/HANDOFF agree; all current P05 phase exits pass before P05/M2 DONE | T014; P05-EXIT-001–020; INTEGRATION-013 | NONE RECORDED for P05 | NOT RUN | No authoring-count/schedule/checkbox-only completion; existing unrelated P00/user records preserved |
| P05-S02-EXIT-017 | Exact actual downstream interfaces/next ready action and unqualified full global/sample/report/reserved-source/native/host/restore/release obligations retained | T013/T014; P05-EXIT-020; section 9 | NONE RECORDED for P05 | NOT RUN | External atomic association UNBOUND until authored; component or phase completion is not full requirement/release acceptance |

A sprint is DONE only when its required exits pass; tasks, sprint, phase, requirement and release are different scopes. A component handoff does not globally verify later host/recovery/consumer assertions. Required FAIL/NOT RUN or unsafe unresolved effects stay open.

## 9. Deliverables and downstream handoff

| Deliverable / intended owner or path | Planned versus actual availability | Observable acceptance / task or exit link | Actual artifact/evidence |
| --- | --- | --- | --- |
| Canonical purchasing receipt/closure contracts and immutable receipt/source model/constraint mappings | PLANNED; actual equivalents inspected before execution | T002/T004/T005; EXIT-005–008 | NONE RECORDED for P05 |
| Actual normal receipt/closure services and scoped queue/history/source/receipt/read/incoming/dependency/lookup composition | PLANNED; same P04 runner/intake/movement/evidence owners | T003–T007; EXIT-006–013 | NONE RECORDED for P05 |
| Actual receiving/history/receipt/PO progress views, deliberate placement/remainder review and qualified real marker/outcome consumers | PLANNED; existing canonical purchasing/providers/shared components reused | T008–T012; EXIT-008/012–015 | NONE RECORDED for P05 |
| Actual independent current replica/API/race/fault/driver/browser/AT/resource/privacy evidence and both-sprint records/receiving handoff | PLANNED; no source/test/control/evidence sibling generated now | T006/T011–T014; EXIT-009–017 | NONE RECORDED for P05 |

| Receiving phase/sprint/task | Earned interface/data/behavior boundary | Producer evidence/contract | Remaining integration/host/recovery owner and state | Exact next action |
| --- | --- | --- | --- | --- |
| Actual P05/S01 current source/read/form/cancel consumers | Complete valid received/closed states/history/received cancellation denial/real source races and original accepted issue/receipt/close replay integration | T004–T014 actual normal source/check/evidence when earned; D18/D29–D31 | Both actual sprint obligations and all current parent exits remain NOT RUN until real execution | Reconcile actual current source/API/UI/records; do not reset P00 or globally pass family from a narrower assertion |
| Existing P03 contacts/locations and P04 inventory/movement/current readers | Canonical receipt/effect/eligible incoming/terminal dependency facts and faithful recorded source/receipt/result links | T003/T007 actual full-scope read/conservation/current consumer proof | Legal received-location archive after real stock clearance and normal receipt into SO-reserved stock need later source producers | Integrate actual current consumers now; supplier terminal archive/positive-location block can be real current proof, no stock reset to create later history |
| P10-S01/P10-S02 (planned atomic associations UNBOUND) | Actual positive purchase incoming/full ordered-received-closed-open facts/receipt-movement/source read interfaces | Central P10-S01 also needs P07-S02/P08-S02/P09-S02; D23/D30; T014 actual P05 evidence | Complete dashboard/reports/CSV/workload runtime NOT RUN; C32-01 source RECONCILED | Compose canonical facts/coherent observations/authorized filters; reuse current reconciled D23 legal incoming7+2=9 and qualify actual report/runtime assertions |
| P06/P07/P09 and P12 integrated qualification (planned atomic associations UNBOUND) | Normal received stock and immutable source/operation/physical identities available for legal integration fixtures | Actual P05 source/effect proof; D34 separate F34-01/F34-04 and current primitive versus normal evidence limits | Actual receipt into real SO-reserved bin, shipment/count clearing for archive, full no-opening +60/−30/−1 and AS-005 receipt+shipment NOT RUN | Use real complete normal services; do not add universal P05 prerequisite where central schedule permits safe opening for independent sales/count work |
| P11 full seed/public/landing/billing and P12 sample preservation (planned atomic associations UNBOUND) | Normal purchase services/frozen reviewed action keys/source/effect/current lookup/read interfaces | D32/D34 plus actual current P05 revision/context/evidence, not full public baseline | Full 34 accepted/30 movements, interrupted-prefix/drift/private-preservation/public projection/captures/release NOT RUN | Use all normal source services/exact seed manifest and safe target guards; no sample visit/startup seed/publication inferred |
| P13 actual deployment/operations/backup/restore/release (planned atomic associations UNBOUND) | Tracked late command/outcome/resource and exact source/action/effect identity/read-only operator observation | D35/D36; actual tested local layer/context only | Actual provider/proxy/multi-member/native extensions/quiescence/custody/coherent restore/security/old-prefix lost-tail/release NOT RUN | Establish authorized owned target and qualify; absence/local restart/new-key replay never proves lost-tail no-effect |
| Actual phase/task/control record owners | Earned both-sprint current capability/traceability/remaining assertion map and exact next ready task | T014; protocol; D37 section 14 actual artifact/association only | No P05 evidence/current gate earned by authoring; external task bindings UNBOUND until authored | During authorized implementation synchronize actual task/phase/PROGRESS/HANDOFF/DEC/BLK/evidence/traceability with no blanket global claim |

Do not hide a missing prerequisite to safely consume the claimed handoff. Planned downstream locators are labeled, actual absent associations remain UNBOUND and unqualified branches remain NOT RUN. Preserve exact shared contracts and source/history identity.

## 10. Risks, decisions, blockers and records

| Issue/decision reference or precise risk | Affected task/gate/criterion | Required resolution / owning record | Actual state and next action |
| --- | --- | --- | --- |
| Existing P00 execution records and current unrelated modifications | T001/T014; authoring scope | Preserve current source/control/evidence/index/branch state; this document request does not resume P00 or claim no evidence anywhere | Current P00 content evidence exists (planning now DONE); no P05 runtime capability/evidence observed |
| Absent actual S01/app/targets despite authored predecessor | Entry and every mutable/current proof | Inspect actual source/harness/constraints/owned resource; precise executing blocker in existing records only when relevant | All S02 tasks NOT STARTED; runtime checks NOT RUN, no application commands run now |
| Reverse dependency from schema/read proof to its future writer | T002/T003 -> T004/T005/T006/T007 | Current contract/query/codec/negative-or-aborted/read interface proof before producer; actual populated accepted linkage after real writer | No fake accepted receipt or requirement of future acceptance PASS before building its contract |
| PO/key/source/effect identity confused | T002/T004/T006/T011 | D29/D30/D31: operation source PO, movements source receipt/line/placement; single-source partial excludes receive, exact key scope/digest and immutable evidence | No PO-unique receipt/equal quantity dedup/new-key uncertainty guess |
| Old review/remaining conflict silently trimmed or rebased | T004/T006/T009/T010 | Both old-revision receipts cannot win even if fit; original source/bin revisions and full intent preserved, deliberate fresh review for new command | Actual source/HTTP/browser proof planned; no auto-receive/reprice/update Expected shortcut |
| Invalid receipt/cancel/close fixture or false physical closure | T005/T006/T010 | Separate unreceived first-receipt/cancel and partial receipt/close; full-received and closure alternatives; receipt-only close H60 | No arbitrary partial closure/reopen/cancel-after-receipt/stock deduction or global H30 claim |
| Currency/archive/reserved-stock impossible positive fixture | T004–T007 | Use actual legal controls/catalog monetary guard/allowed cleanup and real current R0 receiving; later normal SO/count/clearance for remaining integration | No currency-free product/orphan R/stock reset/raw receipt source to manufacture acceptance |
| Unknown outcome/storage/old epoch or accepted refresh mishandled | T009–T011; SG-04 | Exact marker/private scope/frozen memory/four read-only inspections/current versus original attempt/majority/no queue/explicit replay/payload-loss rules | Current safety failure keeps action gated; no timeout/no-result force-unlock/operator repair |
| Required current browser/AT/resources or schedule limit | T012/T013; current exits | Keep missing current required assertion NOT RUN/open, exact resource/central forecast, no blanket P12 or paid provider fallback | 3/4/5 effort days assumed; no acceptance waiver |
| C32-01 / BLK-002 and full seed/global/host/restore overclaim | Downstream P10/P11/P12/P13 | C32-01/DEC-019/G37-03 source RECONCILED and BLK-002 RESOLVED; actual P10 runtime oracle/query proof, full normal-service sample/scenario and host/lost-tail qualification remain separate | No unresolved source-correction entry block; actual P10 runtime remains NOT RUN and no sibling correction/publication/deploy/restore is authorized |

Use existing [decisions](../DECISIONS_LOG.md), [blockers](../BLOCKERS_AND_OPEN_QUESTIONS.md), [progress](../PROGRESS.md) and [handoff](../HANDOFF.md) as their owners. This table links sprint impact; it is not another tracker.

During authorized implementation, update actual task/phase summaries, document 37, affected contracts and existing records under the protocol. Preserve unrelated changes and valid evidence. Reforecast central assumptions when justified instead of dropping acceptance to meet a window.

A request to author this sprint file alone writes only this file. It creates no phase/control/test/evidence/source/configuration file, performs no operational action and does not check a task. Application execution and any external/destructive action follow actual authorization.

The final [release checklist](../RELEASE_ACCEPTANCE_CHECKLIST.md) remains a separate evidence gate; authored task definitions and sprint completion do not establish release readiness.
